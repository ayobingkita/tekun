// Unit 12, sessions 45-48: Your own documents. One story: Putri, a designer at a clinic, and a handbook nobody can search.
export default [
{
  t: 'Embeddings: meaning as numbers', f: 'concepts', lab: 'meaning',
  goal: 'Understand search by meaning.',
  cards: [
    { h: '“It is in there somewhere”', p: [
      'Putri designs posters for a clinic. A patient asks, “Can I get my money back?” She searches the rule book for “money back” and finds nothing.',
      'The rule is there, under “Refunds”. The search matched letters, not meaning. You have hunted for a file you named something else.',
    ], next: 'Can a computer search by meaning?' },
    { h: 'Places on a map', p: [
      'A special model turns each piece of text into a long list of numbers, like coordinates. This is called an embedding.',
      'Texts that mean similar things land near each other, even with no shared words. Try the map below.',
    ], lab: 'Tap a phrase and see which two sit closest, although the words differ.', next: 'How does that help answer a question?' },
    { h: 'Find the neighbours', p: [
      'Give every paragraph of the handbook its place on the map once. When a question arrives, place it too and pick the paragraphs nearest to it.',
      'The model then reads only those and answers. It is like pulling the right swatches before choosing.',
    ], pic: true, next: 'Is meaning search always better?' },
    { h: 'Exact things need exact search', p: [
      'Looking for invoice INV-2041? Meaning is no help; you want those exact characters.',
      'Good systems use both: keyword search for codes and names, meaning search for questions in everyday words. Ask which one the question needs.',
    ], next: 'One expectation leads to disappointment.' },
  ],
  pic: ['flow', 'Text', 'Numbers', 'Nearest passages', 'Model answers'],
  slip: { p: [
    'Putri expects meaning search to find a product code.',
    'Codes look alike to it. Use ordinary keyword search for exact strings.',
  ] },
  recap: [
    'Embeddings place text by meaning.',
    'Nearby places mean similar meaning.',
    'Use keyword search for exact codes and names.',
  ],
  example: {
    q: 'A patient asks, “Can someone else collect my results?” The rule says “Third-party release”. Which search helps?',
    a: 'Meaning search, because the words differ but the idea is the same. Still check the passage it found before answering.',
  },
  q: [
    ['Which pair should sit closest?', 'refunds and getting money back', 'refunds and an office garden', 'refunds and the letter r', 'Same meaning, different words.', 1],
    ['To find invoice INV-2041, use', 'keyword search', 'meaning search only', 'memory', 'Exact strings need exact matching.', 3],
    ['Handbook places are worked out', 'once, then saved', 'again for every question', 'by the patient', 'Reuse until the text changes.', 2],
  ],
  real: {
    s: 'People ask the same things in many different words.',
    steps: ['Take ten rules or FAQ entries.', 'Ask AI for questions using other words.', 'Mark which share no words with the answer.'],
    prompt: 'Here are my FAQ entries. Write 10 questions real people might ask, using different words from the entries, and say which entry answers each. Include 2 that no entry answers.\n\n[entries]',
    free: 'Any free chat.',
  },
  hw: {
    task: 'Build a list of ten questions with the passage each should find.',
    check: ['Ten pairs', 'Some use different words', 'Two have no answer'],
    model: '“Can I get my money back?” goes to Refunds. “Status of INV-2041?” needs keyword search. “Do you deliver to the moon?” has no answer.',
  },
},
{
  t: 'Chunk and retrieve', f: 'building',
  goal: 'Cut documents so the right piece is found.',
  cards: [
    { h: 'The whole book every time', p: [
      'Putri wants the assistant to answer from 500 pages of rules. Sending all of it with each question is slow and costly, and the answer gets buried.',
      'She needs to hand over only the pages that matter.',
    ], next: 'What is this approach called?' },
    { h: 'Find first, then answer', p: [
      'This is RAG, short for retrieval augmented generation. In plain words: look it up, then answer from what you found.',
      'Like a librarian who fetches two pages before speaking, instead of reciting from memory. The pages are fetched fresh each time.',
    ], next: 'But what exactly is fetched?' },
    { h: 'Cut into sensible pieces', p: [
      'The documents are cut into pieces called chunks. Cut by meaning, such as one heading and its paragraphs, and keep the title and source with each.',
      'Too small and the piece loses its context. Too big and the answer hides in it. It is like cropping a photo: keep what explains the subject.',
    ], pic: true, next: 'Does every project need this?' },
    { h: 'Often you do not', p: [
      'If all the documents fit comfortably in one request, send them all, with caching to save money. It is simpler and often better.',
      'Use lookup when the collection is large or changes often.',
    ], next: 'Where do wrong answers really come from?' },
  ],
  pic: ['flow', 'Documents', 'Pieces', 'Search', 'Best pieces'],
  slip: { p: [
    'An answer is wrong and Putri blames the model.',
    'Often the right piece was never fetched. Look at what was retrieved before changing anything else.',
  ] },
  recap: [
    'Look up first, then answer.',
    'Cut by meaning and keep the source.',
    'Small collections can be sent whole.',
  ],
  example: {
    q: 'The clinic has a 10-page handbook. Do you build a lookup system?',
    a: 'No. It fits in one request. Put the whole thing in context, or use a Project, and test it with real questions.',
  },
  q: [
    ['Wrong answer in a lookup app. First check', 'which pieces were fetched', 'the colours of the screen', 'a bigger model at once', 'Fetching fails more often than writing.', 1],
    ['Each piece should keep', 'its source and heading', 'only numbers', 'no punctuation', 'So answers can cite it.', 2],
    ['A 10-page handbook is best', 'put in context whole', 'given a new database', 'used to train a model', 'It fits easily.', 3],
  ],
  real: {
    s: 'A school, clinic or shop has a folder of rules nobody can search.',
    steps: ['Take one real document you may use.', 'Split it by heading in a table: source, heading, text.', 'For each test question, find the piece yourself.'],
    prompt: 'I am not a programmer. Here is a document. Split it into sensible pieces by heading, keeping the title with each, and merge very short ones. Show the list and tell me where a question might need two pieces.\n\n[document]',
    free: 'Any free chat.',
    paid: 'Code or a tool for large collections.',
  },
  hw: {
    task: 'Cut one real document into pieces and run your ten questions: was the right piece found?',
    check: ['Source and heading kept', 'All questions tried', 'A hit count recorded'],
    model: '8 of 10 found. The two misses used different words from the heading.',
  },
},
{
  t: 'Answer with sources, or say not found', f: 'building',
  goal: 'Make answers checkable and honest.',
  cards: [
    { h: 'Sounds right, is wrong', p: [
      'A colleague asks about holiday pay. The assistant answers confidently with a number that appears nowhere in the handbook.',
      'It looks exactly like a correct answer, so nobody thinks to check it.',
    ], next: 'How do we keep it tied to the pages?' },
    { h: 'Only from these pages', p: [
      'Tell it: answer only from the passages given, and name the source of each point.',
      'Now a person can open the source and check, the way you check a quote against the client’s own email.',
    ], next: 'Can it be tied even tighter?' },
    { h: 'Quote first', p: [
      'Ask it to copy the sentences it relies on before answering. Then the answer is built on real text you can see.',
      'The API also has a citations feature that does this for developers. For you, a clear instruction is enough to begin.',
    ], pic: true, next: 'What if the pages do not say?' },
    { h: '“Not found” is a good answer', p: [
      'Give it permission to say the documents do not answer. Without that, it may fill the gap with a guess.',
      'Then test it with questions you know are not covered. Many people skip this one.',
    ], next: 'Testing only easy questions hides the problem.' },
  ],
  pic: ['flow', 'Passages', 'Quotes', 'Answer', 'Source named'],
  slip: { p: [
    'Putri tests ten questions that all have answers, and all pass.',
    'She never learns what happens without one. Include questions the documents cannot answer.',
  ] },
  recap: [
    'Answer only from the passages and name the source.',
    'Quote first, then answer.',
    'Allow “not found” and test it.',
  ],
  example: {
    q: 'It answers a parking question and names “Section 9”, but there is no Section 9. What now?',
    a: 'Treat it as invented. Require an exact quote with each source, and have it say not found when it cannot quote one.',
  },
  q: [
    ['You must test', 'questions with no answer in the pages', 'the length of the greeting', 'whether it rhymes', 'That is where it may make things up.', 3],
    ['Asking for quotes first helps', 'tie the answer to real text', 'remove the documents', 'hide the source', 'You can compare the quote.', 2],
    ['A source label lets a person', 'open it and check', 'see the price', 'skip reading', 'The answer can be verified.', 1],
  ],
  real: {
    s: 'Staff want to ask the leave rules and trust the answer.',
    steps: ['Give the passages with their names.', 'Check each quote.', 'Ask three questions with no answer.'],
    prompt: 'Answer using only the passages below. First copy the sentences you rely on, each with its [source]. Then answer in plain words. If the passages do not answer, reply exactly: Not found in the documents.\n\n<passages>\n[passages with sources]\n</passages>\n\nQuestion: [question]',
    free: 'Any free chat.',
  },
  hw: {
    task: 'Score ten answers: correct, right source, and honest when missing.',
    check: ['Ten scored rows', 'Quotes checked', 'Unanswerable ones included'],
    model: '9 of 10 correct, sources right 10 of 10, all three missing ones said not found. The one error mixed two years.',
  },
},
{
  t: 'Project: ask your own documents', f: 'building',
  goal: 'Ship a small tool that answers with sources.',
  cards: [
    { h: 'Choose documents people need', p: [
      'Putri picks the clinic’s public visiting rules, which the front desk explains all day.',
      'Pick something a real person needs, that you are allowed to use. Never patient records or a paid book copied into a demo.',
    ], next: 'What should she build?' },
    { h: 'The simplest thing that works', p: [
      'A Project in a chat app with the files may be enough. She tries that first.',
      'Code and lookup systems come only if the size or the product needs them. A simple tool that works beats a clever one that does not.',
    ], pic: true, next: 'How does she prove it works?' },
    { h: 'Show the test', p: [
      'Fifteen questions, the expected source for each, including three with no answer, and the score.',
      'This is what impresses: not “very accurate”, but “14 of 15, all sources correct, here is the miss”. Keep the list with the project.',
    ], next: 'What goes on the portfolio page?' },
    { h: 'Say what it cannot do', p: [
      'She writes: what it covers, what it misreads (a table of hours), and to ask staff for anything medical.',
      'Stating limits is not weakness. It tells people when to trust it. Put it on the first screen.',
    ], next: 'A public demo has one firm rule.' },
  ],
  pic: ['flow', 'Documents', 'Tool', 'Test questions', 'Score'],
  slip: { p: [
    'Putri uploads internal staff files to make the demo look rich.',
    'Those are not hers to share. Use public documents, or ones you wrote.',
  ] },
  recap: [
    'Use documents you may share.',
    'Choose the simplest design that passes.',
    'Publish the test, the score and the limits.',
  ],
  example: {
    q: 'A reviewer asks, “How accurate is it?” What do you show?',
    a: 'The 15 questions, the score, the one miss and what you changed. Evidence answers better than any adjective.',
  },
  q: [
    ['Reviewers trust', 'a test with scores', 'a claim of accuracy', 'a long tool list', 'They can see what was tested.', 2],
    ['For a public demo, use', 'public or your own documents', 'your employer’s files', 'a copied paid book', 'Anything else may not be yours.', 0],
    ['Build lookup code when', 'the simple option stops fitting', 'it sounds impressive', 'before seeing documents', 'Extra code is worth it only then.', 1],
  ],
  real: {
    s: 'New members keep asking what is in a handbook.',
    steps: ['Gather public documents and questions.', 'Build the simplest version.', 'Score it and fix the worst miss.'],
    prompt: 'Help me design a question tool for these documents: [size, type, how often they change]. Users: [..]. Should I use a Project, the whole text in context, or lookup? Explain simply and list my first test questions.',
    free: 'A Project in a free plan, if available to you.',
    paid: 'The API for a real app.',
  },
  hw: {
    task: 'Publish your project with its test results and add the link under Projects. This closes the Intermediate level.',
    check: ['Answers name sources', 'Test results included', 'Documents safe to share'],
    model: 'Visiting-rules helper: 15 questions, 14 correct, all sources right. Limit: hours in tables are sometimes misread.',
  },
},
];
