// Unit 14, sessions 53-56: Agents and MCP. One story: Sari, a designer, and the booking helper for her photo studio.
export default [
{
  t: 'Design tools an agent can use well', f: 'agents',
  goal: 'Describe tools so clearly that the AI picks the right one.',
  cards: [
    { h: 'The wrong drawer', p: [
      'Sari shoots product photos in a small studio. She lets an AI agent answer booking messages. It can use two tools: one called “data” and one called “info”.',
      'A customer asks for a free slot on Friday. The agent opens the price list instead, then apologises, then tries again.',
      'The agent is not being silly. Imagine a new intern facing two drawers, both labelled “stuff”. They would guess too.',
    ], next: 'So what should a good label say?' },
    { h: 'Label it for a newcomer', p: [
      'A tool is one action you let the AI do, such as “look up free times”. The AI never sees inside it. It only reads the name, the description and what it must fill in.',
      'Sari renames it list_free_slots and writes: “Shows open studio times for one date. Use when a customer asks when they can come.” Now the choice is obvious.',
      'It is the same craft as naming layers so a teammate can find them.',
    ], pic: true, next: 'The right tool now opens. What should it hand back?' },
    { h: 'Hand back only what helps', p: [
      'Her first version returns the whole calendar, five years of it. The agent has to search a haystack, and all those rows fill the space it can hold in mind.',
      'She changes it to return the free times for that one day, a few short lines.',
      'Think of a mood board. Ten chosen images guide a client. A folder of four thousand does not.',
    ], next: 'And when something goes wrong?' },
    { h: 'Let mistakes explain themselves', p: [
      'The agent sends the date as “next Fri”. The tool cannot read it and answers “Error 1”. The agent has nothing to work with, so it tries the same thing again.',
      'Sari changes the message to: “Date must look like 2027-01-15.” On the next try the agent gets it right by itself.',
      'A good error says what was wrong and what to send instead. It is a kind note, not a slammed door.',
    ], next: 'One shortcut looks clever and is risky.' },
  ],
  pic: ['flow', 'Clear name', 'Few inputs', 'Short result', 'Helpful error'],
  slip: { p: [
    'To save time, Sari is tempted to give the agent one tool that can do anything with her booking file.',
    'One confused message could then delete every booking. Small, single-purpose tools limit how much one mistake can touch.',
  ] },
  recap: [
    'The AI chooses a tool by its name, description and inputs.',
    'Return short, relevant results.',
    'An error should say how to fix the problem.',
  ],
  example: {
    q: 'Sari has “get_booking” and “find_booking”, and the agent keeps mixing them up. What would you change?',
    a: 'If both do the same job, remove one. If not, put the difference in the names and descriptions, such as find_booking_by_phone and get_booking_by_number, and say when to use each.',
  },
  q: [
    ['The safest tool for checking an order is', 'get_order_status', 'run_any_command', 'do_anything', 'A narrow tool limits what can go wrong.', 1],
    ['A search tool returns 5,000 rows. Better:', 'return the best few, with filters', 'ask the AI to read faster', 'remove the description', 'Long results crowd out everything else.', 2],
    ['A helpful error says', 'what was wrong and what to send', 'only a number code', 'nothing at all', 'Then the agent can correct itself.', 3],
  ],
  real: {
    s: 'Describe three tools for a job you know, and see whether an AI can tell them apart.',
    steps: ['Pick a service: a salon, a class, your own freelance bookings.', 'Write a name and two sentences for three tools.', 'Paste the prompt with ten customer messages.'],
    prompt: 'I am not a programmer. Here are descriptions of tools an AI could use: [paste]. For each customer message below, which tool would you use, and what would you fill in? Tell me in plain words where the descriptions left you unsure.\n\n[10 messages]',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Write three tool cards for a real service: name, when to use it, what to fill in, and an error message.',
    check: ['Each tool does one thing', 'Each says when to use it', 'Each error explains the fix'],
    model: 'find_booking(phone), list_free_slots(date), request_booking(slot, name). The last one only makes a request that a person confirms.',
  },
},
{
  t: 'Build an MCP server', f: 'building',
  goal: 'Give your AI assistant a tool you asked for, built with AI’s help.',
  cards: [
    { h: 'Copy, paste, repeat', p: [
      'Every morning Sari opens her task file, copies it, pastes it into Claude and asks what is urgent. Every single morning.',
      'She wishes Claude could just look. There is a standard way to allow that, called MCP.',
      'Think of USB. One plug shape, and any device fits any computer. MCP does that for AI and your tools.',
    ], next: 'What are the two ends of the plug?' },
    { h: 'A server and a client', p: [
      'The small program that offers a tool is the MCP server. The app that uses it, such as Claude, is the client.',
      'You do not need a big computer. Sari’s server is a short file on her own laptop, with one job: read the task list and hand it over.',
    ], pic: true, next: 'Does Sari have to write that file herself?' },
    { h: 'Let the AI write it', p: [
      'She does not. She tells Claude what she wants, in plain words: “Make an MCP server that lists my unfinished tasks from tasks.txt. It may only read.”',
      'Claude writes the file and the setup steps. Her part is to try it: ask “what is left today?” and compare the answer with her real list.',
      'A designer briefs a developer in much the same way, then tests what comes back.',
    ], next: 'Two safety rules are worth knowing before you run it.' },
    { h: 'Read first, and keep quiet', p: [
      'First, start with a tool that only reads. A reading tool cannot delete your work while you are still learning how it behaves.',
      'Second, a server on your own computer talks to Claude through its normal text output. If the code prints extra messages there, the conversation breaks. Ask the AI to write any notes to a log instead.',
      'Treat whatever goes into your tool as something that could be wrong.',
    ], next: 'Here is the mistake that causes real damage.' },
  ],
  pic: ['flow', 'Assistant', 'MCP', 'Your server', 'Your data'],
  slip: { p: [
    'Sari is excited, so she adds “delete task” and “edit task” before checking that reading works.',
    'A half-tested delete tool is how a task list disappears. Make reading reliable first, then add actions that change things, one at a time, with your approval.',
  ] },
  recap: [
    'MCP is a standard plug between AI apps and your tools.',
    'You can ask AI to write the server, then test it yourself.',
    'Start with one tool that only reads.',
  ],
  example: {
    q: 'Sari asks Claude “what is left today?” and it says it cannot see any tasks. What would you check first?',
    a: 'Check that the server is connected in the app, and that tasks.txt is where the program looks. Then paste the error to the AI and ask it to explain in plain words. You do not need to read the code to report what you saw.',
  },
  q: [
    ['MCP is mainly', 'a standard plug for AI tools', 'a new kind of model', 'a design app', 'It lets any compatible assistant use your tool.', 0],
    ['The AI learns what your tool does from', 'its name, description and inputs', 'the colour of your laptop', 'the folder name', 'That is what it is shown.', 1],
    ['Your first tool should', 'only read', 'delete old files', 'send emails', 'Reading cannot damage anything.', 3],
  ],
  real: {
    s: 'You want your assistant to see your own task list.',
    steps: ['Make a file called tasks.txt with a few tasks.', 'Paste the prompt and follow the steps the AI gives.', 'Ask “what is left today?” and check against the file.'],
    prompt: 'I am a designer, not a programmer. Help me build a tiny MCP server on my computer with one read-only tool that lists unfinished tasks from tasks.txt. Give me one step at a time, tell me what I should see after each, and wait for me before the next.',
    free: 'The MCP software kit is free. Any app that supports MCP and has a free tier can test it.',
    paid: 'Claude Code.',
    code: 'from mcp.server import MCPServer\n\nmcp = MCPServer("tasks")\n\n@mcp.tool()\ndef open_tasks() -> str:\n    """List the tasks I have not finished, one per line."""\n    with open("tasks.txt", encoding="utf-8") as f:\n        return f.read() or "No open tasks."\n\nif __name__ == "__main__":\n    mcp.run(transport="stdio")',
    codeNote: 'The name, the sentence in triple quotes and the line above the function are all the AI learns about this tool. In Claude Code you connect it with: claude mcp add tasks -- uv run server.py',
  },
  hw: {
    task: 'Get one read-only tool working with your assistant, or, without installing anything, write the full brief you would give to build it.',
    check: ['One job, clearly described', 'It only reads', 'You wrote how you will test it'],
    model: 'Brief: list unfinished tasks from tasks.txt, read only. Test: ask “what is left today” and compare with the file line by line.',
  },
},
{
  t: 'Long tasks: context, memory and subagents', f: 'agents',
  goal: 'Help an agent stay on track through a long job.',
  cards: [
    { h: 'Halfway, it forgot', p: [
      'Sari asks an agent to write captions for 200 product photos. The first fifty are lovely. Around photo 130 it starts using a tone she had ruled out at the very beginning.',
      'You have felt this: after a long day of revisions, the first piece of feedback slips away.',
      'The agent has a limit too. What it can see at once is called its context, and it fills up.',
    ], next: 'What happens when it is full?' },
    { h: 'Summaries lose details', p: [
      'Some tools clear out old results. Others squeeze the earlier conversation into a short summary, which is called compaction.',
      'A summary keeps the gist and drops small things. “No exclamation marks” is exactly the sort of small thing that goes missing.',
    ], next: 'So where should an important rule live?' },
    { h: 'Write it down outside its head', p: [
      'Sari asks the agent to keep a file called progress.md: the goal, the rules, and a checklist of photos, updated after each one.',
      'Now even a brand new chat can read the file and carry on at photo 131 with the same tone.',
      'It works like a project brief pinned to the wall. Nobody has to remember it, because everybody can read it.',
    ], pic: true, next: 'Some side jobs are noisy. Who should do them?' },
    { h: 'Hand side jobs to a helper', p: [
      'To check 200 file sizes, the agent can start a helper, called a subagent, that does the digging and reports back only the result.',
      'The helper starts with an empty head. It has not seen your conversation, so its instructions must be complete, like a brief to a freelancer who joined today.',
    ], next: 'One assumption causes most long-task trouble.' },
  ],
  pic: ['flow', 'Work', 'Save notes', 'Clear context', 'Resume'],
  slip: { p: [
    'Sari says a rule once, in the first message, and trusts that it will be remembered for hours.',
    'After a summary it may be gone. Put standing rules in the instructions or in a file the agent rereads.',
  ] },
  recap: [
    'What an AI can see at once is limited.',
    'Keep rules and progress in a file.',
    'A helper needs a complete brief.',
  ],
  example: {
    q: 'An agent stops at photo 80 because your laptop sleeps. How do you avoid redoing the first 80?',
    a: 'Keep the checklist in a file and update it after every photo. Then tell the new chat: “Read progress.md and continue with what is not ticked.”',
  },
  q: [
    ['Progress survives a new chat if it is', 'saved in a file', 'only in the AI’s head', 'said very loudly', 'The file is still there to read.', 2],
    ['Compaction means', 'summarising earlier history', 'buying more storage', 'deleting the project', 'It makes room and keeps the gist.', 1],
    ['A helper needs a full brief because', 'it has not seen your chat', 'it is always weaker', 'it cannot use tools', 'It starts with nothing.', 3],
  ],
  real: {
    s: 'A job with many small items keeps drifting halfway through.',
    steps: ['Write the goal and rules at the top of a document.', 'Add a checklist of items.', 'Stop halfway, open a new chat, paste the document and continue.'],
    prompt: 'This is a long task. Before starting, make a progress note with the goal, my rules and a checklist. After each item, show the updated note. If I paste a note into a new chat, continue from it and do not redo finished items.',
    free: 'Any free chat: you keep the note yourself.',
    paid: 'Claude Code can keep the file for you.',
  },
  hw: {
    task: 'Run a task with at least 10 items, stop halfway, and continue in a new chat using your note.',
    check: ['A progress note exists', 'Nothing was done twice', 'Standing rules are written down'],
    model: 'Stopped after 6 of 12 captions. The new chat read the note and started at 7. I had to add my rule about emoji.',
  },
},
{
  t: 'Project: your MCP server in real use', f: 'building',
  goal: 'Make a tool that a real person uses for a week.',
  cards: [
    { h: 'Who is it for?', p: [
      'Sari’s mother runs a small stall and keeps her stock in a notebook. Every evening she asks, “What is running low?”',
      'That question, asked again and again, is the sign of a good project. Not something impressive, just something useful.',
      'Before building, ask the person for three questions they really want answered.',
    ], next: 'What may the tool touch to answer them?' },
    { h: 'Give it only what it needs', p: [
      'Sari lets the tool read the stock list. It cannot change numbers, and it never returns passwords or private notes.',
      'If it ever needs to change something, the person confirms first.',
      'You would give a new assistant the key to the stockroom, not the key to the bank.',
    ], pic: true, next: 'It works on Sari’s laptop. Is that enough?' },
    { h: 'Watch a week of real use', p: [
      'Her mother asks for “the red ones”, not product codes. The tool finds nothing.',
      'Sari keeps a simple log of what was asked and what came back. After a week it shows exactly what to fix.',
      'This is user testing. You have seen how people use a design in ways you never drew.',
    ], next: 'What do you do with what you found?' },
    { h: 'Improve, then tell the story', p: [
      'She adds a way to search by colour and rewrites one description. Then she writes a short note: the need, what the tool can do, what it cannot, and what changed after real use.',
      'That note is a portfolio piece. It shows you listen to people, which matters as much as the building.',
    ], next: 'One claim to avoid before you show it.' },
  ],
  pic: ['flow', 'Need', 'Server', 'Week of use', 'Improve'],
  slip: { p: [
    'It answered once during a demo, so Sari calls it finished.',
    'One good answer is a first sketch. A week of real questions is the proof.',
  ] },
  recap: [
    'Start from a question someone asks again and again.',
    'Allow reading only, and keep private data out.',
    'Use a week of logs to improve it.',
  ],
  example: {
    q: 'Your user asks the tool to “add 10 more soap bars”. It can only read. What should happen?',
    a: 'The assistant should say it cannot change the list and show where to do it. If people ask often, consider adding a change tool that asks for confirmation first.',
  },
  q: [
    ['The default access should be', 'read only', 'read and change', 'full control', 'A mistake then does the least harm.', 1],
    ['A log helps you find', 'wrong or missing answers', 'the user’s passwords', 'new model releases', 'It shows what to fix.', 2],
    ['A tool result should never include', 'passwords or keys', 'the stock count', 'a short error', 'Both the AI and the reader can see it.', 1],
  ],
  real: {
    s: 'Someone near you asks the same thing about a list every week.',
    steps: ['Ask them for three questions.', 'Make the list and connect the tool, or paste the list into a chat to rehearse.', 'Note every question for a week and fix what failed.'],
    prompt: 'I want a small read-only tool that answers questions about this list: [describe]. The person using it says things like: [examples]. Before building, list what could go wrong, which private details must stay out, and how I should test it. Plain words, please.',
    free: 'A free chat to rehearse, and the free MCP software kit.',
    paid: 'Claude Code to build it.',
  },
  hw: {
    task: 'Write a one-page case study: the need, access limits, a week of questions, and one change you made.',
    check: ['A real person tried it', 'What it may not do is stated', 'One change came from real use'],
    model: 'Stock helper, read only. People asked by colour, which it could not do. Added colour search. It cannot edit counts.',
  },
},
];
