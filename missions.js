// Social Freedom v2: 6-month approach program (English only)
// Each month unlocks a level. Missions: [level, where, title, say, tip]
window.SF_PROGRAM = [
  { name: "Warm-up", goal: "Turn your social engine on. Smile, eye contact, small talk with anyone.",
    weeks: ["Eye contact and smiles", "Small talk with strangers", "Small talk with women", "Being seen, staying relaxed"] },
  { name: "Opening", goal: "Open real conversations with women using what's around you.",
    weeks: ["Situational openers", "Questions that go somewhere", "Staying past the first answer", "Opening every day, no excuses"] },
  { name: "Direct", goal: "Say why you came over. Honest interest, calm delivery.",
    weeks: ["Sincere compliments", "Direct openers", "Holding five minutes", "Clean, confident exits"] },
  { name: "Connection", goal: "Go beyond small talk: flirt, tease, share, connect.",
    weeks: ["Playful teasing", "Sharing your story", "Reading her interest", "Making your intent clear"] },
  { name: "Closing", goal: "Turn good conversations into numbers and plans.",
    weeks: ["Asking for her number", "Instant coffee invites", "Collecting rejections", "Setting real dates"] },
  { name: "Freedom", goal: "Approach anywhere, anyone, without needing a result.",
    weeks: ["Groups and friends", "Nightlife and events", "Back-to-back sets", "Outcome independence"] }
];

window.SF_MISSIONS = (function () {
  const M = [
    // ===== Level 1 · Warm-up =====
    [1, 'Café', "Make the barista smile.", "\"What's the one drink here you'd actually order yourself?\"", "Eye contact, a real smile, a genuine question. You're just turning your social engine on."],
    [1, 'Anywhere', "Smile at three women you find attractive.", "No words needed. Just a relaxed smile and eye contact.", "Hold it a beat longer than feels comfortable. If she smiles back, great. If not, nothing lost."],
    [1, 'Street', "Walk with your head up for 10 minutes.", "Phone in your pocket. Look at people, not the ground.", "You can't approach anyone if you never see them. Notice who catches your eye."],
    [1, 'Anywhere', "Say good morning to five strangers.", "\"Morning!\"", "Volume and warmth. Pure reps that make talking to strangers feel normal."],
    [1, 'Street', "Ask someone for directions.", "\"Sorry, quick one: do you know a good coffee spot around here?\"", "Low stakes, real conversation. Notice how normal it feels once the first words are out."],
    [1, 'Anywhere', "Start a chat with a stranger, any stranger.", "\"This place is packed today, is it always like this?\"", "The more strangers you talk to, the less the attractive ones feel special."],
    [1, 'Gym', "Ask a quick gym question.", "\"Are you using this, or can I jump in between sets?\"", "A short, confident exchange. Respect people's workouts: in and out."],
    [1, 'Anywhere', "Introduce yourself in every conversation.", "\"I'm Simon, by the way.\"", "Saying your name early turns a stranger into a person."],
    [1, 'Coworking', "Say hi to someone new at the coworking.", "\"Hey, I'm Simon. What are you working on?\"", "Neutral ground and a natural opener. Keep it light and let them talk."],
    [1, 'Café', "Ask a woman a small, easy question.", "\"Do you know if they have wifi here?\"", "Practical question, warm tone. You're practising the first three seconds."],
    [1, 'Anywhere', "Give one genuine compliment to anyone.", "\"That's a great shirt.\"", "Say it, smile, move on. The skill is being at ease giving it."],
    [1, 'Anywhere', "Hold eye contact while you talk.", "In every conversation today, look people in the eye.", "Steady, relaxed eye contact reads as confidence before you say a word."],
    [1, 'Coworking', "Offer something small.", "\"I'm grabbing a coffee, want anything?\"", "Generosity without expectation. It opens doors for later."],
    [1, 'Anywhere', "Slow your voice down.", "Speak 20% slower than usual in every exchange today.", "Calm delivery is attractive. Rushing sounds like you're asking permission."],

    // ===== Level 2 · Opening =====
    [2, 'Café', "Ask her opinion on something small.", "\"Settle something for me: is the croissant here worth it?\"", "Opinion questions are easy to answer and make her part of a tiny game."],
    [2, 'Café', "Comment on what she's reading or working on.", "\"Is that book as good as the cover says?\"", "Easy context opener. If she gives short answers, smile and let it go."],
    [2, 'Street', "Ask a woman for a recommendation.", "\"Do you know a good place for dinner around here?\"", "The question is the door. The skill is not leaving right after she answers."],
    [2, 'Café', "Open with an observation about the moment.", "\"Everyone here is on a laptop. Are we the only two actually enjoying the coffee?\"", "Playful observation about something you share. Keep your tone light."],
    [2, 'Anywhere', "Ask a curious question and follow up twice.", "\"What brings you here today?\"", "Then two follow-ups about what she says. Curious, not impressive."],
    [2, 'Coworking', "Talk to a woman at the coworking.", "\"What are you working on? You look way too focused.\"", "Light and friendly. You'll see her again, so no pressure to make it a big moment."],
    [2, 'Gym', "Chat with a woman after your workout.", "\"Good session? I see you here most mornings.\"", "After, not during. Relaxed body language, then let it end on a high note."],
    [2, 'Street', "Ask a woman to take a photo of you.", "\"Would you mind taking one of me? I'll return the favour.\"", "A built-in reason to interact, plus a natural follow-up line."],
    [2, 'Anywhere', "Stay in a conversation for two minutes.", "Whatever opener you use, keep it going for at least two minutes.", "Most conversations die because we leave too early, not because she's not interested."],
    [2, 'Café', "Ask her what she recommends on the menu.", "\"First time here. What should I absolutely not miss?\"", "Then react to her answer with your own opinion. That's a conversation."],
    [2, 'Anywhere', "Open two conversations with women today.", "Any opener. Two women. Before 6pm.", "Volume beats perfection. Don't judge the openers, just do them."],
    [2, 'Coworking', "Ask about her life outside work.", "\"So what do you do when you're not stuck behind a screen?\"", "Move from work-talk to personal. That's where attraction lives."],
    [2, 'Anywhere', "Share an opinion, don't just ask questions.", "\"Honestly, I think sunsets here are overrated. Fight me.\"", "Questions alone feel like an interview. A light opinion gives her something to play with."],
    [2, 'Street', "Approach and end it well, whatever happens.", "\"Have a great day, it was nice talking to you.\"", "The mission is a clean exit. Leaving gracefully is part of being attractive."],

    // ===== Level 3 · Direct =====
    [3, 'Street', "Compliment her style, not her body.", "\"That's a great jacket, it really suits you.\"", "Say it, smile, keep walking. No hook. You're learning to express interest calmly."],
    [3, 'Café', "Approach a woman who catches your eye.", "\"Hi, I noticed you from over there and I'd regret not saying hello.\"", "Direct and honest. Stand where she can see you coming, speak calmly, then ask something about her."],
    [3, 'Street', "Stop her on the street, kindly.", "\"Excuse me, this is random, but I thought you looked lovely and wanted to say hi.\"", "Approach from the front, never from behind. If she's rushing or wearing headphones, pick someone else."],
    [3, 'Anywhere', "Give a specific, sincere compliment.", "\"You've got a really warm laugh.\"", "Specific beats generic. Compliment a choice or a vibe, not a body part."],
    [3, 'Anywhere', "Hold a direct conversation for five minutes.", "Open direct, then stay for five minutes.", "After the opener, shift to curiosity: where she's from, what she loves doing."],
    [3, 'Café', "Approach the one you'd normally talk yourself out of.", "\"I'll regret it all day if I don't come say hi.\"", "The hesitation is the signal. That's the one."],
    [3, 'Anywhere', "Do two direct approaches today.", "Two women. Direct opener. Calm voice.", "Don't wait for the perfect moment. The second one will feel easier."],
    [3, 'Coworking', "Tell her you enjoy talking to her.", "\"I always enjoy our chats, you're good company.\"", "Low-key, honest appreciation. It plants the seed without pressure."],
    [3, 'Anywhere', "Get comfortable with a pause.", "Ask a good question, then don't fill the silence.", "Comfortable silence signals confidence. Let her come to you."],
    [3, 'Street', "Approach within three seconds.", "See someone you like? Move before your brain starts negotiating.", "The longer you wait, the bigger the story in your head gets."],
    [3, 'Anywhere', "Exit while it's still good.", "\"I have to run, but this was fun.\"", "Leave on a high. It makes you memorable and keeps the energy light."],
    [3, 'Anywhere', "Make your intent clear.", "\"I'll be honest, I came over because I find you attractive.\"", "Say it calmly, then relax. Clarity is respectful: she knows where she stands."],

    // ===== Level 4 · Connection =====
    [4, 'Anywhere', "Tease her gently.", "\"You look way too serious for a Thursday.\"", "Light, warm teasing with a smile. Never about her appearance."],
    [4, 'Anywhere', "Share a short story about yourself.", "\"I've been in Bali a while now, I DJ on the side...\"", "Give her something real to react to. Conversations die when only one side shares."],
    [4, 'Anywhere', "Find something you have in common and play with it.", "\"Wait, you surf too? Okay, who wipes out more?\"", "Shared ground plus a little playful challenge creates rapport fast."],
    [4, 'Anywhere', "Notice her signals of interest.", "Is she smiling, asking you questions, staying? Note it after.", "Reading interest helps you know when to invest more and when to leave kindly."],
    [4, 'Café', "Role-play a silly scenario with her.", "\"Okay, we're opening a café together. What's on the menu?\"", "Playfulness turns a chat into a moment. Commit to the bit."],
    [4, 'Anywhere', "Ask a deeper question.", "\"What's something you're really excited about right now?\"", "Move beyond facts to feelings. Listen fully to the answer."],
    [4, 'Anywhere', "Share something you're passionate about.", "\"I'm obsessed with building sets for my DJ gigs...\"", "Passion is attractive. Let your energy show."],
    [4, 'Coworking', "Invite her for a coffee break.", "\"I'm taking a 10-minute break, want to come grab a coffee?\"", "Short, low-pressure invite. If she says no, smile: \"Next time then.\""],
    [4, 'Anywhere', "Hold a ten-minute conversation with a woman.", "Open, connect, stay ten minutes.", "Alternate questions and sharing. Let it breathe."],
    [4, 'Anywhere', "Flirt with your tone, not just your words.", "Slower voice, playful smile, a little eye contact.", "Flirting is mostly delivery. Same words, different energy."],
    [4, 'Anywhere', "Disagree with her playfully.", "\"No way, pineapple on pizza is a crime.\"", "Gentle friction is more engaging than agreeing with everything."],
    [4, 'Anywhere', "Tell her what you like about her personality.", "\"I like that you say what you think.\"", "Compliment who she is, not how she looks. It lands deeper."],

    // ===== Level 5 · Closing =====
    [5, 'Anywhere', "Ask for her number.", "\"I'm enjoying this. Let's continue over a drink, what's your number?\"", "Only after a real conversation. If she hesitates, offer yours instead and leave it with her."],
    [5, 'Café', "Invite her to join you right now.", "\"I'm about to grab another coffee. Join me for ten minutes?\"", "An instant date is the best test. Small, specific, easy to say yes to."],
    [5, 'Anywhere', "Get a rejection on purpose.", "Make an ask bold enough that she might say no.", "Rejection is the rep that builds the muscle. Collect one today, then smile about it."],
    [5, 'Anywhere', "Ask her out with a specific plan.", "\"There's a great sunset spot in Uluwatu. Come with me Friday?\"", "Clear plan, clear day. Vague invites get vague answers."],
    [5, 'Anywhere', "Text her within 24 hours.", "\"Hey, it's Simon from the café. Still thinking about your terrible coffee take.\"", "Reference something from your chat. Short, light, then propose a plan."],
    [5, 'Anywhere', "Ask two women for their number today.", "Two real conversations, two asks.", "The outcome isn't the point. Asking is."],
    [5, 'Street', "Turn a street approach into an instant coffee.", "\"I'm grabbing a coffee right there. Come with me for ten minutes?\"", "Bold, but easy to say yes to when the chat is going well."],
    [5, 'Anywhere', "Handle a no with a smile.", "\"No worries at all, have a great day.\"", "How you take a no says everything about your confidence."],
    [5, 'Anywhere', "Suggest swapping Instagrams.", "\"You should see the sets I play. What's your Insta?\"", "A natural, low-pressure way to stay connected."],
    [5, 'Coworking', "Ask her out properly.", "\"I'd like to take you out this week. Are you free Friday?\"", "Direct and respectful. Then let her answer without filling the silence."],
    [5, 'Anywhere', "Go on a date or plan one.", "Confirm a date with someone you met this month.", "Keep momentum. A number without a plan fades fast."],

    // ===== Level 6 · Freedom =====
    [6, 'Street', "Approach a woman walking with a friend.", "\"Hi both, quick one: I had to say hello to your friend.\"", "Include the friend, be friendly to both. Confidence shows in how relaxed you are."],
    [6, 'Night', "Approach a group at a bar or event.", "\"You all look like the most fun table here. What's the occasion?\"", "Open the group first, then gradually focus on the one you're interested in."],
    [6, 'Anywhere', "Do three approaches back to back.", "Three women, three hellos, inside one hour.", "Momentum beats hesitation. Don't overthink between them."],
    [6, 'Night', "Talk to a woman on the dance floor or at a gig.", "\"Okay, you've got better moves than the DJ.\"", "Match the energy of the place. Fun first, conversation later."],
    [6, 'Anywhere', "Approach with zero goal.", "Talk to her purely to enjoy it. Don't ask for anything.", "Outcome independence is the end game: you're there to connect, not to get."],
    [6, 'Anywhere', "Approach somewhere unusual.", "Supermarket, beach, airport, bookstore.", "Freedom means any place is the right place."],
    [6, 'Anywhere', "Five approaches in one day.", "Five women, any setting, any opener.", "Your daily five, all real approaches. Notice how light it feels now."],
    [6, 'Night', "Invite her to join you and your friends.", "\"We're heading to the next spot. Come with us?\"", "Social proof and fun beat a one-on-one interview."],
    [6, 'Anywhere', "Go for the kiss on a date, if it's mutual.", "Read the moment. Slow down, close the distance, check her response.", "Only when the signals are clearly there. Respect any hesitation completely."],
    [6, 'Anywhere', "Teach a friend what you've learned.", "Wingman a friend through his first approach.", "Explaining it locks it in for you."],
    [6, 'Anywhere', "Approach in your second language.", "Open a conversation in French with someone who speaks it.", "New context, same skills. It proves it's you, not the setting."],
    [6, 'Anywhere', "Reflect on your six months.", "Write down your three biggest wins and one fear that's gone.", "You built this, one rep at a time."]
  ];
  return M.map((r, i) => ({ id: i, lvl: r[0], where: r[1], title: r[2], say: r[3], tip: r[4] }));
})();
