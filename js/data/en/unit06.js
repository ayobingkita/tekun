// Unit 6, sessions 21-24: Using AI responsibly. One story: Eka, a junior designer at a small agency.
export default [
{
  t: 'Private data', f: 'judgement',
  goal: 'Decide what may go into an AI tool.',
  cards: [
    { h: 'The screenshot she nearly sent', p: [
      'Eka, a junior designer, wants help replying to an angry client. She is about to paste a screenshot of the whole chat: name, phone number, payment details.',
      'Her finger stops. Is this okay? Nobody ever told her, and she is a bit scared to ask.',
    ], next: 'Where does that screenshot go?' },
    { h: 'Assume it leaves your laptop', p: [
      'What you type is processed on a company’s servers. Settings decide things such as whether your chats may help train future models.',
      'Open those settings once and choose on purpose. It takes five minutes, like checking who can view a shared folder.',
    ], next: 'What should never go in?' },
    { h: 'A simple line', p: [
      'Keep out passwords, API keys (secret codes for software), ID numbers such as NIK, bank details, health records and others’ private messages.',
      'Client work goes in only if your agency allows that tool. Public information and your own drafts are usually fine.',
    ], pic: true, next: 'Can she still get help with the angry client?' },
    { h: 'Mask and trim', p: [
      'Yes. She writes “the client” instead of the name and removes numbers. The reply does not depend on who the person is.',
      'Indonesia’s Personal Data Protection Law (UU 27/2022) also makes careless handling of other people’s data a legal matter.',
    ], next: 'The quickest way is often the leakiest.' },
  ],
  pic: ['vs', 'Fine to share', 'Public information|Your own draft|Made-up sample data', 'Keep out', 'Passwords and keys|ID and bank numbers|Others’ private data'],
  slip: { p: [
    'Eka uploads the whole customer spreadsheet because copying one row is fiddly.',
    'Hundreds of people are now in a chat they never agreed to. Send only what the question needs.',
  ] },
  recap: [
    'What you type leaves your device.',
    'Never paste secrets, IDs or others’ private data.',
    'Mask names and send only what is needed.',
  ],
  example: {
    q: 'You want help with a polite reply about a late payment. What do you paste?',
    a: 'The complaint with names, numbers and account details removed, plus the tone you want.',
  },
  q: [
    ['For a complaint reply, send', 'it with names and numbers removed', 'the screenshot that clearly shows the client’s phone number', 'your whole customer database so that it has full context', 'The reply needs no identity.', 3],
    ['Which must never be pasted?', 'an API key', 'a press release that the company has already made public', 'a recipe for a cake that you found in an old cookbook', 'A leaked key can be used by others.', 2],
    ['No tool is approved at work. You', 'ask before using work data', 'use your own personal account and simply keep quiet about it', 'assume that small files are fine and do not really count', 'The data is theirs to decide about.', 2],
  ],
  real: {
    s: 'A colleague asks you to paste a payslip into a chatbot to check tax.',
    steps: ['List what the task truly needs.', 'Make a masked version.', 'Ask using only that.'],
    prompt: 'I will paste text that I have anonymised. Before helping, say if anything still identifies a person or looks sensitive, and how to mask it.\n\n[paste]',
    free: 'Any free AI chat; check its privacy settings.',
  },
  hw: {
    task: 'Open the privacy settings of your AI tools. Note what each does with chats and what you changed.',
    check: ['One tool checked', 'Training setting described', 'One habit to change'],
    model: 'Checked two apps, set training as I want, deleted old chats with client names. New habit: mask before pasting.',
  },
},
{
  t: 'Bias, copyright and honesty', f: 'judgement',
  goal: 'Use AI work in a way you can defend.',
  cards: [
    { h: 'The designer who was “not a fit”', p: [
      'Eka’s boss asks AI to rank applicants for an internship. One strong portfolio lands low with the note “may not fit the team”.',
      'Nothing explains why. Eka notices the applicant is from a small town and feels uneasy.',
    ], next: 'Could the AI be unfair?' },
    { h: 'It learned from us', p: [
      'Models learn from human text, including its unfair habits.',
      'Watch out wherever people get ranked: hiring, grading, lending. The output sounds neutral, which makes it easy to trust, a bit like a clean chart built on skewed data.',
    ], next: 'How can she find out?' },
    { h: 'Swap one detail', p: [
      'She runs the same portfolio twice and changes only the name and hometown.',
      'If the verdict changes, that is a warning. A person must look, decide and be able to explain the decision.',
    ], pic: true, next: 'What about using AI for her own design work?' },
    { h: 'Credit and honesty', p: [
      'She does not ask it to copy a living illustrator’s piece or a brand’s artwork.',
      'She follows the agency’s and client’s rules on saying AI was used, and never presents a generated photo or quote as real evidence.',
    ], next: 'A number can feel fairer than it is.' },
  ],
  pic: ['vs', 'Version A', 'Same portfolio|Name from one place', 'Version B', 'Same portfolio|Name from another'],
  slip: { p: [
    'The boss says, “The AI scored it, so it is objective.”',
    'It is one opinion from a tool with blind spots. A person remains responsible for the choice.',
  ] },
  recap: [
    'Models can carry bias.',
    'Swap one identity detail to test.',
    'Respect others’ work and be honest about AI.',
  ],
  example: {
    q: 'A client bans AI images. You have an idea made with AI. What now?',
    a: 'Do not deliver it. Sketch or shoot your own version. You may tell them how you explored ideas if their rules allow that.',
  },
  q: [
    ['The swap test checks whether', 'identity alone changes the answer', 'the model is able to write in two quite different styles', 'the second answer that it gives is longer than the first', 'A name should not change results.', 2],
    ['A client bans AI images. You', 'make your own instead', 'use AI anyway and then edit the result a little by hand', 'use AI and simply do not mention it to the client at all', 'Their rule decides it.', 3],
    ['For ranking applicants, AI is', 'one input a person owns', 'the final decision, so that emotion is removed from it', 'something to keep secret from the rest of the hiring team', 'People stay responsible.', 2],
  ],
  real: {
    s: 'You are asked to shortlist applicants with AI help.',
    steps: ['Write criteria before seeing names.', 'Run two identical profiles with different names.', 'Compare the wording too.'],
    prompt: 'Score this profile from 1 to 5 against only these criteria: [criteria]. Quote the line that supports each score.\n\n[profile]',
    free: 'Two separate free chats.',
  },
  hw: {
    task: 'Run one swap test and report what differed, even if nothing did.',
    check: ['One detail changed', 'Both outputs compared', 'A rule you would add'],
    model: 'Scores matched, but one was “assertive” and the other “supportive”. Rule: describe only actions and results.',
  },
},
{
  t: 'Claude, ChatGPT, Gemini and others: test them yourself', f: 'judgement',
  goal: 'Choose a tool using your own tasks.',
  cards: [
    { h: '“Which one is best?”', p: [
      'The agency wants to pay for one AI tool. A colleague shares a ranking from a video: “Tool X wins.”',
      'Eka suspects the video’s tasks have nothing to do with their work. She also does not want to look like she is guessing.',
    ], next: 'Why not trust the ranking?' },
    { h: 'The leader keeps changing', p: [
      'Every few months a different tool leads at something. A ranking from last year is probably stale.',
      'And “best at maths” says little about writing Indonesian captions. It is like choosing a font from someone else’s brief.',
    ], next: 'So how does she test?' },
    { h: 'Your tasks, a blind score', p: [
      'Three real tasks, the same prompt in each tool, criteria written first.',
      'A colleague hides the tool names, so favourites cannot tilt the score. It is a blind review, like judging design entries without the names.',
    ], pic: true, next: 'Is quality the only thing that counts?' },
    { h: 'Look past the text', p: [
      'Price, free limits, language quality, privacy terms, and whether it connects to the team’s files.',
      'A slightly weaker writer that reaches your drive may save more time than a brilliant one that cannot.',
    ], next: 'A long answer can fool the judge.' },
  ],
  pic: ['flow', '3 real tasks', 'Same prompt', 'Blind score', 'Pick'],
  slip: { p: [
    'Eka picks the tool whose answers are longest and politest.',
    'Length is not quality. Score against the criteria you wrote before reading.',
  ] },
  recap: [
    'Rankings go stale.',
    'Test with your tasks and score blind.',
    'Weigh price, limits, privacy and connections.',
  ],
  example: {
    q: 'What is a fair test for caption writing?',
    a: 'Give all tools the same product facts and rules. Remove the names, then score each caption on the rules.',
  },
  q: [
    ['The fairest comparison uses', 'the same prompt for each', 'your most careful prompt for the tool that you like best', 'a completely different task for each of the three tools', 'Then differences come from tools.', 2],
    ['Why hide the tool names?', 'expectations cannot tilt scores', 'it makes every one of the tools answer a great deal faster', 'because the names of the tools are meant to be confidential', 'You may favour a familiar name.', 2],
    ['A better tool cannot reach your files', 'weigh that as part of quality', 'ignore it, since only the quality of the text should matter', 'choose whichever of them has the nicest looking logo', 'Connection saves daily work.', 3],
  ],
  real: {
    s: 'Someone asks which subscription is worth paying for.',
    steps: ['Pick three tasks with pass rules.', 'Run them in free tiers.', 'Score blind, then check price.'],
    prompt: 'I am comparing AI tools. My task: [task with context]. A good answer must: 1) [rule] 2) [rule] 3) [rule].',
    free: 'Free tiers of Claude, ChatGPT and Gemini.',
  },
  hw: {
    task: 'Run your three-task comparison and say which tool you would use for each.',
    check: ['Rules written first', 'Same prompts', 'A reason per task'],
    model: 'Long documents: A. Indonesian captions: B. Sheets: tie. I will not pay yet because free limits are enough.',
  },
},
{
  t: 'Project: your personal AI rules', f: 'judgement',
  goal: 'Write the rules you will follow.',
  cards: [
    { h: '“So how do you use AI?”', p: [
      'A new client asks Eka this in a meeting. She mumbles, “Carefully.” It sounds weak, and she knows it.',
      'She has habits by now. She has never written them down. The client waits for a real answer.',
    ], next: 'What makes a rule useful?' },
    { h: 'Specific enough to break', p: [
      '“I open every link before I quote it” is a rule. “I use AI responsibly” is a wish.',
      'If you cannot tell whether you broke it, it will not guide you at 11 pm before a deadline.',
    ], next: 'What should the rules cover?' },
    { h: 'Four questions', p: [
      'What do I never share? What do I check? When do I say AI helped? What do I still do myself?',
      'Ten lines at most, short enough to remember without opening the file. One line for each habit is enough.',
    ], pic: true, next: 'Why keep any work for herself?' },
    { h: 'Keep your own eye', p: [
      'If AI writes every first idea, her judgement gets dull, and then she cannot tell good output from average.',
      'She keeps her first sketches by hand. Then she asks AI to find a situation where her rules give no answer. She rereads them when her tools or work change.',
    ], next: 'Vague rules look safe and protect no one.' },
  ],
  pic: ['stack', 'I do myself', 'I disclose', 'I verify', 'I never share'],
  slip: { p: [
    'Eka writes rules so soft that nothing could ever break them.',
    'Make each one something a friend could watch you do.',
  ] },
  recap: [
    'Write short rules you can check.',
    'Cover share, check, disclose and do myself.',
    'Review them when tools or work change.',
  ],
  example: {
    q: 'Turn “be careful with client data” into a rule.',
    a: '“I replace client names with roles before pasting anything.” You can see whether you did it.',
  },
  q: [
    ['Which is a usable rule?', 'Open links before citing', 'Always be careful and thoughtful whenever using any AI', 'Use technology in a way that is wise and responsible', 'You can tell if you did it.', 1],
    ['Why keep some work yourself?', 'to still judge output', 'because the models so often refuse to do the easy tasks', 'so that there is something to fill up your spare time', 'You check what you understand.', 3],
    ['Rules should be reviewed', 'when tools or work change', 'never again, once they have been written down carefully', 'only after someone has made a complaint about your work', 'Things change quickly.', 3],
  ],
  real: {
    s: 'A team asks how you use AI.',
    steps: ['Draft ten lines.', 'Ask the model for a loophole.', 'Tighten and save.'],
    prompt: 'Here are my personal rules for using AI:\n\n[rules]\n\nGive me two realistic situations where they would not tell me what to do.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Publish your rules without private details and add the link under Projects. This closes Beginner.',
    check: ['Ten lines or fewer', 'Covers the four areas', 'Each can be checked'],
    model: 'I never paste ID numbers. I open links before citing. I say when AI drafted if asked. I sketch first myself.',
  },
},
];
