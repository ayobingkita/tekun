// Unit 1, sessions 1-4: What AI is. One story: Nadia, a designer, and her curious aunt.
export default [
{
  t: 'What AI, machine learning and LLMs are', f: 'concepts',
  goal: 'Say in your own words what Claude is and is not.',
  cards: [
    { h: '“So what is AI?”', p: [
      'Nadia, a designer, is at a family lunch. Her aunt asks, “You use that AI thing. What is it, really?” Nadia opens her mouth and nothing clear comes out.',
      'She uses it every week to polish captions. Using something and explaining it are different skills, and the words around it do not help.',
    ], next: 'Where do the three big words fit?' },
    { h: 'Three boxes inside each other', p: [
      'AI is the big box: any software doing things we link with thinking. Inside it is machine learning: software that learns patterns from examples instead of following rules someone typed.',
      'Inside that sits the large language model, or LLM, which learned from a huge amount of text. Claude is one of these.',
      'Think of design, then typography, then one typeface.',
    ], pic: true, next: 'Then what is the app on her phone?' },
    { h: 'The model and the app', p: [
      'The model is the engine. The app around it is the car: a chat box, file uploads, search and buttons.',
      'Claude is a family of models, and the Claude app is the product around them. ChatGPT and Gemini are built the same way with other companies’ models.',
    ], next: 'When her aunt types something, what happens inside?' },
    { h: 'It learned earlier, it writes now', p: [
      'The learning happened before Nadia ever opened the app. That is called training.',
      'When she chats, the model uses what it learned to write a fresh reply. It does not look up a saved answer, and it does not learn from her sentence in that moment.',
      'Like a designer drawing from years of practice, not copying from a drawer.',
    ], next: 'Many people picture something else.' },
  ],
  pic: ['stack', 'Large language models', 'Machine learning', 'Artificial intelligence'],
  slip: { p: [
    'Her aunt imagines a giant database where the AI finds the correct answer.',
    'It writes a new answer each time from patterns. That is why it can sound sure and still be wrong.',
  ] },
  recap: [
    'AI contains machine learning, which contains LLMs.',
    'A model is the engine; the app is around it.',
    'It learned before, and writes a fresh reply now.',
  ],
  example: {
    q: 'A photo app groups pictures of the same face. Which box is it in?',
    a: 'Machine learning, inside AI. It learned from examples. It is not an LLM, because it does not work with language.',
  },
  q: [
    ['A spam filter that learned from marked emails is', 'machine learning', 'a program that follows rules someone typed', 'a large language model that writes replies', 'It learned the pattern from examples.', 1],
    ['When you send Claude a message, it mainly', 'writes a new reply from patterns', 'searches a huge list of stored replies and picks the closest', 'goes through training again using your message before answering', 'Replies are written on the spot.', 3],
    ['Which one is the product, not the model?', 'the Claude app', 'Claude Opus', 'Claude Haiku', 'The app is what you open.', 2],
  ],
  real: {
    s: 'A friend asks what AI is, and you want a short, correct answer.',
    steps: ['Open any free AI chat.', 'Write your own explanation first.', 'Ask what is wrong, fix it, then say it aloud.'],
    prompt: 'I am a designer learning how AI works. Here is my explanation of a large language model: [2 or 3 sentences]. Tell me what is wrong or missing in everyday words. Do not rewrite it. Then ask me one question to check I understand.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Explain AI, machine learning and LLMs to a family member in 3 to 5 sentences, then name two AI features you used this week.',
    check: ['All three terms explained', 'No word they would not know', 'Two real features named'],
    model: 'AI is software doing things that usually need thinking. Machine learning learns from examples. An LLM learned from lots of text. I used keyboard suggestions and video picks.',
  },
},
{
  t: 'Tokens and next-word prediction', f: 'concepts', lab: 'predict',
  goal: 'Understand how a reply is built one piece at a time.',
  cards: [
    { h: 'It miscounted the letters', p: [
      'Nadia asks how many letters are in a long brand name. The chat answers confidently, and wrong. A child could count it. What happened?',
      'It does not read letters the way you do. The reason is how it reads.',
    ], next: 'Then what does it read?' },
    { h: 'Text comes in chunks', p: [
      'The model reads and writes tokens: small chunks, often a word or part of a word.',
      'Think of building a poster from cut-out syllables instead of single letters. You would not easily know how many letters each piece holds.',
      'Indonesian often needs more tokens than English for the same meaning.',
    ], next: 'How does it turn chunks into a reply?' },
    { h: 'One piece at a time', p: [
      'It looks at everything so far, scores what could come next, picks one token, adds it, and repeats.',
      'A long answer is thousands of tiny choices, like drawing a line dot by dot. Try the small version below.',
    ], pic: true, lab: 'Pick words and watch the odds change after each choice.', next: 'Why does the same question give different answers?' },
    { h: 'A little chance', p: [
      'The choice has some randomness, so wording changes from one try to the next.',
      'If you need the same shape every time, say exactly what shape you want. Tokens also count toward limits and price, so very long documents use more of them.',
    ], next: 'So what should you not trust it with?' },
  ],
  pic: ['flow', 'Your text', 'Tokens', 'Score options', 'Next token'],
  slip: { p: [
    'Nadia asks it to count characters for an ad limit and trusts the number.',
    'Count with your design tool instead, or ask the AI to use code. It sees chunks, not letters.',
  ] },
  recap: [
    'Models read and write tokens.',
    'They add one token at a time.',
    'Some chance means answers vary.',
  ],
  example: {
    q: 'You ask for a tagline twice and get two different ones. Is something broken?',
    a: 'No. Each token choice has some chance. Keep the one you like, or give tighter rules such as “under 6 words, includes the product name”.',
  },
  q: [
    ['A token is', 'a chunk, often part of a word', 'always exactly one whole word, however long it is', 'one complete question that you send to the model', 'Words are often split.', 1],
    ['How is a long answer written?', 'one token after another', 'all at once, as a single finished block of text', 'by copying a page that was stored earlier', 'Each token follows the ones before.', 2],
    ['Same question, two wordings. Why?', 'some chance in each pick', 'the model retrained itself between your two questions', 'one of the two replies must come from a software bug', 'Variation is normal.', 3],
  ],
  real: {
    s: 'You want to see prediction before deciding how far to trust it.',
    steps: ['Play with the guesser in this lesson.', 'Paste the prompt into a chat.', 'Note which ending surprised you.'],
    prompt: 'Finish this sentence three ways, from most likely to most surprising, and say in a few simple words why.\n\n"Every morning before work, my neighbour"',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Ask for a two-line description of your city in three new chats. Note what stayed and what changed.',
    check: ['Three separate chats', 'One thing that stayed', 'One thing that changed'],
    model: 'All three mentioned the river. The opening words changed each time, and one added a food. I would check that claim.',
  },
},
{
  t: 'Why it sounds sure and is sometimes wrong', f: 'judgement',
  goal: 'Know when to check an answer, and how.',
  cards: [
    { h: 'A beautiful, false quote', p: [
      'Nadia wants a quote for a poster. The AI gives a lovely line from a famous designer, with the year. It looks perfect.',
      'She almost prints it. The person never said it. The quote sounded exactly like that designer.',
    ], next: 'Why would it invent something?' },
    { h: 'Plausible is not the same as true', p: [
      'The model is built to write text that sounds right. Usually it is also true.',
      'When it is not, it reads just as smoothly. This is called a hallucination. A polished mockup is not a working product, and polished text is not a checked fact.',
    ], next: 'Where does it happen most?' },
    { h: 'Know the risky spots', p: [
      'Exact numbers, quotes, references, links, niche people or places, and anything recent. Treat those as claims to check.',
      'Explaining common ideas or rewording your own text is much safer. The more specific, the more you check.',
    ], pic: true, next: 'How can you lower the risk?' },
    { h: 'Give it something to hold', p: [
      'Paste the source and ask it to use only that. Turn on web search and open the links.',
      'Tell it that “I don’t know” is welcome. Ask it to separate what the source says from what it guesses.',
    ], next: 'One check feels clever and is useless.' },
  ],
  pic: ['vs', 'Safer to trust', 'Explaining a common idea|Rewording your text|Brainstorming', 'Check first', 'Exact figures|Quotes and sources|Recent events'],
  slip: { p: [
    'Nadia asks, “Are you sure?” and takes the second answer as proof.',
    'It may simply change to please her. Check an outside source instead.',
  ] },
  recap: [
    'Smooth text can still be false.',
    'Check numbers, quotes, links and recent things.',
    'Verify outside the chat.',
  ],
  example: {
    q: 'It says a paper size standard was set in 1922. How do you check?',
    a: 'Open a reliable source such as the standards body or an encyclopaedia and find the year yourself. Do not ask the same chat to confirm.',
  },
  q: [
    ['Which needs checking most?', 'a page number for a quote', 'a simpler rewording of your own long paragraph', 'five name ideas for a friend’s new coffee stall', 'Exact references are often invented.', 2],
    ['The best way to confirm a claim is', 'open a reliable source', 'ask the model whether it is completely certain about it', 'ask the same model to repeat the claim a second time', 'A model cannot vouch for itself.', 3],
    ['Which instruction reduces made-up answers?', 'If unsure, say so', 'Always give me one confident and complete answer', 'Never mention any doubt, just answer directly', 'Permission to not know removes pressure.', 3],
  ],
  real: {
    s: 'You are about to repeat a fact in a meeting or a post.',
    steps: ['Ask about something local you know well.', 'Ask it to list every claim.', 'Mark each true, false or unsure.'],
    prompt: 'Tell me about [a place or tradition you know well] in one short paragraph. Then list each factual claim on its own line and mark the ones you are least sure about.',
    free: 'Any free AI chat plus a search engine.',
  },
  hw: {
    task: 'Find one AI claim that is wrong or unsupported. Write it, how you checked, and what is true or unknown.',
    check: ['The exact claim written', 'Checked outside the AI', 'True, false or unknown'],
    model: 'Claim: a museum opened in 1975. Its own website says 1987. False. It was specific, so it felt believable.',
  },
},
{
  t: 'Project: your first AI fact-check', f: 'judgement',
  goal: 'Make a short fact-check you could show someone.',
  cards: [
    { h: 'A tip in the family chat', p: [
      'Nadia’s uncle shares a health tip from an AI: “Coffee dehydrates you by 40 percent.” Everyone nods.',
      'She suspects something is off but does not want to argue with feelings. She wants evidence. So she checks it herself.',
    ], next: 'Where does she start?' },
    { h: 'Split it into claims', p: [
      'One paragraph can hold five claims. She writes each on its own line.',
      '“Coffee contains caffeine.” “Caffeine makes you lose water.” “By 40 percent.” Now each can be checked separately, like reviewing a layout element by element.',
    ], next: 'What counts as a source?' },
    { h: 'Find one good source each', p: [
      'Official health sites, original studies and reputable news beat reposts and forums.',
      'A second chatbot is not a source. She opens the page and finds the sentence herself. One good page is enough per claim.',
    ], pic: true, next: 'What if she finds nothing?' },
    { h: 'Three honest verdicts', p: [
      'Supported, wrong or not confirmed. Nothing else.',
      '“Not confirmed” is a fair result. Then she sends a kind, short note with the links, which gets further than “you are wrong”. Each comes with the link she used.',
    ], next: 'One shortcut ruins the whole check.' },
  ],
  pic: ['flow', 'AI answer', 'Single claims', 'Source for each', 'Verdict'],
  slip: { p: [
    'Nadia asks a second AI, it agrees, and she marks the claim as true.',
    'Two AIs can share the same mistake. Only a real source counts.',
  ] },
  recap: [
    'Split the answer into single claims.',
    'Find a real source for each.',
    'Mark supported, wrong or not confirmed.',
  ],
  example: {
    q: 'A page says coffee has a mild effect on fluid loss, with no figure. What about “40 percent”?',
    a: '“Not confirmed”, unless a reliable source states it. You can say the general idea has some support and the number does not.',
  },
  q: [
    ['The best source for school entry rules is', 'the school’s own page', 'a forum post where someone quotes the rules', 'a second chatbot’s summary of the rules', 'The school sets the rules.', 2],
    ['You find no source. Label it', 'not confirmed', 'supported, since nothing says it is false', 'wrong, since nothing says it is true', 'No source does not show either way.', 3],
    ['Why split into single claims?', 'each can be true or false', 'it makes your final report look much longer', 'models can only read one short claim at a time', 'One wrong detail hides easily.', 1],
  ],
  real: {
    s: 'Someone shares a confident health or money tip from an AI.',
    steps: ['Get an answer on the topic.', 'Have it listed as claims.', 'Check each and write a verdict table.'],
    prompt: 'Answer in under 120 words: [question]. Then list every factual claim in a table with two columns: the claim, and what kind of source would prove it.',
    free: 'A free chat, a search engine and a notes app.',
  },
  hw: {
    task: 'Finish a fact-check with at least five claims, save it, and add the link under Projects.',
    check: ['Five claims or more', 'Each has a source or “not confirmed”', 'Two-line conclusion'],
    model: 'Topic: does coffee dehydrate you? Three supported, one wrong, one not confirmed. The general advice was fine; the number was invented.',
  },
},
];
