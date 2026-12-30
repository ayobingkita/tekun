// Unit 15, sessions 57-60: Shipping, cost and monitoring. One story: Nia's alt-text helper, from her laptop to real users.
export default [
{
  t: 'Put it online: server, keys, Docker', f: 'building',
  goal: 'Let others use your app without handing them your wallet.',
  cards: [
    { h: '“Send me the link!”', p: [
      'Nia, a designer, built a little helper that writes image descriptions for websites. It works on her laptop. A friend says, “Send me the link!”',
      'There is no link yet. Her laptop is the whole app. Put online carelessly, strangers could spend her money.',
      'It is like sharing a design file with edit access when you meant view only.',
    ], next: 'What exactly must stay private?' },
    { h: 'Keep the key at home', p: [
      'To use a model from an app you need a secret code called an API key. Whoever has it can use the model, and you pay.',
      'So the visitor’s browser never gets it. The browser talks to your server, a computer that runs your app. The server holds the key and talks to the model.',
      'Think of a print counter. Customers hand over files, but only staff touch the machine.',
    ], pic: true, next: 'The key is safe. Can someone still run up the bill?' },
    { h: 'Put a ceiling on spending', p: [
      'Yes. One visitor could press the button a thousand times, or paste a whole book.',
      'Nia adds three limits: a maximum number of requests per person, a maximum length for what they type, and a monthly spending limit in the Console, the settings website where keys live.',
      'Each is a few minutes of work, and each lets her sleep.',
    ], next: 'Now, where does the app actually run?' },
    { h: 'Pack it so it runs anywhere', p: [
      'Easy free hosts can run a small app straight from your files. Some teams use Docker, which packs the app together with everything it needs, so it behaves the same on every computer.',
      'Imagine sending a design with all its fonts included, so nothing shifts on another machine. You will see the word in job posts. You can ask AI to write the Docker file.',
    ], next: 'The most expensive mistake is also the simplest.' },
  ],
  pic: ['flow', 'Browser', 'Your server', 'Model', 'Reply'],
  slip: { p: [
    'Nia puts the app online with no limits, “just for friends”.',
    'Links travel. An open page with no limits lets anyone spend your money while you are asleep. Add limits before you share, not after the first surprise.',
  ] },
  recap: [
    'The secret key stays on your server.',
    'Limit requests, text length and monthly spend.',
    'Hosting or Docker makes the app run the same for everyone.',
  ],
  example: {
    q: 'A friend says, “Just put your key in the web page, it is easier.” What do you answer?',
    a: 'Anyone can open a web page’s code and copy it, then use your account. The key stays on the server, and the page only talks to your server.',
  },
  q: [
    ['The model should be called from', 'your server', 'the visitor’s browser, with your key', 'a public text file', 'The key stays private there.', 1],
    ['To limit abuse you', 'cap requests and text length', 'change the button colour', 'use a longer web address', 'Limits stop the bill growing.', 2],
    ['Docker is mainly for', 'running the app the same anywhere', 'writing better prompts', 'designing logos', 'It packs what the app needs.', 3],
  ],
  real: {
    s: 'You have a small idea you would like friends to try.',
    steps: ['Describe the app and who will use it.', 'Ask the AI to list what could cost money or leak.', 'Write your three limits down before anything goes online.'],
    prompt: 'I am a designer, not a programmer. I want to put this small AI app online for friends: [describe]. Explain in everyday words what must stay secret, what limits I need, and the simplest free way to host it. Then walk me through one step at a time.',
    free: 'Streamlit Community Cloud and Hugging Face Spaces have free tiers.',
    paid: 'API credit for the model calls.',
  },
  hw: {
    task: 'Write your launch safety sheet: where the key lives and your three limits. Deploy too if you are ready.',
    check: ['The key is not in any public place', 'At least two limits with numbers', 'You wrote how you would notice abuse'],
    model: 'Key in the host’s secret settings. 10 requests per person, 2,000 characters, $5 a month. I check the usage page every Monday.',
  },
},
{
  t: 'Cost and speed: caching, batch, effort', f: 'building',
  goal: 'Spend less and wait less without losing quality.',
  cards: [
    { h: 'The bill arrives', p: [
      'Nia’s helper now reads her 30-page style guide before every single description, so the tone matches.',
      'Then she sees the bill. The model reads the same 30 pages again and again, and she pays each time.',
      'It is like reprinting the whole brand book for every business card order.',
    ], next: 'Can the model remember what has not changed?' },
    { h: 'Caching: pay less to reread', p: [
      'Caching saves the unchanged beginning of what you send. Reading it again from the cache costs a fraction of the normal price.',
      'The order matters. Put what never changes first, such as the style guide, and what changes last, such as the new image.',
    ], pic: true, next: 'Some work is not even urgent. Is there a discount for waiting?' },
    { h: 'Batch: cheaper if it can wait', p: [
      'Nia has 2,000 old product images to describe. Nobody needs them in the next minute.',
      'Sending them as a batch, a big pile processed when there is room, costs half. It is like choosing the slower, cheaper print run.',
    ], next: 'And when someone is sitting there waiting?' },
    { h: 'Effort and streaming', p: [
      'Effort tells the model how hard to think. A short description needs little, so lower effort is faster and cheaper.',
      'Streaming shows the words as they are written. It is not faster overall, but waiting feels much shorter, like watching a sketch appear stroke by stroke.',
      'Change one of these at a time and check the quality with your eval.',
    ], next: 'One tiny line can wipe out the whole saving.' },
  ],
  pic: ['stack', 'Changing question', 'Saved style guide', 'Saved instructions'],
  slip: { p: [
    'Nia adds “Today is 10:42” at the top of her instructions.',
    'The cache matches text from the start. That clock changes every time, so nothing after it can be reused. Put changing details at the end.',
  ] },
  recap: [
    'Caching makes a long unchanged beginning cheap to reread.',
    'Batch costs half for work that can wait.',
    'Lower effort and streaming help easy and live tasks.',
  ],
  example: {
    q: 'You send the same long brand guide, today’s date and a new question. In what order?',
    a: 'Guide first, because it never changes. Then the date and the question at the end. The saved part can be reused every time.',
  },
  q: [
    ['For caching, put first', 'the parts that never change', 'the current time', 'the newest question', 'The cache matches from the start.', 1],
    ['Describing 2,000 images overnight suits', 'the batch option', 'streaming', 'a chat window', 'It costs half and can wait.', 2],
    ['Streaming mainly', 'makes waiting feel shorter', 'halves the price', 'improves the facts', 'Words appear as they are written.', 3],
  ],
  real: {
    s: 'Your app sends a long document with every question.',
    steps: ['Ask how much text goes in each time.', 'Estimate the cost with and without caching.', 'Try it on two questions and compare the numbers.'],
    prompt: 'My app sends about [number] pages of instructions with every question, and about [number] questions a month. In plain words, estimate what caching and batching could save. Show the sum step by step and tell me which numbers I should check on the official price page.',
    free: 'Work it out with published prices. No API call needed.',
    paid: 'A few cents of credit shows the difference.',
    code: 'response = client.messages.create(\n    model="claude-sonnet-5-6",\n    max_tokens=2000,\n    cache_control={"type": "ephemeral"},\n    system=HANDBOOK,  # long and unchanged\n    messages=[{"role": "user", "content": question}],\n)\nprint(response.usage.cache_creation_input_tokens,\n      response.usage.cache_read_input_tokens)',
    codeNote: 'The cache_control line turns caching on. The last two numbers show how much was saved to the cache and how much was reused.',
  },
  hw: {
    task: 'Make a before and after cost table for one app, real or imagined.',
    check: ['How much text goes in is stated', 'One saving applied or calculated', 'You said how you would check quality'],
    model: 'Before: about 30,000 tokens of guide read at full price each time. After: the guide reused from cache. Quality check: same 10 eval cases.',
  },
},
{
  t: 'Logs, monitoring and failures', f: 'building',
  goal: 'Know what your app is doing and fail politely.',
  cards: [
    { h: '“It just did nothing”', p: [
      'A friend messages Nia: “I clicked and nothing happened.” When? Which image? She has no idea.',
      'Without a record, every bug is a mystery story with no clues. You have met a client who says “it looks wrong” with no screenshot.',
    ], next: 'What should she write down?' },
    { h: 'Keep a small diary', p: [
      'A log is a diary the app writes by itself. For each request: time, which model, how much text, how long it took, and why the reply ended.',
      'Private things stay out or get hidden. A diary that stores people’s secrets becomes a new problem.',
    ], pic: true, next: 'And what are the usual ways it breaks?' },
    { h: 'Expect the normal failures', p: [
      'The service can be busy, you can send too many requests, or the connection can time out. A reply can also be cut off for being too long, or the model can decline.',
      'The reply carries a “stop reason” that says which. Nia shows a friendly message and, for busy moments, waits and tries again a few times.',
    ], next: 'How would she notice a problem before her friends do?' },
    { h: 'Watch the trend', p: [
      'Once a week she looks at three numbers: cost per day, how many requests failed, and her eval score.',
      'A slow climb in any of them is easier to fix early. Free tools can draw the charts, but a spreadsheet is a fine start.',
    ], next: 'One habit hides problems completely.' },
  ],
  pic: ['flow', 'Request', 'Log', 'Weekly look', 'Fix'],
  slip: { p: [
    'Nia shows whatever text comes back without checking why it stopped.',
    'A cut-off description then looks finished. Read the stop reason first, and tell the user when the answer is incomplete.',
  ] },
  recap: [
    'Log time, size, speed and why the reply stopped.',
    'Plan for busy, too long and refused.',
    'Look at cost, errors and quality regularly.',
  ],
  example: {
    q: 'Descriptions sometimes end mid-sentence. Where do you look?',
    a: 'At the stop reason in the log. If it says the reply hit its maximum length, raise the limit a little or ask for a shorter description, and tell the user when it happens.',
  },
  q: [
    ['A reply that stopped at the length limit is', 'cut off', 'perfect', 'a key problem', 'Tell the user it is incomplete.', 2],
    ['When the service is busy, a good app', 'waits, then retries a few times', 'retries endlessly', 'shows raw error text', 'Waiting gives it time to recover.', 2],
    ['In logs you should', 'hide personal details', 'store secret keys', 'keep everything forever', 'Logs can leak.', 1],
  ],
  real: {
    s: 'A friend says your app “did nothing” yesterday.',
    steps: ['List what you would want to know.', 'Ask the AI to add one log line and friendly messages.', 'Cause two failures on purpose and read the log.'],
    prompt: 'I am not a programmer. My app calls an AI model. Add a simple log (time, model, size, duration, why it stopped) without saving private text, and friendly messages for busy, timeout, cut-off and refusal. Then tell me how to test each one myself.\n\n[code or description]',
    free: 'A spreadsheet or the free logging built into your host.',
  },
  hw: {
    task: 'Write what your app will log and what users see for two failures. Test them if you have an app.',
    check: ['No secrets in the log', 'Two failures with their messages', 'A weekly check is planned'],
    model: 'Log: time, model, length, seconds, stop reason. Cut-off: “The description was shortened, try again.” No internet: “Please check your connection.”',
  },
},
{
  t: 'Project: deploy your app', f: 'building',
  goal: 'Put one project in front of real people, safely.',
  cards: [
    { h: 'Five real people', p: [
      'Nia is ready to share with five people. Her stomach turns a little. That is normal before any launch.',
      'A checklist calms it: eval passes, limits set, failures handled, log on, spending limit set, and a short note about privacy.',
    ], next: 'What should those five people be told?' },
    { h: 'Set expectations', p: [
      'She writes three lines on the first screen: what it does, what it sometimes gets wrong, and what happens to what you type.',
      '“It can misread small text in images” saves a lot of disappointment. Honest labels build trust, like a proof stamped “not final”.',
    ], next: 'How will she hear when it fails?' },
    { h: 'Make feedback easy', p: [
      'A thumbs-down button with one short box is enough. She also asks each person, after three days, to show her the last thing they tried.',
      'Every complaint with a real example becomes a new eval case.',
    ], pic: true, next: 'And after the first week?' },
    { h: 'Fix one thing and tell it', p: [
      'Two users did not know it only handles product photos. Nia adds that to the first screen.',
      'She writes down the link, the feedback and the fix. That is a portfolio story: built, shipped, listened, improved.',
    ], next: 'The last trap is silence.' },
  ],
  pic: ['flow', 'Checklist', 'Share', 'Feedback', 'Fix'],
  slip: { p: [
    'Nia launches and waits. Nobody complains, so she assumes it is fine.',
    'Most people just stop using a thing that fails. Ask them, and give them an easy way to say what went wrong.',
  ] },
  recap: [
    'Run a checklist before anyone uses it.',
    'Say what it does, what it gets wrong and what happens to their words.',
    'Ask for feedback and fix one thing at a time.',
  ],
  example: {
    q: 'A tester types their client’s phone number into your app. What should your first screen have said?',
    a: 'That what they type is sent to an AI service, and not to enter personal or client details. Better still, remove the need for them.',
  },
  q: [
    ['A privacy note should say', 'what happens to what they type', 'your favourite model', 'how long you studied', 'People need it to decide what to type.', 1],
    ['A complaint with an example should become', 'a new eval case', 'a deleted message', 'an advert', 'Then the same failure is caught next time.', 2],
    ['Before release, set', 'a spending limit', 'an unlimited budget', 'a password in the page', 'It caps what a mistake can cost.', 0],
  ],
  real: {
    s: 'Five people will try your project this week.',
    steps: ['Run the checklist with the AI.', 'Invite them and watch one person use it.', 'After three days, fix the biggest problem.'],
    prompt: 'Make a launch checklist for this app: [describe]. Name the most harmful thing that could go wrong, how I would notice it, and a three-line note for the first screen in plain words.',
    free: 'Free hosting tiers, or share a prototype built in a chat.',
    paid: 'API credit.',
  },
  hw: {
    task: 'Share your project with three people, record one fix, and add the link under Projects.',
    check: ['Link or demo', 'Feedback from three people', 'One fix that came from them'],
    model: 'Three classmates tried it. Two did not know it only covers product photos, so I added that line to the first screen.',
  },
},
];
