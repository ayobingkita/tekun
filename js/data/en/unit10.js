// Unit 10, sessions 37-40: Claude Code. One story: Wulan, a designer, builds a small site for her class.
export default [
{
  t: 'Claude Code: install and first session', f: 'building',
  goal: 'Let an agent work in one folder, with you approving.',
  cards: [
    { h: 'Copy, paste, get lost', p: [
      'Wulan, a designer, is building a class website with help from a chat. She copies code from the chat into files, and somewhere along the way a piece goes missing. Now nothing works and she cannot tell where.',
      'The chat cannot see her folder. It only sees what she remembers to paste.',
    ], next: 'What if the AI could work in the folder itself?' },
    { h: 'An agent in your folder', p: [
      'Claude Code is Anthropic’s coding agent. It reads the files in a project, edits them and runs commands, and you approve what it does.',
      'It runs in a desktop app, in editors, on the web or in a terminal. It needs a paid plan or API credit.',
      'Think of an assistant sitting at your desk instead of answering by letter.',
    ], next: 'Where should that assistant sit?' },
    { h: 'One project, one folder', p: [
      'She makes a folder just for the class site and starts there. The agent can reach what is in that project, not her tax files or client work.',
      'Her first request is gentle: “Explain what is in this project.” She reads before she lets it change anything.',
    ], next: 'How does the work go after that?' },
    { h: 'Ask, approve, check', p: [
      'She asks for one small change. It shows what it will do, she approves, it edits, and then she opens the page to see.',
      'Shift+Tab changes how much it may do without asking. While learning, keep it asking.',
      'It is like reviewing a designer’s draft before it goes out.',
    ], pic: true, next: 'One starting mistake is easy to make.' },
  ],
  pic: ['cycle', 'Ask', 'It proposes', 'You approve', 'You check'],
  slip: { p: [
    'Wulan starts it in her home folder, “so it can find everything”.',
    'Then it can reach everything too. Open it inside one project folder, and keep personal files out.',
  ] },
  recap: [
    'Claude Code works directly on project files.',
    'Start it inside one project folder.',
    'Ask small, read the change, then approve.',
  ],
  example: {
    q: 'It offers to delete five “unused” files. You are not sure. What do you do?',
    a: 'Say no for now. Ask why each is unused and ask it to move them into a folder instead. Check the site still works before deleting anything.',
  },
  q: [
    ['Where should you start it?', 'inside one project folder', 'at the top of your drive', 'in all your downloads', 'It can only reach that project.', 2],
    ['A good first request is', 'explain this project', 'rewrite everything', 'delete unused folders', 'Understand before changing.', 2],
    ['Shift+Tab changes', 'how much it may do without asking', 'the model’s language', 'the font size', 'It sets the permission mode.', 3],
  ],
  real: {
    s: 'You have a small project folder and want a second pair of hands.',
    steps: ['Open the folder in Claude Code.', 'Ask it to explain the project.', 'Ask for one small change and check the result.'],
    prompt: 'I am a designer and new to code. Read this project and explain it in everyday words. Then suggest one small improvement and wait for my yes. After editing, tell me how to check it with my own eyes.',
    free: 'No paid plan: paste one file into a free chat and apply the change yourself.',
    paid: 'Claude Code needs a paid plan or API credit.',
    code: 'Windows PowerShell:\nirm https://claude.ai/install.ps1 | iex\n\nmacOS or Linux:\ncurl -fsSL https://claude.ai/install.sh | bash',
    codeNote: 'These install the terminal version. Then type claude inside your project folder. If you prefer buttons, use the desktop app.',
  },
  hw: {
    task: 'Complete one small change with approval, or write the request you would give it.',
    check: ['The change was read before accepting', 'You checked the result yourself', 'You can say what changed'],
    model: 'Asked it to make the menu readable on phones. It changed one style file. Checked on my phone: fixed.',
  },
},
{
  t: 'CLAUDE.md and plan mode', f: 'building',
  goal: 'Give lasting instructions and ask for a plan first.',
  cards: [
    { h: 'It keeps forgetting', p: [
      'Every new session, Wulan repeats herself: “Use Indonesian. Do not touch the logo file.” One day she forgets, and the logo changes.',
      'It is like briefing a new freelancer every morning from zero. There is a better way.',
    ], next: 'Where can the standing rules live?' },
    { h: 'A note it reads every time', p: [
      'A file named CLAUDE.md in the project is read at the start of each session. It holds what the agent cannot work out alone: how to check the site, your conventions, things never to do.',
      'Think of it as the brand guide pinned at the desk.',
    ], next: 'Should she write everything she can think of?' },
    { h: 'Short and checkable', p: [
      'No. Long lists get followed less well. She keeps the facts that matter and cuts wishes such as “write good code”.',
      '“Never edit logo.svg” and “dates look like 2027-05-03” can be followed and checked. Typing /init writes a first draft she can trim.',
    ], next: 'What about bigger changes?' },
    { h: 'Plan first', p: [
      'For anything bigger than a small edit, she uses plan mode: the agent looks around and proposes without changing files.',
      'She corrects the plan, then approves. Changing a plan takes a sentence; undoing a wrong build takes an evening. It is your wireframe stage.',
    ], pic: true, next: 'One kind of rule does nothing.' },
  ],
  pic: ['flow', 'Look around', 'Plan', 'You approve', 'Build and check'],
  slip: { p: [
    'Wulan writes “Be careful and do your best.”',
    'It cannot act on that. Write facts and checks: what to run, what to open, what never to touch.',
  ] },
  recap: [
    'CLAUDE.md holds standing facts and rules.',
    'Keep it short and checkable.',
    'Plan first for bigger changes.',
  ],
  example: {
    q: 'Turn “make it look consistent” into a useful line.',
    a: '“Use only the colours and fonts in style.css. Headings are sentence case. After a change, open index.html on a narrow window.”',
  },
  q: [
    ['The most useful line is', 'Never edit logo.svg', 'Be an excellent programmer', 'Make things nice', 'It can be followed and checked.', 2],
    ['Plan mode is for', 'deciding before anything changes', 'hiding the changes', 'removing the limit', 'A plan is easy to correct.', 3],
    ['A CLAUDE.md file should be', 'short, with what matters', 'as long as possible', 'full of compliments', 'Long lists are followed less well.', 2],
  ],
  real: {
    s: 'The agent keeps doing something you already corrected.',
    steps: ['Type /init in the project.', 'Cut it to what is true and useful.', 'Plan one change before building.'],
    prompt: 'Look at this project and suggest a CLAUDE.md under 30 lines: what it is, how to check it, conventions you can see, and what needs my approval. Mark anything you are guessing, and explain in everyday words.',
    free: 'Write the note yourself and paste it at the start of a free chat.',
    paid: 'Claude Code.',
  },
  hw: {
    task: 'Write a standing note for your project and use a plan for one change.',
    check: ['Facts and checks, not wishes', 'Guesses removed', 'The plan was corrected before approval'],
    model: 'Note: never edit logo.svg; text in Indonesian; check on phone width. The plan wanted a new library; I said use what we have.',
  },
},
{
  t: 'Skills, MCP, subagents and hooks', f: 'agents',
  goal: 'Pick the right add-on for the problem.',
  cards: [
    { h: 'Four strange words', p: [
      'Wulan reads about skills, MCP, subagents and hooks, and feels she is behind. She wonders if she must set up all four.',
      'She does not. Each solves a different annoyance. You do not need all four on day one.',
    ], next: 'Which one is for repeating a routine?' },
    { h: 'Skills and MCP', p: [
      'A skill is a written procedure the agent opens when it fits, such as “how we publish the site”.',
      'MCP is a plug to an outside service, such as a browser or a database. A skill adds know-how; MCP adds reach.',
    ], next: 'And the other two?' },
    { h: 'Subagents', p: [
      'A subagent is a helper with its own fresh memory for side jobs, such as searching every page for broken links, or reviewing a change.',
      'Its clutter stays out of your main conversation, and it does not carry your assumptions, like asking a colleague who has not seen the drafts.',
    ], next: 'What if something must happen every single time?' },
    { h: 'Hooks', p: [
      'A hook is a command that runs automatically on an event, for example shrinking images after every edit.',
      'A written rule can be forgotten. A hook runs whether anyone remembers or not, like an automatic export setting.',
      'Ask AI to set one up, then test that it fires.',
    ], pic: true, next: 'More is not better here.' },
  ],
  pic: ['vs', 'You need', 'A routine|An outside service|It must always happen', 'Use', 'A skill|MCP|A hook'],
  slip: { p: [
    'Wulan adds ten services “in case”.',
    'Each takes space in the agent’s memory and widens what a mistake can reach. Add one when a real annoyance appears.',
  ] },
  recap: [
    'Skill for routines, MCP for outside services.',
    'Subagent for side work and fresh review.',
    'Hook for things that must always happen.',
  ],
  example: {
    q: 'After every edit, the site must be checked for spelling. Which add-on?',
    a: 'A hook, because it must happen every time. A note saying “please check spelling” can be skipped.',
  },
  q: [
    ['Do something after every edit, without fail', 'a hook', 'a polite note', 'a subagent', 'A hook runs even if forgotten.', 3],
    ['To reach an outside service, use', 'MCP', 'plan mode', 'a longer note', 'It needs a new connection.', 1],
    ['For review with fresh eyes, use', 'a subagent', 'a hook', 'a longer chat', 'It does not carry your assumptions.', 2],
  ],
  real: {
    s: 'You keep doing the same chore by hand after changes.',
    steps: ['Describe the chore.', 'Ask which add-on fits and why.', 'Try the smallest version.'],
    prompt: 'I keep doing this by hand: [describe]. Should it be a note in CLAUDE.md, a skill, an MCP connection, a subagent or a hook? Explain the choice in everyday words and show the smallest version.',
    free: 'Any free chat can help you choose and draft.',
    paid: 'Claude Code.',
    code: 'claude mcp add --transport http <name> <url>\nclaude mcp list',
    codeNote: 'The first line connects an online MCP service; replace the words in brackets. The second shows what is connected.',
  },
  hw: {
    task: 'Add one add-on to your project, or write which one you would add and why.',
    check: ['The choice has a reason', 'You tested or planned a test', 'You know what it can reach'],
    model: 'A skill for publishing: check links, check phone width, then upload. Tried it on a small change.',
  },
},
{
  t: 'Project: ship a small site with an agent', f: 'building',
  goal: 'Put online something you directed and understand.',
  cards: [
    { h: 'Small enough to finish', p: [
      'Wulan first wants login, chat and a photo gallery. After two evenings she has half of each.',
      'She cuts it to one page with the class schedule and a study timer. A small thing online beats a large thing on her laptop.',
    ], next: 'The agent says it works. Is that enough?' },
    { h: 'Try it yourself', p: [
      'She opens it on her phone, types a negative number into the timer, and it accepts it.',
      'The agent said “done” and believed it. Your eyes and fingers are the test, the way you check a print before signing it off.',
    ], pic: true, next: 'How does she put it online?' },
    { h: 'Publish it', p: [
      'GitHub Pages hosts simple websites free. The agent can guide each step.',
      'Before making anything public, she checks that no passwords, keys or classmates’ private details are in the folder. Public things get copied quickly. Anyone with the link can read it.',
    ], next: 'Can she explain it?' },
    { h: 'Understand what you shipped', p: [
      'She asks for a walkthrough in everyday words and writes a short note: what it is for, what is in it, how to change the schedule.',
      'If someone asks how it works, she can answer.',
    ], next: 'One sentence should not be trusted alone.' },
  ],
  pic: ['flow', 'Plan', 'Build', 'Try it', 'Publish'],
  slip: { p: [
    '“Everything works!” says the agent, and Wulan publishes at once.',
    'Open it, click it, type nonsense into it. Only then publish.',
  ] },
  recap: [
    'Keep the first version tiny.',
    'Test it yourself, on a phone, with wrong input.',
    'Check for private data, then publish and explain it.',
  ],
  example: {
    q: 'The timer accepts “-5 minutes”. How do you report it to the agent?',
    a: '“When I type -5 the timer starts anyway. It should only accept 1 to 120 and show a message.” Then try -5, 0 and 500 again.',
  },
  q: [
    ['GitHub Pages suits', 'a simple website', 'a private database with logins', 'training a large model', 'It only serves files.', 2],
    ['Before going public, check', 'no keys or personal data', 'an even number of files', 'a very long name', 'Public things get copied.', 2],
    ['The agent says it works. You', 'open it and try it yourself', 'publish at once', 'ask it to repeat that', 'Only trying shows it works.', 1],
  ],
  real: {
    s: 'People you know would use a simple page: a schedule, a booking info page, a timer.',
    steps: ['Write five lines: who, what job, must work on a phone.', 'Ask for a plan, then build.', 'Test, publish and test again.'],
    prompt: 'I am a designer. Help me build a simple website with no build step.\nUsers: [..]. Job: [..]. Must work on a small phone.\nPlan first. After building, list what you did not check, then guide me to publish with GitHub Pages.',
    free: 'Make the files with a free chat and upload them on github.com.',
    paid: 'Claude Code can do the steps with you.',
  },
  hw: {
    task: 'Publish the site and add its link under Projects.',
    check: ['It opens on a phone', 'A note explains what and why', 'You tried a wrong input'],
    model: 'Study timer live. Accepted negative minutes at first; fixed. Tested on an old phone and a laptop.',
  },
},
];
