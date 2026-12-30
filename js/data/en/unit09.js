// Unit 9, sessions 33-36: A first taste of code. One story: Lila, a designer, renames photos with a small script.
export default [
{
  t: 'Terminal, files and your first Python program', f: 'building',
  goal: 'Run a tiny program and know what it did.',
  cards: [
    { h: 'The black window', p: [
      'Lila, a designer, has 200 photos called IMG_1234. Someone says a small program could rename them. Then they open a black window full of text, and she wants to close the laptop.',
      'That feeling is very common. You do not have to love it. You only need to do a few things in it.',
    ], next: 'What is that window?' },
    { h: 'A way to type requests', p: [
      'It is the terminal: a place to tell the computer what to do by typing instead of clicking.',
      'You mostly need three things: see which folder you are in, move to another folder, and run a program. AI can give you each line and explain it.',
    ], next: 'And what is a program?' },
    { h: 'Instructions in a file', p: [
      'A program is a list of instructions saved in a file. Python is a popular language for writing them, close to plain English.',
      'You save a file, run it, read what comes out, change something, run it again. Much like adjusting a layer and watching the preview.',
    ], pic: true, next: 'Should she write it, or let AI?' },
    { h: 'Let AI write, you understand', p: [
      'AI can write the code. Your part is to say what you want, run it safely and check the result.',
      'Ask it to explain each line in everyday words. If you cannot say what a line does, ask again before running it.',
    ], next: 'One habit can really hurt.' },
  ],
  pic: ['flow', 'Write a file', 'Run it', 'Read output', 'Change it'],
  slip: { p: [
    'Lila copies a line from a website into the terminal to “fix” something.',
    'Some commands delete files without asking. Ask what each part does first.',
  ] },
  recap: [
    'The terminal is where you type requests.',
    'A program is instructions in a file.',
    'Let AI write it, but understand before you run.',
  ],
  example: {
    q: 'AI says: run python hello.py. What are the two parts?',
    a: 'python is the program that reads your code. hello.py is your file. Together: “Python, run my file.” On Windows the first word may be py.',
  },
  q: [
    ['To run the file hello.py you type', 'python hello.py', 'open hello', 'hello.py install', 'Name the reader first, then your file.', 2],
    ['Before running an unfamiliar command you should', 'ask what each part does', 'run it twice', 'run it as administrator', 'Commands can delete things.', 3],
    ['The terminal is', 'a place to type requests', 'a design app', 'a kind of photo file', 'You type instead of click.', 1],
  ],
  real: {
    s: 'You want your first program: it asks your name and study days, then prints a sentence.',
    steps: ['Open Google Colab in your browser, so nothing needs installing.', 'Paste the prompt.', 'Run each step and ask about anything unclear.'],
    prompt: 'I am a designer and have never coded. Help me make a tiny program in Google Colab that asks my name and study days per week, then prints a friendly sentence. Give one step at a time, explain each line in everyday words, and wait for me.',
    free: 'Google Colab needs no installation.',
  },
  hw: {
    task: 'Run the program, then ask AI to change one thing and explain what changed.',
    check: ['It runs', 'You changed one thing', 'You can say what each line does'],
    model: 'Added hours per month: days × 30 minutes × 4 weeks. It now says “About 6 hours a month.”',
  },
},
{
  t: 'Variables, lists, loops, functions', f: 'building',
  goal: 'Recognise the four building blocks in code AI writes.',
  cards: [
    { h: 'Code that looks like noise', p: [
      'AI gives Lila twenty lines to total her shop orders. It runs, but she cannot read it. If the total is wrong, she would never know why.',
      'You do not need to memorise code. You only need to recognise four shapes.',
    ], next: 'What are the first two?' },
    { h: 'Names and lists', p: [
      'A variable is a name for a value, like a label: total = 0.',
      'A list holds several values in order, like a row of artboards: [15000, 20000, 5000]. Most programs start by naming things this way.',
    ], next: 'How does it go through the list?' },
    { h: 'Loops and ifs', p: [
      'A loop repeats a step for every item: for each price, add it to the total.',
      'An if makes a choice: if a price is over 18000, mark it. Together they do the boring work.',
      'You have done this yourself, going layer by layer and hiding the ones marked old.',
    ], pic: true, next: 'What if she needs the same steps again?' },
    { h: 'Functions', p: [
      'A function is a named set of steps you can reuse. Give it the list, get back the total.',
      'It is like a saved action or a component: made once, used many times. Now ask AI to point to each of the four shapes in your code.',
    ], next: 'One shortcut leaves you stuck later.' },
  ],
  pic: ['flow', 'List of items', 'Loop', 'If', 'Result'],
  slip: { p: [
    'The code runs once, so Lila moves on.',
    'Running is not the same as being right. Guess the total by hand for three items, then compare.',
  ] },
  recap: [
    'Variables name values, lists hold many.',
    'Loops repeat, ifs choose.',
    'Functions are reusable steps.',
  ],
  example: {
    q: 'Prices are [2000, 3000, 5000]. The code prints 235. What went wrong?',
    a: 'The total should be 10000. It is joining them as text or summing wrong. Tell the AI what you expected and what you got.',
  },
  q: [
    ['What is the total of [2, 3, 5]?', '10', '235', '3', 'Adding the numbers gives 10.', 1],
    ['A function is useful when', 'you need the same steps again', 'you want longer code', 'there is nothing to repeat', 'Write once, use by name.', 3],
    ['“For each price” describes', 'a loop', 'a variable', 'a file', 'It repeats for every item.', 2],
  ],
  real: {
    s: 'You want your weekly spending totalled and the big items flagged.',
    steps: ['Write five items and prices.', 'Ask for the code with the four shapes pointed out.', 'Check the total by hand.'],
    prompt: 'I do not code. Make a small program that takes my list of expenses, prints the total and every item above a limit. Then show me, in plain words, where the variable, the list, the loop, the if and the function are.\n\n[items]',
    free: 'Google Colab plus any free AI chat.',
    code: 'def report(items, limit):\n    total = sum(a for _, a in items)\n    big = [n for n, a in items if a > limit]\n    return total, big\n\nprint(report([("rice", 70000)], 50000))\nprint(report([], 50000))',
    codeNote: 'def starts a function. The second line adds the amounts, the third keeps the names of items over the limit. The last line tests an empty list.',
  },
  hw: {
    task: 'Test the program with an empty list and check one total by hand.',
    check: ['Total matches your hand sum', 'Empty list does not crash', 'You found the four shapes'],
    model: 'Hand sum 95000, program 95000. Empty list printed 0 and nothing flagged.',
  },
},
{
  t: 'Errors, tracebacks and Git', f: 'building',
  goal: 'Get unstuck from errors and never lose work.',
  cards: [
    { h: 'A wall of red', p: [
      'Lila runs the program and red text floods the screen. Her stomach drops. “I broke it.”',
      'You did not. An error is the computer saying where it got confused. It happens to every programmer, all day.',
    ], next: 'How does she read that wall?' },
    { h: 'Start at the bottom', p: [
      'This report is called a traceback. The last line names the problem, for example “file not found”. The lines above show where.',
      'Read the last line first, the way you read a note’s conclusion before the details.',
    ], next: 'What should she send the AI?' },
    { h: 'Send the whole story', p: [
      'Paste the code, the full error, what you expected and what you tried. Never just “it does not work”.',
      'Ask for the cause in plain words first, then the fix. You will recognise the same error next time.',
    ], next: 'What if a “fix” makes it worse?' },
    { h: 'Save points called commits', p: [
      'Git saves snapshots of your work, called commits, each with a short note. GitHub keeps them online.',
      'It is version history, like the one in your design tool. Break something, and you go back.',
    ], pic: true, next: 'One thing must never go into Git.' },
  ],
  pic: ['flow', 'Change', 'Save a snapshot', 'Note what changed', 'Upload'],
  slip: { p: [
    'Lila uploads her project with a secret API key inside it.',
    'On a public page, treat it as stolen. Cancel the key and make a new one; deleting the file is not enough, because history keeps it.',
  ] },
  recap: [
    'Read the last line of an error first.',
    'Send code, error, expectation and attempts.',
    'Commit small steps; never commit secrets.',
  ],
  example: {
    q: 'The last line says FileNotFoundError: photos. What does it mean?',
    a: 'The program looked for something called photos and found none. Check the folder name and where you ran the program from.',
  },
  q: [
    ['In a Python error report, start with', 'the last line', 'the first line', 'only the file name', 'It names the problem.', 1],
    ['A commit is', 'a saved snapshot with a note', 'a way to erase history', 'an online chat', 'You can return to it.', 3],
    ['You uploaded an API key by mistake. First', 'cancel it and make a new one', 'delete the file and relax', 'rename the project', 'History and copies still hold it.', 3],
  ],
  real: {
    s: 'Your program stopped working after a change.',
    steps: ['Break it on purpose by renaming a file it reads.', 'Send the AI the full story.', 'Save the fixed version.'],
    prompt: 'I am not a programmer. Code: [code]\nError: [full red text]\nI expected: [..]. I tried: [..].\nExplain the cause in plain words first, then give me the smallest fix.',
    free: 'Git and a GitHub account are free.',
  },
  hw: {
    task: 'Break something on purpose, fix it with AI, and write down what the error meant.',
    check: ['You read the last line', 'You can explain the cause', 'No secrets saved'],
    model: 'Renamed the folder. Error: file not found. Cause: the program looked for the old name. Fixed by changing one line.',
  },
},
{
  t: 'Project: a script that saves you time', f: 'building',
  goal: 'Make a small tool for a dull job, safely.',
  cards: [
    { h: 'Pick the dullest job', p: [
      'Lila is tired of renaming photos one by one. Perfect: dull, repeated jobs are easy to describe, so they make good first tools.',
      'Pick yours: renaming files, merging lists, counting hours. The duller the job, the happier you will be.',
    ], next: 'What does she tell the AI?' },
    { h: 'Show three examples', p: [
      'What goes in, what comes out, with three real cases: IMG_001 taken 3 May becomes 2027-05-03_001.',
      'She adds an awkward one: a photo with no date. Examples are a better brief than adjectives.',
    ], next: 'Is it safe to run on the real photos?' },
    { h: 'Dry run first', p: [
      'She asks for a dry run: the program lists what it would rename, changes nothing, and asks yes or no.',
      'Then she runs it on copies. Think of a print proof before the full order. You read the list and catch a wrong name.',
    ], pic: true, next: 'It works. What now?' },
    { h: 'Write how to use it', p: [
      'A short note: what it does, how to run it, one example, what it cannot do.',
      'Ask AI to draft it, then read it as a friend who has never seen the tool. That note turns a script into a portfolio piece.',
    ], next: 'One careless run can undo it all.' },
  ],
  pic: ['flow', 'Examples', 'Code', 'Dry run', 'Real run'],
  slip: { p: [
    'Lila runs the new program on her only folder of wedding photos.',
    'If it renames wrongly, there is no undo. Always copy first.',
  ] },
  recap: [
    'Choose a dull, repeated job.',
    'Give examples, including an awkward one.',
    'Dry run, then run on copies.',
  ],
  example: {
    q: 'The dry run shows two photos getting the same new name. What do you say to the AI?',
    a: '“Two files would become 2027-05-03_001. Add a counter so names never repeat, and warn me before overwriting.” Then dry run again.',
  },
  q: [
    ['A dry run', 'shows changes without making them', 'runs the program twice', 'deletes test files', 'You check before the real action.', 2],
    ['Examples help because', 'they show what correct looks like', 'they replace testing', 'they shorten the code', 'They become your checks.', 1],
    ['The first real run should be on', 'copies', 'your only originals', 'a shared team folder', 'Originals stay safe.', 2],
  ],
  real: {
    s: 'Two hundred photos named IMG_1234 should carry the date.',
    steps: ['Write three examples.', 'Ask for a program with a dry run.', 'Run on copies.'],
    prompt: 'I am a designer, not a programmer. Make a small program. Input: [..]. Output: [..]. Examples: [3]. It must show planned changes and ask y/n before changing anything. Tell me exactly how to run it.',
    free: 'Any free AI chat, with Google Colab or Python.',
  },
  hw: {
    task: 'Finish the tool, or write its full brief if you will not install anything. Add it under Projects.',
    check: ['Three examples written', 'A dry run or preview', 'One awkward case handled'],
    model: 'rename_photos: previews names, asks y/n, skips photos with no date and lists them.',
  },
},
];
