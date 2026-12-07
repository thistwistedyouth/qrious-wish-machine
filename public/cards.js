/* THE CARDS: the themes, the common wishes and the lines (docs/PLAN.md, section 3).
 * A line written as plain words was DRAFTED for the booth, in the Department voice.
 * A line written as { t: the words, b: a book } is CLIVE'S OWN, from the opening of that
 * LineSwiper microbook (b is the book's id on the shelf, shelf.js), and the card sends the reader on to it.
 * THE TONE RULE: a fortune reflects, it never predicts. No promise that a wish will come true.
 * Nothing about health, money or other people's choices presented as foretold. Witness, do not fix.
 * words / says: a whole word or phrase (an s on the end is allowed); a star means any ending.
 * gentle: true marks a theme that comes before everything else (no golden card, no common wish from
 * another theme), so a wish about missing someone is never answered with a joke.
 * The order of the themes matters: a tie goes to the earlier one. The last theme catches everything else.
 */
(function (root) {
  'use strict';
  var WishCards = {
    themes: [
      { id: "love", label: "Love",
        words: ["love", "loved", "lover", "loving", "heart", "partner", "boyfriend", "girlfriend", "husband", "wife", "marr*", "wedding", "soulmate", "soul mate", "romanc*", "romantic", "relationship", "date", "dating", "crush", "kiss", "single", "someone special", "fall in love", "companion", "valentine"],
        lines: [
          {"t": "The heart knows how to hold without gripping, but the mind resists the lesson.", "b": "b5645"},
          {"t": "We think we're choosing, but something deeper is doing the choosing for us.", "b": "b5445"},
          {"t": "The deepest intimacy might be learning to love what we cannot possess.", "b": "b5638"},
          {"t": "We speak endlessly of romantic love whilst barely naming the other loves that sustain us.", "b": "b4966"},
          {"t": "Love requires knowing who you're loving first.", "b": "b4354"},
          "The Department cannot issue love. It can confirm that you are plainly equipped for it.",
          "Love is seldom found by looking. It is more often noticed, usually while you were busy being yourself.",
          "The heart keeps no office hours. Yours appears to be open. The booth has made a note.",
          "A wish for love is also a description of the one wishing. Read yours back. That person sounds worth meeting."
        ] },
      { id: "courage", label: "Courage",
        words: ["brave", "braver", "bravery", "courage", "courageous", "afraid", "fear", "fearless", "scared", "scary", "confiden*", "nervous", "anxi*", "worr*", "shy", "dare", "bold", "strong", "stronger", "strength", "panic", "terrified", "speak up", "say no", "stand up"],
        lines: [
          {"t": "Bravery isn't the absence of fear, it's the decision that something else matters more than your fear.", "b": "b5079"},
          {"t": "The strangest relief comes from deliberately stepping into what unsettles us.", "b": "b5655"},
          {"t": "Courage exists because we've felt fear.", "b": "b5277"},
          {"t": "The Stoics knew that worry is rehearsing disaster for an audience of one.", "b": "b5675"},
          {"t": "Anxiety builds altars to everything that might go wrong.", "b": "b5670"},
          {"t": "True invincibility might be nothing like what we imagine.", "b": "b5567"},
          "Courage rarely arrives first. It tends to catch up once you have already set off.",
          "Fear is a very thorough clerk. It has never once been put in charge.",
          "Nobody feels ready. Readiness is a rumour started by people who had already begun."
        ] },
      { id: "stuck", label: "Being Stuck",
        words: ["stuck", "trapped", "loop", "lost", "rut", "unstuck", "procrastinat*", "overthink*", "going nowhere", "direction", "confus*", "numb", "motivat*", "unmotivated", "focus", "lazy", "scrolling", "decid*", "decision", "clarity", "same mistakes", "same thing", "in circles", "out of my head", "bored"],
        lines: [
          {"t": "Life doesn't move on from what we refuse to face, it simply repeats the invitation.", "b": "b5775"},
          {"t": "Sometimes the distance between stuck and unstuck is just one reckless moment of trying.", "b": "b5572"},
          {"t": "The grip tightens most when we're trying hardest to release it.", "b": "b5608"},
          {"t": "The floor we refuse to fall through becomes the ceiling we can't break.", "b": "b5732"},
          {"t": "Most of us are running someone else's code without realising we downloaded it.", "b": "b5368"},
          "Stuck is not the same as stopped. Something in you is still filing wishes.",
          "The loop has a door. It is usually the dullest-looking one, marked Do One Small Thing.",
          "You have thought about this from every angle. The booth gently points out that angles are not steps.",
          "A rut is only a path that has been walked with great loyalty. Loyalty can be reassigned."
        ] },
      { id: "change", label: "Change",
        words: ["chang*", "different", "new life", "new me", "transform*", "grow", "growing", "growth", "becom*", "better person", "improv*", "move on", "moving on", "let go", "letting go", "future", "leave", "reinvent*", "evolv*", "better version", "new chapter", "new beginning"],
        lines: [
          {"t": "Identity isn't a constant state but a renewable choice, moment by moment.", "b": "b5724"},
          {"t": "The caterpillar doesn't upgrade to butterfly.", "b": "b5613"},
          {"t": "The cracks might be exactly where the light was always meant to enter.", "b": "b5545"},
          {"t": "The person you want to be already exists in small moments you keep forgetting to notice.", "b": "b5499"},
          {"t": "The gap between who we are and who we want to be closes one small action at a time.", "b": "b5587"},
          {"t": "Thought precedes action, but kindness toward where you stand makes movement possible.", "b": "b5729"},
          "Change has been observed arriving quietly, on an ordinary weekday, dressed as a small decision.",
          "You are permitted to outgrow things. No form is required.",
          "The person who typed this wish has already changed slightly. The Department has updated its records."
        ] },
      { id: "home", label: "Home and Belonging",
        words: ["home", "house", "belong*", "move to", "live in", "live by", "live near", "town", "village", "roots", "friend", "friendship", "lonel*", "alone", "community", "tribe", "neighbour", "fit in", "cottage", "garden", "by the sea", "abroad", "my people", "somewhere"],
        lines: [
          {"t": "The right connections aren't found by chance, they're created by how we choose to live.", "b": "b5570"},
          {"t": "There's something about cat people that feels like finding your tribe.", "b": "b5599"},
          {"t": "The strangest part isn't discovering who you are, but recognising who you always were.", "b": "b5630"},
          {"t": "The feeling that you were built for a world that no longer exists.", "b": "b5786"},
          "Home is sometimes a place and sometimes a person, and now and then a time of day.",
          "Belonging does not require an application. You were let in when you arrived.",
          "The Department defines home as anywhere the kettle goes on without being asked.",
          "You are looking for your people. The booth notes that people who look tend to be the kind worth finding."
        ] },
      { id: "work", label: "Work and Purpose",
        words: ["job", "work", "working", "career", "boss", "business", "promotion", "purpose", "calling", "success*", "rich", "wealth", "salary", "paid", "debt", "bill", "afford", "retire*", "office", "interview", "hired", "company", "stud*", "exam", "degree", "school", "university", "college", "pass my", "grades"],
        lines: [
          {"t": "The question assumes the fire is waiting to be sparked, not that you're already burning.", "b": "b5756"},
          {"t": "Motivation is not a personality trait; it is often a sign that what you are doing matches what you care about.", "b": "b3249"},
          {"t": "Success becomes a cage when the person achieving it feels like an impostor inside.", "b": "b4957"},
          {"t": "The gap between what we promise and what we deliver is where we lose ourselves.", "b": "b5134"},
          {"t": "Talking about the work often feels like doing the work.", "b": "b3195"},
          "Your work and your worth were filed in separate cabinets. Someone keeps mixing up the labels.",
          "A calling seldom calls. It tends to leave small notes in the things you do when nobody is paying you.",
          "Ambition is a fine engine. The booth only asks who is steering.",
          "You are more than your output. The Department has checked, twice."
        ] },
      { id: "making", label: "Making Things",
        words: ["writ*", "book", "novel", "song", "music", "musician", "band", "sing", "singing", "singer", "paint*", "art", "artist", "creat*", "make something", "make things", "make music", "make art", "build", "idea", "invent*", "poem", "poetry", "film", "design", "draw*", "craft", "finish my", "publish*", "album", "guitar", "piano", "app", "website", "code", "project", "studio"],
        lines: [
          {"t": "The universe tends towards disorder, yet here we are, creating symphonies and sandcastles.", "b": "b5641"},
          {"t": "Everything falls apart, yet we keep building.", "b": "b5641"},
          {"t": "The art isn't in being good at everything, but in knowing what belongs to you.", "b": "b5609"},
          {"t": "The line between self-deception and self-creation might be thinner than we think.", "b": "b5598"},
          {"t": "We are all unreliable narrators of our own lives.", "b": "b5185"},
          "The thing you want to make is already slightly annoyed that you have not started.",
          "Unfinished work is not failure. It is correspondence awaiting a reply.",
          "Make the bad version first. The Department has never once received a good version that skipped it.",
          "Your idea has been logged. It asked the booth to tell you it is still there."
        ] },
      { id: "rest", label: "Rest",
        words: ["rest", "sleep", "tired", "exhaust*", "peace", "peaceful", "calm", "quiet", "relax*", "holiday", "break", "slow down", "burnout", "burnt out", "burned out", "stress*", "overwhelm*", "busy", "nap", "stillness", "breathe", "time off", "weekend", "do nothing", "switch off"],
        lines: [
          {"t": "The smallest unit of choice might also be the most honest one.", "b": "b5686"},
          {"t": "The hardest part isn't changing your life, it's believing you deserve to enjoy it during the mess.", "b": "b5331"},
          {"t": "The small stuff has a peculiar way of feeling enormous when we're standing too close to it.", "b": "b5147"},
          {"t": "Sometimes the most complete things are the ones that know when to stop growing.", "b": "b5627"},
          {"t": "We've built a world where stopping feels like failing.", "b": "b5271"},
          "Rest is not a reward for finishing. Nothing ever finishes. Rest anyway.",
          "The Department has reviewed your workload and found it was mostly carried in the shoulders.",
          "You are allowed to stop before you are empty. This is not widely advertised.",
          "Tired is information, not a verdict."
        ] },
      { id: "missing", label: "Missing Someone", gentle: true,
        words: ["still alive", "still here", "still with us", "passed away", "died", "death", "miss my", "miss him", "miss her", "miss you", "miss them", "one more day", "see him again", "see her again", "see them again", "bring him back", "bring her back", "bring them back", "funeral", "grief", "griev*", "lost my mum", "lost my mom", "lost my mother", "lost my dad", "lost my father", "lost my wife", "lost my husband", "lost my partner", "lost my son", "lost my daughter", "lost my baby", "lost my brother", "lost my sister", "lost my friend", "lost my nan", "lost my gran*", "lost my dog", "lost my cat", "said goodbye", "say goodbye", "in heaven", "hear his voice", "hear her voice", "late husband", "late wife"],
        lines: [
          "The booth cannot bring anyone back. It can note, for the record, how much they are still loved.",
          "Missing someone is love with nowhere to go. The Department has no form for it. Nobody does.",
          "Some wishes are not requests. They are a way of saying a name out loud. The booth heard it.",
          "The booth will not be clever about this one. It is noted, and it matters."
        ] },
      { id: "family", label: "Family",
        words: ["family", "mum", "mom", "mother", "dad", "father", "parent", "son", "daughter", "child", "children", "kid", "baby", "brother", "sister", "sibling", "grandma", "grandad", "grandmother", "grandfather", "gran", "nan", "uncle", "aunt", "in laws", "forgiv*", "stepmum", "stepdad"],
        lines: [
          {"t": "Sometimes the hardest family truths live in the space between what we see and what we can say.", "b": "b5532"},
          {"t": "Children become expert translators of silence after shouting.", "b": "b5552"},
          {"t": "The wounds we carry become the blueprints for how we connect.", "b": "b5584"},
          {"t": "Sometimes the grown-ups are the ones who need to grow up.", "b": "b5536"},
          {"t": "Forgiveness is mostly about what you carry, not what they deserve.", "b": "b3239"},
          "Families are filed under Complicated. The Department has never managed to move one.",
          "You can love people and still need the door closed sometimes. Both are on record as true.",
          "Nobody was handed a manual. Your people were improvising, and so, kindly, are you."
        ] },
      { id: "again", label: "Starting Again",
        words: ["start again", "start over", "starting again", "fresh start", "second chance", "undo", "go back", "do over", "restart", "begin again", "recover*", "sober", "get clean", "stay clean", "quit", "stop drinking", "stop smoking", "give up", "addict*", "habit", "relapse", "mistake", "regret*", "the past", "my past", "heal", "healing", "healed", "rebuild"],
        lines: [
          {"t": "The war with yesterday finally ends when you stop needing it to be different.", "b": "b5622"},
          {"t": "Struggle isn't the enemy we think it is, but the sculptor we never asked for.", "b": "b5544"},
          {"t": "The smallest actions cast the longest shadows forward through time.", "b": "b5213"},
          {"t": "The hardest part isn't building new habits, it's letting go of who you were without them.", "b": "b5624"},
          {"t": "The most elegant way to break a habit is not to fight it, but to crowd it out.", "b": "b5070"},
          {"t": "There are two ways to stop doing something. One feels like defeat, the other like choosing yourself.", "b": "b5685"},
          "Starting again is not going back to zero. You are bringing everything you learned, including the map of where the holes are.",
          "The Department keeps no record of how many times a person begins. It is not considered a relevant number.",
          "Day one is a perfectly respectable day. Some of the best people keep having them."
        ] },
      { id: "seen", label: "Being Seen",
        words: ["seen", "see me", "notic*", "heard", "hear me", "listen*", "understood", "understand me", "accept*", "enough", "pretty", "beautiful", "attractive", "popular", "famous", "respect*", "matter", "important", "invisible", "ignored", "myself", "be me", "like me", "liked", "approval", "proud of me", "worthy", "worth", "ugly", "handsome", "body", "looks", "cool", "normal"],
        lines: [
          {"t": "Perfection is a performance for an audience that isn't even watching.", "b": "b5792"},
          {"t": "There's a profound shift that happens when you realise your choices don't require a defence.", "b": "b5056"},
          {"t": "The parts of yourself you refuse to see hold the keys to who you might become.", "b": "b5268"},
          {"t": "I've said the wrong things, I've said the right things, because I'm me.", "b": "b5309"},
          "You have been seen. By a booth, admittedly, but the booth has excellent eyesight and no reason to flatter.",
          "The Department has you on file as entirely sufficient. The file is not open to appeal.",
          "Being overlooked is a fact about the looking, not about you.",
          "You do not have to be louder. You have to be nearer to people who are listening.",
          "The wish to be seen is usually a wish to stop hiding. The booth will not rush you."
        ] },
      { id: "else", label: "Miscellaneous Longings",
        words: [],
        lines: [
          {"t": "I wish. Two words that contain everything.", "b": "b4826"},
          {"t": "We spend so much time predicting tomorrow that we forget we're already creating it.", "b": "b5713"},
          {"t": "The most important conversations are often the ones we never had with ourselves.", "b": "b5558"},
          {"t": "Maybe the universe has a dark sense of humour about how we learn.", "b": "b5237"},
          {"t": "That quiet voice inside has been speaking longer than we've been listening.", "b": "b5107"},
          {"t": "The moment we stop expecting fairness, we start noticing something else entirely.", "b": "b5240"},
          {"t": "Joy only means something because we know sorrow.", "b": "b5277"},
          "The booth has heard this wish before, though never in your voice.",
          "A wish is a map with only the destination drawn. You are allowed to pencil in one road.",
          "Your wish has been weighed and found to be made mostly of hope, with traces of impatience. This is the standard recipe.",
          "The Department does not grant wishes. It only confirms that wanting something is a sign of life.",
          "Filed. The booth notes that saying it was the hard part, and that you have now done the hard part.",
          "Some wishes are instructions in disguise. Read yours again, slowly."
        ] }
    ],
    common: [
      { id: "more-time", filed: "Time", theme: "rest", book: "b4908", door: "a-deferred-living",
        says: ["more time", "enough time", "more hours", "stop time", "freeze time", "time would slow", "more free time", "time to slow", "extra time", "longer days"],
        lines: [
          "Nobody has ever been issued more time. Several people have been found using it differently.",
          "Time has declined to comment. The Department suggests asking it for less, more often."
        ] },
      { id: "happy", filed: "Happiness", theme: "rest", book: "b4288", door: "v49",
        says: ["be happy", "was happy", "were happy", "happier", "happiness", "feel happy", "happy again", "just be happy", "to be joyful", "feel joy", "more joy"],
        lines: [
          "Happiness has been sighted in your area. It was travelling disguised as an ordinary Tuesday.",
          "Happiness is rarely caught by chasing. It has been known to sit down beside people who stopped."
        ] },
      { id: "money", filed: "Money", theme: "work", book: "b4367", door: "v182",
        says: ["money", "be rich", "was rich", "were rich", "get rich", "wealthy", "millionaire", "billionaire", "a million", "financial freedom", "out of debt", "pay off", "more cash", "loads of cash"],
        lines: [
          "The booth is not licensed to dispense money. It can only ask what the money was going to buy, and whether any of that is nearer than it looks.",
          "A wish for money is usually a wish for what money was meant to carry: rest, safety, room. The Department has filed it under all three."
        ] },
      { id: "lottery", filed: "Games of Chance", theme: "work", book: "b4980", door: "a-arrival-addiction",
        says: ["lottery", "lotto", "euromillions", "jackpot", "win big", "scratch card", "premium bonds", "the pools"],
        lines: [
          "The Department cannot comment on numbered balls. It does note that you were prepared to be lucky, which is a kind of readiness.",
          "The booth does not do numbers. It deals only in the wish underneath, which in your case appears to be room to breathe."
        ] },
      { id: "world-peace", filed: "Peace, World", theme: "else", book: "b5730", door: "v76",
        says: ["world peace", "peace on earth", "end war", "no more war", "end all wars", "wars to end", "peace in the world", "end to war", "stop the war", "no more wars", "war to end", "war would end", "war to stop"],
        lines: [
          "A large wish, filed in the large cabinet. The Department notes that peace has always been assembled locally, from small parts.",
          "World peace is on back order. Smaller quantities are available today, within arm's reach."
        ] },
      { id: "loved", filed: "Love", theme: "love", book: "b4354", door: "v158",
        says: ["to be loved", "be loved", "someone to love me", "loved back", "love me", "feel loved", "find love", "true love", "fall in love", "find someone", "meet someone", "soulmate", "someone to love"],
        lines: [
          "The Department cannot assign you a person. It can confirm that whoever wrote this is already good at the difficult half, which is wanting to.",
          "To be loved is a fine wish. The booth quietly adds that you are allowed to be on the list of people who love you."
        ] },
      { id: "start-again", filed: "Starting Again", theme: "again", book: "b5622", door: "rd-small-targets",
        says: ["start again", "start over", "fresh start", "second chance", "begin again", "do it all again", "turn back time", "go back in time", "do over", "clean slate", "turn back the clock"],
        lines: [
          "The booth cannot wind anything back. It can point out that this exact moment has never been used before.",
          "Starting again is not starting from nothing. You are starting from experience, which is heavier and far more useful."
        ] },
      { id: "more-wishes", filed: "Procedural Matters", theme: "else", book: "b4826", door: "a-department",
        says: ["more wishes", "three wishes", "unlimited wishes", "infinite wishes", "another wish", "endless wishes", "million wishes", "extra wishes", "all my wishes", "every wish"],
        lines: [
          "Request for additional wishes received and refused, in keeping with a tradition older than the Department. You are, however, free to ask again, which you will notice amounts to the same thing."
        ] },
      { id: "health", filed: "Health", theme: "rest", book: "b5686", door: "qt-meditation",
        says: ["be healthy", "good health", "my health", "get better", "get well", "be well", "a cure", "illness", "be ill", "am ill", "so ill", "not be sick", "being sick", "pain free", "pain to stop", "pain would stop", "recover from", "cancer", "healthy", "chronic"],
        lines: [
          "The booth has no medicine and will not pretend otherwise. It can only say that wanting to be well is itself a way of looking after yourself.",
          "The Department is not a doctor, and keeps well out of the way of people who are. Your wish is noted, and held gently."
        ] },
      { id: "sleep", filed: "Sleep", theme: "rest", book: "b3001", door: "qt-meditation",
        says: ["to sleep", "sleep better", "good nights sleep", "fall asleep", "sleep through", "more sleep", "insomnia", "could sleep", "sleep well", "a lie in"],
        lines: [
          "The booth is awake so that you do not have to be. Consider that shift covered.",
          "Sleep cannot be ordered, only invited. The Department recommends leaving the door open and looking the other way."
        ] },
      { id: "job", filed: "Employment", theme: "work", book: "b5756", door: "a-effort-drift",
        says: ["new job", "better job", "dream job", "find a job", "get a job", "get the job", "job i love", "hate my job", "quit my job", "promotion", "pay rise", "a raise"],
        lines: [
          "The Department cannot hire you. It can note that someone who wishes for better work has already decided they are worth it.",
          "Work takes up a good deal of a life. Wanting it to fit is not asking too much."
        ] },
      { id: "travel", filed: "Elsewhere", theme: "change", book: "b5773", door: "qt-flight",
        says: ["travel", "see the world", "holiday", "vacation", "trip to", "adventure", "a beach", "the beach", "round the world", "backpack"],
        lines: [
          "Elsewhere has been notified of your interest. Meanwhile, the booth observes that you can be a traveller on your own street, if you walk it slowly enough."
        ] },
      { id: "confidence", filed: "Confidence", theme: "courage", book: "b2783", door: "v127",
        says: ["more confident", "confidence", "believe in myself", "self esteem", "less shy", "not be shy", "wasnt so shy", "stop caring what", "care less what"],
        lines: [
          "Confidence is mostly evidence. You have just supplied some by asking.",
          "The Department has reviewed your file and can find no instruction requiring you to be smaller."
        ] },
      { id: "looks", filed: "Appearances", theme: "seen", book: "b4279", door: "a-how-to-be-cool",
        says: ["lose weight", "be thin", "thinner", "skinny", "slimmer", "slim", "be pretty", "prettier", "be beautiful", "more attractive", "better looking", "good looking", "taller", "perfect body", "look like", "weigh less", "less fat", "not fat", "wasnt fat", "be fit"],
        lines: [
          "The booth does not deal in sizes or mirrors. It only notes that the body you are in has carried you all the way here, and deserves a kinder supervisor.",
          "The Department keeps no measurements. Its records show a whole person, in full, with nothing needing to be removed."
        ] },
      { id: "friends", filed: "Friendship", theme: "home", book: "b5570", door: "rd-join",
        says: ["more friends", "a friend", "best friend", "real friends", "make friends", "true friend", "friends who", "good friends", "had friends"],
        lines: [
          "Friendship is mostly showing up twice. The Department notes that you have already shown up once, here.",
          "You are looking for your people. The booth notes that people who look tend to be the kind worth finding."
        ] },
      { id: "impossible", filed: "Impossible Things (Pending)", theme: "else", book: "b4826", door: "qt-flight",
        says: ["could fly", "to fly", "superpower", "super power", "be invisible", "read minds", "teleport", "time travel", "magic", "magical", "a dragon", "unicorn", "a wizard", "live forever", "immortal"],
        lines: [
          "The Department has no objection to the impossible. It asks only that you keep the paperwork, in case things change.",
          "Flight has been provisionally approved for dreams, daydreams and the occasional very good song."
        ] },
      { id: "animal", filed: "Animals, Requested", theme: "home", book: "b5599", door: "bee",
        says: ["a pony", "a puppy", "a dog", "a cat", "a kitten", "a horse", "a pet", "a rabbit", "a hamster"],
        lines: [
          "The booth cannot dispense animals. The slot is far too small, and the Department has had complaints.",
          "A wish for an animal is usually a wish for uncomplicated company. That is a very sensible thing to want."
        ] },
      { id: "direction", filed: "Direction", theme: "stuck", book: "b5656", door: "qt-dictionary",
        says: ["what to do", "know what i want", "my purpose", "find my purpose", "meaning of life", "what i want", "who i am", "find myself", "the answer", "know the future", "what happens next", "all the answers", "meaning in my life"],
        lines: [
          "The booth does not know what you should do, and distrusts anyone who says they do. It does suspect you have a quiet favourite among the options.",
          "Not knowing is an honest place to stand. Most certainty is just confusion that got dressed up early."
        ] },
      { id: "worry", filed: "Worry", theme: "courage", book: "b5675", door: "v135",
        says: ["stop worrying", "worry less", "less anxious", "not be anxious", "stop overthinking", "quiet mind", "peace of mind", "calm down", "less stress", "stop being anxious", "my anxiety", "not worry", "didnt worry"],
        lines: [
          {"t": "The Stoics knew that worry is rehearsing disaster for an audience of one.", "b": "b5675"},
          "Your worry has been heard in full and thanked for its service. It may now take the evening off."
        ] },
      { id: "regret", filed: "Regrets, Assorted", theme: "again", book: "b5413", door: "a-the-space-between",
        says: ["forgive me", "be forgiven", "forgive myself", "take it back", "say sorry", "hadnt said", "had not said", "undo what", "never said", "unsay", "apologise", "hadnt done", "had not done", "take back"],
        lines: [
          "The booth cannot unsay anything. It notes that regret is only ever felt by people who would do it better now.",
          "Forgiveness is not a verdict on what happened. It is permission to put some of it down."
        ] },
      { id: "house", filed: "Home", theme: "home", book: "b5627",
        says: ["my own home", "own house", "a house", "buy a house", "home of my own", "dream house", "place of my own", "my own place", "a flat", "bigger house"],
        lines: [
          "The Department cannot issue keys. It notes that you have already furnished the place in your head, which is how every home begins.",
          "Home is sometimes a place and sometimes a person, and now and then a time of day."
        ] },
      { id: "child", filed: "Family, Hoped For", theme: "family", book: "b4966", door: "qt-meditation",
        says: ["a baby", "have a baby", "have children", "have kids", "be a mum", "be a dad", "be a mother", "be a father", "get pregnant", "be pregnant", "start a family", "a child of"],
        lines: [
          "This is a tender one, and the booth will not be clever about it. The wish is noted, and so is the amount of love already waiting inside it."
        ] },
      { id: "young", filed: "Earlier Editions", theme: "again", book: "b5209",
        says: ["young again", "be younger", "was younger", "a kid again", "a child again", "my childhood", "18 again", "21 again", "good old days", "my youth"],
        lines: [
          {"t": "Nostalgia is just grief wearing a vintage filter.", "b": "b5209"},
          "Earlier editions of you are out of print. The Department confirms that everything in them was carried forward."
        ] },
      { id: "okay", filed: "General Reassurance", theme: "rest", book: "b2177", door: "v150",
        says: ["everything to be ok", "everything to be okay", "be okay", "be ok", "be alright", "be all right", "things to get better", "it to get better", "to feel better", "feel ok", "feel okay", "feel normal", "things would get better", "things work out", "all work out", "works out"],
        lines: [
          "The booth cannot promise how things turn out. It can sit here with you while they are still deciding.",
          "Okay is a modest wish and a good one. The Department notes that you are, at this moment, managing."
        ] },
      { id: "freedom", filed: "Exits", theme: "change", book: "b4804", door: "a-freesoul",
        says: ["be free", "freedom", "to escape", "run away", "get away", "get out of here", "break free"],
        lines: [
          {"t": "Freedom might not mean erasing who you are.", "b": "b4804"},
          "Freedom is rarely a place. It has more often been reported as a small decision that nobody else needed to approve."
        ] },
      { id: "refreshments", filed: "Refreshments", theme: "else", book: "b5627", door: "v49",
        says: ["coffee", "pizza", "chocolate", "cake", "a beer", "a pint", "cup of tea", "a brew", "wine", "biscuit", "ice cream", "chips", "a sandwich", "snacks"],
        lines: [
          "The booth does not serve refreshments. It does consider this the most achievable wish it has received all day, and wishes you well with it."
        ] },
      { id: "back", filed: "Returns", theme: "missing", book: "b5645", door: "a-what-remains",
        says: ["my ex", "him back", "her back", "them back", "get back together", "back with"],
        lines: [
          "The booth cannot return anyone. It can note that missing someone this much says a good deal about your capacity to love, and that the capacity stays with you."
        ] }
    ],
    hour: {
      late: ["The booth is open late. So are you.", "It is very late. The Department does its best listening at this hour.", "Wishes filed at this hour are handled by the night clerk, who is gentler."],
      early: ["You are up before the wishes. The booth admires the commitment.", "First wish of the morning. The brass is still cold; the welcome is not."]
    }
  };
  root.WishCards = WishCards;
  if (typeof module !== 'undefined' && module.exports) { module.exports = WishCards; }
})(typeof self !== 'undefined' ? self : this);
