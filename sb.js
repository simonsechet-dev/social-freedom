// Social Freedom: accounts, sync, community and push (Supabase)
// Plain script: exposes window.SF_SB. The app works without it (offline / signed out).
(function () {
  if (window.SF_SB) return; // the runtime can run this script twice
  const URL_ = 'https://tqnenowqgrzezknvzsxo.supabase.co';
  const KEY = 'sb_publishable_4V-0IpzIxHM9WkatVnC80Q_seEtbH7r';
  const APP_URL = 'https://simonsechet-dev.github.io/social-freedom/';
  const PUSH_FN = URL_ + '/functions/v1/push';
  let sb = null;
  try { sb = window.supabase.createClient(URL_, KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'sf.auth' } }); } catch (e) { sb = null; }

  const listeners = new Set();
  let session = null, profile = null;
  const emit = () => listeners.forEach(f => { try { f(); } catch (e) {} });

  async function loadProfile() {
    if (!session) { profile = null; return; }
    const { data } = await sb.from('profiles').select('id, display_name').eq('id', session.user.id).maybeSingle();
    profile = data || { id: session.user.id, display_name: (session.user.user_metadata || {}).display_name || '' };
    if (!data && profile.display_name) await sb.from('profiles').upsert({ id: profile.id, display_name: profile.display_name });
  }
  if (sb) {
    sb.auth.getSession().then(async ({ data }) => { session = data.session; await loadProfile().catch(() => {}); emit(); });
    sb.auth.onAuthStateChange(async (ev, s) => {
      session = s; await loadProfile().catch(() => {}); emit();
      if (ev === 'PASSWORD_RECOVERY') setTimeout(async () => {
        const np = window.prompt('Choose a new password (6+ characters)');
        if (np && np.length >= 6) { const { error } = await sb.auth.updateUser({ password: np }); window.alert(error ? err(error) : 'Password updated. You can now sign in from the app on your home screen.'); }
      }, 300);
    });
  }

  const err = e => (e && (e.message || e.error_description)) || 'Something went wrong. Check your connection.';
  const uid = () => session && session.user.id;

  const api = {
    available: !!sb,
    onChange(f) { listeners.add(f); return () => listeners.delete(f); },
    get signedIn() { return !!session; },
    get email() { return session ? session.user.email : ''; },
    get name() { return profile ? profile.display_name : ''; },

    async signUp(name, email, password) {
      const { data, error } = await sb.auth.signUp({ email, password, options: { data: { display_name: name }, emailRedirectTo: APP_URL } });
      if (error) throw new Error(err(error));
      return { needsConfirm: !data.session };
    },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new Error(/confirm/i.test(error.message) ? 'Confirm your email first (check your inbox), then sign in.' : err(error));
    },
    async resetPassword(email) {
      const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: APP_URL });
      if (error) throw new Error(err(error));
    },
    async signOut() { await sb.auth.signOut(); },
    async setName(name) {
      if (!uid()) return;
      const { error } = await sb.from('profiles').upsert({ id: uid(), display_name: name.slice(0, 40) });
      if (error) throw new Error(err(error));
      profile = { id: uid(), display_name: name.slice(0, 40) }; emit();
    },

    // ---- sync: whole app state, last write wins
    async pull() {
      if (!uid()) return null;
      const { data, error } = await sb.from('app_state').select('data, updated_at').eq('user_id', uid()).maybeSingle();
      if (error) throw new Error(err(error));
      return data;
    },
    async push(d) {
      if (!uid()) return;
      const { error } = await sb.from('app_state').upsert({ user_id: uid(), data: d, updated_at: d.updatedAt || Date.now() });
      if (error) throw new Error(err(error));
    },
    async pushScore(day, done, total, avg, level) {
      if (!uid()) return;
      await sb.from('daily_scores').upsert({ user_id: uid(), day, done, total, avg_rating: avg, level, updated_at: new Date().toISOString() });
    },

    // ---- community
    async myGroups() {
      if (!uid()) return [];
      const { data: mem } = await sb.from('group_members').select('group_id').eq('user_id', uid());
      const ids = (mem || []).map(r => r.group_id);
      if (!ids.length) return [];
      const { data } = await sb.from('groups').select('id, name, invite_code, created_at').in('id', ids).order('created_at');
      return data || [];
    },
    async groupBoard(groupId, day) {
      const { data: mem } = await sb.from('group_members').select('user_id').eq('group_id', groupId);
      const ids = (mem || []).map(r => r.user_id);
      if (!ids.length) return [];
      const since = new Date(Date.now() - 8 * 864e5).toISOString().slice(0, 10);
      const [{ data: profs }, { data: scores }] = await Promise.all([
        sb.from('profiles').select('id, display_name').in('id', ids),
        sb.from('daily_scores').select('user_id, day, done, total, avg_rating, level').in('user_id', ids).gte('day', since)
      ]);
      return ids.map(id => {
        const p = (profs || []).find(x => x.id === id) || {};
        const mine = (scores || []).filter(s => s.user_id === id);
        const today = mine.find(s => s.day === day);
        const week = mine.filter(s => s.day > new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10)).reduce((a, s) => a + s.done, 0);
        return { id, me: id === uid(), name: p.display_name || 'Friend', done: today ? today.done : 0, total: today ? today.total : 5, avg: today ? today.avg_rating : null, level: today ? today.level : null, week };
      });
    },
    async createGroup(name) {
      const { data, error } = await sb.rpc('create_group', { group_name: name });
      if (error) throw new Error(err(error));
      return Array.isArray(data) ? data[0] : data;
    },
    async joinGroup(code) {
      const { error } = await sb.rpc('join_group', { code });
      if (error) throw new Error(/invalid code/i.test(error.message) ? 'That invite code does not exist.' : err(error));
    },
    async leaveGroup(groupId) {
      const { error } = await sb.from('group_members').delete().eq('group_id', groupId).eq('user_id', uid());
      if (error) throw new Error(err(error));
    },
    inviteLink(code) { return APP_URL + '?join=' + encodeURIComponent(code); },

    // ---- push notifications
    pushSupported() { return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window; },
    isStandalone() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; },
    async pushStatus() {
      if (!api.pushSupported()) return { on: false };
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (!sub || !uid()) return { on: false };
      const { data } = await sb.from('push_subscriptions').select('morning_hour, evening_hour, morning, evening').eq('endpoint', sub.endpoint).maybeSingle();
      return data ? Object.assign({ on: true }, data) : { on: false };
    },
    async enablePush(opts) {
      if (!api.pushSupported()) throw new Error('Notifications need the app installed on your home screen (iPhone: iOS 16.4 or later).');
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error('Notifications are blocked. Allow them in your phone settings for Social Freedom.');
      const r = await fetch(PUSH_FN + '?vapid=1'); const { publicKey } = await r.json();
      const reg = await navigator.serviceWorker.ready;
      let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(publicKey) });
      const j = sub.toJSON();
      const { error } = await sb.from('push_subscriptions').upsert({
        endpoint: j.endpoint, user_id: uid(), p256dh: j.keys.p256dh, auth: j.keys.auth,
        tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
        morning_hour: opts.morning_hour, evening_hour: opts.evening_hour, morning: opts.morning, evening: opts.evening
      });
      if (error) throw new Error(err(error));
    },
    async disablePush() {
      if (!api.pushSupported()) return;
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) { await sb.from('push_subscriptions').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); }
    },
    async testPush() {
      const { data } = await sb.auth.getSession();
      const r = await fetch(PUSH_FN, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (data.session ? data.session.access_token : '') }, body: JSON.stringify({ action: 'test' }) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || 'Test failed');
      return j.sent;
    }
  };
  function b64(s) { const p = '='.repeat((4 - s.length % 4) % 4), b = (s + p).replace(/-/g, '+').replace(/_/g, '/'), raw = atob(b); return Uint8Array.from([...raw].map(c => c.charCodeAt(0))); }
  window.SF_SB = api;
})();
