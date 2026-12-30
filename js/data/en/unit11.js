// Unit 11, sessions 41-44: Building with the API. One story: Arif, a designer, and a small tool for his print shop messages.
export default [
{
  t: 'Your first API call', f: 'building',
  goal: 'Know what happens when an app asks a model.',
  cards: [
    { h: 'Forty messages, one at a time', p: [
      'Arif designs for a print shop. Each day he pastes forty rough customer notes into a chat, one by one, to turn them into polite replies.',
      'His wrist hurts and his patience is gone. Surely a program could do the pasting for him.',
    ], next: 'How does a program talk to a model?' },
    { h: 'The API is the back door', p: [
      'An API is a way for one program to send requests to another. Arif’s little program sends the note to the model and gets the reply back.',
      'It is billed by use, separately from a chat subscription. Think of paying per print instead of a monthly pass.',
    ], next: 'What goes into one request?' },
    { h: 'Three things go in', p: [
      'Which model, how long the reply may be, and the messages. Back comes the text, plus a count of how much was used.',
      'You do not need to write this yourself. Ask AI for it, run it, and compare the reply with what you expected.',
    ], pic: true, next: 'How does the service know it is you?' },
    { h: 'The key is money', p: [
      'You get a secret API key from the Console. Anyone who has it can spend your credit.',
      'So it lives in a protected setting on your computer, never inside the code and never in a web page. It is the same care you give a bank card.',
    ], next: 'One shortcut gives your money away.' },
  ],
  pic: ['flow', 'Your program', 'Request', 'Model', 'Reply'],
  slip: { p: [
    'Arif puts the key straight into a web page so it works quickly.',
    'Anyone who opens the page can read it. Calls with a key belong on a server or on your own computer.',
  ] },
  recap: [
    'An API lets your program ask a model.',
    'Send model, length limit and messages.',
    'Keep the key secret; use is billed.',
  ],
  example: {
    q: 'The reply stops halfway through a sentence. Which of the three things would you look at?',
    a: 'The length limit. Raise it, or ask for a shorter reply. The response also tells you why it stopped.',
  },
  q: [
    ['Where should an API key live?', 'in a protected setting', 'inside your web page', 'in a public note', 'Keep secrets out of code.', 3],
    ['API use is billed', 'by how much you use', 'once forever', 'only for correct answers', 'Input and output both count.', 1],
    ['The length setting decides', 'how long the reply may be', 'how many users', 'the number of files', 'It caps the output.', 2],
  ],
  real: {
    s: 'You want a tool that turns a rough note into a polite message.',
    steps: ['Ask AI for the program and how to store the key.', 'Run it on three real notes.', 'Look at the usage numbers it prints.'],
    prompt: 'I am a designer, not a programmer. Help me make a tiny Python program that uses the Claude API to turn my rough note into a short, polite message. Keep the key out of the code, tell me each step, and explain the usage numbers in everyday words.',
    free: 'No credit: read the code with a chat until you can explain it, or try the idea with a local model in Ollama.',
    paid: 'A few dollars of Console credit covers this unit with a small model.',
    code: 'import anthropic\n\nclient = anthropic.Anthropic()\nresponse = client.messages.create(\n    model="claude-haiku-5-5",\n    max_tokens=1000,\n    messages=[{"role": "user", "content": "Make this polite and short: send the file now"}],\n)\nfor block in response.content:\n    if block.type == "text":\n        print(block.text)\nprint(response.usage)',
    codeNote: 'model picks which model, max_tokens limits the reply, messages holds your note. The last line shows how much was used.',
  },
  hw: {
    task: 'Run it on your own note with one standing instruction, or write what goes into the request and what you expect back.',
    check: ['A standing instruction is included', 'Three notes tried or planned', 'No key in the code'],
    model: 'Instruction: rewrite short and polite, keep every fact. “kirim file skrg” became a friendly two-line request.',
  },
},
{
  t: 'Model choice, tokens and cost', f: 'building', lab: 'model',
  goal: 'Estimate a bill before you build.',
  cards: [
    { h: '“Will this cost a fortune?”', p: [
      'Arif’s boss asks what the tool would cost each month. Arif goes blank. He pictures a surprise bill and his name on it.',
      'You can answer this with simple multiplication. No mystery. You only need three numbers.',
    ], next: 'What exactly is being counted?' },
    { h: 'Tokens, the meter', p: [
      'Models count text in tokens, small pieces of words. You pay for what goes in and for what comes out, each at its own price per million.',
      'Output usually costs more. Think of a print quote: paper coming in and finished prints going out are priced differently.',
    ], next: 'How do you turn that into a monthly figure?' },
    { h: 'The sum', p: [
      'Requests a month, times tokens each, times the price. Do it for input and output, then add them.',
      'Move the sliders below and watch which one changes the bill most. It is often not the one you expect.',
    ], pic: true, lab: 'Change one slider at a time and compare the four models.', next: 'So which model should Arif pick?' },
    { h: 'Choose by testing', p: [
      'Claude has larger models for hard reasoning and smaller ones that are fast and cheap. Bigger is not automatically right.',
      'Arif tries the smallest on twenty real notes. If it passes, he is done. If not, he steps up one size.',
    ], next: 'One estimate goes wrong very often.' },
  ],
  pic: ['flow', 'Tokens in and out', 'Times price', 'Times requests', 'Monthly cost'],
  slip: { p: [
    'Arif estimates from one short test note.',
    'Real notes are ten times longer. Measure a few real ones and add a safety margin.',
  ] },
  recap: [
    'Text is counted in tokens, in and out.',
    'Cost is requests × tokens × price.',
    'Start with the smallest model that passes your tests.',
  ],
  example: {
    q: 'At $2 per million input tokens, what do 2 million input tokens cost?',
    a: '2 million × $2 per million = $4. Then add the output the same way, at its own price.',
  },
  q: [
    ['At $0.1 per million, 2 million tokens cost', '$0.20', '$2', '$10', 'Price per million times millions.', 2],
    ['Usually costs more per token', 'output', 'input', 'always equal', 'Check the price list.', 1],
    ['Best way to choose a model', 'test your examples on two sizes', 'always the largest', 'always the cheapest', 'Quality and cost depend on your task.', 3],
  ],
  real: {
    s: 'A shop wants to sort 3,000 messages a month and asks the cost.',
    steps: ['Measure a few real messages.', 'Do the sum with two models.', 'Add a margin and say your assumptions.'],
    prompt: 'Help me estimate API cost in plain words. Requests per month: [n]. A typical input: [paste]. A typical output: [paste]. Prices per million tokens: input $[x], output $[y]. Show each step and tell me which number is a guess.',
    free: 'The calculator in this lesson plus any free chat.',
  },
  hw: {
    task: 'Estimate the monthly cost of your idea with two models and pick one.',
    check: ['Assumptions written', 'Both models calculated', 'Choice explained'],
    model: '3,000 messages, 300 tokens in, 50 out. Small model: about $0.17 a month; mid model about $3.30. Both pass 20 examples, so the small one.',
  },
},
{
  t: 'Structured outputs and tools', f: 'building',
  goal: 'Get tidy data, and let the model ask for actions.',
  cards: [
    { h: 'The messy reply', p: [
      'Arif asks the model to pull the item and price from orders. Sometimes it answers “Sure! The item is…” and sometimes a list.',
      'His spreadsheet cannot read chatty text. It needs the same boxes every time.',
    ], next: 'How can he get the same shape each time?' },
    { h: 'Fill in a form', p: [
      'He gives the model a form: item, quantity, price. This is called structured output, and the reply must fit the form.',
      'It guarantees the shape, not the truth. A wrong number can sit neatly in the right box, so he still checks.',
    ], next: 'What if the model needs to look something up?' },
    { h: 'Tools: it asks, you do', p: [
      'He can describe an action, such as “get today’s paper price”. The model asks for it, his program runs it and hands back the result.',
      'The model only requests. The program decides whether to do it, like a junior asking before using the big cutter.',
    ], pic: true, next: 'What should the program check?' },
    { h: 'Check before acting', p: [
      'A quantity of minus five or one million should be stopped by ordinary rules, not trusted because an AI produced it.',
      'He also writes what each tool does and when to use it, so the model picks the right one.',
    ], next: 'Trusting every request is the slip.' },
  ],
  pic: ['cycle', 'Model asks', 'Your program runs', 'Result returns', 'Model answers'],
  slip: { p: [
    'Arif lets the program run whatever the model asks, with no checks.',
    'One odd message could order a thousand reams. Check values and require approval for anything costly.',
  ] },
  recap: [
    'Structured output gives the same boxes every time.',
    'The shape is guaranteed, the facts are not.',
    'The model requests tools; your program decides.',
  ],
  example: {
    q: '“Dua ratus” with no “ribu” was read as 200. What do you do?',
    a: 'Tell the model: if the unit is unclear, mark it for review. And have the program flag prices far outside the normal range.',
  },
  q: [
    ['Who actually runs a tool?', 'your program', 'the model itself', 'the printer', 'The model returns a request.', 2],
    ['Structured output guarantees', 'the shape of the reply', 'that facts are right', 'no cost', 'Still check the values.', 1],
    ['A good tool description says', 'what it does and when to use it', 'only the author', 'as little as possible', 'The model reads it to choose.', 3],
  ],
  real: {
    s: 'Orders typed as free text need to become rows.',
    steps: ['Decide the boxes you need.', 'Ask AI for the program.', 'Try five messy inputs, including a confusing one.'],
    prompt: 'I am not a programmer. Help me turn messages like “beli beras 5kg tujuh puluh ribu” into item and amount, using structured output. Include a check for impossible values, and tell me how to test five messy messages.',
    free: 'Without credit, write the boxes and test messages and try them by hand in a chat.',
    paid: 'Console credit.',
    code: 'import anthropic\nfrom pydantic import BaseModel\n\nclass Expense(BaseModel):\n    item: str\n    amount_idr: int\n\nclient = anthropic.Anthropic()\nresponse = client.messages.parse(\n    model="claude-haiku-5-5",\n    max_tokens=1000,\n    messages=[{"role": "user", "content": "beli beras 5kg tujuh puluh ribu"}],\n    output_format=Expense,\n)\nprint(response.parsed_output)',
    codeNote: 'class Expense is the form: two boxes. output_format tells the model to fill it.',
  },
  hw: {
    task: 'Design the form and test five messy inputs, by program or by hand.',
    check: ['Boxes defined', 'Five inputs tried', 'Wrong cases listed'],
    model: '4 of 5 right. “Dua ratus” without “ribu” became 200; I added a rule to mark unclear amounts for review.',
  },
},
{
  t: 'Project: a command-line assistant', f: 'building',
  goal: 'Make a small assistant that remembers the chat and uses one tool.',
  cards: [
    { h: '“What did I just say?”', p: [
      'Arif’s program answers one question well. He asks a follow-up, “And last month?”, and it has no idea what he means.',
      'He thought it would remember, like a chat app. It does not. That surprises most people.',
    ], next: 'Who is supposed to remember?' },
    { h: 'You keep the history', p: [
      'The API forgets everything between requests. The program must send the earlier messages again each time.',
      'It is like handing a freelancer the whole email thread with every new question, not just the last line.',
    ], next: 'Can it also look at his own data?' },
    { h: 'Give it one tool', p: [
      'He adds one tool that reads his expense list. A helper in the software kit handles the back and forth: the model asks, the tool runs, the answer continues.',
      'One tool is plenty for a first version.',
    ], pic: true, next: 'How does he keep it from costing too much?' },
    { h: 'Keep an eye on the meter', p: [
      'A long history is sent again every time, so it grows in price. He limits the reply length, can clear the chat, and prints the usage.',
      'Then he checks one answer by hand, especially any sum.',
    ], next: 'The classic bug is forgetting.' },
  ],
  pic: ['cycle', 'You type', 'Send history', 'Tool runs', 'Answer shows'],
  slip: { p: [
    'Arif sends only the newest message and wonders why it forgot.',
    'The model sees only what is in this request. Send the earlier turns too.',
  ] },
  recap: [
    'The API remembers nothing; you send the history.',
    'One tool can read your own data.',
    'Limit replies and watch usage.',
  ],
  example: {
    q: 'It adds your expenses wrongly. What do you change?',
    a: 'Let the program do the adding and give the model the total, or have it call a sum tool. Then check by hand again.',
  },
  q: [
    ['It forgot your first message. Likely', 'you did not send the history', 'the model is too small', 'your screen is old', 'The API keeps nothing.', 1],
    ['The tool helper saves you from', 'writing the back-and-forth yourself', 'paying for use', 'choosing a model', 'It loops until there is an answer.', 2],
    ['Printing usage helps you', 'watch the cost as you go', 'speed the network', 'hide errors', 'You notice growth early.', 3],
  ],
  real: {
    s: 'You want to ask questions about your own expense list.',
    steps: ['Make a small list.', 'Ask AI to build the assistant.', 'Ask three questions and check the maths.'],
    prompt: 'I am a designer. Help me make a small program that chats with me about my expense list, remembers our conversation, and has one tool to read the list. Print the usage after each answer and guide me step by step.',
    free: 'Use a local model that supports tools, or have a chat explain the code line by line.',
    paid: 'Console credit.',
    code: 'from anthropic import Anthropic, beta_tool\n\n@beta_tool\ndef get_expenses() -> str:\n    """Return this month\'s expenses, one per line: item, amount in IDR."""\n    return "rice, 70000\\ngas, 25000\\nbooks, 120000"\n\nclient = Anthropic()\nrunner = client.beta.messages.tool_runner(\n    model="claude-sonnet-5-6",\n    max_tokens=2000,\n    tools=[get_expenses],\n    messages=[{"role": "user", "content": "What did I spend the most on?"}],\n)\nmessage = runner.until_done()\nfor block in message.content:\n    if block.type == "text":\n        print(block.text)',
    codeNote: 'get_expenses is the tool; its description tells the model what it returns. tool_runner handles the asking and answering.',
  },
  hw: {
    task: 'Publish the assistant with setup steps and an example chat, or write the example chat and design.',
    check: ['History is kept', 'One tool works or is designed', 'No key published'],
    model: 'Expense helper: chats in a loop, reads expenses.csv with a tool, prints tokens used after each answer.',
  },
},
];
