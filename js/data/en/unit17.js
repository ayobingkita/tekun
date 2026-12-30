// Unit 17, sessions 65-68: Career. One story: Maya, a designer looking for work that uses AI.
export default [
{
  t: 'Roles and what job posts ask', f: 'judgement',
  goal: 'Find out what employers near you really want.',
  cards: [
    { h: '“Which job is for me?”', p: [
      'Maya is a designer who can now use AI well. She opens a job site and sees “AI engineer”, “AI specialist”, “automation lead”. Her heart sinks a little.',
      'The titles sound huge and vague. You are not alone if they make you want to close the tab.',
    ], next: 'What kinds of work are really out there?' },
    { h: 'More than one kind of AI work', p: [
      'Engineers build AI features. Others automate office work, lead support teams with AI, check AI answers, or take freelance jobs.',
      'A designer who can direct AI and judge quality has a real place here. Pick work close to what you already love.',
    ], next: 'What do the engineer posts actually ask for?' },
    { h: 'A snapshot of one market', p: [
      'In about 900 engineer posts from Berlin, Amsterdam, London, Los Angeles and New York in March 2026, Python appeared in 82 percent, AWS cloud in 40, searching your own documents in 36, Docker in 31 and prompt writing in 29.',
      'These are engineer roles in big cities. Your city may look different.',
    ], next: 'So how does Maya learn about her own market?' },
    { h: 'Read twenty local posts', p: [
      'She copies twenty posts from where she would actually work, counts which skills repeat, and compares them with what she has.',
      'Read the duties, not the title. Indonesian listings in particular differ a lot in pay and naming.',
    ], pic: true, next: 'One habit sends people the wrong way.' },
  ],
  pic: ['flow', '20 job posts', 'Count skills', 'Gap list', 'Plan'],
  slip: { p: [
    'Maya chases the title “AI engineer” because it sounds impressive.',
    'The same title means different work at different companies. Choose by what you would do all day.',
  ] },
  recap: [
    'AI work has many shapes, not only coding.',
    'Count skills from real local posts.',
    'Judge a job by its duties.',
  ],
  example: {
    q: 'A post says “AI Specialist” but lists typing product data and replying to chats. What is it really?',
    a: 'A data entry and support job that uses AI tools. It can still be a good start, but judge it for what you will do and learn.',
  },
  q: [
    ['The best way to see what to learn is', 'count skills in local job posts', 'follow one viral video', 'guess from the title', 'It shows what employers near you want.', 3],
    ['In the March 2026 sample, the most asked skill was', 'Python', 'fine-tuning', 'graphic design', 'It was in about 82 percent of posts.', 2],
    ['A title says AI but duties are data entry. You', 'judge it by the duties', 'accept it for the title', 'expect it to change soon', 'Duties show what you would do.', 3],
  ],
  real: {
    s: 'You have limited hours and must choose which gap to close first.',
    steps: ['Copy 10 to 20 posts you would apply for.', 'Ask the AI to count the skills.', 'Pick the three gaps that matter.'],
    prompt: 'Here are job posts for [role] in [place]. Make a table of skills and tools with how many posts mention each. Compare with what I can do: [list]. Name the three gaps that matter most and quote a post for each. Use simple words.\n\n[posts]',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Make your skills table and a four-week plan to close one gap.',
    check: ['At least 10 real posts', 'Counted skills', 'One gap with weekly steps'],
    model: '15 posts. Top: Canva, writing prompts, spreadsheets. Gap: automation. Four weeks: one small flow a week.',
  },
},
{
  t: 'Portfolio and CV', f: 'judgement',
  goal: 'Show what you can do, with evidence.',
  cards: [
    { h: 'A blank page stares back', p: [
      'Maya opens her CV and types “Passionate about AI”. Then deletes it. Then types it again.',
      'Writing about yourself is hard, even for people who design beautiful things for others. “Passionate” also tells a recruiter nothing they can check.',
    ], next: 'What can she show instead of adjectives?' },
    { h: 'Three projects, told well', p: [
      'She picks her best three. For each: the problem, who had it, what she built, how she knew it worked, and what she would fix next.',
      'It is a design case study, only the material is AI. Three clear ones beat ten screenshots.',
    ], pic: true, next: 'And the one-line version for a CV?' },
    { h: 'Action, thing, result', p: [
      'A strong line says what you did, to what, and what changed: “Built a handbook helper that answered 27 of 30 test questions with sources.”',
      'No result measured? Say what it does, without inventing a number.',
    ], next: 'Should she hide that AI helped?' },
    { h: 'Be honest and ready to explain', p: [
      'Employers expect you used AI. What they check is whether you understand it.',
      'Before listing a project, explain it out loud with the laptop closed. If you cannot, spend an evening on it first.',
    ], next: 'There is one trap to dodge.' },
  ],
  pic: ['stack', 'What I would improve', 'How I checked', 'What I built', 'The problem'],
  slip: { p: [
    'Maya lists a project she cannot explain without the chat open.',
    'The first follow-up question exposes it. Keep only what you can talk about calmly.',
  ] },
  recap: [
    'Show three projects as short case studies.',
    'Write action, thing and result, with real numbers only.',
    'Be able to explain everything yourself.',
  ],
  example: {
    q: 'You made a tool that sorts product photos, but never timed it. How do you write it?',
    a: '“Made a tool that sorts product photos by colour for a small shop.” If you want a number, time it this week on fifty photos, then add it.',
  },
  q: [
    ['The strongest CV line is', 'Cut retyping from 30 to 6 minutes', 'Very passionate about AI', 'Familiar with many tools', 'It gives a result you can explain.', 2],
    ['You never measured a result. You', 'describe what it does, no number', 'invent a large percentage', 'copy a number online', 'You may be asked how you measured.', 2],
    ['A project write-up starts with', 'the problem it solves', 'licence text', 'your life story', 'Readers want to know what it is for.', 1],
  ],
  real: {
    s: 'A recruiter will spend less than a minute.',
    steps: ['Write rough notes on one project.', 'Ask for two CV lines from those facts only.', 'Practise the five likely questions.'],
    prompt: 'Here are my notes on a project: [notes]. Write two CV lines using only facts in the notes. Then ask me the five questions an interviewer would use to check they are true.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Update your one-page site with three projects and write your CV lines.',
    check: ['Three projects with problem and result', 'No invented numbers', 'You can explain each aloud'],
    model: 'Project 1: reply helper, 18 of 20 test cases. Project 2: stock tool, read only, used for a week. Project 3: safety note.',
  },
},
{
  t: 'Interviews', f: 'judgement',
  goal: 'Answer calmly by showing how you think.',
  cards: [
    { h: 'Sweaty palms', p: [
      'Maya has an interview. She imagines being asked something she cannot answer and going blank.',
      'Interviewers usually care more about how you think than whether you know every name. Nobody knows everything, and they know that too.',
    ], next: 'So what do they test?' },
    { h: 'What gets tested', p: [
      'The basics, a small task, and your judgement: how you would know it works, what could go wrong, and what it costs.',
      'These are exactly the habits you practised with evals and safety. You have more material than you think.',
    ], next: 'How should she tell her stories?' },
    { h: 'Tell it as a decision', p: [
      'The goal, the options, why you picked one, what happened, what you would change.',
      'Think of presenting a design: you do not only show the final poster, you explain the choices. Use one project you know well.',
    ], pic: true, next: 'And the question she cannot answer?' },
    { h: '“I do not know, here is how I would find out”', p: [
      'Saying it plainly is strong. Then name a way to check: read the docs, run a small test, ask someone who knows.',
      'Guessing confidently is the thing that worries interviewers, the same way it worries you about AI.',
    ], next: 'One common stumble happens at the very start.' },
  ],
  pic: ['flow', 'Ask first', 'Options', 'Choose and why', 'How to check'],
  slip: { p: [
    'Asked to design a support bot, Maya starts naming tools immediately.',
    'First ask who it serves and how success is measured. Those answers decide everything else.',
  ] },
  recap: [
    'They test basics, a task and judgement.',
    'Tell projects as decisions.',
    'Say what you do not know, and how you would find out.',
  ],
  example: {
    q: '“How would you know your helper is working?” What do you say?',
    a: 'I keep a set of real messages with what a good reply must do, run it after each change, and watch failures and cost. Then give your own example and numbers.',
  },
  q: [
    ['“Design a support bot.” First you', 'ask who it serves and what success is', 'name a database', 'list model prices', 'The answers shape the design.', 1],
    ['You do not know an answer. You', 'say so and how you would check', 'invent a confident reply', 'change the subject', 'It shows honesty and method.', 3],
    ['A strong project story includes', 'a trade-off you made', 'every line of code', 'only wins', 'It shows how you weigh choices.', 2],
  ],
  real: {
    s: 'An interview is in three days.',
    steps: ['Paste the prompt and answer aloud.', 'Note your two weakest answers.', 'Rewrite one and practise again.'],
    prompt: 'Interview me for a [role] job. Ask one question at a time, follow up if I am vague, and include one question about designing an AI feature. After six questions, tell me my two weakest answers and why, kindly.',
    free: 'Any free AI chat, voice mode if you have it.',
  },
  hw: {
    task: 'Do two mock interviews and write your better answer to the hardest question.',
    check: ['Two rounds done', 'Hardest question written', 'Improved answer in your own words'],
    model: 'Hardest: “What went wrong?” New answer: the reply invented dates; I added a rule, an eval case, and it passed 5 of 5.',
  },
},
{
  t: 'Project: your first five applications or clients', f: 'judgement',
  goal: 'Send real applications or offers, and learn from the replies.',
  cards: [
    { h: 'Sending is the scary part', p: [
      'The portfolio is ready. The button says “send”. Maya finds ten other things to do.',
      'Everyone feels this. A small target helps: five, this week, each a little different. Sending is a skill, and it gets easier.',
    ], next: 'What makes one of them stand out?' },
    { h: 'Tailor each one', p: [
      'She changes the first lines to match their problem and links the closest project.',
      'A message that sounds sent to everyone is read as sent to nobody. Ten minutes per person is enough. Mention one thing you noticed about them.',
    ], next: 'What if she freelances instead?' },
    { h: 'One clear offer', p: [
      'A local shop could use an auto-reply setup. She offers one task, a fixed price and an end date.',
      'Agree in writing what data she may touch. The client trusts her with customers’ information, and data protection law may apply.',
    ], next: 'And when nobody replies?' },
    { h: 'Keep a tiny table', p: [
      'Who, when, what was sent, and the reply. After five, she looks for a pattern and adjusts.',
      'One silence says very little. Five show something, and that is how you learn without taking it personally.',
    ], pic: true, next: 'The most common mistake wastes the effort.' },
  ],
  pic: ['flow', 'Find', 'Tailor', 'Send', 'Follow up'],
  slip: { p: [
    'Maya sends the same generic message to fifty places.',
    'Few reply, and she cannot tell why. Fewer, better messages teach you more.',
  ] },
  recap: [
    'Tailor each message to their problem.',
    'Offer one defined service with a price and date.',
    'Track five, then adjust.',
  ],
  example: {
    q: 'A café owner likes your idea and says, “Just connect it to our customer list.” What do you do?',
    a: 'Agree in writing what you will use, for what, and for how long. Use only what the job needs, and do not paste customer data into tools they have not approved.',
  },
  q: [
    ['A good first freelance offer is', 'one task with a price and end date', 'anything with AI, price later', 'unlimited help for a month', 'Both sides know what is included.', 2],
    ['Before touching client data you', 'agree in writing what to use', 'upload it to any tool', 'keep a copy for later', 'They trust you, and laws may apply.', 2],
    ['No reply to one application: you', 'note it and continue', 'give up on the field', 'send it ten more times', 'One silence says little.', 3],
  ],
  real: {
    s: 'A local shop could use what you built.',
    steps: ['Write what you know about them.', 'Draft under 100 words.', 'Ask which claim they would doubt.'],
    prompt: 'Here is my draft message and what I know about them: [draft, facts]. Cut it to under 100 words, keep my own voice, and tell me which claim they would doubt.',
    free: 'Any free AI chat.',
  },
  hw: {
    task: 'Send five tailored applications or offers and record them.',
    check: ['Five sent', 'Each changed for them', 'A table with dates and replies'],
    model: 'Sent 5: 3 applications, 2 shop offers. One reply so far, asking for the case study. Following up next Tuesday.',
  },
},
];
