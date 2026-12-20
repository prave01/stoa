// All static plan content. Edit freely: nothing here holds personal data.
// The plan's fixed dates. Day 1 is start, and weeks count from there.
export const PLAN = { start: '2026-12-22', end: '2027-01-31' };

export const PHASES = [
  { name: 'Clear', from: 1, to: 7, line: 'Lock the phone down, fix sleep, walk daily. Nothing heroic.', walk: 20, sets: 2 },
  { name: 'Build', from: 8, to: 14, line: 'Same base, more load. Strength gets a third set.', walk: 30, sets: 3 },
  { name: 'Push', from: 15, to: 21, line: 'The novelty is gone by now. This is the week that counts.', walk: 40, sets: 3 },
  { name: 'Prove', from: 22, to: 41, line: 'Run the full standard to the end of January and decide what you keep.', walk: 45, sets: 4 },
];

// full(p) is the standard for the phase, min is the bad-day version.
export const HABITS = [
  { id: 'wake', name: 'Up on time, then daylight', full: () => 'Out of bed at your wake time, 10 minutes outside', min: 'Up within an hour of it, open a window' },
  { id: 'phone', name: 'Phone sleeps outside the bedroom', full: () => 'Charging in another room, 60 minutes before bed', min: 'Charging across the room, face down' },
  { id: 'move', name: 'Train or walk', full: (p, workout) => workout, min: '10 minutes of walking, any pace' },
  { id: 'food', name: 'Eat to plan', full: () => 'Protein at every meal, no sugary drinks, inside your target', min: 'Two planned meals with protein' },
  { id: 'skin', name: 'Skin, morning and night', full: () => 'Morning: wash, moisturise, sunscreen. Night: wash, moisturise', min: 'Wash and moisturise once' },
  { id: 'work', name: 'Deep work', full: (p, workout, work) => work, min: '10 minutes, one task' },
  { id: 'mind', name: 'Read and write', full: () => '10 pages, use the day\u2019s word, write two lines', min: 'Read one page' },
];

// One plan per weekday, Sunday first. walk is a share of the phase's walking minutes. No jumping, to protect the knees.
const ROW = ['Backpack row', '10 each side', 'One hand on a chair, pull the bag to your hip'];
const STRENGTH_A = [
  ['Squat to a chair', '8 to 12', 'Sit back, touch the chair, stand up. Too easy? Hold the backpack'],
  ['Push-up, hands on a table', '6 to 12', 'Body straight. Too easy? Use a lower surface'],
  ROW,
  ['Glute bridge', '12 to 15', 'On your back, lift your hips, hold 1 second'],
  ['Plank', '20 to 45 seconds', 'Knees on the floor is fine. Keep breathing'],
];
export const WEEK = [
  { name: 'Easy walk and stretch', kind: 'rounds', sets: 1, walk: .5, moves: [['Calf stretch on a wall', '30 seconds each side', 'Heel stays down'], ['Hip flexor stretch', '30 seconds each side', 'One knee on a pillow'], ['Hamstring stretch', '30 seconds each side', 'Heel on a low step, back straight'], ['Chest stretch in a doorway', '30 seconds', 'Arms on the frame, lean gently']] },
  { name: 'Strength A', kind: 'sets', walk: .5, moves: STRENGTH_A },
  { name: 'Brisk walk', walk: 1, moves: [] },
  { name: 'Strength B', kind: 'sets', walk: .5, moves: [['Step-up on a low step', '8 each side', 'Use a sturdy step and hold a wall'], ['Backpack press overhead', '8 to 12', 'Light bag, stomach tight'], ['Backpack deadlift', '10 to 12', 'Push hips back, flat back, bag close to your legs'], ROW, ['Dead bug', '6 each side', 'On your back, lower the opposite arm and leg slowly']] },
  { name: 'Low-impact cardio', kind: 'rounds', walk: .5, moves: [['March on the spot', '40 seconds', 'Knees high, swing your arms'], ['Side steps with punches', '40 seconds', 'Stay light, no jumping'], ['Squat to a chair', '40 seconds', 'Steady pace'], ['Standing knee to elbow', '40 seconds', 'Change sides each time']] },
  { name: 'Strength A', kind: 'sets', walk: .5, moves: STRENGTH_A },
  { name: 'Long walk', walk: 1.5, moves: [] },
];

export const MEALS = {
  veg: [['Breakfast', 'Greek yogurt or thick curd with oats and fruit', 'Besan or moong chilla with curd'], ['Lunch', 'Big bowl of dal or chana, vegetables, one fist of rice', 'Rajma, salad, two rotis'], ['Snack', 'Roasted chana or a glass of milk', 'Fruit and a handful of nuts'], ['Dinner', 'Paneer or tofu with a plate of vegetables', 'Soya chunk curry, vegetables, one roti']],
  egg: [['Breakfast', 'Three-egg omelette with vegetables, one toast', 'Boiled eggs, oats, fruit'], ['Lunch', 'Dal or chana, vegetables, one fist of rice', 'Egg curry, salad, two rotis'], ['Snack', 'Curd, or roasted chana', 'Fruit and a handful of nuts'], ['Dinner', 'Paneer or tofu with vegetables', 'Egg bhurji, vegetables, one roti']],
  meat: [['Breakfast', 'Three-egg omelette with vegetables, one toast', 'Curd with oats and fruit'], ['Lunch', 'Palm-and-a-half of chicken or fish, vegetables, one fist of rice', 'Chicken curry with little oil, salad, two rotis'], ['Snack', 'Curd, or roasted chana', 'Fruit and a boiled egg'], ['Dinner', 'Fish or chicken with a plate of vegetables', 'Dal, eggs, vegetables, one roti']],
};

// The one work instruction: finish the project between these dates.
export const PROJECT = { name: 'lamp', start: '2026-12-22', due: '2026-12-28' };
// Opens only when the project is marked finished.
export const SEARCH_WEEKS = [
  ['Get ready', ['Choose one job title and save 15 real job posts for it', 'Rewrite your CV to one page, with lamp at the top', 'Update LinkedIn and GitHub, and pin lamp', 'Message 5 people who already do this job']],
  ['Start applying', ['Change the top of your CV to fit each job', 'Ask for 1 referral a day', 'Practise 1 interview question a day out loud', 'Tell the lamp story in 2 minutes and record it']],
  ['Practise interviews', ['Do 2 mock interviews', 'Explain any file in lamp when asked at random', 'Under 1 reply in 20? Rewrite the top third of the CV', 'Follow up on every application older than 7 days']],
  ['Push and adjust', ['Do 2 more mock interviews', 'Write down every question you could not answer, then learn it', 'Prepare a salary range from real listings', 'Keep going each week until you have an offer']],
];
export const SESSION = [
  ['Choose one small task', 'Write it in one line. "Return the scrape result to the core agent" is good. "Work on lamp" is too big.'],
  ['Clear the desk', 'Phone in another room. Open only the files you need.'],
  ['Start the timer', 'Do only that task until it ends. New ideas go on paper, not into the code.'],
  ['Stuck for 15 minutes?', 'Write what you tried and what you expected. Then ask for a hint, not the answer.'],
  ['Stop and write 2 lines', 'What works now? What is the next small step? Tomorrow you start from that line.'],
  ['Rest 5 to 10 minutes', 'Walk or drink water. No phone. Then start the next session.'],
];

export const LOCKS = [
  ['filter', 'Block adult sites', 'Settings > Screen Time > Content & Privacy Restrictions. Turn it on, then App Store, Media, Web & Games > Web Content > Limit Adult Websites. Add your own problem sites under Never Allow.'],
  ['code', 'Give the passcode away', 'Settings > Screen Time > Lock Screen Time Settings. Have someone you trust type the code and keep it. If you know the code, you have a speed bump and not a lock.'],
  ['install', 'Stop new installs', 'In the same restrictions, under iTunes & App Store Purchases, set Installing Apps to Don\u2019t Allow. This closes the new-browser loophole.'],
  ['limits', 'Cap the feeds', 'Screen Time > App Limits. Put Instagram, YouTube, X, Reddit and similar on 20 minutes a day total, with Block at End of Limit on.'],
  ['down', 'Set Downtime', 'Screen Time > Downtime, from one hour before bed to one hour after waking. Then open Always Allowed and add Phone, Messages, Gmail, WhatsApp, Maps and Stoa, so those keep working. If Stoa isn\u2019t listed there, add Safari.'],
  ['pause', 'Add the pause screen', 'Shortcuts > Automation > + > App > choose your worst app > Is Opened > Run Immediately. Add the action Open URLs and paste the pause link below.'],
  ['charger', 'Move the charger', 'Put it outside the bedroom tonight and use any cheap alarm clock. For most people this is the strongest item on the list.'],
  ['laptop', 'Close the laptop gap', 'Set your home router or laptop DNS to a family filter such as 1.1.1.3 (Cloudflare for Families). Use screens in shared rooms after dark.'],
  ['person', 'Tell one person', 'Pick someone safe. Send: "I\u2019m cutting out porn and fixing my habits until the end of January. Can I text you when it\u2019s hard?"'],
];

export const TRIGGERS = ['Bored', 'Lonely', 'Stressed', 'Tired', 'In bed with phone', 'Scrolling', 'After rejection', 'No reason I can see'];

export const PRINCIPLES = [
  ['Split the world in two', 'Some things are yours to control, most are not. Epictetus opens his handbook with this.', 'Write one worry. Cross out the part you can\u2019t control and act on the rest.'],
  ['Design beats willpower', 'You will do what is easy to reach. So move things.', 'Put one temptation further away and one good habit closer.'],
  ['An urge is a wave', 'It builds, peaks and drops whether or not you obey it.', 'Next urge, only watch it. Where in your body is it?'],
  ['Act like the person first', 'Aristotle held that we become just by doing just acts.', 'Do one thing today the way the future you would do it.'],
  ['Never miss twice', 'One miss is an accident. Two starts a new pattern.', 'Find what you missed yesterday and do that first.'],
  ['The obstacle is material', 'Marcus Aurelius wrote that what stands in the way becomes the way.', 'Name today\u2019s obstacle and the skill it trains.'],
  ['Review without cruelty', 'Seneca examined his day each night and then forgave himself.', 'Tonight: what went well, what didn\u2019t, what changes.'],
  ['Make it smaller', 'A two-minute start beats a two-hour plan.', 'Cut your hardest task down to its first two minutes.'],
  ['Attention is your life', 'What you attend to is what you experience. William James said as much.', 'One meal today with no screen.'],
  ['Choose your discomfort', 'Training hurts and so does regret. Only one of them pays.', 'Do the thing you\u2019ve been avoiding before noon.'],
  ['Feelings are weather', 'You can feel awful and still lace your shoes.', 'Say "I\u2019m having the thought that..." before a harsh thought.'],
  ['Tell the truth early', 'Small lies to yourself cost the most.', 'Log today exactly as it happened.'],
  ['Compare with yesterday', 'Someone else\u2019s highlight is not your baseline.', 'List two things you do now that you didn\u2019t on day 1.'],
  ['Love what happens', 'Nietzsche called it amor fati: use all of it and waste none.', 'Take one bad event and write what it made possible.'],
  ['Rest is part of work', 'Sleep is when training and learning settle in.', 'Be in bed 30 minutes earlier tonight.'],
  ['Do less, better', 'Marcus again: ask at every moment, is this necessary?', 'Delete one thing from today\u2019s list.'],
  ['Courage is a habit', 'You don\u2019t wait to feel brave. You practise at small sizes.', 'Send the message you\u2019ve been putting off.'],
  ['Remember you will die', 'Memento mori is there to sharpen the day, not darken it.', 'If this were your last December, what would you stop doing?'],
  ['Connection beats isolation', 'Shame grows in private and shrinks when spoken.', 'Call someone. Don\u2019t text.'],
  ['Know your why', 'Nietzsche: whoever has a why can bear almost any how.', 'Reread the reason you wrote on day 1. Edit it if it\u2019s changed.'],
  ['Keep promises small', 'Self-trust is built from kept promises, so make them keepable.', 'Promise yourself one thing today and do it within the hour.'],
  ['Be a beginner', 'Epictetus: to improve, be content to look foolish.', 'Ask a question you\u2019re embarrassed to ask.'],
  ['Walk on it', 'Many problems soften at walking pace.', 'Take today\u2019s problem outside, with no headphones.'],
  ['Do it unseen', 'Good work nobody applauds is the real test.', 'Do one useful thing and tell no one.'],
  ['Want less', 'Epicurus: if little isn\u2019t enough for you, nothing will be.', 'Skip one purchase or one scroll and notice what follows.'],
  ['Speak with care', 'Clear words come from clear thinking.', 'Explain your project in three sentences, out loud.'],
  ['Be useful', 'Marcus thought people exist for one another.', 'Help someone with something that takes ten minutes.'],
  ['Leave margin', 'A plan with no slack breaks on the first bad day.', 'Keep one hour empty today.'],
  ['Gratitude is accuracy', 'The mind overcounts threats. This corrects the count.', 'Write three specific things that went right.'],
  ['Finish what you start', 'An unfinished thing keeps asking for your attention.', 'Close one open task before you start another.'],
  ['Pain is not the story', 'The Buddha spoke of two arrows: the pain, then what we add to it.', 'Name the fact. Then name the story you added.'],
  ['Choose your company', 'Seneca warned that we pick up the habits of those around us.', 'Spend an hour with someone who makes you better.'],
  ['Think on paper', 'A thought in your head feels clearer than it is.', 'Write your hardest problem in five plain sentences.'],
  ['Slow is fine', 'Lao Tzu: a long journey begins with a single step.', 'Do one thing today at half speed and with full care.'],
  ['Let it be simple', 'Most bad plans have too many parts.', 'Remove one step from your morning.'],
  ['Expect difficulty', 'Marcus told himself each morning that he would meet difficult people.', 'Name one thing that may go wrong today and how you\u2019ll answer it.'],
  ['Own your part', 'Blame feels good and changes nothing.', 'Take one problem and write only your share of it.'],
  ['Work without the prize', 'The Gita says you have a right to the work, not to its fruits.', 'Do one task well without checking how it was received.'],
  ['Protect the morning', 'The first hour sets the direction of the rest.', 'No phone until you\u2019ve been outside.'],
  ['See how far you came', 'Progress is hard to notice from the inside.', 'Read your first three notes in this app.'],
  ['Begin again', 'The skill is the return, and you can use it any hour.', 'Choose the three habits you\u2019ll carry into February.'],
];

export const WORDS = [
  ['Resolute', 'firmly determined', 'She stayed resolute after the third rejection.'], ['Equanimity', 'calm under pressure', 'He took the criticism with equanimity.'], ['Candid', 'honest and direct', 'Let me be candid about the delay.'], ['Pragmatic', 'focused on what works', 'We need a pragmatic fix by Friday.'], ['Deliberate', 'done on purpose, with care', 'Make a deliberate choice about your evenings.'],
  ['Tenacious', 'refusing to let go', 'A tenacious researcher found the bug.'], ['Nuance', 'a small but important difference', 'The summary misses the nuance.'], ['Articulate', 'to express clearly', 'Can you articulate the problem in one line?'], ['Temperance', 'moderation, self-restraint', 'Temperance is easier with an empty cupboard.'], ['Concise', 'short and complete', 'Keep the update concise.'],
  ['Discern', 'to see a difference clearly', 'Learn to discern hunger from boredom.'], ['Mitigate', 'to make less severe', 'We added tests to mitigate the risk.'], ['Candour', 'the quality of being frank', 'I appreciate your candour.'], ['Fortitude', 'strength through hardship', 'It took fortitude to start over.'], ['Salient', 'most important or noticeable', 'What are the salient points?'],
  ['Leverage', 'to use for greater effect', 'Leverage what you already know.'], ['Ephemeral', 'lasting a short time', 'The urge is ephemeral.'], ['Rigour', 'thoroughness and exactness', 'The analysis lacks rigour.'], ['Ambivalent', 'having mixed feelings', 'I\u2019m ambivalent about moving.'], ['Catalyst', 'something that triggers change', 'That talk was a catalyst.'],
  ['Conviction', 'a firmly held belief', 'Present it with conviction.'], ['Humility', 'an accurate view of your limits', 'Humility makes you easy to teach.'], ['Scrutinise', 'to examine closely', 'Scrutinise the contract first.'], ['Autonomy', 'the freedom to direct yourself', 'The role offers real autonomy.'], ['Superfluous', 'more than is needed', 'Cut the superfluous slides.'],
  ['Cogent', 'clear and convincing', 'She made a cogent case.'], ['Diligent', 'careful and hardworking', 'Diligent notes saved us a week.'], ['Reciprocity', 'mutual give and take', 'Networking runs on reciprocity.'], ['Lucid', 'easy to understand', 'A lucid explanation helps everyone.'], ['Perennial', 'lasting or always returning', 'Focus is a perennial problem.'],
  ['Prudent', 'careful and sensible', 'It\u2019s prudent to test before release.'], ['Tangible', 'real and easy to see', 'Show a tangible result.'], ['Robust', 'strong and hard to break', 'We need a robust design.'], ['Meticulous', 'very careful about detail', 'Her notes are meticulous.'], ['Adept', 'very skilled', 'He is adept at debugging.'],
  ['Coherent', 'clear and well connected', 'Give a coherent answer.'], ['Alleviate', 'to make pain or a problem less', 'A walk can alleviate stress.'], ['Impartial', 'fair, not taking sides', 'Ask for an impartial review.'], ['Persevere', 'to continue despite difficulty', 'Persevere through the dull part.'], ['Viable', 'able to work in practice', 'Is the plan viable?'], ['Magnanimous', 'generous, especially after winning', 'Be magnanimous when you are right.'],
];

// [when, what, tab to open, button text]
export const GUIDE = [
  ['Morning', 'Get up and go outside for 10 minutes. Wash your face and put on sunscreen. Tap Done for each one here in Today.'],
  ['Work time', 'Start the timer and do your main work.', 'work', 'Open Work'],
  ['Midday', 'Do your AI reading hour.', 'read', 'Open reading'],
  ['Evening', 'Do today\u2019s workout. Morning is fine too.', 'body', 'Open workout'],
  ['Night', 'Write two lines in Mind. Then come back here, tap what you finished and answer the porn-free question honestly. Leave the phone outside the bedroom.', 'mind', 'Open Mind'],
];
