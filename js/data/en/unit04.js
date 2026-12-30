// Unit 4, sessions 13-16: Everyday work. One story: Bima, a designer, and the writing and numbers around the design.
export default [
{
  t: 'Writing with AI without sounding like AI', f: 'prompting',
  goal: 'Get help with writing and keep your own voice.',
  cards: [
    { h: '“This does not sound like me”', p: [
      'Bima, a designer, asks AI to write to a client who has not paid. It returns, “I hope this message finds you well. I wanted to kindly reach out…”',
      'He cringes. He talks nothing like that, and his client would know. Yet writing it from zero feels heavy.',
    ], next: 'Why did it sound like everybody?' },
    { h: 'Bring your points first', p: [
      'He gave it only a topic, so it filled the rest with average phrases.',
      'Now he jots rough points first: invoice number, two weeks late, keep the relationship, ask for payment by Friday. The ideas are his. The AI only helps arrange them.',
    ], next: 'How does he keep the tone?' },
    { h: 'Show how you talk', p: [
      'He pastes a message he once wrote and says: plain words, short sentences, say it once.',
      'A sample works better than a list of banned words, the way a reference image beats “not too corporate”.',
    ], pic: true, next: 'Is the draft ready to send?' },
    { h: 'You are the editor', p: [
      'He cuts praise, filler and repeated endings. He checks every name, number and promise.',
      'The draft said “we will deliver Friday”. He never agreed to that. Anything he would not say aloud gets removed.',
    ], next: 'The dangerous part is hitting send too fast.' },
  ],
  pic: ['flow', 'Your rough points', 'AI draft', 'Your edit', 'Send'],
  slip: { p: [
    'Bima sends a polished message that says more than he knows or means.',
    'His name is on it. Read every line as if you wrote it, because people will think you did.',
  ] },
  recap: [
    'Write your points first.',
    'Give a sample of your voice.',
    'Edit and check before sending.',
  ],
  example: {
    q: 'Your notes: “logo files late, sorry, send Monday.” What do you ask?',
    a: '“Turn these into a short apology in my tone. Add nothing I did not say.” Then check that it promises Monday and nothing else.',
  },
  q: [
    ['To keep your voice, give the model', 'your points and a sample', 'only the topic, the deadline and the number of words you want', 'a strong request to sound as impressive as it possibly can', 'It needs your content and style.', 2],
    ['Before sending, always check', 'names, numbers and promises', 'whether it managed to use some impressively long words', 'that it came out longer than the notes you started from', 'These cause trouble when wrong.', 3],
    ['A reply reads like an advert. Say:', 'State facts, drop selling words', 'Make it even more exciting and a great deal more lively', 'Please add many more adjectives all the way through it', 'Say what you want instead.', 2],
  ],
  real: {
    s: 'A tricky message: a complaint, apology or late payment.',
    steps: ['List your points.', 'Ask for a draft in your tone.', 'Edit until you would say it aloud.'],
    prompt: 'Turn my notes into a message to [who]. Keep my meaning, add nothing I did not say, match the tone of this sample:\n\nSample: [paste]\n\nNotes:\n- [point]\n- [what I want them to do]\n\nUnder 100 words.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Draft a real message this way. Paste your notes and final edit, and list what you removed.',
    check: ['Notes written first', 'Nothing invented remains', 'At least two cuts listed'],
    model: 'Removed “I hope this finds you well”, a Friday promise I never made and a repeated closing. Final: 62 words.',
  },
},
{
  t: 'Research with sources', f: 'judgement',
  goal: 'Get answers you can trace back to real pages.',
  cards: [
    { h: '“Which tablet should I buy?”', p: [
      'Bima needs a drawing tablet. AI gives a confident list with prices. Two models no longer exist and one price is years old.',
      'Money is at stake, and he nearly ordered. The AI had not looked at any shop today.',
    ], next: 'How can it look at today’s pages?' },
    { h: 'Three ways to ground it', p: [
      'Web search adds current pages to a chat. A research mode, on paid plans, searches many times and writes a report with citations.',
      'NotebookLM answers only from sources you add. Choose by whether you need the whole web or just your own pile.',
    ], next: 'Are citations proof?' },
    { h: 'Open every link', p: [
      'A citation is a claim that a page says something. Sometimes the page does not, or it is old, or a condition was dropped.',
      'He opens the pages and finds the sentence, like checking a printer’s proof against the file.',
    ], pic: true, next: 'Why were the first results so vague?' },
    { h: 'Ask a narrow question', p: [
      '“Best tablet” is a shopping chat. “Drawing tablets under Rp 5 million sold in Indonesia, for logo work, checked today” is research.',
      'Name the place, the limit, and what you will decide. A narrow question has an answer you can check.',
    ], next: 'Counting sources can mislead.' },
  ],
  pic: ['flow', 'Narrow question', 'Search', 'Open sources', 'Your conclusion'],
  slip: { p: [
    'Bima sees five pages agreeing and calls it settled.',
    'All five copy one press release. Five copies are still one source.',
  ] },
  recap: [
    'Use search or your own sources.',
    'Open and read every citation you rely on.',
    'Ask narrow, decidable questions.',
  ],
  example: {
    q: 'A cited page does not mention the price. What do you do?',
    a: 'Treat the price as unconfirmed. Find the official shop page. The claim might be true, but that link does not show it.',
  },
  q: [
    ['Which answers only from your documents?', 'NotebookLM', 'an ordinary search of the whole web for the newest pages', 'a chat in which you have not attached any files at all', 'It uses only what you add.', 1],
    ['A cited page lacks the claim. The claim is', 'unsupported until found elsewhere', 'proven true, because it came along with a citation anyway', 'certainly false, in every possible case and with no doubt', 'That link does not support it.', 2],
    ['The strongest research question has', 'a place, time and purpose', 'the widest possible scope that you are able to give to it', 'a shape that can only be answered with the word yes or no', 'Narrow questions can be checked.', 3],
  ],
  real: {
    s: 'You compare two options before spending money or time.',
    steps: ['Write the narrow question.', 'Search and open every source you rely on.', 'Write five lines with links.'],
    prompt: 'I must decide between [A] and [B]. I am in [place] and care most about [two things]. Search the web. Small table, a source for every figure, prefer official pages, list what you could not confirm.',
    free: 'Claude web search or NotebookLM.',
    paid: 'Claude Research mode.',
  },
  hw: {
    task: 'Research a real choice. Check three citations and note any that failed.',
    check: ['Three links opened', 'Figures traced or marked unconfirmed', 'Clear conclusion'],
    model: 'Two online courses. One price was a year old; refund window was 14 days, not 30. I chose the first.',
  },
},
{
  t: 'Data and spreadsheets', f: 'judgement',
  goal: 'Ask questions of a table and check the answers.',
  cards: [
    { h: 'A wall of numbers', p: [
      'A client sends Bima a sales sheet and asks which product to feature on the poster. Rows and rows. His eyes glaze.',
      'He could upload it and ask. But can he trust the answer?',
    ], next: 'What does the AI need to know first?' },
    { h: 'Say what things mean', p: [
      'He explains: one row is one sale, “amount” is in rupiah, “qty” is pieces.',
      'Without this, it guesses, and a wrong guess looks confident. It is like naming your layers before handing over the file.',
    ], next: 'Should it add the numbers in its head?' },
    { h: 'Let it calculate with code', p: [
      'When the app can run code, the sums are computed instead of guessed. Turn on file analysis if needed.',
      'He still checks one total himself with a spreadsheet formula, and asks which rows were skipped or blank.',
    ], pic: true, next: 'Should the whole sheet be uploaded?' },
    { h: 'Upload only what you need', p: [
      'The sheet has customers’ names and phone numbers. The question is about products.',
      'He deletes those columns first. Less data means less risk, and the answer is exactly the same. The client’s customers never agreed to anything else.',
    ], next: 'A tempting habit exposes people.' },
  ],
  pic: ['flow', 'Table', 'Column meanings', 'Calculation', 'Spot check'],
  slip: { p: [
    'Bima uploads the full customer list because it is quicker.',
    'Those people did not agree to that. Remove what the task does not need.',
  ] },
  recap: [
    'Explain rows, columns and units.',
    'Have it calculate with code and check one total.',
    'Remove personal data first.',
  ],
  example: {
    q: 'It says Friday sales are highest. How do you check?',
    a: 'Sum Fridays and one other day yourself in the spreadsheet, or ask it for the formula. Also ask if any rows were skipped.',
  },
  q: [
    ['First tell the model', 'what rows and columns mean', 'which colours you like to see used in the final charts', 'that you have always disliked maths since you were young', 'Otherwise it guesses.', 1],
    ['Why have it run code for totals?', 'the sum is computed, not guessed', 'running code makes the written answer sound much nicer', 'it removes any need at all for you to check the totals', 'Still spot check the logic.', 2],
    ['Before uploading a customer sheet', 'delete columns you do not need', 'add more personal details so that it has better context', 'rename the file so that its name contains the word secret', 'Upload only what is needed.', 3],
  ],
  real: {
    s: 'A month of sales, expenses or hours, and you want to know what changed.',
    steps: ['Export a small CSV and remove personal columns.', 'Run the prompt.', 'Verify one number yourself.'],
    prompt: 'One row per [thing]. Columns: [name = meaning, unit].\nFirst give the row count and odd or blank values. Then, using code, answer: [question]. Show the figures and one formula I can use to check.',
    free: 'Google Sheets plus a free chat that reads files.',
  },
  hw: {
    task: 'Analyse a real or made-up table of 20 rows or more. One finding and your check.',
    check: ['Columns explained', 'One finding with numbers', 'Manual check matches'],
    model: '30 days of stall sales: Fridays 40% higher. AVERAGEIF agreed. One row had an extra zero.',
  },
},
{
  t: 'Project: a one-page brief from real sources', f: 'judgement',
  goal: 'Turn research into a page someone can act on.',
  cards: [
    { h: 'Eleven tabs open', p: [
      'Bima must advise his client: print flyers or boost social posts? He has notes everywhere and a headache.',
      'Dumping it all on the client would not help them decide. The client is waiting for an answer.',
    ], next: 'Where does the page start?' },
    { h: 'Answer first', p: [
      'One brief answers one question for one reader. The recommendation goes at the top.',
      '“Spend most on posts, keep a small flyer run for the fair.” A busy reader may stop there, and that is fine.',
    ], next: 'What holds the answer up?' },
    { h: 'Evidence, then doubts', p: [
      'Three findings with links or numbers. Then what he is not sure about: “Only one month of data.”',
      'Admitting limits makes readers trust the rest. Honesty earns more trust than a perfect-looking page.',
    ], pic: true, next: 'It is now three pages. What goes?' },
    { h: 'Cut to one page', p: [
      'He keeps only findings that could change the decision. The rest goes in a link.',
      'He asks AI to attack the weakest claim, like a tough design review, and fixes it before sending.',
    ], next: 'Showing everything feels safe but is not.' },
  ],
  pic: ['stack', 'Open questions', 'Evidence', 'Recommendation'],
  slip: { p: [
    'Bima lists everything he found so the client sees his effort.',
    'The client wanted a decision. Choosing what to include is the work.',
  ] },
  recap: [
    'Put the recommendation first.',
    'Give three pieces of evidence and the doubts.',
    'Cut to one page.',
  ],
  example: {
    q: 'You have a finding that is interesting but would not change the decision. Where does it go?',
    a: 'Out of the page, perhaps into a linked note. Ask: “Would the reader decide differently without it?”',
  },
  q: [
    ['The top of a brief holds', 'your recommendation', 'the full history of everything that you searched for', 'a long and careful definition of what research means', 'Busy readers may stop there.', 1],
    ['Saying what you are unsure of', 'helps the reader judge risk', 'only makes your whole piece of work look unfinished', 'should be hidden away inside a very small footnote', 'They know how far to rely on it.', 2],
    ['It runs to three pages. First', 'keep what changes the decision', 'shrink the text size until all of it fits onto one page', 'remove every one of the links to your original sources', 'Keep what matters to the decision.', 3],
  ],
  real: {
    s: 'Someone asks what to do and why.',
    steps: ['Pick a real decision this month.', 'Gather three findings.', 'Draft, then have it attacked.'],
    prompt: 'Here is my brief:\n\n[paste]\n\nAct as the reader who must approve it. What is the weakest claim, what would you ask next, and what can be cut? Do not rewrite it.',
    free: 'A free chat and Google Docs.',
  },
  hw: {
    task: 'Publish your one-page brief and add it under Projects.',
    check: ['Recommendation first', 'Three findings with sources', 'Open questions listed'],
    model: 'Recommendation: move the club meeting to Saturday. Evidence: poll of 24, room page, attendance sheet. Unsure about exam weeks.',
  },
},
];
