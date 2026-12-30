// Unit 2, sessions 5-8: Prompting. One story: Raka, a freelance designer, learns to brief an AI.
export default [
{
  t: 'Say what you want: task, context, format', f: 'prompting', lab: 'prompt',
  goal: 'Write a request that gets a usable answer first time.',
  cards: [
    { h: 'A very polite, useless email', p: [
      'Raka, a freelance designer, types “write an email to my client”. He gets a stiff, generic letter about nothing.',
      'He sighs and writes it himself. If you have thought “AI is not that clever”, it may have been this moment.',
    ], next: 'What did the AI not know?' },
    { h: 'Brief it like a new colleague', p: [
      'The AI is clever but new. It has never met Raka’s client. It does not know the logo is late, or that they are kind people who hate long emails.',
      'You would never tell a new designer “make a poster” and walk away.',
    ], next: 'What belongs in the brief?' },
    { h: 'Task, context, format', p: [
      'Task: what to do. Context: the facts it cannot guess. Format: length, language and shape.',
      'Most weak requests miss the context. Switch the parts on and off below and see what is left to guessing.',
    ], pic: true, lab: 'Turn off Context and read what the model has to guess.', next: 'Is there one more thing that helps?' },
    { h: 'Say why', p: [
      '“Keep it short, because she reads on her phone” works better than “keep it short”.',
      'With the reason, the AI also drops long greetings and puts the date near the top. It can make good choices you did not list.',
    ], next: 'What does not help at all?' },
  ],
  pic: ['flow', 'Task', 'Context', 'Format', 'Useful answer'],
  slip: { p: [
    'Raka adds “be amazing, professional, world-class” and nothing improves.',
    'Praise words carry no facts. Add details about his situation instead.',
  ] },
  recap: [
    'State the task, the context and the format.',
    'Include what only you know.',
    'Explain why a rule matters.',
  ],
  example: {
    q: 'Improve “Make a caption for my shop.”',
    a: '“Write an Instagram caption for my handmade soap shop. New lavender soap, Rp 25.000, buyers are young women. Under 30 words, end with how to order.”',
  },
  q: [
    ['“Write an email” most needs', 'who it is for and why', 'the words please and thank you, so that it feels polite', 'a strong statement that you are in a very great hurry', 'Without reader and goal it has to guess.', 1],
    ['Which line is context?', 'My client has not replied in two weeks', 'Write it as three short and very clear paragraphs', 'Please draft a message that I can send this afternoon', 'It is a fact about your situation.', 2],
    ['Why add the reason for a rule?', 'it can handle unlisted cases', 'it makes the model work more slowly and more carefully', 'the model will refuse any rule that comes without one', 'With a reason it applies the rule wisely.', 3],
  ],
  real: {
    s: 'You need to ask a client or manager for more time.',
    steps: ['Send the one-line version and keep the reply.', 'Send the full version with your details.', 'Note two things the second got right.'],
    prompt: 'Task: draft a message asking for a 3-day extension.\nContext: it is for [who]. The work is [what], due [when]. I need time because [honest reason]. So far I have finished [what].\nFormat: under 90 words, polite and direct, in [language].',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Pick a real task this week. Write task, context and format, run it, and paste the final prompt.',
    check: ['One clear task', 'Three or more facts of context', 'Length and shape named'],
    model: 'Task: plan five dinners. Context: two people, no beef, one stove, Rp 300.000, home at 7. Format: table plus one shopping list.',
  },
},
{
  t: 'Show examples and set the bar', f: 'prompting',
  goal: 'Use examples and clear tests to get your style.',
  cards: [
    { h: '“Make it friendlier”', p: [
      'Raka asks for captions in a “friendly but professional” tone. He gets exclamation marks everywhere. That is not his friendly.',
      'Words about style mean different things to different people. A client who says “make it pop” has taught you this.',
    ], next: 'What can he give instead of adjectives?' },
    { h: 'Show one you liked', p: [
      'He pastes a caption he wrote and loved, and says what he loved: short, one playful word, no shouting.',
      'An example is a reference image for text. It shows what words cannot. One good sample is enough to start.',
    ], next: 'What if it copies too closely?' },
    { h: 'Say what to keep and what to change', p: [
      'Models follow examples closely, sometimes too closely. “Keep the tone and length, change the content, do not reuse phrases.”',
      'Two different examples help more than one, because the AI can see what they share.',
    ], next: 'How does he know the result is good enough?' },
    { h: 'Define done', p: [
      'Give checks you can see at a glance: under 30 words, shows the price, ends with one action.',
      'Now he judges in seconds, and can say “rule 2 failed” instead of “hmm, not quite”.',
    ], pic: true, next: 'A common accident comes from one example.' },
  ],
  pic: ['vs', 'Vague', 'Make it nice|Sound professional|Not too long', 'Checkable', 'Under 30 words|Shows the price|Ends with one action'],
  slip: { p: [
    'Raka pastes one example and gets ten near-copies.',
    'Say which parts are only placeholders, or give a second, different example.',
  ] },
  recap: [
    'An example shows your style.',
    'Say what to keep and what to vary.',
    'Set checks you can verify.',
  ],
  example: {
    q: 'Turn “make it engaging” into a checkable rule.',
    a: '“Starts with a question, names one benefit, under 25 words.” Each part can be seen.',
  },
  q: [
    ['Outputs copy your example word for word. You should', 'say what to keep and vary', 'delete every instruction and keep only the single example', 'ask it very nicely to try harder at being more creative', 'Tell it which features matter.', 2],
    ['Which is a checkable rule?', 'Includes the date and the link', 'Feels warm, lively and very engaging for the reader', 'Is as good as it can possibly be made this time', 'You can verify it at a glance.', 3],
    ['Two different examples help because', 'it sees what they share', 'it takes the average of the two word counts exactly', 'the second example simply replaces the first one', 'The common part is the pattern.', 2],
  ],
  real: {
    s: 'You or someone you help sells something and needs captions in one voice.',
    steps: ['Find two captions you like.', 'Run the prompt for three products.', 'Check against the rules and fix by rule number.'],
    prompt: 'Two captions in the voice I want, as examples of tone and length only; do not reuse phrases.\n\n<example>\n[1]\n</example>\n<example>\n[2]\n</example>\n\nWrite captions for [3 products]. Each: under 40 words, states the price, ends with one action.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Make a prompt with two examples and three checkable rules. Record which rules the first answer passed.',
    check: ['Two different examples', 'Three rules you can see', 'Pass or fail for each'],
    model: 'Two weekly updates as examples. First answer forgot blockers. I changed the rule to “a line starting Blocker:” and it passed.',
  },
},
{
  t: 'Work in rounds: draft, critique, revise', f: 'prompting',
  goal: 'Improve an answer step by step.',
  cards: [
    { h: 'Ten retries, no progress', p: [
      'Raka types “try again” again and again for his bio. Each version differs, none is better. He feels like he is pulling a lever on a machine.',
      'Imagine a client who only says “no” to every draft.',
    ], next: 'What would a good client say?' },
    { h: 'Say what and why', p: [
      '“The first line is slow. Start with what I do.”',
      'The first answer is a draft. Name what works, what does not, and why, and the next one moves in the right direction.',
    ], next: 'Can the AI find the weak spots itself?' },
    { h: 'Ask for critique first', p: [
      'Before any rewrite, he asks for the three biggest weaknesses for his reader. He picks which to fix.',
      'The good parts survive, because he did not throw everything away. It is a design crit before the revision.',
    ], pic: true, next: 'What about a mistake that keeps coming back?' },
    { h: 'Move the fix to the start', p: [
      'He keeps removing “passionate”. So he adds “Do not use the word passionate; show work instead” to his first message.',
      'Now it is right from the start next time. That is how a prompt grows into a tool.',
    ], next: 'One phrase wastes every round.' },
  ],
  pic: ['cycle', 'Draft', 'Critique', 'Choose fixes', 'Revise'],
  slip: { p: [
    '“Make it better.”',
    'Better how? Name one quality at a time: shorter, warmer, more concrete.',
  ] },
  recap: [
    'Treat the first answer as a draft.',
    'Give specific feedback or ask for critique.',
    'Put repeat fixes into the first message.',
  ],
  example: {
    q: 'A bio reads like an advert. What feedback do you give?',
    a: '“Drop the selling words. Replace ‘creative designer’ with one thing I made and who used it. Keep it under 50 words.”',
  },
  q: [
    ['The most useful feedback is', 'The opening is slow; start with the decision', 'This is not quite what I had in mind, please try again', 'Make the whole thing a lot better than it is now', 'It names the place and the fix.', 1],
    ['Asking for critique first lets you', 'choose what changes', 'skip reading the draft yourself and save some time', 'guarantee that the next draft will be fully correct', 'You stay in control of the edit.', 2],
    ['You fix the same problem each time. Best:', 'add it to your first prompt', 'keep correcting it by hand again inside every new chat', 'switch to a different app and start over from nothing', 'A good fix belongs in the prompt.', 3],
  ],
  real: {
    s: 'You must introduce yourself for a job, club or client page.',
    steps: ['Write five rough lines yourself.', 'Run the critique prompt.', 'Pick two fixes, then edit in your own words.'],
    prompt: 'Here is my draft introduction for [purpose and reader]:\n\n[draft]\n\nDo not rewrite yet. List the three biggest weaknesses for that reader and, for each, a question I should answer to fix it.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Take one text through two rounds. Paste first and final, plus one line on what changed.',
    check: ['Your draft came first', 'Feedback named a problem', 'Final still sounds like you'],
    model: 'First: “I am a hardworking student.” Final: “I built a queue tracker my campus clinic still uses.” Replaced claims with a fact.',
  },
},
{
  t: 'Project: your personal prompt kit', f: 'prompting',
  goal: 'Save three prompts you will really reuse.',
  cards: [
    { h: 'Typing it all again', p: [
      'Every week Raka types the same background: who he is, how he writes, what clients he has. Some days he skips it and gets bland results.',
      'You would not rebuild your layout grid from zero every time.',
    ], next: 'What deserves a template?' },
    { h: 'Choose weekly tasks', p: [
      'Three things he does again and again: replying to inquiries, summarising meeting notes, planning a week.',
      'A prompt for something done once a year is not worth keeping. Frequency is what makes it worthwhile. Pick ones where she already knows what good looks like.',
    ], next: 'How does a template work?' },
    { h: 'Blanks for what changes', p: [
      'Fixed parts stay written. Changing parts sit in [brackets], such as [client name] or [deadline].',
      'Keep facts that rarely change inside, such as your role. Never passwords. Filling two blanks takes seconds. The next reply then takes two edits.',
    ], pic: true, next: 'How does he know it really works?' },
    { h: 'Test twice before keeping', p: [
      'He runs each template on two different cases. One success can be luck.',
      'If the second fails, he fixes the template, not just that one answer. Then it goes into a note he can open on his phone.',
    ], next: 'Borrowed prompts can disappoint.' },
  ],
  pic: ['flow', 'Task you repeat', 'Template', 'Two tests', 'Keep or fix'],
  slip: { p: [
    'Raka saves fifty “magic prompts” from social media and tests none.',
    'They do not know his clients. Three tested ones of his own beat fifty borrowed ones.',
  ] },
  recap: [
    'Template the tasks you repeat.',
    'Mark changing parts in brackets.',
    'Test on two cases before keeping.',
  ],
  example: {
    q: 'What goes in brackets in a reply template?',
    a: '[customer name], [their question], [price or date]. Your tone and rules stay written, because they do not change.',
  },
  q: [
    ['A prompt is worth keeping when it', 'works on two real cases', 'was copied from a very popular post on social media', 'is much longer than all of your other saved prompts', 'It will be used again, so it must work again.', 3],
    ['[Brackets] in a template mark', 'what changes each time', 'the parts that the model is free to ignore completely', 'secret instructions that only the model can ever see', 'Blanks make it quick to fill.', 2],
    ['Fixed context worth including:', 'your role and usual reader', 'the weather on the particular day that you wrote it', 'the passwords for the accounts that you work with', 'These rarely change.', 2],
  ],
  real: {
    s: 'On a busy day you want to paste, fill two blanks and be done.',
    steps: ['List five repeated tasks and pick three.', 'Turn each into a template.', 'Test each twice.'],
    prompt: 'Help me turn a repeated task into a reusable prompt.\nThe task: [describe]. Last time: [example].\nAsk me up to 4 questions about what varies and what stays. Then give me the template with [blanks].',
    free: 'A free chat and a notes app.',
  },
  hw: {
    task: 'Put three templates in a document and add the link under Projects.',
    check: ['Three templates with blanks', 'Each says when to use it', 'Each tested twice'],
    model: '1. Meeting summary: decisions, owners, dates. 2. Study helper: quiz me one question at a time. 3. Customer reply: apologise once, fix, next step.',
  },
},
];
