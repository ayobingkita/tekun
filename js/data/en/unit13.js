// Unit 13, sessions 49-52: Evals. One story runs through all four: Rani's print shop and its reply helper.
// In a question, the first option is the right one and the last number is the card that explains it.
export default [
{
  t: 'Why evals: build a test set', f: 'building',
  goal: 'Replace “I think it got better” with a number you can show.',
  cards: [
    { h: '“Is this one better?”', p: [
      'Rani is a designer. She also runs a small print shop, and she uses AI to draft replies to customers. One evening she changes her instructions to the AI, tries one question, and likes the answer.',
      'Two days later a customer gets a promise of free delivery. The shop has never offered that.',
      'If you have ever shown two layouts to a friend and heard “both fine, I guess”, you know the feeling. You cannot tell if you moved forward or back.',
    ], next: 'So how could Rani know, before a customer finds out for her?' },
    { h: 'The same questions, every time', p: [
      'She writes down ten messages that customers really send. For each one she notes what a good reply must do. “Asks about delivery: must not promise free delivery.”',
      'After every change she runs all ten again and counts how many pass. Last week 6 passed. Today 8 pass. Now she is not guessing.',
      'That set of messages, the way to mark them and the score together are called an eval. One message with its expected behaviour is a test case.',
    ], pic: true, next: 'Which raises the next question: where do good messages come from?' },
    { h: 'Take them from real life', p: [
      'Rani could invent a hundred polite questions in an hour. They would all look like her, not like her customers.',
      'So she opens last month’s chats instead. There is the man who asks two things at once. There is the angry one. There is someone asking whether she prints passports, which she must refuse.',
      'Twenty real messages teach her more than a thousand invented ones. Mix easy ones, hard ones, and ones where the right answer is “no” or “I don’t know”.',
    ], next: 'Twenty is a start. But new problems will keep arriving.' },
    { h: 'Every mistake joins the list', p: [
      'A week later the AI quotes last year’s price. Rani could fix it and forget it.',
      'She does something better: she adds that customer’s message to her list, with the note “must use the current price”. From now on, every change is checked against it.',
      'The list slowly becomes a description of what her shop needs. It is the same idea as a design checklist that grows each time a print job goes wrong.',
    ], next: 'There is one trap that catches almost everyone here.' },
  ],
  pic: ['cycle', 'Cases', 'Run', 'Grade', 'Fix'],
  slip: { p: [
    'Rani changes her instructions, types whatever comes to mind, reads the answer and nods. The next day she types something else.',
    'The two answers were to different questions, so comparing them says nothing. It is like judging two posters when one is for a concert and the other for a bakery.',
    'This is normal, and nearly everyone does it at first. The fix is small: keep the questions the same.',
  ] },
  recap: [
    'An eval is a fixed set of messages, a way to mark the replies, and a score.',
    'Real messages, including ones the AI should turn down, make the best test cases.',
    'Each new mistake becomes a new test case.',
  ],
  example: {
    q: 'Rani’s helper replied “Yes, we ship abroad” although the shop does not. What would you add to her list?',
    a: 'Add the customer’s own message as a test case, with the expected behaviour: “says we do not ship abroad”. Keep it in their words, typos and all, because that is what the AI will meet again.',
  },
  q: [
    ['The best source of test cases is', 'real messages and real mistakes', 'whatever is quickest to invent', 'the AI’s praise of itself', 'They look like what your AI will really receive.', 2],
    ['An eval mainly lets you', 'compare two versions fairly', 'avoid every mistake', 'train the AI yourself', 'Both versions get the same messages and the same marking.', 1],
    ['A good set includes', 'messages the AI should turn down', 'only messages that already pass', 'one perfect message ten times', 'You also need to see that it refuses when it should.', 2],
  ],
  real: {
    s: 'Start Rani’s list for something you know: a shop, a class, a client who always asks the same things.',
    steps: ['Write down 8 messages people really send. Remove names and phone numbers.', 'Next to each, write what a good reply must do.', 'Paste the prompt below, add your list, and see what you missed.'],
    prompt: 'I am not a programmer. I want to test an AI that replies to my customers. It is for: [describe your shop or work].\n\nHere are 8 real messages: [paste].\n\nSuggest 12 more that I am missing, in three groups: normal, hard, and ones it should refuse. For each, tell me in everyday words what a good reply must do.',
    free: 'A spreadsheet and any free AI chat.',
  },
  hw: {
    task: 'Make a list of 20 test cases in a spreadsheet, try them all on any AI chat, and write down how many passed.',
    check: ['20 messages, each with what a good reply must do', 'Some hard ones and some it should refuse', 'Your first score is written down'],
    model: '20 messages: 12 normal, 5 hard, 3 it should refuse. First score: 13 of 20. Most failures were long messages with two questions.',
  },
},
{
  t: 'Graders: code, model, human', f: 'building', lab: 'grader',
  goal: 'Mark answers quickly, and fairly each time.',
  cards: [
    { h: 'Who marks 200 answers?', p: [
      'Rani’s list has grown to 40 messages. She tries five versions of her instructions, so that is 200 replies to read.',
      'By the sixtieth her eyes slide over them. A reply she failed this morning gets a pass tonight. You may know this from picking photos: after an hour, everything looks alike.',
      'She needs help with the marking. Luckily, not every check needs a human.',
    ], next: 'Start with the checks that need no judgement at all.' },
    { h: 'Simple rules first', p: [
      'Some questions have only one answer. Does the reply contain the order number? Is it under 80 words? Does it avoid the word “free”?',
      'A computer can check these instantly, for nothing, and it never gets tired. Because these checks are small bits of code, people call them a code grader. You can ask an AI to write them for you, or use spreadsheet formulas.',
    ], next: 'But a rule cannot tell whether a reply sounds kind.' },
    { h: 'Ask a second AI to judge', p: [
      'For tone, Rani hands each reply to another AI chat with a short checklist: “Is it polite? Does it promise anything the shop does not offer? Pass or fail, and quote the words that decided it.”',
      'That second AI is called a judge, and the checklist is a rubric. A good rubric line is one two people would mark the same way. “Feels nice” fails that. “Does not promise a date we did not give” passes it.',
    ], pic: true, next: 'Can Rani simply trust the judge now?' },
    { h: 'Mark a few yourself', p: [
      'She marks ten replies herself, without looking, and then compares with the judge.',
      'They agree on seven. In the other three the judge passed a sarcastic “Sure, whatever you like”. So the rubric gets a new line about sarcasm, and she compares again.',
      'When you disagree with the judge often, the checklist is usually unclear. Try marking a few yourself below and see how it feels.',
    ], lab: 'Mark each reply pass or fail using the three rules. Watch which one is easy to get wrong.', next: 'One habit can spoil all of this.' },
  ],
  pic: ['vs', 'Simple rule', 'Has the order number|Under 80 words|No word “free”', 'AI or person', 'Is it polite?|Is it honest?'],
  slip: { p: [
    'Rani asks the judge: “Rate this reply from 1 to 10.” She gets 7, then 8 for the same reply.',
    'Nobody said what a 7 looks like, so the judge invents it each time. Imagine a client saying “make it 20 percent more premium”.',
    'Ask for pass or fail on clear points instead.',
  ] },
  recap: [
    'Use simple rules for things that are plainly right or wrong.',
    'Use a second AI with a clear rubric for tone and honesty.',
    'Compare the judge with your own marks before you trust it.',
  ],
  example: {
    q: 'Rani wants to check two things: “mentions the opening hours” and “sounds welcoming”. Who should mark each?',
    a: 'Opening hours are either there or not, so a simple rule can do it. “Sounds welcoming” needs judgement, so give it to the judge, and first write what welcoming means: greets the person, and offers a next step.',
  },
  q: [
    ['“The reply mentions the order number” is best marked by', 'a simple rule', 'an AI judge', 'a team meeting', 'The number is either there or it is not.', 1],
    ['A good rubric line is', 'no promise of a date we did not give', 'it feels right', 'it is very good overall', 'Two people would mark it the same way.', 2],
    ['You and the judge disagree on half the replies. You', 'rewrite the rubric and compare again', 'trust the judge’s marks', 'stop testing', 'The judge needs checking too.', 3],
  ],
  real: {
    s: 'You have replies to mark and only a short evening.',
    steps: ['Split your checks into two groups: simple rules, and judgement calls.', 'Paste the prompt into a new chat with one reply at a time.', 'Mark ten yourself and count how often you agree.'],
    prompt: 'You are checking one reply to a customer. Rules:\n1. [rule]\n2. [rule]\nFor each rule answer pass or fail, and quote the words that decided it. A longer reply is not a better reply.\n\nCustomer wrote: [paste]\nReply: [paste]',
    free: 'Spreadsheet formulas and any free AI chat.',
    paid: 'The Claude API can mark hundreds at once.',
  },
  hw: {
    task: 'Add marking rules to your list from last session, and note how often the AI judge agrees with you.',
    check: ['At least one simple rule', 'A short rubric for the judge', 'Agreement counted on 10 replies'],
    model: 'Simple rules: under 80 words, has the order number. Judge: polite and no invented promise. We agreed on 9 of 10. The miss was sarcasm, which is now in the rubric.',
  },
},
{
  t: 'Change one thing, measure again', f: 'building',
  goal: 'Improve your AI without fooling yourself.',
  cards: [
    { h: 'Stuck at 14 out of 20', p: [
      'Rani’s helper passes 14 of her 20 test cases. She is tempted to rewrite everything at once, switch to another model, and add five new rules.',
      'It is completely understandable. A low score stings, and you want it gone tonight.',
      'Take a breath first. Before changing anything, she reads all six failed replies.',
    ], next: 'What she finds there saves her the whole evening.' },
    { h: 'Group the failures', p: [
      'Four of the six have the same cause: the customer asked two things, and the AI answered only the first.',
      'So there are not six problems. There are about three, and one of them is big. She fixes the biggest group first.',
      'Designers do this with user feedback: twenty comments often turn out to be three problems.',
    ], next: 'Now she changes something. How much at once?' },
    { h: 'One change at a time', p: [
      'She adds one sentence: “If the customer asks several things, answer each one.” Then she runs all 20 again. The score is 18.',
      'Because only one thing changed, she knows why. Had she also switched models, she could not tell which of the two helped.',
      'She writes it in a small log: what changed, the score before, the score after. If the score drops, she undoes it.',
    ], pic: true, next: '18 out of 20 looks great. Is it real?' },
    { h: 'Keep a few hidden', p: [
      'Rani has fixed things while looking at the same 20 messages. The AI may now be good at those 20 and nothing else.',
      'So from the start she kept five other messages aside, and never adjusted anything for them. Today she runs them: 4 pass. Good, the improvement is real.',
      'If they had scored much lower, she would know she had only learned to pass her own test.',
    ], next: 'There is one tempting shortcut to avoid.' },
  ],
  pic: ['cycle', 'Read failures', 'One change', 'Run all', 'Keep or undo'],
  slip: { p: [
    'A reply about wedding invitations fails, so Rani adds a rule about wedding invitations. Then one about banners. Then one about mugs.',
    'A month later her instructions are a wall of special cases, and the AI is confused by it.',
    'Explain the idea behind the mistake instead: “Answer every question the customer asks.” One clear reason covers cases you have not seen yet.',
  ] },
  recap: [
    'Read every failure and group them before changing anything.',
    'Change one thing, run everything again, then keep it or undo it.',
    'Hold some test cases back to see whether the improvement is real.',
  ],
  example: {
    q: 'Three replies failed because the AI guessed a delivery date. What is one good change?',
    a: 'Give it the principle: “Only state a delivery date that is in the order details. If there is none, say you will check.” Then run all the cases again, because a new sentence can also break something that used to work.',
  },
  q: [
    ['You changed the model and the prompt, and the score rose. You know', 'not which change helped', 'the prompt did it', 'the model did it', 'Two things changed at once.', 2],
    ['Test cases you keep hidden show whether', 'it also works on new messages', 'your internet is fast enough', 'your spelling is correct', 'You never adjusted anything to fit them.', 3],
    ['Five failures share one cause. Best:', 'explain the idea once, clearly', 'add five special rules', 'delete those five cases', 'One clear idea also covers cases you have not seen.', 1],
  ],
  real: {
    s: 'Your score has stopped moving.',
    steps: ['Read the failures and sort them into groups.', 'Make one change for the biggest group.', 'Write the new score in your log.'],
    prompt: 'Here are my instructions to the AI, and the replies that failed with what each should have done. Group the failures by likely cause, in everyday words. Suggest one general change for the biggest group. Do not mention the specific cases in your new wording.\n\n[paste]',
    free: 'Any free AI chat and your spreadsheet.',
  },
  hw: {
    task: 'Run two rounds of improvement on your list and keep a log of the scores.',
    check: ['One change in each round', 'All cases run again each round', 'A change that hurt was undone, or you noted that none did'],
    model: 'Round 1: said who the customers are, 13 to 16. Round 2: added two example replies, 16 to 15, so I took them out again.',
  },
},
{
  t: 'Project: an eval report', f: 'building',
  goal: 'Write one page that shows how you know your AI works.',
  cards: [
    { h: '“How do you know it works?”', p: [
      'A friend who owns a café wants a helper like Rani’s, and asks: “How do I know it will not embarrass me?”',
      '“I tried it and it was fine” will not convince anyone. You would not accept that from a printer about colour accuracy either.',
      'Rani has something better now. She only needs to put it on one page.',
    ], next: 'What goes on that page?' },
    { h: 'Tell it as before and after', p: [
      'Think of a case study in a design portfolio. What was the job, how did you judge it, where did you start, what did you change, where did you end.',
      'Rani writes: a reply helper for a print shop, 25 test cases, marked by simple rules and an AI judge. First score 13 of 20. After two changes, 18 of 20, and 4 of 5 on the hidden ones.',
    ], pic: true, next: 'It looks strong. What would make people believe it?' },
    { h: 'Show what still fails', p: [
      'She adds two real failures. The AI still misreads a size written as “A3 but smaller”, and she explains why she thinks so.',
      'This feels uncomfortable, like showing the sketch that did not work. It is also the part that shows you understand your own product.',
      'A report with no failures makes a careful reader suspicious.',
    ], next: 'One more thing her friend will ask about: money.' },
    { h: 'Add cost and time', p: [
      'A bigger model might score one point higher and cost ten times as much. For a small café that is probably not worth it.',
      'So next to the score she writes roughly what one reply costs and how long it takes. In a free chat, she writes “free, about five seconds”.',
      'Now her friend can decide, which is the whole point of a report.',
    ], next: 'Before you write yours, avoid the most common shortcut.' },
  ],
  pic: ['stack', 'What is still weak', 'Failures explained', 'Scores and cost', 'Job and marking'],
  slip: { p: [
    'Rani sends one line: “Now scores 18 out of 20!”',
    'Out of which 20? Marked how? Compared with what? The reader has to take her word for it, which is where she started.',
    'Give the cases, the marking and the first score, so someone else could repeat it.',
  ] },
  recap: [
    'Say what the job is, how you mark it, and your first and last score.',
    'Show real failures and what you think causes them.',
    'Add cost and speed so someone can decide.',
  ],
  example: {
    q: 'Version A scores 17 of 20 and is free. Version B scores 18 and costs money per reply. Which do you recommend to the café?',
    a: 'Look at the one case they differ on. If it is a small wording matter, A is enough. If it is a wrong price, B may be worth it. Say which case it was, and let the owner choose with that in front of them.',
  },
  q: [
    ['The part that shows the most understanding is', 'the failures and their causes', 'a large logo', 'the hours you spent', 'It shows you know where it breaks.', 2],
    ['Next to the score, report', 'cost and speed', 'your screen size', 'the weather', 'A higher score may cost more or take longer.', 3],
    ['A score means little without', 'the cases and how they were marked', 'a colourful chart', 'a long title', 'Otherwise nobody can check it.', 1],
  ],
  real: {
    s: 'Someone asks how you know your AI helper works.',
    steps: ['Gather your list, your marking rules and your log.', 'Write one page: job, marking, before and after, two failures, cost.', 'Ask an AI to attack your method, then fix the weakest point.'],
    prompt: 'Here is my one-page report on testing an AI helper. Act as a kind but doubtful reader. In everyday words, name the three weakest points in how I tested it, not in how I wrote it, and how I could fix each.\n\n[paste]',
    free: 'Any free AI chat and any document editor.',
  },
  hw: {
    task: 'Write your one-page report as a portfolio case study and save its link under Projects.',
    check: ['First score and last score', 'At least two failures shown', 'Someone else could repeat your test'],
    model: '“Reply helper for a print shop. 25 cases, simple rules plus an AI judge. 13 of 20 at the start, 18 at the end, 4 of 5 hidden. Still weak: unusual sizes. Free to run.”',
  },
},
];
