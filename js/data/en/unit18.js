// Unit 18, sessions 69-72: Capstone. One story: Tio, a designer, builds something for his aunt's catering business.
export default [
{
  t: 'Capstone: pick a real user and problem', f: 'judgement',
  goal: 'Choose a problem that someone really has.',
  cards: [
    { h: '“Build something with AI”', p: [
      'This is the last unit. Tio wants to make something impressive. He spends an evening listing ideas: a robot chef, a style generator, a talking menu.',
      'By midnight he has twelve ideas and no user. If a blank canvas has ever frozen you, you know the feeling.',
    ], next: 'Where should he look instead of inside his head?' },
    { h: 'Start with a person', p: [
      'His aunt runs a small catering business. Every Sunday she rewrites orders from chat messages into a kitchen list, and sometimes forgets “no peanuts”.',
      'That is a real person with a real, repeated annoyance, and she will try whatever he makes.',
    ], next: 'Should he start building now?' },
    { h: 'Watch before you design', p: [
      'First he sits beside her while she does it. He notices she also calls customers to ask for the delivery time, a step she never mentioned.',
      'People stop seeing their own workarounds. You know this from user research: watch what they do, not only what they say.',
    ], pic: true, next: 'How does he keep it from growing forever?' },
    { h: 'One page, with a “not now” list', p: [
      'He writes the problem, the user, how she does it today, the change he proposes, how he will measure it, and what he will not build.',
      'No online shop. No payments. A “not now” list is how a project actually gets finished.',
    ], next: 'The tempting wrong start is this one.' },
  ],
  pic: ['flow', 'Watch', 'Problem', 'Measure', 'Scope'],
  slip: { p: [
    'Tio has just learned about subagents and wants a project that uses them.',
    'Starting from a tool and hunting for a use usually ends with something nobody opens. Start from his aunt’s Sunday.',
  ] },
  recap: [
    'Pick a real person with a repeated problem.',
    'Watch how they do it now.',
    'Write one page, including what you will not build.',
  ],
  example: {
    q: 'Your user says, “I want an app.” What do you ask next?',
    a: 'Ask them to show you the last time the problem happened. Then measure it, for example minutes spent or mistakes per week. The answer may be a template, not an app.',
  },
  q: [
    ['The best starting point is', 'someone’s repeated frustration', 'the newest tool', 'an idea nobody asked for', 'You already know someone needs it.', 1],
    ['A “will not build” list', 'keeps the project finishable', 'shows a lack of ambition', 'is only for big firms', 'It helps you finish.', 3],
    ['A good success measure is', 'minutes saved per order', 'users will love it', 'it uses three models', 'You can count it.', 3],
  ],
  real: {
    s: 'Someone you know loses hours every week to one task.',
    steps: ['Ask the AI for open questions.', 'Watch the person do the task once.', 'Paste your notes and draft the one page.'],
    prompt: 'I will watch [who] do [task]. Give me 8 open questions about what they really do, not about AI. After I paste my notes, tell me what the problem is, and what I assumed without evidence.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Write your one page and ask your user to confirm it.',
    check: ['A named user', 'A measure you can count', 'A “not now” list'],
    model: 'User: my aunt. Problem: Sunday order copying, 90 minutes, mistakes. Measure: minutes and missed notes. Not now: payments.',
  },
},
{
  t: 'Capstone: build the smallest version', f: 'building',
  goal: 'Make one thing work from start to finish.',
  cards: [
    { h: 'It keeps growing', p: [
      'Two days in, Tio’s plan has a login, a calendar, a dashboard and a dark mode. The one thing his aunt needs still does not work.',
      'Decorating before the structure works is a trap every designer knows.',
    ], next: 'What should be built first?' },
    { h: 'One thin slice', p: [
      'Messages go in, a kitchen list comes out, with allergies clearly marked. Only that.',
      'When it works end to end, everything else can be added, or happily left out. A thin slice you can use beats a big plan you cannot.',
    ], next: 'How will he know it works?' },
    { h: 'Write the test before the build', p: [
      'He collects ten real messages, with names removed, and writes what a correct list must show for each.',
      'Now every change has a score. It is the eval from Unit 13, set up before there is anything to score.',
    ], next: 'And what should he build it with?' },
    { h: 'Choose the simplest thing that passes', p: [
      'A saved prompt in a chat may be enough. If not, an automation, and only then a small app.',
      'If a prompt passes all ten cases, he ships the prompt. Less to build means less to break, and his aunt can use it tomorrow.',
    ], pic: true, next: 'The classic mistake is hiding in the extras.' },
  ],
  pic: ['flow', 'Examples', 'Test', 'Simplest build', 'Pass?'],
  slip: { p: [
    'Tio spends a weekend on accounts and settings before one order has ever been processed.',
    'None of it matters if the list is wrong. Make the core job work first.',
  ] },
  recap: [
    'Build one job for one user.',
    'Write the test cases first.',
    'Use the simplest design that passes.',
  ],
  example: {
    q: 'A saved prompt passes 9 of 10 cases, and the miss is “no peanuts”. Ship it?',
    a: 'Not yet: an allergy miss is serious. Fix that first, rerun all ten, and keep her checking the list. A score alone does not tell you how bad a miss is.',
  },
  q: [
    ['Build first', 'the one job, end to end', 'the login page', 'the settings screen', 'Extras are useless until the job works.', 1],
    ['Write the test cases', 'before building', 'only after launch', 'never for small tools', 'They tell you when you are done.', 2],
    ['If a saved prompt solves it, you', 'ship the saved prompt', 'still build a platform', 'drop the project', 'Less to build, less to break.', 3],
  ],
  real: {
    s: 'Your user is free on Saturday to try it.',
    steps: ['Collect ten real examples without private details.', 'Ask for three designs, simplest first.', 'Build the recommended one and score it.'],
    prompt: 'I am a designer. Here is my one page and 10 real examples: [paste]. Propose the three simplest ways to do this, from no code to code, say what each cannot do, and recommend one. Then guide me step by step.',
    free: 'A free chat with a saved prompt can be the whole product.',
    paid: 'Claude Code or an automation tool.',
  },
  hw: {
    task: 'Finish a first working version and record its score.',
    check: ['The one job works end to end', 'Ten cases scored', 'Misses written down'],
    model: 'Saved prompt. First score 7 of 10. Added an allergy rule and a fixed list shape: 10 of 10. She still checks before printing.',
  },
},
{
  t: 'Capstone: test with real people', f: 'judgement',
  goal: 'Learn where it fails in real hands.',
  cards: [
    { h: 'The urge to help', p: [
      'Tio’s aunt opens the tool and hovers over the wrong button. He is already leaning in to point.',
      'Sit on your hands. It is uncomfortable, like watching someone miss the headline on your poster.',
    ], next: 'So what should he do instead?' },
    { h: 'Give the task, then be quiet', p: [
      'He says, “Make next week’s kitchen list,” and writes down every pause, sigh and wrong turn.',
      'Those moments are the findings. If he explains the screen, he only learns that his explanation works.',
    ], next: 'He now has a page of notes. Where to start?' },
    { h: 'Sort by how much it hurts', p: [
      'Three piles: blocks the job, slows the job, or only looks odd. A missed allergy blocks. A cramped column slows. A pale heading can wait.',
      'Fix in that order, even if the heading bothers him most as a designer.',
    ], pic: true, next: 'Did the fixes actually help?' },
    { h: 'Measure again', p: [
      'He reruns the ten cases and times Sunday’s task once more. Before: 90 minutes. After: whatever the clock says.',
      'An honest number, even a modest one, is worth more than “she loved it”.',
    ], next: 'One kind of feedback can fool you.' },
  ],
  pic: ['cycle', 'Watch', 'Sort', 'Fix', 'Measure'],
  slip: { p: [
    'His aunt says, “It is wonderful!” and never opens it again.',
    'Kind words cost nothing. Use on an ordinary Sunday, without him there, is the evidence.',
  ] },
  recap: [
    'Watch silently while they try.',
    'Fix what blocks the job first.',
    'Measure again after fixing.',
  ],
  example: {
    q: 'She cannot find where to paste messages, and also dislikes the font. What first?',
    a: 'The paste box. If she cannot start, nothing else matters. Note the font and fix it after the job works.',
  },
  q: [
    ['While they try it you', 'stay quiet and watch', 'guide every click', 'take the mouse', 'You learn where it fails.', 1],
    ['Fix first', 'what stops the job', 'the heading colour', 'a nice animation', 'Nothing matters if they cannot finish.', 2],
    ['Praise without use is', 'weak evidence', 'proof it works', 'a replacement for testing', 'People praise things they never use.', 3],
  ],
  real: {
    s: 'Your user sits down with it for the first time.',
    steps: ['Give one task and no instructions.', 'Note every hesitation.', 'Sort and fix the blockers.'],
    prompt: 'These are my notes from watching someone use my tool: [paste]. Group them into blocks, slows and cosmetic. For each blocker suggest the smallest fix. Do not add new features.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Run two test sessions and report before and after.',
    check: ['Two sessions watched', 'Findings sorted', 'A number measured again'],
    model: 'Session 1: stuck at pasting, missed one note. Fixed both. Session 2: finished alone in 25 minutes instead of 90.',
  },
},
{
  t: 'Capstone: launch and tell the story', f: 'judgement',
  goal: 'Hand it over properly and show what you learned.',
  cards: [
    { h: 'The last five percent', p: [
      'It works. Tio keeps polishing anyway, because handing it over feels like the moment it can be judged.',
      'That flutter is normal. A tool used with known limits helps more than a perfect one kept in a folder.',
    ], next: 'What does she need on the day?' },
    { h: 'Hand it over kindly', p: [
      'A short how-to with screenshots, what it cannot do, and how to reach him.',
      '“Always check allergies yourself” goes at the top. She should know when not to trust it. Sit with her the first time she uses it.',
    ], next: 'And what about his own portfolio?' },
    { h: 'Tell the story', p: [
      'He writes the problem, what he tried, what he measured and what surprised him, with one picture.',
      'Include the thing that failed. It shows judgement, and it is the part people remember. Plain words are enough.',
    ], pic: true, next: 'AI changes every month. What then?' },
    { h: 'Keep learning without panic', p: [
      'When a new model appears, he reruns the ten cases before switching. Facts such as names and prices he checks in the official documentation.',
      'You do not need to follow every announcement. Keep your test cases, stay curious, and keep building for real people.',
    ], next: 'One last habit can stall everything.' },
  ],
  pic: ['flow', 'Hand over', 'Write up', 'Share', 'Next problem'],
  slip: { p: [
    'Tio waits for it to be perfect before showing anyone.',
    'It never is. Launch the honest version, write down its limits, and improve it with real use.',
  ] },
  recap: [
    'Give a short guide with clear limits.',
    'Write up problem, attempt, measure and lesson.',
    'Retest before changing models, and check facts officially.',
  ],
  example: {
    q: 'A newer model arrives and a friend says, “Switch today.” What do you do?',
    a: 'Run your ten cases on it, especially the allergy ones. Switch only if it does at least as well, and the cost still makes sense.',
  },
  q: [
    ['A launch note should include', 'what it cannot do', 'a promise of no errors', 'your study hours', 'People need to know when not to rely on it.', 1],
    ['When a new model appears you', 'rerun your tests before switching', 'switch everywhere at once', 'ignore updates forever', 'It may do worse on your cases.', 3],
    ['For current product facts, use', 'the official documentation', 'an old blog post', 'a model’s memory', 'It is kept up to date.', 3],
  ],
  real: {
    s: 'You finished 72 sessions and have work to show.',
    steps: ['Write rough notes, including what failed.', 'Let the AI ask you questions.', 'Write under 400 words yourself and publish.'],
    prompt: 'Here are rough notes on my final project: [notes]. Ask me questions until the problem, the evidence and the result are clear. Then suggest an outline under 400 words. I will write it myself.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Publish your case study and add it under Projects.',
    check: ['Problem and user are clear', 'One measured result', 'Limits and a lesson included'],
    model: 'Kitchen list helper: 90 minutes to 25. It still needs a human for allergies. Lesson: watching found a step nobody mentioned.',
  },
},
];
