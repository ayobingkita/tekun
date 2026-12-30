// Unit 3, sessions 9-12: Context. One story: Dina, a designer, and a long project with one client.
export default [
{
  t: 'The context window', f: 'concepts', lab: 'context',
  goal: 'Know what the model can and cannot see.',
  cards: [
    { h: '“But I told you yesterday!”', p: [
      'Dina, a designer, spent an hour yesterday telling an AI about her client: the colours, the dislikes, the deadline. Today she opens a new chat and asks for a caption. It knows none of it.',
      'She feels a little betrayed, as if a colleague forgot a whole meeting.',
    ], next: 'What can it actually see?' },
    { h: 'Only what is on the desk', p: [
      'It can read the current chat: her instructions, messages, its replies, attached files and any tool results. This is called the context window.',
      'Think of a work desk. It can use what lies on the desk now, plus what it learned in training. Yesterday’s papers are in another room.',
    ], pic: true, next: 'Can she just put everything on the desk?' },
    { h: 'The desk has a size', p: [
      'It is large but not endless, and each app sets limits. Long reports and pasted chats fill it quickly.',
      'When space runs out, apps may trim, summarise or refuse. Try the small desk below and see what falls off.',
    ], lab: 'Add items and watch which one falls off first.', next: 'So is more always better, if it fits?' },
    { h: 'Less, but the right things', p: [
      'No. A desk covered in unrelated papers hides the one that matters.',
      'Dina gives only what the task needs and says which part counts: “Use the colour section of this brand guide.” It is like sending a printer only the final file, not the whole folder.',
    ], next: 'One assumption leads to confusion.' },
  ],
  pic: ['stack', 'Your new message', 'Earlier chat and files', 'Standing instructions'],
  slip: { p: [
    'Dina assumes it remembers last week.',
    'A new chat starts empty unless a feature such as Projects or memory adds something. If it matters, put it in.',
  ] },
  recap: [
    'It reads only what is in the context window.',
    'The window has limits.',
    'Give what the task needs, and point to it.',
  ],
  example: {
    q: 'You attach a 100-page guide and ask about the logo spacing. What would help?',
    a: 'Attach only the logo pages, or say “see the logo section”. Ask it to quote the line it used, so you can check.',
  },
  q: [
    ['Which is inside the context window?', 'a file attached to this chat', 'every single chat that you have ever had with it before', 'everything that is stored on your whole laptop right now', 'It reads only what this chat holds.', 1],
    ['200 pages for one question about page 3. Better:', 'attach the relevant pages', 'attach even more files, to give it extra background to use', 'repeat the same question ten times until it finds the answer', 'Less around it makes the answer easier to find.', 3],
    ['A fresh chat does not know your name because', 'nothing put it in the context', 'the model is deliberately being polite about your privacy', 'names take up far too many tokens for it to be able to keep', 'Unless memory or a Project adds it.', 1],
  ],
  real: {
    s: 'You have a long document and need three answers from it.',
    steps: ['Try the desk in this lesson.', 'Upload a real document.', 'Ask and demand the location of each answer.'],
    prompt: 'Use only the attached document. Answer:\n1. [question]\n2. [question]\n3. [question]\nAfter each, quote the sentence you used and give its page. If it is not there, write “not in the document”.',
    free: 'Claude, ChatGPT and Gemini accept files on free plans, with limits.',
  },
  hw: {
    task: 'Run the three-question test on a real document and check every quote.',
    check: ['Three questions', 'Each quote found in the file', 'Missing answers reported'],
    model: 'A 9-page lease. Two quotes matched. The third was a paraphrase that left out an exception. I now open the page.',
  },
},
{
  t: 'Long chats go stale: summarise and restart', f: 'prompting',
  goal: 'Keep quality high in long work.',
  cards: [
    { h: 'It got confused', p: [
      'After two hours on a client’s identity, Dina’s chat mixes up version 2 and version 5. It brings back a colour she rejected.',
      'She argues with it, and it apologises, and does it again. Tired chats are like tired people at midnight.',
    ], next: 'Why does this happen?' },
    { h: 'Old attempts stay on the desk', p: [
      'Every rejected idea is still there, pulling the next answer back.',
      'Signs are repeating itself, forgetting a rule, or mixing drafts. It is like working on a file with forty hidden layers. One of them will show.',
    ], next: 'What does she do, start from zero?' },
    { h: 'Hand over, then restart', p: [
      'She asks for a short handover note: the goal, decisions made, what is done, what is next.',
      'She reads it, fixes mistakes, and pastes it into a new chat. The new chat has a clean desk and only what matters.',
    ], pic: true, next: 'What if only one message went wrong?' },
    { h: 'Rewind instead of arguing', p: [
      'Where the app allows it, she edits the message that sent things the wrong way and sends it again.',
      'The bad branch leaves the chat. It is the undo button, much better than adding “no, not like that” ten times.',
    ], next: 'Some habits make all this worse.' },
  ],
  pic: ['flow', 'Long chat', 'Handover note', 'New chat', 'Clear answers'],
  slip: { p: [
    'Dina keeps one endless chat for every client and topic.',
    'Start a new chat for a new task, so nothing from one job leaks into another.',
  ] },
  recap: [
    'Long chats drag old mistakes along.',
    'Make a handover note and start fresh.',
    'Edit the bad message when you can.',
  ],
  example: {
    q: 'What goes in a handover note for a poster project?',
    a: 'Goal, audience, decisions such as colours and headline, what is done, what is next, and rules like “no stock photos”. Under 200 words.',
  },
  q: [
    ['A good handover note contains', 'goal, decisions and next step', 'the whole of the previous chat, copied again word for word', 'only the single last reply that you happened to like the most', 'It keeps what matters.', 2],
    ['When should you start a new chat?', 'when you switch tasks', 'after each and every single message that you send to it', 'only when the application itself has completely crashed', 'Old topics get in the way.', 2],
    ['Editing an earlier message helps because', 'the wrong turn disappears', 'it makes the model train itself again on your personal style', 'it gives you twice as much usage as you had before doing so', 'The bad branch leaves the context.', 3],
  ],
  real: {
    s: 'A long planning chat has become muddled.',
    steps: ['Open your longest recent chat.', 'Ask for the handover note.', 'Fix it and continue in a new chat.'],
    prompt: 'Write a handover note so a fresh assistant can continue. Include the goal, decisions and why, what is finished, what is open, and rules I asked you to follow. Under 200 words. Mark anything you are unsure about.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Make a handover note from a real chat and test it in a new one. What was missing?',
    check: ['Under 200 words', 'Used in a new chat', 'One gap recorded'],
    model: 'It kept goal and dates but lost “venue must be indoors”. I added a constraints line and it worked.',
  },
},
{
  t: 'Projects and memory', f: 'prompting',
  goal: 'Stop repeating yourself in every chat.',
  cards: [
    { h: 'Introducing herself again', p: [
      'Dina starts her ninth chat of the week with the same paragraph about her studio and clients.',
      'It is like introducing yourself to your own colleague every morning. Surely the app can keep this. She even forgets one detail each time.',
    ], next: 'Where can the background live?' },
    { h: 'A Project is a room', p: [
      'In Claude, a Project is a workspace with its own files and instructions, used by every chat inside it. Other apps have similar features.',
      'Free accounts can create a few. One room per client or area keeps things from mixing.',
    ], next: 'What goes where?' },
    { h: 'Instructions and knowledge', p: [
      'Instructions say how to behave: your role, tone and rules. Knowledge holds the material: price lists, brand guides, past work.',
      'It is the difference between a creative brief and the asset folder.',
    ], pic: true, next: 'Some apps remember without a Project. Is that the same?' },
    { h: 'Memory you can read', p: [
      'Memory lets an app keep facts between chats. Look in settings to see what it saved, and delete what is wrong or private.',
      'Use a temporary chat for things that should not stick, such as a surprise or a sensitive matter.',
    ], next: 'One small mistake confuses the whole room.' },
  ],
  pic: ['stack', 'This chat', 'Project files', 'Project instructions'],
  slip: { p: [
    'Dina uploads the new price list next to the old one.',
    'It cannot know which is current and may quote the old price. Replace the file.',
  ] },
  recap: [
    'A Project keeps instructions and files together.',
    'Instructions say how, knowledge says what.',
    'Check memory now and then.',
  ],
  example: {
    q: 'Where does “reply in Indonesian, keep it short” belong?',
    a: 'In the Project instructions, because it applies to every chat. The price list goes into the files.',
  },
  q: [
    ['“Answer in Indonesian” belongs in', 'Project instructions', 'a brand new file that you upload again every single day', 'the name that you have chosen to give to the Project itself', 'It applies to every chat.', 2],
    ['Your price list changed. You should', 'replace the old file', 'add the new one right next to the old one in the Project', 'ask each new chat to guess which of them is the newest one', 'Two versions cause confusion.', 2],
    ['Treat memory features as', 'something you check and edit', 'a private diary that nobody, including you, can ever change', 'a guarantee that the model will never forget any detail at all', 'Review what is stored.', 3],
  ],
  real: {
    s: 'You study one subject or help one small business across many chats.',
    steps: ['Create a Project.', 'Add instructions and two files.', 'Ask a question needing both in a new chat.'],
    prompt: 'You help me with [subject or business]. People involved: [who]. Use my files first and say which you used. If they do not cover it, say so before adding general knowledge. Reply in [language], short paragraphs.',
    free: 'Claude Projects are available on the free plan.',
    paid: 'Paid plans hold much more.',
  },
  hw: {
    task: 'Write instructions for one Project and list the files you will add.',
    check: ['Your role and reader', 'What to do if information is missing', 'Current files only'],
    model: 'My thesis: act as a critical reader, quote file and page, never invent sources. Files: proposal v3, this month’s notes, formatting guide.',
  },
},
{
  t: 'Project: set up a workspace you will use', f: 'prompting',
  goal: 'Finish a Project that saves you time every week.',
  cards: [
    { h: 'A room with a job', p: [
      'Dina made an empty Project called “Work” and never opened it again. It had no purpose.',
      'This time she picks one thing she touches weekly: replies to a regular client. It happens weekly, so it pays off.',
    ], next: 'What goes in first?' },
    { h: 'Build in layers', p: [
      'First short instructions, then only the few files that matter, then test questions.',
      'Think of a layout: grid first, then content, then checking. A few good files beat every file she owns. Small layers are easy to fix.',
    ], pic: true, next: 'How does she know it behaves?' },
    { h: 'Try to catch it out', p: [
      'One question the files answer. One they do not. One that can mean two things.',
      'It should answer the first with the file name, admit the second is missing, and ask which you mean for the third.',
    ], next: 'What if it fails one?' },
    { h: 'Fix the instructions', p: [
      'It invented a price for the missing question. She adds: “If it is not in the files, say so.” Then she runs all three again.',
      'She writes what the room is for and its test results, with private details removed.',
    ], next: 'Filling the room is the usual mistake.' },
  ],
  pic: ['flow', 'Instructions', 'Files', 'Three tests', 'Weekly use'],
  slip: { p: [
    'Dina adds every file she has, “just in case”.',
    'More files mean more chances to use the wrong or outdated one. Add what the job needs.',
  ] },
  recap: [
    'Give the workspace one clear job.',
    'Add short instructions and few files.',
    'Test a known, a missing and an unclear question.',
  ],
  example: {
    q: 'A customer question could mean the online shop or the store. What should the Project do?',
    a: 'Ask which one before answering. If it guesses, add a rule: “When a question can mean two things, ask first.”',
  },
  q: [
    ['The “not in the files” test checks it', 'admits the gap', 'can write much longer and more detailed answers than before', 'remembers small personal details, such as your own birthday', 'An invented answer harms most.', 2],
    ['An ambiguous question should lead to', 'a clarifying question', 'a confident guess about what you most likely wanted to ask', 'a flat refusal to help you with anything about that topic', 'It should ask which you mean.', 2],
    ['Project files should be', 'few, current and clearly named', 'as many as the plan will allow you to upload in one go', 'screenshots taken of all of your older conversations', 'Good files give better answers.', 1],
  ],
  real: {
    s: 'Next week you want to ask your workspace instead of hunting folders.',
    steps: ['Set up the Project from your notes.', 'Run the three tests.', 'Fix until all three behave.'],
    prompt: 'I will test you with three questions. Answer only from the Project files. If not there, say “not in the files” and name the file needed. If my question could mean two things, ask first.',
    free: 'Claude Projects on the free plan, or a similar feature.',
  },
  hw: {
    task: 'Write up your workspace: purpose, instructions, files and three test results. Add the link under Projects.',
    check: ['Purpose in one line', 'All three results', 'No personal data'],
    model: 'Purpose: answer staff about return rules. Covered question right; uncovered said not in files; ambiguous asked online or store.',
  },
},
];
