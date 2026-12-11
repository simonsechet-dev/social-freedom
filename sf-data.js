window.SF = (function () {
  const CATS = [
    { fr: "Connexion humaine", en: "Human Connection" },
    { fr: "Appréciation sincère", en: "Genuine Appreciation" },
    { fr: "Curiosité & conversation", en: "Curiosity & Conversation" },
    { fr: "Courage & authenticité", en: "Courage & Authenticity" },
    { fr: "État d'esprit & réflexion", en: "Mindset & Reflection" }
  ];
  const LEVELS = [
    { fr: "Facile", en: "Easy" },
    { fr: "Léger inconfort", en: "Comfortable challenge" },
    { fr: "Étirement", en: "Stretch" },
    { fr: "Courage", en: "Courage" },
    { fr: "Liberté authentique", en: "Authentic freedom" }
  ];
  const ENVS = [
    ["gym", "Salle de sport", "Gym"], ["class", "Cours collectifs", "Group classes"], ["cowork", "Coworking", "Coworking"],
    ["cafe", "Café", "Café"], ["resto", "Restaurant", "Restaurant"], ["padel", "Padel", "Padel"],
    ["dance", "Cours de danse", "Dance class"], ["studio", "Studio de musique", "Music studio"], ["culture", "Événements culturels", "Cultural events"],
    ["friends", "Entre amis", "With friends"], ["travel", "Voyages", "Travel"], ["work", "Travail", "Work"], ["public", "Espaces publics", "Public spaces"]
  ].map(e => ({ key: e[0], fr: e[1], en: e[2] }));

  const RESPECT_FR = "Seulement si l'échange est fluide et réciproque. Un « non » ou un manque d'intérêt se respecte immédiatement, sans insister.";
  const RESPECT_EN = "Only if the exchange is easy and mutual. A \"no\" or a lack of interest is respected immediately — no pushing.";
  const BUSY_FR = "Choisis une personne disponible : pas quelqu'un occupé, au casque ou visiblement dans sa bulle.";
  const BUSY_EN = "Pick someone who's available — not busy, wearing headphones or clearly in their own bubble.";

  const raw = [
    // 0 — Human connection
    [0, 1, "", "Salue chaleureusement une personne que tu croises chaque jour (barista, accueil, collègue), en la regardant dans les yeux.", "Warmly greet someone you see every day (barista, front desk, colleague), with eye contact."],
    [0, 1, "", "Souris et dis bonjour à trois personnes aujourd'hui. Aucune attente de réponse.", "Smile and say hello to three people today. No expectation of a reply."],
    [0, 1, "cafe", "Demande au barista comment se passe sa journée — et écoute vraiment la réponse.", "Ask the barista how their day is going — and actually listen to the answer."],
    [0, 2, "gym", "Entre deux séries, adresse un « bonne séance » à quelqu'un qui fait une pause.", "Between sets, say \"have a good session\" to someone taking a break.", 1],
    [0, 2, "cowork", "À la machine à café, demande à quelqu'un sur quoi il ou elle travaille aujourd'hui.", "At the coffee machine, ask someone what they're working on today.", 1],
    [0, 2, "", "Apprends le prénom d'une nouvelle personne et utilise-le une fois avant de partir.", "Learn a new person's name and use it once before you leave."],
    [0, 2, "padel", "Après le match, propose à tes adversaires de souffler deux minutes ensemble et parle du jeu.", "After the match, invite your opponents to take a breather together and talk about the game."],
    [0, 3, "", "Reprends une conversation commencée un autre jour : « La dernière fois tu m'avais parlé de… alors ? »", "Pick up a conversation from another day: \"Last time you told me about… how did it go?\""],
    [0, 3, "class", "Arrive cinq minutes en avance au cours et présente-toi à quelqu'un que tu ne connais pas.", "Arrive five minutes early to class and introduce yourself to someone new."],
    [0, 3, "friends", "Envoie un message à quelqu'un que tu n'as pas vu depuis longtemps, juste pour prendre des nouvelles.", "Message someone you haven't seen in a while, just to check in."],
    [0, 4, "dance", "Invite une personne que tu ne connais pas pour un morceau, et accueille sa réponse quelle qu'elle soit.", "Invite someone you don't know for one song, and welcome their answer, whatever it is.", 2],
    [0, 4, "culture", "Lors d'un événement, rejoins un petit groupe ouvert (corps tournés vers l'extérieur) et présente-toi.", "At an event, join a small open group (bodies turned outward) and introduce yourself."],
    [0, 4, "travel", "Demande une recommandation à un local, puis prolonge avec une question sur sa vie ici.", "Ask a local for a recommendation, then follow up with a question about their life here."],
    [0, 5, "", "Propose à une connaissance récente de se revoir pour une activité précise (padel, café, concert).", "Suggest meeting up again with a recent acquaintance for something specific (padel, coffee, a gig).", 2],
    // 1 — Appreciation
    [1, 1, "", "Remercie quelqu'un pour un petit service en précisant ce que cela t'a apporté.", "Thank someone for a small favour, naming what it actually did for you."],
    [1, 1, "resto", "Dis au service ce que tu as vraiment apprécié dans ton repas.", "Tell the staff what you genuinely enjoyed about your meal."],
    [1, 1, "work", "Remercie un collègue par écrit pour une aide précise reçue cette semaine.", "Thank a colleague in writing for one specific piece of help this week."],
    [1, 2, "gym", "Félicite quelqu'un pour sa régularité ou sa technique — jamais sur son physique.", "Compliment someone's consistency or technique — never their body."],
    [1, 2, "", "Fais un compliment sincère sur un choix (style, livre, playlist) plutôt que sur une caractéristique physique.", "Give a sincere compliment on a choice (style, book, playlist) rather than a physical trait."],
    [1, 2, "studio", "Dis à un musicien ou producteur ce qui t'a touché dans son son, précisément.", "Tell a musician or producer exactly what moved you in their sound."],
    [1, 2, "padel", "Salue à voix haute un beau point de ton adversaire pendant le match.", "Call out a great shot from your opponent, mid-match."],
    [1, 3, "friends", "Dis à un ami pourquoi tu apprécies sa compagnie — une raison concrète.", "Tell a friend why you enjoy their company — one concrete reason."],
    [1, 3, "class", "Après le cours, dis à l'instructeur ce que tu as aimé dans sa séance.", "After class, tell the instructor what you liked about the session."],
    [1, 3, "cowork", "Dis à quelqu'un du coworking que tu admires une de ses compétences, et demande comment il l'a développée.", "Tell someone at the coworking space you admire one of their skills, and ask how they built it.", 1],
    [1, 4, "public", "Fais un compliment sincère à un inconnu puis continue ta route, sans rien attendre en retour.", "Give a stranger a sincere compliment, then carry on — expecting nothing back.", 1],
    [1, 4, "friends", "Écris à un proche pour lui dire l'impact positif qu'il a eu sur toi.", "Write to someone close about the positive impact they've had on you."],
    [1, 5, "", "Exprime une appréciation qui te rend un peu vulnérable : « J'ai vraiment aimé parler avec toi l'autre jour. »", "Express an appreciation that makes you a bit vulnerable: \"I really enjoyed talking with you the other day.\""],
    // 2 — Curiosity
    [2, 1, "", "Pose une question ouverte (« comment… », « qu'est-ce qui… ») dans une conversation.", "Ask one open question (\"how…\", \"what made you…\") in a conversation."],
    [2, 1, "", "Dans une conversation, écoute sans interrompre jusqu'à ce que l'autre ait vraiment fini.", "In one conversation, listen without interrupting until the other person has truly finished."],
    [2, 2, "", "Pose une question de relance au lieu de ramener la conversation à toi.", "Ask a follow-up question instead of steering the conversation back to yourself."],
    [2, 2, "cowork", "Demande à quelqu'un ce qui le passionne dans son projet, au-delà de son métier.", "Ask someone what excites them about their project, beyond the job itself.", 1],
    [2, 2, "gym", "Demande à un habitué quel exercice il recommande, et pourquoi.", "Ask a regular which exercise they'd recommend, and why.", 1],
    [2, 2, "travel", "Demande à quelqu'un ce qu'il aime le plus dans sa ville.", "Ask someone what they love most about their city."],
    [2, 3, "", "Découvre une passion d'une personne et pose-lui trois questions de suite à ce sujet.", "Discover someone's passion and ask three questions in a row about it."],
    [2, 3, "studio", "Lance la conversation sur un intérêt commun : un artiste, un plug-in, une soirée.", "Start a conversation about a shared interest: an artist, a plug-in, a night out."],
    [2, 3, "culture", "Après un concert ou une expo, demande à ton voisin ce qu'il en a pensé.", "After a gig or exhibition, ask the person next to you what they thought."],
    [2, 3, "friends", "Dans un groupe, pose une question à la personne la plus silencieuse.", "In a group, ask the quietest person a question."],
    [2, 4, "", "Reformule ce que l'autre vient de dire (« Si je comprends bien… ») avant de donner ton avis.", "Reflect back what they just said (\"So if I get it…\") before giving your view."],
    [2, 4, "", "Accueille un silence de quelques secondes sans le combler par réflexe.", "Let a few seconds of silence exist without rushing to fill it."],
    [2, 5, "", "Quand le contexte s'y prête, pose une question qui dépasse le superficiel : « Qu'est-ce qui compte le plus pour toi en ce moment ? »", "When the moment fits, ask something beneath the surface: \"What matters most to you right now?\""],
    // 3 — Courage
    [3, 1, "", "Exprime une préférence simple au lieu de « comme tu veux » (lieu, film, horaire).", "State a simple preference instead of \"whatever you like\" (place, film, time)."],
    [3, 1, "friends", "Partage un morceau que tu aimes vraiment, sans t'excuser de tes goûts.", "Share a track you genuinely love, without apologising for your taste."],
    [3, 2, "", "Donne sincèrement ton opinion sur un sujet léger, même si elle diffère.", "Give your honest opinion on a light topic, even if it differs."],
    [3, 2, "work", "Prends la parole au moins une fois en réunion pour partager une idée.", "Speak up at least once in a meeting to share an idea."],
    [3, 2, "cowork", "Propose à quelques membres du coworking de déjeuner ensemble.", "Suggest lunch together to a few people at the coworking space."],
    [3, 3, "friends", "Partage une expérience personnelle un peu plus intime que d'habitude.", "Share a personal experience that's a little more open than usual."],
    [3, 3, "padel", "Propose d'organiser un match la semaine prochaine dans le groupe.", "Offer to organise next week's match for the group."],
    [3, 3, "", "Dis « je ne sais pas » ou « je ne connais pas » sans te justifier.", "Say \"I don't know\" or \"never heard of it\" without justifying yourself."],
    [3, 3, "dance", "Essaie un mouvement nouveau en cours, même si tu n'es pas sûr de le réussir.", "Try a new move in class, even if you're not sure you'll nail it."],
    [3, 4, "", "Exprime une émotion au moment où tu la ressens : « Ça me fait vraiment plaisir. »", "Name an emotion in the moment you feel it: \"This genuinely makes me happy.\""],
    [3, 4, "studio", "Fais écouter un morceau inachevé à quelqu'un et demande un retour honnête.", "Play an unfinished track to someone and ask for honest feedback."],
    [3, 4, "", "Exprime un désaccord respectueux au lieu d'acquiescer pour plaire.", "Voice a respectful disagreement instead of nodding along to please."],
    [3, 5, "", "Si l'échange est fluide et réciproque, exprime simplement ton intérêt pour une personne de ton âge — puis laisse-lui toute la place de répondre, ou non.", "If the exchange is easy and mutual, simply express your interest in someone your age — then leave them all the room to answer, or not.", 2],
    [3, 5, "culture", "Lance une initiative collective (sortie, soirée, session) et invite des personnes que tu connais peu.", "Launch a group plan (outing, party, session) and invite people you barely know."],
    // 4 — Mindset
    [4, 1, "", "Note une pensée limitante d'aujourd'hui mot pour mot. Puis réécris-la en commençant par « J'ai la pensée que… ».", "Write down one limiting thought from today, word for word. Then rewrite it starting with \"I'm having the thought that…\"."],
    [4, 1, "", "Avant d'entrer dans un lieu social, prends trois respirations lentes et observe ton corps.", "Before entering a social space, take three slow breaths and notice your body."],
    [4, 2, "", "Avant une interaction, écris ce que tu redoutes. Après, compare avec ce qui s'est réellement passé.", "Before an interaction, write what you fear. Afterwards, compare it with what actually happened."],
    [4, 2, "", "Observe une peur pendant 60 secondes sans chercher à la faire disparaître. Où est-elle dans ton corps ?", "Observe a fear for 60 seconds without trying to make it go away. Where is it in your body?"],
    [4, 2, "", "Identifie une action faite aujourd'hui en accord avec tes valeurs.", "Name one thing you did today that was aligned with your values."],
    [4, 3, "", "Repère un moment où tu as cherché l'approbation. Qu'est-ce que tu voulais vraiment ?", "Spot a moment you sought approval. What did you actually want?"],
    [4, 3, "", "Rappelle-toi une situation où tu n'as pas contrôlé le résultat — et où ça s'est bien passé quand même.", "Recall a time you didn't control the outcome — and it went fine anyway."],
    [4, 3, "", "Écris ce que tu dirais à un ami qui vit exactement ta peur actuelle.", "Write what you'd say to a friend living with exactly your current fear."],
    [4, 4, "", "Repère un projet que tu as peut-être utilisé cette semaine pour éviter une situation inconfortable.", "Spot one project you may have used this week to avoid an uncomfortable situation."],
    [4, 4, "", "Découpe une situation récente en trois colonnes : faits / interprétations / émotions.", "Split a recent situation into three columns: facts / interpretations / emotions."],
    [4, 5, "", "Décris une journée vécue sans aucune recherche de validation. Quelle action de cette journée peux-tu faire demain ?", "Describe a day lived with no validation-seeking at all. Which action from that day can you do tomorrow?"],
    [4, 5, "", "Après un refus ou un silence, écris trois explications possibles qui ne concernent pas ta valeur.", "After a rejection or silence, write three possible explanations that have nothing to do with your worth."]
  ];
  const CH = raw.map((r, i) => ({
    id: i, cat: r[0], lvl: r[1], env: r[2], fr: r[3], en: r[4],
    tipFr: r[5] === 1 ? BUSY_FR : r[5] === 2 ? RESPECT_FR : "",
    tipEn: r[5] === 1 ? BUSY_EN : r[5] === 2 ? RESPECT_EN : ""
  }));

  const PHASES = [
    { name: "Social Awakening", fr: ["Retrouver le plaisir des interactions", "Saluer, complimenter, être présent", "Réduire l'appréhension des petites conversations"], en: ["Rediscover the joy of everyday interactions", "Greet, appreciate, be present", "Ease the dread of small talk"] },
    { name: "Social Confidence", fr: ["Conversations plus longues", "Questions ouvertes et écoute", "Accepter les petits moments de gêne"], en: ["Longer conversations", "Open questions and listening", "Accept small awkward moments"] },
    { name: "Social Courage", fr: ["Prendre des initiatives", "Nouveaux environnements", "S'exprimer sans chercher l'approbation"], en: ["Take initiative", "New environments", "Speak without seeking approval"] },
    { name: "Authentic Connection", fr: ["Approfondir les relations", "Partager ses passions et émotions", "Oser la vulnérabilité"], en: ["Deepen relationships", "Share passions and emotions", "Practise vulnerability"] },
    { name: "Emotional Freedom", fr: ["Accepter l'incertitude", "Exprimer sincèrement son intérêt", "Un refus n'est pas un verdict sur ta valeur"], en: ["Accept uncertainty", "Express interest sincerely", "A no is not a verdict on your worth"] },
    { name: "Social Freedom", fr: ["Intégrer naturellement", "Confiance indépendante du résultat", "Équilibre discipline et spontanéité"], en: ["Integrate naturally", "Confidence independent of outcomes", "Balance discipline and spontaneity"] }
  ];

  const INTENT = [
    ["Sois curieux, pas impressionnant.", "Be curious, not impressive."],
    ["Le courage d'abord. La confiance suivra.", "Courage first. Confidence follows."],
    ["Tu n'as pas besoin d'être prêt pour être présent.", "You don't need to be ready to be present."],
    ["Une conversation n'est pas un examen.", "A conversation is not an exam."],
    ["Offre ton attention, pas une performance.", "Offer your attention, not a performance."],
    ["L'inconfort est le prix d'entrée de la liberté.", "Discomfort is the entry fee for freedom."],
    ["Tu contrôles le geste, pas la réponse.", "You control the gesture, not the response."],
    ["Moins penser, plus vivre.", "Think less. Live more."],
    ["Être vrai vaut mieux qu'être validé.", "Being real beats being validated."],
    ["Chaque bonjour est une petite porte.", "Every hello is a small door."],
    ["Écoute comme si c'était la chose la plus intéressante de ta journée.", "Listen as if it's the most interesting thing in your day."],
    ["La peur peut venir avec toi. Elle ne conduit pas.", "Fear can come along. It doesn't get to drive."],
    ["Un non est une information, pas un jugement.", "A no is information, not a judgment."],
    ["Joue pour la connexion, pas pour le score.", "Play for connection, not the score."],
    ["Le repos fait partie du chemin.", "Rest is part of the path."],
    ["Dis-le simplement. Laisse-le être.", "Say it simply. Let it be."]
  ];

  const BADGES = [
    { key: "first", fr: "First Step", en: "First Step", dfr: "Premier défi tenté", den: "First challenge attempted" },
    { key: "curious", fr: "The Curious Mind", en: "The Curious Mind", dfr: "5 défis de curiosité", den: "5 curiosity challenges" },
    { key: "voice", fr: "Authentic Voice", en: "Authentic Voice", dfr: "5 défis de courage", den: "5 courage challenges" },
    { key: "explorer", fr: "Social Explorer", en: "Social Explorer", dfr: "Défis dans 4 environnements", den: "Challenges in 4 environments" },
    { key: "listener", fr: "The Good Listener", en: "The Good Listener", dfr: "15 défis de curiosité", den: "15 curiosity challenges" },
    { key: "courage", fr: "Courage Over Comfort", en: "Courage Over Comfort", dfr: "3 défis tentés malgré 7/10 d'appréhension", den: "3 attempts despite 7/10 apprehension" },
    { key: "letgo", fr: "Letting Go", en: "Letting Go", dfr: "10 réflexions d'état d'esprit", den: "10 mindset reflections" },
    { key: "connection", fr: "Genuine Connection", en: "Genuine Connection", dfr: "20 défis de connexion ou d'appréciation", den: "20 connection or appreciation challenges" },
    { key: "emotional", fr: "Emotional Freedom", en: "Emotional Freedom", dfr: "Atteindre la phase 5", den: "Reach phase 5" },
    { key: "freedom", fr: "Social Freedom", en: "Social Freedom", dfr: "Jour 180", den: "Day 180" }
  ];

  const UNCOMF = [
    ["Aborder un inconnu", "Approaching a stranger"], ["Prendre la parole en groupe", "Speaking up in a group"],
    ["Exprimer mon intérêt pour quelqu'un", "Expressing interest in someone"], ["Les silences", "Silences"],
    ["Donner mon avis", "Sharing my opinion"], ["Soirées où je ne connais personne", "Events where I know no one"],
    ["Recevoir un refus", "Getting a no"], ["Parler de moi", "Talking about myself"], ["Exprimer mes émotions", "Expressing emotions"]
  ];
  const GOALS = [
    ["Confiance durable", "Lasting confidence"], ["Moins de peur du jugement", "Less fear of judgment"], ["Accepter le rejet", "Accept rejection"],
    ["Parler aux inconnus", "Talk to strangers"], ["Compliments sincères", "Sincere compliments"], ["Écoute active", "Active listening"],
    ["Amitiés authentiques", "Authentic friendships"], ["Vulnérabilité", "Vulnerability"], ["Spontanéité", "Spontaneity"],
    ["Moins de besoin de validation", "Less need for validation"], ["Exprimer mon intérêt avec respect", "Express interest respectfully"], ["Équilibre projets / relations", "Balance projects / relationships"]
  ];
  const VALUES = [["Liberté", "Freedom"], ["Bonheur", "Happiness"], ["Connexion", "Connection"], ["Authenticité", "Authenticity"], ["Passion", "Passion"], ["Spontanéité", "Spontaneity"], ["Aventure", "Adventure"], ["Indépendance", "Independence"], ["Santé", "Health"]];

  const COACH = [
    { fr: "Je manque de confiance", en: "I lack confidence",
      pfr: "Attendre de se sentir confiant avant d'agir, c'est souvent attendre longtemps. La confiance vient en général après l'action, pas avant.", pen: "Waiting to feel confident before acting usually means waiting a long time. Confidence tends to follow action, not precede it.",
      rfr: "Tu n'as pas besoin de te sentir confiant. Tu as besoin d'un geste assez petit pour le faire avec ce que tu ressens maintenant.", ren: "You don't need to feel confident. You need a gesture small enough to do with how you feel right now.",
      afr: "Choisis le défi le plus facile d'aujourd'hui et fais-le dans l'heure.", aen: "Pick today's easiest challenge and do it within the hour." },
    { fr: "Je ressens de l'appréhension", en: "I feel apprehensive",
      pfr: "L'appréhension n'est pas un signal d'arrêt. C'est un signal que quelque chose compte pour toi.", pen: "Apprehension isn't a stop sign. It's a sign that something matters to you.",
      rfr: "Laisse la peur être là. Note-la de 0 à 10, puis agis avec elle plutôt que contre elle.", ren: "Let the fear be there. Rate it 0–10, then act with it rather than against it.",
      afr: "Fais trois respirations lentes, puis lance une première phrase simple : « Salut, je peux te poser une question ? »", aen: "Take three slow breaths, then open with something simple: \"Hi — can I ask you something?\"" },
    { fr: "Je viens de vivre un rejet", en: "I just got rejected",
      pfr: "Un refus dit quelque chose du moment, du contexte ou des besoins de l'autre. Il ne dit presque rien de ta valeur.", pen: "A no tells you about the moment, the context or the other person's needs. It says almost nothing about your worth.",
      rfr: "Tu as fait la partie qui t'appartenait : oser. La réponse ne t'a jamais appartenu.", ren: "You did the part that was yours: you dared. The answer was never yours to control.",
      afr: "Écris ce que tu as eu le courage de faire. Puis fais quelque chose qui te ressource aujourd'hui.", aen: "Write down what you had the courage to do. Then do something that recharges you today." },
    { fr: "J'ai peur du regard des autres", en: "I fear what others think",
      pfr: "Les gens remarquent généralement beaucoup moins nos maladresses que nous le croyons — ils sont occupés par leur propre regard sur eux-mêmes.", pen: "People generally notice our awkward moments far less than we think — they're busy with their own self-image.",
      rfr: "Tu ne peux pas contrôler ce que les autres pensent. Tu peux choisir d'agir selon tes valeurs quand même.", ren: "You can't control what others think. You can choose to act on your values anyway.",
      afr: "Fais une petite chose visible aujourd'hui : donner ton avis, poser une question en groupe.", aen: "Do one small visible thing today: share an opinion, ask a question in a group." },
    { fr: "Je ne sais pas comment engager", en: "I don't know how to start",
      pfr: "Tu n'as pas besoin d'une phrase brillante. La plupart des conversations commencent par quelque chose de banal.", pen: "You don't need a brilliant line. Most conversations start with something ordinary.",
      rfr: "Commente le contexte partagé (le lieu, l'activité, la musique), puis pose une question ouverte.", ren: "Comment on the shared context (the place, the activity, the music), then ask an open question.",
      afr: "Prépare une seule phrase liée à ton environnement de demain. Une seule.", aen: "Prepare one single line tied to tomorrow's environment. Just one." },
    { fr: "Je me sens isolé", en: "I feel isolated",
      pfr: "Le sentiment d'isolement pousse souvent à se replier encore plus. C'est compréhensible, et c'est aussi ce qui l'entretient.", pen: "Feeling isolated often pulls us to withdraw further. It's understandable — and it's also what keeps it going.",
      rfr: "Une petite connexion compte. Pas besoin d'une grande soirée : un message, un café, un bonjour.", ren: "Small connection counts. No big night out needed: a message, a coffee, a hello.",
      afr: "Envoie un message à une personne avec qui tu te sens bien. Maintenant.", aen: "Send a message to someone you feel good with. Now." },
    { fr: "Je réfléchis trop", en: "I'm overthinking",
      pfr: "Réfléchir davantage ne te donnera pas la certitude que tu cherches. Elle n'existe pas avant l'action.", pen: "More thinking won't give you the certainty you're after. It doesn't exist before action.",
      rfr: "Remarque la pensée : « Je suis en train d'analyser. » Puis reviens à ce que tu vois, entends, ressens.", ren: "Notice it: \"I'm analysing again.\" Then return to what you see, hear and feel.",
      afr: "Règle de 5 secondes : la prochaine fois que tu hésites, compte 5-4-3-2-1 et fais le premier geste.", aen: "Five-second rule: next time you hesitate, count 5-4-3-2-1 and make the first move." },
    { fr: "Je cherche trop la validation", en: "I'm seeking validation",
      pfr: "Vouloir être apprécié est humain. Le problème commence quand ça décide à ta place de ce que tu dis.", pen: "Wanting to be liked is human. The trouble starts when it decides what you say for you.",
      rfr: "Demande-toi : « Est-ce que je dis ça parce que c'est vrai, ou pour obtenir une réaction ? »", ren: "Ask yourself: \"Am I saying this because it's true, or to get a reaction?\"",
      afr: "Dans ta prochaine conversation, partage une opinion sincère sans vérifier la réaction de l'autre.", aen: "In your next conversation, share one honest opinion without checking for the reaction." },
    { fr: "Je me réfugie dans mes projets", en: "I'm hiding in my projects",
      pfr: "Tes projets sont précieux. Mais s'ils occupent systématiquement les moments où tu pourrais voir du monde, ça mérite d'être regardé honnêtement.", pen: "Your projects matter. But if they always fill the moments you could be with people, that deserves an honest look.",
      rfr: "Productivité et connexion ne s'opposent pas. Planifie l'une comme tu planifies l'autre.", ren: "Productivity and connection aren't opposites. Schedule one the way you schedule the other.",
      afr: "Bloque un créneau social cette semaine dans ton agenda, comme un rendez-vous de travail.", aen: "Block one social slot in your calendar this week, like a work meeting." },
    { fr: "Je veux une relation authentique", en: "I want an authentic relationship",
      pfr: "L'authenticité demande d'accepter d'être vu tel que tu es — y compris par des personnes qui ne seront pas intéressées.", pen: "Authenticity means accepting to be seen as you are — including by people who won't be interested.",
      rfr: "La bonne question n'est pas « est-ce que je lui plais ? » mais « est-ce qu'on est compatibles ? ».", ren: "The real question isn't \"do they like me?\" but \"are we compatible?\".",
      afr: "Partage une chose vraie sur toi (une passion, un doute) avec quelqu'un que tu apprécies.", aen: "Share one true thing about you (a passion, a doubt) with someone you like." }
  ];

  const LESSONS = [
    { tag: "e", min: 4, ref: "Leary, M. R. & Baumeister, R. F. (2000). The nature and function of self-esteem: Sociometer theory. Advances in Experimental Social Psychology, 32. — Antony, M. M. & Swinson, R. P., The Shyness and Social Anxiety Workbook.",
      fr: { t: "La peur du rejet", sum: "Pourquoi un refus fait si mal — et pourquoi il ne dit pas ce que tu crois.", ex: "La recherche en psychologie sociale suggère que notre sensibilité au rejet fonctionne comme une alarme : elle surveille notre place dans le groupe. Cette alarme est utile, mais elle est souvent réglée trop fort. Elle réagit à un regard ailleurs ou à une réponse courte comme à une vraie menace.", eg: "Tu proposes un café à quelqu'un du coworking. Il répond « peut-être une autre fois ». Ton esprit traduit : « Je ne l'intéresse pas. » Les faits : il a dit peut-être, et tu ne connais pas son agenda.", exo: "Cette semaine, collectionne trois « non » ou « peut-être » sur des demandes minuscules (un conseil, une direction, une place). Note à chaque fois ton appréhension avant et après.", q: "Qu'est-ce qu'un refus dirait réellement de toi — et qu'est-ce qu'il ne dirait pas ?" },
      en: { t: "Fear of rejection", sum: "Why a no hurts so much — and why it doesn't mean what you think.", ex: "Social psychology research suggests rejection sensitivity works like an alarm monitoring our place in the group. Useful, but often set too loud: it reacts to a glance away or a short reply as if it were a real threat.", eg: "You suggest a coffee to someone at the coworking space. They say \"maybe another time.\" Your mind translates: \"They're not interested in me.\" The facts: they said maybe, and you don't know their schedule.", exo: "This week, collect three \"no\"s or \"maybe\"s on tiny requests (advice, directions, a seat). Each time, rate your apprehension before and after.", q: "What would a rejection actually say about you — and what wouldn't it say?" } },
    { tag: "e", min: 3, ref: "Gilovich, T., Medvec, V. H. & Savitsky, K. (2000). The spotlight effect in social judgment. Journal of Personality and Social Psychology, 78(2), 211–222.",
      fr: { t: "Le regard des autres", sum: "L'effet projecteur : on se croit bien plus observé qu'on ne l'est.", ex: "Dans une expérience connue, des étudiants portant un t-shirt embarrassant ont nettement surestimé le nombre de personnes qui l'avaient remarqué. C'est l'« effet projecteur » : chacun est surtout occupé par lui-même.", eg: "Tu bafouilles en te présentant au cours de danse. Tu y repenses toute la soirée. Les autres l'ont très probablement oublié en quelques secondes.", exo: "Fais volontairement une micro-maladresse sans conséquence (demander de répéter, admettre que tu ne connais pas un artiste). Observe ce qui se passe vraiment.", q: "Si personne ne regardait, qu'est-ce que tu ferais différemment aujourd'hui ?" },
      en: { t: "What others think", sum: "The spotlight effect: we think we're watched far more than we are.", ex: "In a well-known study, students wearing an embarrassing t-shirt clearly overestimated how many people noticed it. That's the spotlight effect: everyone is mostly busy with themselves.", eg: "You stumble over your words introducing yourself at dance class. You replay it all evening. Others most likely forgot within seconds.", exo: "Deliberately make a harmless micro-slip (ask someone to repeat, admit you don't know an artist). Notice what actually happens.", q: "If nobody were watching, what would you do differently today?" } },
    { tag: "e", min: 4, ref: "Antony, M. M. & Swinson, R. P., The Shyness and Social Anxiety Workbook (New Harbinger). Exposure-based CBT is among the most studied approaches for social anxiety.",
      fr: { t: "L'exposition graduelle", sum: "Pourquoi les petits pas répétés changent plus que les grands sauts.", ex: "L'exposition graduelle est une méthode des TCC bien étudiée : on affronte des situations redoutées par ordre de difficulté croissante, assez longtemps et assez souvent pour que l'anxiété diminue et que les prédictions catastrophiques soient démenties.", eg: "Plutôt que « parler à un inconnu en soirée » d'emblée : saluer le barista, puis lui poser une question, puis engager la conversation au padel, puis rejoindre un groupe en soirée.", exo: "Construis ton échelle : 6 situations sociales, de 2/10 à 9/10 d'appréhension. Commence par la deuxième marche cette semaine.", q: "Quelle est la marche suivante — pas la plus haute, juste la suivante ?" },
      en: { t: "Gradual exposure", sum: "Why small repeated steps change more than giant leaps.", ex: "Gradual exposure is a well-studied CBT method: you face feared situations in increasing order of difficulty, long and often enough for anxiety to drop and catastrophic predictions to be disproved.", eg: "Instead of \"talk to a stranger at a party\" straight away: greet the barista, then ask them a question, then chat at padel, then join a group at a party.", exo: "Build your ladder: 6 social situations from 2/10 to 9/10 apprehension. Start with the second rung this week.", q: "What's the next rung — not the highest, just the next one?" } },
    { tag: "e", min: 3, ref: "Harris, R., The Confidence Gap (2011). Acceptance and Commitment Therapy (ACT) — Hayes, Strosahl & Wilson — has a substantial research base.",
      fr: { t: "Agir avant d'être confiant", sum: "Les actions de la confiance d'abord, le sentiment de confiance ensuite.", ex: "Russ Harris, à partir de l'ACT, distingue les « actions de la confiance » (ce que tu fais) du « sentiment de confiance » (ce que tu ressens). On attend souvent le sentiment pour agir. Or c'est l'inverse qui tend à fonctionner.", eg: "Tu attends de « te sentir prêt » pour proposer une session studio à un autre producteur. Trois mois plus tard, tu attends encore.", exo: "Choisis une valeur (connexion, aventure…). Fais une action alignée aujourd'hui, en laissant la peur présente, sans attendre qu'elle parte.", q: "Quelle action ferais-tu si la peur n'avait pas le droit de vote ?" },
      en: { t: "Act before you feel confident", sum: "Actions of confidence first, feelings of confidence later.", ex: "Drawing on ACT, Russ Harris separates the \"actions of confidence\" (what you do) from the \"feelings of confidence\" (what you feel). We often wait for the feeling before acting. The reverse tends to work.", eg: "You're waiting to \"feel ready\" before suggesting a studio session with another producer. Three months later, you're still waiting.", exo: "Pick one value (connection, adventure…). Take one aligned action today, letting the fear stay, without waiting for it to leave.", q: "What would you do if fear didn't get a vote?" } },
    { tag: "s", min: 4, ref: "Brown, B., Daring Greatly (2012).",
      fr: { t: "La vulnérabilité", sum: "Se montrer sans garantie de résultat.", ex: "Brené Brown décrit la vulnérabilité comme le fait de s'exposer à l'incertitude, au risque et à l'exposition émotionnelle. Elle la présente non comme une faiblesse mais comme le point de départ de la connexion, du courage et de la créativité.", eg: "Dire à un ami « j'ai traversé une période compliquée » plutôt que « tout va bien ». Souvent, l'autre s'ouvre à son tour.", exo: "Partage une chose vraie et un peu inconfortable avec une personne de confiance. Une phrase suffit.", q: "Qu'est-ce que tu caches par peur de paraître moins intéressant ?" },
      en: { t: "Vulnerability", sum: "Showing up without a guaranteed outcome.", ex: "Brené Brown describes vulnerability as exposing yourself to uncertainty, risk and emotional exposure — not as weakness but as the birthplace of connection, courage and creativity.", eg: "Telling a friend \"I've been through a rough patch\" rather than \"all good\". Often they open up in return.", exo: "Share one true, slightly uncomfortable thing with someone you trust. One sentence is enough.", q: "What do you hide for fear of seeming less interesting?" } },
    { tag: "s", min: 3, ref: "Carnegie, D., How to Win Friends and Influence People (1936). — Rogers, C. R. & Farson, R. E. (1957), Active Listening.",
      fr: { t: "L'écoute active", sum: "Être intéressé plutôt qu'intéressant.", ex: "Carnegie insistait sur l'intérêt sincère pour les autres et l'encouragement à parler d'eux. Carl Rogers a décrit l'écoute active : entendre le sens et l'émotion derrière les mots, et le refléter.", eg: "Quelqu'un te dit qu'il prépare un marathon. Au lieu de parler de ton dernier match de padel : « Qu'est-ce qui t'a donné envie de te lancer ? »", exo: "Dans ta prochaine conversation, pose deux questions de relance d'affilée avant de parler de toi.", q: "Quand t'es-tu senti vraiment écouté pour la dernière fois ? Qu'a fait l'autre ?" },
      en: { t: "Active listening", sum: "Be interested rather than interesting.", ex: "Carnegie stressed sincere interest in others and encouraging them to talk about themselves. Carl Rogers described active listening: hearing the meaning and emotion behind the words, and reflecting it back.", eg: "Someone tells you they're training for a marathon. Instead of talking about your last padel match: \"What made you want to do it?\"", exo: "In your next conversation, ask two follow-up questions in a row before talking about yourself.", q: "When did you last feel truly heard? What did the other person do?" } },
    { tag: "e", min: 3, ref: "Boothby, E. J., Cooney, G., Sandstrom, G. M. & Clark, M. S. (2018). The liking gap in conversations. Psychological Science, 29(11). — Epley, N. & Schroeder, J. (2014). Mistakenly seeking solitude. JEP: General, 143(5).",
      fr: { t: "On plaît plus qu'on ne croit", sum: "Le « liking gap » et le plaisir sous-estimé de parler aux inconnus.", ex: "Des études montrent qu'après une conversation, les gens sous-estiment systématiquement à quel point l'autre les a appréciés. D'autres travaux montrent qu'on sous-estime aussi le plaisir que procure une conversation avec un inconnu.", eg: "Tu sors d'un échange au coworking en pensant « j'ai été ennuyeux ». L'autre, de son côté, a trouvé ça agréable.", exo: "Après trois conversations cette semaine, note ce que tu crois que l'autre a pensé de toi. Puis note ce que tu en as pensé, toi, de lui.", q: "Et si tu partais du principe que tu as été apprécié ?" },
      en: { t: "You're liked more than you think", sum: "The liking gap, and the underrated joy of talking to strangers.", ex: "Studies show that after a conversation, people consistently underestimate how much the other person liked them. Other research shows we also underestimate how pleasant talking to a stranger will be.", eg: "You leave a chat at the coworking space thinking \"I was boring.\" The other person found it pleasant.", exo: "After three conversations this week, note what you think they thought of you. Then note what you thought of them.", q: "What if you assumed you were liked?" } },
    { tag: "s", min: 5, ref: "Manson, M., Models: Attract Women Through Honesty (2011).",
      fr: { t: "Honnêteté et validation", sum: "Vivre, agir et communiquer honnêtement plutôt que chercher l'approbation.", ex: "Mark Manson propose de remplacer les techniques par l'honnêteté : vivre selon ses valeurs, agir malgré la peur, exprimer clairement ses intentions. L'idée centrale : se montrer tel qu'on est permet de trouver des personnes compatibles — et accepter que d'autres ne le soient pas.", eg: "Plutôt que d'adapter tes goûts musicaux à ceux de la personne en face, tu parles avec passion de la musique électronique que tu produis. Certains accrochent, d'autres non. C'est le tri naturel.", exo: "Repère aujourd'hui un moment où tu modifies ce que tu dis pour plaire. La prochaine fois, dis la version vraie.", q: "Qui serais-tu dans tes conversations si l'approbation n'était plus le but ?" },
      en: { t: "Honesty over validation", sum: "Live, act and communicate honestly instead of chasing approval.", ex: "Mark Manson proposes replacing techniques with honesty: live by your values, act despite fear, express your intentions clearly. The core idea: showing who you are helps you find compatible people — and accept that some won't be.", eg: "Instead of bending your music taste to match the person in front of you, you talk with passion about the electronic music you produce. Some connect, some don't. That's natural sorting.", exo: "Today, spot one moment you adjust what you say to please. Next time, say the true version.", q: "Who would you be in conversation if approval were no longer the goal?" } }
  ];

  const STR = {
    fr: {
      brand: "SOCIAL FREEDOM", tag1: "Moins de peur.", tag2: "Plus de connexion.", tag3: "Plus de vie.",
      welcomeBody: "Un compagnon quotidien pour gagner en courage, en authenticité et en liberté face au regard des autres. Cinq petits défis par jour, à ton rythme.",
      notTherapy: "Inspiré des TCC, de l'ACT et de la littérature de développement personnel. Ne remplace pas un psychologue.",
      next: "Continuer", back: "Retour", begin: "Commencer", startJourney: "Commencer le jour 1", low: "Très faible", high: "Très élevée",
      obT: ["", "Ta confiance sociale aujourd'hui ?", "Qu'est-ce qui te met mal à l'aise ?", "Tes objectifs principaux", "Où passes-tu tes journées ?", "Tes valeurs", "Ton rythme", "Tes rappels", "Jour 1."],
      obS: ["", "Pas de bonne réponse. C'est un point de départ, pas une note.", "Choisis-en autant que tu veux.", "Ce qui compte le plus pour toi dans les six prochains mois.", "Les défis seront adaptés à ces lieux.", "Les défis te ramèneront vers elles.", "Tu pourras tout changer plus tard.", "Facultatifs, et jamais culpabilisants.", "Ton programme est prêt."],
      perDayLabel: "Défis par jour", startDiff: "Difficulté de départ",
      remNames: ["Intention du matin", "Défis du jour", "Réflexion du soir", "Bilan hebdomadaire"],
      remNote: "Sur iPhone, les notifications nécessitent l'installation sur l'écran d'accueil (iOS 16.4+) et un service d'envoi. Cette version enregistre tes préférences ; l'envoi réel viendra avec la version installable.",
      sumReady: ["défis par jour", "environnements", "Niveau de départ :"],
      dayWord: "Jour", phaseWord: "Phase", greet: ["Bonjour.", "Bon après-midi.", "Bonsoir."],
      intention: "Intention du jour", confQ: "Ta confiance sociale ce matin", confUnset: "Glisse pour noter",
      consolTitle: "On ralentit un peu ?", consolBody: "Plusieurs défis ont été difficiles d'affilée. C'est normal, et ce n'est pas un échec. Consolider, c'est aussi progresser.",
      consolRest: "Journée de repos", consolEasy: "Défis plus doux", dismiss: "Continuer ainsi",
      restTitle: "Le repos fait partie du progrès.", restBody: "Pas de défi aujourd'hui. Profite simplement du moment présent — et si une belle interaction arrive d'elle-même, laisse-la venir.", resume: "Reprendre les défis",
      challenges: "Défis du jour", start: "Commencer", replace: "Remplacer", easier: "Plus doux", edit: "Revoir",
      eveningJournal: "Journal", eveningSub: "Réflexion du soir", talkCoach: "Coach", talkCoachSub: "Démêler une situation", takeRest: "Prendre une journée de repos",
      stDone: "Fait", stTried: "Tenté", stSkipped: "Pas cette fois",
      close: "Fermer", beforeTitle: "Avant de commencer", apprNow: "Appréhension", fearQ: "Qu'est-ce que tu crains qu'il arrive ?", fearPh: "Ex. qu'il me trouve bizarre…", intentQ: "Ton intention", intentPh: "Ex. être curieux, pas parfait", imReady: "J'y vais", skipPrep: "Passer",
      doTitle: "Maintenant", doBody: "Tu n'as pas besoin de te sentir prêt. Fais le premier geste, puis laisse la suite se dérouler. Le résultat ne t'appartient pas — le courage, si.",
      didIt: "Je l'ai fait", couldnt: "Pas cette fois", easierVersion: "Version plus douce",
      afterTitle: "Comment c'était ?", triedQ: "As-tu essayé ?", triedOpts: ["Oui", "En partie", "Non"], feelQ: "Comment t'es-tu senti ?", feelings: ["Tendu", "Mitigé", "Neutre", "Bien", "Libre"],
      actualQ: "Appréhension réelle", expected: "Prévue", happenedQ: "Qu'est-ce qui s'est réellement passé ?", learnedQ: "Qu'as-tu appris ?", valuesQ: "As-tu respecté tes valeurs et les limites de l'autre ?", valuesOpts: ["Oui", "Pas sûr", "Non"],
      save: "Enregistrer", done: "Terminé", writeHere: "Écris ici…",
      msgYes: "Tu as agi malgré l'incertitude. C'est exactement ça, le progrès.", msgPartial: "Tu as fait un pas. Un pas partiel reste un pas réel.", msgNo: "Ne pas y aller aujourd'hui n'est pas un échec. Remarquer ce qui t'a retenu, c'est déjà avancer.",
      cmpLower: "Tu avais anticipé {a}/10. En réalité : {b}/10. Ton esprit surestime souvent le danger.", cmpHigher: "L'appréhension était bien réelle ({b}/10) — et tu l'as traversée.",
      lvlUp: "Tes défis « {c} » vont monter d'un cran.", lvlDown: "On ralentit un peu sur « {c} ». Consolider, c'est progresser.",
      journey: "Parcours", journeySub: "Tes actions et ressentis — jamais ta popularité.", daysPracticed: "Jours de pratique", tried: "Défis tentés", completed: "Défis réalisés", initiatives: "Initiatives",
      apprChart: "Appréhension", expectedL: "Prévue", actualL: "Réelle", confChart: "Confiance ressentie", feltTitle: "Ressentis (journal)", envTitle: "Où tu te sens le plus à l'aise", envEmpty: "Réalise des défis liés à un lieu pour voir apparaître cette carte.", badgesTitle: "Jalons", noScores: "Aucun score de popularité, d'apparence ou de séduction. Une journée manquée ne retire rien.", noData: "Pas encore de données sur cette période.",
      sliders: ["Connexion", "Authenticité", "Plaisir des interactions", "Accepter l'incertitude"],
      journal: "Journal", moodQ: "Comment te sens-tu aujourd'hui ?", moods: ["Lourd", "Fatigué", "Calme", "Ouvert", "Vivant"], feltToday: "Aujourd'hui, j'ai ressenti…",
      journalQs: ["Quelle interaction m'a apporté le plus de plaisir ?", "Qu'est-ce que j'ai osé faire ?", "Quelle peur ai-je ressentie ?", "Ai-je évité une situation par peur du jugement ?", "Ai-je cherché l'approbation de quelqu'un ?", "Ai-je été authentique ?", "Ai-je réellement écouté les autres ?", "Ai-je laissé de la place à la spontanéité ?", "Qu'ai-je appris aujourd'hui ?", "Quelle petite action pourrais-je essayer demain ?"],
      weekly: "Question de la semaine", weeklyQ: "Est-ce que mes projets enrichissent ma vie, ou est-ce que je les utilise parfois pour éviter des situations inconfortables ?",
      free: "Écriture libre", freePh: "Ce qui te traverse, sans filtre…", history: "Entrées précédentes", autosave: "Enregistré automatiquement sur cet appareil.", today: "Aujourd'hui",
      learn: "Apprendre", learnSub: "Leçons de 3 à 5 minutes. Chacune distingue la recherche de la littérature de développement personnel.", tagEvidence: "Recherche", tagSelf: "Dév. personnel", min: "min",
      explain: "L'idée", example: "Exemple", exercise: "Exercice", reflect: "Question", reference: "Référence", markRead: "Marquer comme lu", read: "Lu",
      coach: "My Social Coach", coachSub: "Pour démêler une situation : les faits, ce que ton esprit raconte, ce que tu contrôles.", coachPick: "De quoi veux-tu parler ?", coachPast: "Séances enregistrées",
      coachDisc: "Ce coach fonctionne hors ligne avec des réflexions guidées. Il ne remplace pas un professionnel. Si une difficulté dure ou pèse fortement sur ton quotidien, parles-en à une personne de confiance ou à un psychologue.",
      situations: "Situations", nextQ: "Suivant", skip: "Passer", intensity: "Intensité",
      coachQ: ["Que s'est-il passé, factuellement ? Comme une caméra l'aurait filmé.", "Et qu'est-ce que ton esprit en conclut ?", "Quelles émotions sont là ?", "Qu'est-ce que tu anticipes pour la suite ?", "Qu'est-ce qui dépend de toi ici ?", "Et qu'est-ce qui ne dépend pas de toi ?"],
      emotions: ["Anxiété", "Gêne", "Honte", "Tristesse", "Frustration", "Solitude", "Peur", "Excitation"],
      cFacts: "Les faits", cInterp: "L'histoire de ton esprit", cCtrl: "Je contrôle", cNctrl: "Je ne contrôle pas", cHonest: "Regard honnête", cReframe: "Autre angle", cAction: "Petite action", cSave: "Enregistrer la séance", cNew: "Nouvelle situation",
      cDiff: "Remarque l'écart entre ce qui s'est passé et ce que ton esprit en conclut. Le premier est un fait ; le second est une histoire possible parmi d'autres.",
      cPro: "Si ce sentiment revient souvent ou t'empêche de vivre normalement, en parler à une personne de confiance ou à un professionnel est un vrai acte de courage.",
      settings: "Réglages", language: "Langue", appearance: "Apparence", dark: "Sombre", light: "Clair", sage: "Sauge", blue: "Bleu profond",
      program: "Programme", difficulty: "Difficulté par catégorie", diffSub: "S'ajuste automatiquement selon tes retours. Tu peux aussi la régler.", repeatPhase: "Répéter la phase", nextPhase: "Phase suivante",
      envsLabel: "Environnements", reminders: "Rappels", data: "Données", export: "Exporter (JSON)", import: "Restaurer une sauvegarde", demo: "Charger des données d'exemple", deleteAll: "Supprimer toutes mes données", confirmDelete: "Confirmer la suppression", cancel: "Annuler",
      about: "À propos", aboutBody: "Tes données restent sur cet appareil. Social Freedom s'inspire des TCC, de l'ACT et d'ouvrages de développement personnel ; ce n'est pas un outil médical et ne remplace pas un psychologue.", storageNote: "Sur iOS, Safari peut effacer les données d'un site non installé après une longue inactivité. Installe l'app sur l'écran d'accueil et exporte régulièrement.",
      tabToday: "Aujourd'hui", tabJourney: "Parcours", tabJournal: "Journal", tabLearn: "Apprendre", tabCoach: "Coach",
      toastReplaced: "Défi remplacé", toastEasiest: "C'est déjà la version la plus douce", toastEasier: "Version plus douce", toastExported: "Sauvegarde exportée", toastImported: "Sauvegarde restaurée", toastBadFile: "Fichier non reconnu", toastDemo: "Données d'exemple chargées", toastDeleted: "Données supprimées", toastSaved: "Enregistré", toastPhase: "Programme ajusté"
    },
    en: {
      brand: "SOCIAL FREEDOM", tag1: "Less fear.", tag2: "More connection.", tag3: "More life.",
      welcomeBody: "A daily companion for courage, authenticity and freedom from other people's gaze. Five small challenges a day, at your own pace.",
      notTherapy: "Inspired by CBT, ACT and self-development literature. Not a substitute for a psychologist.",
      next: "Continue", back: "Back", begin: "Begin", startJourney: "Start day 1", low: "Very low", high: "Very high",
      obT: ["", "Your social confidence today?", "What makes you uncomfortable?", "Your main goals", "Where do you spend your days?", "Your values", "Your rhythm", "Your reminders", "Day 1."],
      obS: ["", "No right answer. A starting point, not a grade.", "Pick as many as you like.", "What matters most to you over the next six months.", "Challenges will fit these places.", "Challenges will keep pointing you back to them.", "You can change everything later.", "Optional, and never guilt-tripping.", "Your programme is ready."],
      perDayLabel: "Challenges per day", startDiff: "Starting difficulty",
      remNames: ["Morning intention", "Daily challenges", "Evening reflection", "Weekly review"],
      remNote: "On iPhone, notifications require installing to the Home Screen (iOS 16.4+) and a push service. This version saves your preferences; real delivery comes with the installable build.",
      sumReady: ["challenges per day", "environments", "Starting level:"],
      dayWord: "Day", phaseWord: "Phase", greet: ["Good morning.", "Good afternoon.", "Good evening."],
      intention: "Today's intention", confQ: "Your social confidence this morning", confUnset: "Slide to rate",
      consolTitle: "Slow down a little?", consolBody: "Several challenges in a row felt hard. That's normal, and it's not failure. Consolidating is progress too.",
      consolRest: "Rest day", consolEasy: "Gentler challenges", dismiss: "Keep going",
      restTitle: "Rest is part of progress.", restBody: "No challenges today. Just enjoy the present — and if a good interaction comes along on its own, let it.", resume: "Resume challenges",
      challenges: "Today's challenges", start: "Start", replace: "Replace", easier: "Gentler", edit: "Review",
      eveningJournal: "Journal", eveningSub: "Evening reflection", talkCoach: "Coach", talkCoachSub: "Untangle a situation", takeRest: "Take a rest day",
      stDone: "Done", stTried: "Attempted", stSkipped: "Not this time",
      close: "Close", beforeTitle: "Before you start", apprNow: "Apprehension", fearQ: "What are you afraid might happen?", fearPh: "e.g. they'll think I'm weird…", intentQ: "Your intention", intentPh: "e.g. be curious, not perfect", imReady: "I'm going", skipPrep: "Skip",
      doTitle: "Now", doBody: "You don't need to feel ready. Make the first move, then let it unfold. The outcome isn't yours — the courage is.",
      didIt: "I did it", couldnt: "Not this time", easierVersion: "Gentler version",
      afterTitle: "How was it?", triedQ: "Did you try?", triedOpts: ["Yes", "Partly", "No"], feelQ: "How did you feel?", feelings: ["Tense", "Mixed", "Neutral", "Good", "Free"],
      actualQ: "Actual apprehension", expected: "Expected", happenedQ: "What actually happened?", learnedQ: "What did you learn?", valuesQ: "Did you honour your values and the other person's limits?", valuesOpts: ["Yes", "Unsure", "No"],
      save: "Save", done: "Done", writeHere: "Write here…",
      msgYes: "You acted despite uncertainty. That's exactly what progress looks like.", msgPartial: "You took a step. A partial step is still a real one.", msgNo: "Not going today isn't failure. Noticing what held you back is already moving forward.",
      cmpLower: "You expected {a}/10. Reality: {b}/10. Your mind often overestimates the danger.", cmpHigher: "The apprehension was real ({b}/10) — and you moved through it.",
      lvlUp: "Your \"{c}\" challenges will step up a notch.", lvlDown: "We'll ease off on \"{c}\" for a bit. Consolidating is progress.",
      journey: "Journey", journeySub: "Your actions and feelings — never your popularity.", daysPracticed: "Days practised", tried: "Attempted", completed: "Completed", initiatives: "Initiatives",
      apprChart: "Apprehension", expectedL: "Expected", actualL: "Actual", confChart: "Felt confidence", feltTitle: "Feelings (journal)", envTitle: "Where you feel most at ease", envEmpty: "Complete place-based challenges to see this card.", badgesTitle: "Milestones", noScores: "No popularity, looks or dating scores. A missed day takes nothing away.", noData: "No data for this period yet.",
      sliders: ["Connection", "Authenticity", "Enjoying interactions", "Accepting uncertainty"],
      journal: "Journal", moodQ: "How do you feel today?", moods: ["Heavy", "Tired", "Calm", "Open", "Alive"], feltToday: "Today, I felt…",
      journalQs: ["Which interaction brought me the most joy?", "What did I dare to do?", "What fear did I feel?", "Did I avoid a situation for fear of judgment?", "Did I seek someone's approval?", "Was I authentic?", "Did I truly listen to others?", "Did I leave room for spontaneity?", "What did I learn today?", "What small action could I try tomorrow?"],
      weekly: "Question of the week", weeklyQ: "Do my projects enrich my life, or do I sometimes use them to avoid uncomfortable situations?",
      free: "Free writing", freePh: "Whatever's on your mind, unfiltered…", history: "Previous entries", autosave: "Saved automatically on this device.", today: "Today",
      learn: "Learn", learnSub: "3–5 minute lessons. Each one separates research from self-development literature.", tagEvidence: "Research", tagSelf: "Self-development", min: "min",
      explain: "The idea", example: "Example", exercise: "Exercise", reflect: "Question", reference: "Reference", markRead: "Mark as read", read: "Read",
      coach: "My Social Coach", coachSub: "Untangle a situation: the facts, the story your mind tells, what you control.", coachPick: "What do you want to talk about?", coachPast: "Saved sessions",
      coachDisc: "This coach works offline with guided reflections. It's not a substitute for a professional. If a difficulty persists or weighs heavily on daily life, talk to someone you trust or a psychologist.",
      situations: "Situations", nextQ: "Next", skip: "Skip", intensity: "Intensity",
      coachQ: ["What happened, factually? As a camera would have filmed it.", "And what does your mind conclude?", "Which emotions are here?", "What do you expect will happen next?", "What's within your control here?", "And what isn't?"],
      emotions: ["Anxiety", "Awkwardness", "Shame", "Sadness", "Frustration", "Loneliness", "Fear", "Excitement"],
      cFacts: "The facts", cInterp: "Your mind's story", cCtrl: "I control", cNctrl: "I don't control", cHonest: "Honest view", cReframe: "Another angle", cAction: "Small action", cSave: "Save session", cNew: "New situation",
      cDiff: "Notice the gap between what happened and what your mind concludes. The first is a fact; the second is one possible story among many.",
      cPro: "If this feeling keeps coming back or gets in the way of daily life, talking to someone you trust or a professional is a real act of courage.",
      settings: "Settings", language: "Language", appearance: "Appearance", dark: "Dark", light: "Light", sage: "Sage", blue: "Deep blue",
      program: "Programme", difficulty: "Difficulty by category", diffSub: "Adjusts automatically from your check-ins. You can also set it.", repeatPhase: "Repeat phase", nextPhase: "Next phase",
      envsLabel: "Environments", reminders: "Reminders", data: "Data", export: "Export (JSON)", import: "Restore a backup", demo: "Load sample data", deleteAll: "Delete all my data", confirmDelete: "Confirm delete", cancel: "Cancel",
      about: "About", aboutBody: "Your data stays on this device. Social Freedom draws on CBT, ACT and self-development books; it's not a medical tool and doesn't replace a psychologist.", storageNote: "On iOS, Safari may clear data for non-installed sites after long inactivity. Install to the Home Screen and export regularly.",
      tabToday: "Today", tabJourney: "Journey", tabJournal: "Journal", tabLearn: "Learn", tabCoach: "Coach",
      toastReplaced: "Challenge replaced", toastEasiest: "Already the gentlest version", toastEasier: "Gentler version", toastExported: "Backup exported", toastImported: "Backup restored", toastBadFile: "File not recognised", toastDemo: "Sample data loaded", toastDeleted: "Data deleted", toastSaved: "Saved", toastPhase: "Programme adjusted"
    }
  };

  return { CATS, LEVELS, ENVS, CH, PHASES, INTENT, BADGES, UNCOMF, GOALS, VALUES, COACH, LESSONS, STR };
})();

Object.assign(window.SF.STR.en, {
  welcomeBody: "A daily nudge toward braver, more honest, more alive conversations. Five small challenges a day. You set the pace.",
  greet: ["Morning.", "Afternoon.", "Evening."],
  intentionSub: "Today's intention. Keep it in your pocket.",
  nextUp: "Next up", goBtn: "I'm going", swapIt: "Swap it", gentler: "Make it gentler", review: "Review", nextOne: "Next one",
  allDoneT: "That's the day.", allDoneB: "Whatever happened out there, you showed up. That's the part that counts.",
  confQ: "How brave do you feel today?",
  doBody: "You don't need to feel ready. Make the first move, then let it unfold. The outcome isn't yours. The courage is.",
  msgYes: "You went. That's the whole trick.", msgPartial: "Half a step is still a step. Counts in full here.", msgNo: "Not today, and that's fine. Noticing what held you back is useful data.",
  cmpLower: "You braced for {a}/10. It was {b}/10. Your brain is a dramatic narrator.", cmpHigher: "That really was a {b}/10, and you walked through it anyway.",
  restTitle: "Day off. Officially.", restBody: "No challenges today. Rest is part of the programme, not a break from it. If a good moment shows up on its own, let it in.",
  consolTitle: "Ease off a notch?", consolBody: "A few hard ones in a row. Totally normal. Consolidating is progress too.",
  coachIntro: "Pick what's going on. You'll get a few short cards to untangle it, no chat required.",
  cardHonest: "Straight talk", cardFacts: "Camera vs. story", factsQ: "What happened, the camera version", storyQ: "What your mind is saying about it", cardFeel: "What's here right now", cardSort: "Sort it", mineQ: "Mine to do", notMineQ: "Not mine to control", cardReframe: "Another angle", cardAction: "One small move", finish: "Save & finish", factsPh: "They said maybe another time…", storyPh: "I'm boring and they could tell…", minePh: "Ask once, clearly, kindly…", notMinePh: "Their mood, schedule, answer…",
  themeLight: "Light", themeDark: "Dark"
});
Object.assign(window.SF.STR.fr, {
  intentionSub: "Intention du jour. Garde-la en poche.",
  nextUp: "Ensuite", goBtn: "J'y vais", swapIt: "Changer", gentler: "Plus doux", review: "Revoir", nextOne: "Suivant",
  allDoneT: "Journée bouclée.", allDoneB: "Quoi qu'il se soit passé, tu t'es montré. C'est ça qui compte.",
  coachIntro: "Choisis ce qui se passe. Quelques cartes courtes pour démêler, sans chat.",
  cardHonest: "Franchement", cardFacts: "Caméra vs histoire", factsQ: "Ce qui s'est passé, version caméra", storyQ: "Ce que ton esprit en dit", cardFeel: "Ce qui est là", cardSort: "Trier", mineQ: "À moi d'agir", notMineQ: "Hors de mon contrôle", cardReframe: "Autre angle", cardAction: "Un petit geste", finish: "Enregistrer", factsPh: "Il a dit peut-être une autre fois…", storyPh: "Je suis ennuyeux et ça s'est vu…", minePh: "Demander une fois, clairement…", notMinePh: "Son humeur, son agenda, sa réponse…",
  themeLight: "Clair", themeDark: "Sombre"
});
