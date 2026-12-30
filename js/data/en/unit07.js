// Unit 7, sessions 25-28: Connecting and automating. One story: Fajar, a designer who runs a small studio.
export default [
{
  t: 'Connectors: let AI read your tools', f: 'agents',
  goal: 'Connect one service safely and use it.',
  cards: [
    { h: 'Copy, paste, every Monday', p: [
      'Fajar runs a small design studio. Every Monday he copies his calendar into a chat, then client emails, then deadlines, so the AI can plan his week.',
      'Twenty minutes of copying to save ten. He feels like the assistant’s assistant.',
    ], next: 'Why can it not just look?' },
    { h: 'A door you open yourself', p: [
      'A connector lets the assistant search or act inside a service such as your email, calendar or drive, after you sign in and approve it.',
      'Without it, the AI only sees what you paste. With it, it can fetch what it needs when you ask.',
    ], next: 'Is each app wired up separately?' },
    { h: 'One plug shape', p: [
      'Many connectors use MCP, the Model Context Protocol, an open standard for linking AI apps to tools.',
      'Like a common charging plug: a tool built this way can work with many AI apps. You do not need to build it, only to recognise the name.',
    ], pic: true, next: 'Should he connect everything?' },
    { h: 'Give the smallest key', p: [
      'Connect only what the task needs, and prefer read-only. A weekly plan needs to see the calendar, not delete events.',
      'Read anything before it is sent or changed, and disconnect what you stop using.',
    ], next: 'Enthusiasm on day one can backfire.' },
  ],
  pic: ['flow', 'You ask', 'Assistant', 'Connector', 'Your calendar'],
  slip: { p: [
    'Fajar connects mail, drive, calendar, payments and chat in one afternoon.',
    'Each one gives a mistake, or a hidden instruction inside an email, more to reach. Start with one.',
  ] },
  recap: [
    'A connector lets AI read or act in your tools.',
    'MCP is the shared standard many use.',
    'Give the least access and check before sending.',
  ],
  example: {
    q: 'You want a summary of this week’s meetings. Which access?',
    a: 'Read-only calendar. If it asks for permission to edit or delete, you can say no, since a summary does not need it.',
  },
  q: [
    ['MCP is', 'a standard linking AI and tools', 'a paid Claude model that is sold only to large businesses', 'a special type of spreadsheet file used for schedules', 'It is one common way to connect.', 2],
    ['For a calendar summary, give', 'read access only', 'permission to read, edit and delete every event in it', 'full control of all your accounts, to save setup time', 'A summary only reads.', 3],
    ['Before it sends an email, you', 'read the draft and recipient', 'approve all future sending at once so it goes faster', 'close the application and hope that it went out right', 'Sending cannot be undone.', 3],
  ],
  real: {
    s: 'Every Monday you piece together your week from calendar and mail.',
    steps: ['In Claude, open Customize, then Connectors.', 'Connect one service with least access.', 'Ask for a summary and check it.'],
    prompt: 'Look at my calendar for the next 7 days. List fixed commitments by day, point out clashes and suggest two free blocks of 90 minutes. Do not create or change anything.',
    free: 'Claude connectors are available on the free plan.',
  },
  hw: {
    task: 'Connect one service, ask one useful question, then review what access you gave.',
    check: ['One connector used', 'Answer checked at the source', 'Access kept or removed on purpose'],
    model: 'Calendar, read only. It found a real clash but missed a second calendar, so I learned what it could see.',
  },
},
{
  t: 'Skills: teach a procedure once', f: 'agents',
  goal: 'Package a routine so it is followed every time.',
  cards: [
    { h: 'The same long instructions', p: [
      'Every project handover, Fajar pastes the same page: file names, export sizes, what to list for the client. When he is rushed he skips a line, and a client gets the wrong logo size.',
      'He knows the steps. He is tired of repeating them.',
    ], next: 'Can he teach it once?' },
    { h: 'A recipe card', p: [
      'A skill is a folder holding a file called SKILL.md: a name, a short description of when to use it, and the steps.',
      'It can include examples. Think of the studio’s handover checklist, written so the assistant can follow it too.',
    ], next: 'How does it know when to use it?' },
    { h: 'The description is the trigger', p: [
      'The assistant reads the short descriptions first and opens a skill only when one matches.',
      '“Use when packaging final logo files for a client” works. “Helpful design stuff” will rarely be picked at the right time.',
    ], pic: true, next: 'Is this different from a Project?' },
    { h: 'Place or procedure', p: [
      'Facts about one client belong in a Project. A routine that applies to any client is a skill.',
      'He writes the steps, asks Claude to turn them into a skill, then tests it in a fresh chat with a real job.',
    ], next: 'Downloaded skills need care.' },
  ],
  pic: ['flow', 'Request', 'Match description', 'Open skill', 'Follow steps'],
  slip: { p: [
    'Fajar installs a stranger’s popular skill without opening it.',
    'A skill is instructions, sometimes code, that your assistant will follow. Read it first.',
  ] },
  recap: [
    'A skill stores a procedure once.',
    'Its description decides when it loads.',
    'Read any skill before trusting it.',
  ],
  example: {
    q: 'Write a description for an invoice skill.',
    a: '“Creates the studio’s invoice from a job summary. Use when asked to bill a client.” It says what and when.',
  },
  q: [
    ['What decides if a skill loads?', 'its description', 'the total size of the folder that the skill is stored in', 'the date on which you happened to create the skill folder', 'The description says when.', 2],
    ['Best candidate for a skill:', 'how you package every handover', 'the thing that you happened to order for lunch this Tuesday', 'one question that you asked once and will never ask again', 'Skills are for repeats.', 3],
    ['Before using a downloaded skill', 'read its files', 'trust it, as long as it has been given very many stars', 'try it on your most private client data to test it fully', 'The assistant will follow it.', 3],
  ],
  real: {
    s: 'You keep pasting the same long instructions.',
    steps: ['Write numbered steps.', 'Ask Claude to make a skill.', 'Test with a fresh chat.'],
    prompt: 'Help me make a skill from this procedure. Write a SKILL.md with a name, a one-line description of what it does and when to use it, numbered steps and one example.\n\nProcedure:\n[paste]',
    free: 'Claude Skills work on the free plan with code execution on, under Customize, then Skills.',
  },
  hw: {
    task: 'Write one SKILL.md and test it on two inputs.',
    check: ['Says what and when', 'Numbered concrete steps', 'Two results noted'],
    model: 'Meeting minutes: turns rough notes into decisions, owners, dates. Test 2 had no dates, so I added “no date set”.',
  },
},
{
  t: 'Automation: trigger, steps, check', f: 'agents',
  goal: 'Design a small workflow that runs without you.',
  cards: [
    { h: 'The inbox of requests', p: [
      'Clients send requests through a form. Fajar reads each one, labels it, copies it to a sheet and writes a first reply.',
      'At night he forgets one. A client waits three days and is upset, and he feels awful.',
    ], next: 'Can this run without him?' },
    { h: 'Trigger, steps, check', p: [
      'A trigger starts it, such as a new form reply. Steps move and change the information. A check lets a person approve.',
      'It is like a print production line: file arrives, gets prepared, gets proofed, then goes out.',
    ], next: 'Where does AI fit?' },
    { h: 'AI only for the messy part', p: [
      'Adding a row or a date follows a fixed rule, which is cheap and predictable.',
      'Sorting a rambling message into “new job”, “change” or “complaint” is fuzzy. That step suits AI, and nothing else needs it.',
    ], pic: true, next: 'What tools build this?' },
    { h: 'Build it safely', p: [
      'Zapier, Make and n8n offer free options with limits. The first two are visual; n8n you can also host yourself.',
      'He does the chore by hand a few times first, and lets AI replies arrive as drafts for him to read.',
    ], next: 'Skipping the manual step causes chaos.' },
  ],
  pic: ['flow', 'New form reply', 'AI sorts it', 'Add to sheet', 'Draft for you'],
  slip: { p: [
    'Fajar automates a process he has never written down.',
    'Unclear steps become fast, confident mistakes. Do it by hand and list each step first.',
  ] },
  recap: [
    'A workflow is trigger, steps and check.',
    'Use rules where rules work, AI for messy input.',
    'Start with drafts that a person reads.',
  ],
  example: {
    q: 'Which step needs AI: saving attachments, or judging whether a message is urgent?',
    a: 'Judging urgency. Saving a file is a fixed rule.',
  },
  q: [
    ['Which part should use AI?', 'sorting messy complaints', 'adding today’s date into a new row of the spreadsheet', 'copying every attachment into the same single folder', 'Fuzzy input suits a model.', 2],
    ['The trigger is', 'the event that starts it', 'the final message that the workflow sends to the client', 'the monthly price of the tool that you decided to use', 'For example a new form reply.', 1],
    ['A safe first version sends replies', 'to you as drafts', 'straight to every client as soon as they are written', 'to everyone in your whole contact list all at once', 'Read them until you trust them.', 3],
  ],
  real: {
    s: 'Orders arrive as messy messages and someone retypes them.',
    steps: ['Write the manual steps.', 'Draw trigger, steps and check.', 'Build with test data.'],
    prompt: 'I want to automate: [describe]. Draw it as trigger, numbered steps and a human check. For each step say if a fixed rule is enough or it needs AI, and what happens if it fails.',
    free: 'Free tiers of Zapier, Make or n8n.',
    paid: 'Higher volume needs a paid plan.',
  },
  hw: {
    task: 'Design one workflow, including what happens on failure.',
    check: ['Trigger, steps and check', 'AI only where needed', 'A failure case handled'],
    model: 'Form reply, AI labels it, add to sheet, complaints notify me. Unsure labels go to a “check” row.',
  },
},
{
  t: 'Project: automate one weekly chore', f: 'agents',
  goal: 'Build a workflow that saves you time.',
  cards: [
    { h: 'Is it really worth it?', p: [
      'Fajar wants to automate everything at once. His last attempt took a weekend and saved five minutes a month.',
      'This time he writes down the one chore he dreads most: sorting client requests, 40 minutes every week.',
    ], next: 'What does he do before building?' },
    { h: 'Measure first', p: [
      'How long does it take, and how often? Without this number he cannot tell later whether it helped.',
      'Then the smallest version: form, label, sheet. Nothing fancy, like a first rough layout. He times it with his phone on Monday.',
    ], next: 'It worked once. Done?' },
    { h: 'Break it on purpose', p: [
      'An empty field. Two requests in one message. Another language. A voice note.',
      'Workflows fail on ugly input. Better he finds it now than a client finds it. He writes what should happen for each.',
    ], pic: true, next: 'And after it goes live?' },
    { h: 'Keep an off switch', p: [
      'He knows how to pause it and where to read what it did.',
      'After a week he compares the time with his first number, admits what still fails, and writes it up in a few lines.',
    ], next: 'One success is easy to trust too much.' },
  ],
  pic: ['flow', 'Time it', 'Build', 'Break it', 'Run a week'],
  slip: { p: [
    'It works on the first test message and Fajar calls it done.',
    'That message was written by him, so it was tidy. Real clients are not.',
  ] },
  recap: [
    'Measure the chore first.',
    'Test with messy input.',
    'Keep a log and an off switch.',
  ],
  example: {
    q: 'Before: 40 minutes a week. After: 10 minutes of checking. What do you report?',
    a: 'About 30 minutes saved a week, plus what still needs hand work. An honest limit makes the number believable.',
  },
  q: [
    ['The best proof that it helped is', 'time saved versus before', 'the number of separate steps that the workflow contains', 'how modern and popular the automation tool happens to be', 'Minutes can be measured.', 1],
    ['A good test input is', 'a message missing a field', 'one perfect and typical example that you wrote yourself', 'a short recording of a completely blank computer screen', 'Unusual input shows breaks.', 2],
    ['A log lets you', 'see what ran and what failed', 'make the whole workflow run noticeably faster than before', 'avoid ever needing to look at or check the results again', 'Otherwise failures hide.', 3],
  ],
  real: {
    s: 'Pick the chore you most want to stop doing.',
    steps: ['Time it once.', 'Build the smallest version.', 'Run five inputs, two of them bad.'],
    prompt: 'Here is my workflow: [steps]. Give 8 test inputs likely to break it and the correct behaviour for each.',
    free: 'A free automation tier, or a saved prompt and a spreadsheet.',
  },
  hw: {
    task: 'Write a short case note: problem, workflow, tests, time saved. Add the link under Projects.',
    check: ['Before and after time', 'Five test inputs', 'One limit admitted'],
    model: '30 minutes of retyping became 6 of checking. One of five tests failed on voice notes, which I do by hand.',
  },
},
];
