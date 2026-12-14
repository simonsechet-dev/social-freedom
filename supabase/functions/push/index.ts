// Social Freedom push notifications
// GET  ?vapid=1                     -> { publicKey }  (creates VAPID keys on first call)
// POST { action: "test" } + user JWT -> sends a test notification to the caller's devices
// POST { action: "cron" } + x-cron-key -> hourly job: morning reminder and evening group digest
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.49.4";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, "Content-Type": "application/json" } });

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const APP_URL = "https://simonsechet-dev.github.io/social-freedom/";

async function kv(k: string): Promise<string | null> {
  const { data } = await admin.rpc("kv_get", { k });
  return (data as string) ?? null;
}
async function vapid() {
  let pub = await kv("vapid_public"), priv = await kv("vapid_private");
  if (!pub || !priv) {
    const keys = webpush.generateVAPIDKeys();
    await admin.rpc("kv_set", { k: "vapid_public", v: keys.publicKey });
    await admin.rpc("kv_set", { k: "vapid_private", v: keys.privateKey });
    pub = keys.publicKey; priv = keys.privateKey;
  }
  webpush.setVapidDetails("mailto:noreply@social-freedom.app", pub, priv);
  return pub;
}

type Sub = { endpoint: string; user_id: string; p256dh: string; auth: string; tz: string; morning_hour: number; evening_hour: number; morning: boolean; evening: boolean };

async function send(s: Sub, title: string, body: string) {
  try {
    await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ title, body, url: APP_URL }), { TTL: 6 * 3600 });
    return true;
  } catch (e) {
    const code = (e as { statusCode?: number }).statusCode;
    if (code === 404 || code === 410) await admin.from("push_subscriptions").delete().eq("endpoint", s.endpoint);
    return false;
  }
}

function local(tz: string) {
  let z = tz; try { new Intl.DateTimeFormat("en-CA", { timeZone: z }); } catch { z = "UTC"; }
  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: z, hour: "2-digit", hourCycle: "h23" }).format(now));
  const day = new Intl.DateTimeFormat("en-CA", { timeZone: z, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return { hour, day };
}

const MORNING = [
  "Your 5 missions are ready. Less fear, more connection.",
  "New day, five new reps. First one before lunch?",
  "Five missions are waiting. Start with the easiest one.",
];

async function eveningBody(userId: string, day: string) {
  const { data: mine } = await admin.from("group_members").select("group_id").eq("user_id", userId);
  const groups = (mine ?? []).map((r) => r.group_id);
  const parts: string[] = [];
  if (groups.length) {
    const { data: mates } = await admin.from("group_members").select("user_id").in("group_id", groups).neq("user_id", userId);
    const ids = [...new Set((mates ?? []).map((r) => r.user_id))];
    if (ids.length) {
      const [{ data: profs }, { data: scores }] = await Promise.all([
        admin.from("profiles").select("id, display_name").in("id", ids),
        admin.from("daily_scores").select("user_id, done, total").in("user_id", ids).eq("day", day),
      ]);
      for (const p of profs ?? []) {
        const s = (scores ?? []).find((x) => x.user_id === p.id);
        parts.push(`${p.display_name || "A friend"} did ${s ? s.done : 0}/${s ? s.total : 5}`);
      }
    }
  }
  const { data: own } = await admin.from("daily_scores").select("done, total").eq("user_id", userId).eq("day", day).maybeSingle();
  const me = `You: ${own ? own.done : 0}/${own ? own.total : 5}`;
  return parts.length ? `${parts.join(" · ")}. ${me}.` : `${me} today. Log your missions before bed.`;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const url = new URL(req.url);
    if (req.method === "GET" && url.searchParams.has("vapid")) return json({ publicKey: await vapid() });

    const body = await req.json().catch(() => ({}));
    await vapid();

    if (body.action === "cron") {
      if (req.headers.get("x-cron-key") !== (await kv("cron_key"))) return json({ error: "forbidden" }, 403);
      const { data: subs } = await admin.from("push_subscriptions").select("*");
      let sent = 0;
      for (const s of (subs ?? []) as Sub[]) {
        const { hour, day } = local(s.tz);
        if (s.morning && hour === s.morning_hour) {
          if (await send(s, "Social Freedom", MORNING[new Date().getUTCDate() % MORNING.length])) sent++;
        }
        if (s.evening && hour === s.evening_hour) {
          if (await send(s, "Today's missions", await eveningBody(s.user_id, day))) sent++;
        }
      }
      return json({ ok: true, sent });
    }

    if (body.action === "test") {
      const jwt = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
      const { data: u } = await admin.auth.getUser(jwt);
      if (!u?.user) return json({ error: "not signed in" }, 401);
      const { data: subs } = await admin.from("push_subscriptions").select("*").eq("user_id", u.user.id);
      let sent = 0;
      for (const s of (subs ?? []) as Sub[]) if (await send(s, "Social Freedom", "Notifications are on. See you tomorrow morning.")) sent++;
      return json({ ok: true, sent });
    }
    return json({ error: "unknown action" }, 400);
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});
