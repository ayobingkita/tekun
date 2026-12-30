// Unit 8, sessions 29-32: Agents. One story: Dewa, a designer, hands jobs to an AI agent.
export default [
{
  t: 'What makes an agent: the loop', f: 'agents', lab: 'agent',
  goal: 'Know how an agent differs from a chat.',
  cards: [
    { h: 'Three hundred messy files', p: [
      'Dewa’s downloads folder holds three hundred files: mockups, invoices, memes. He asks a chat AI to sort them. It replies with advice: “Make folders by type…”',
      'Good advice, but Dewa still has three hundred files. He wanted it done, not explained.',
    ], next: 'What kind of AI could actually do it?' },
    { h: 'An agent acts', p: [
      'An agent is an AI that can use tools and react to what happens. It picks an action, does it, reads the result, then decides the next step.',
      'It works the way you fix a layout: try, look, adjust, until it looks right.',
    ], lab: 'Press Next step and watch how each result leads to the next decision.', next: 'Who actually presses the buttons for the model?' },
    { h: 'The harness holds the tools', p: [
      'The model only writes text. Software around it, called a harness, runs the tools, asks your permission and keeps track of the conversation.',
      'Claude Code is one example. Think of the model as the designer and the harness as the studio with its machines.',
    ], pic: true, next: 'How does it know when to stop?' },
    { h: 'Give it a finish line', p: [
      '“Sort my files” never clearly ends. “Every file is in one of four folders and nothing is deleted” can be checked.',
      'He also adds limits: stop after twenty minutes, and ask before removing anything.',
      'Without a finish line it may stop too early or wander.',
    ], next: 'Is an agent always the better choice?' },
  ],
  pic: ['cycle', 'Decide', 'Use a tool', 'Read result', 'Done?'],
  slip: { p: [
    'Dewa starts an agent to ask what a colour code means.',
    'A plain chat answers in seconds and costs less. Agents are for jobs with several steps that depend on each other.',
  ] },
  recap: [
    'An agent acts, reads the result and decides again.',
    'The harness runs its tools and asks permission.',
    'Give a checkable finish line and limits.',
  ],
  example: {
    q: 'You want product photos renamed by colour. Write a finish line.',
    a: '“Every photo is renamed colour-number, none are deleted, and a list of unsure ones is shown to me.” You can check each part.',
  },
  q: [
    ['Unlike a plain chat, an agent', 'takes actions and reacts to results', 'is always a bigger model', 'never makes mistakes', 'It acts, reads and decides again.', 1],
    ['The harness is', 'software that runs the model’s tools', 'a price list', 'a kind of training data', 'It runs tools and asks permission.', 2],
    ['A checkable finish line is', 'all files sorted, none deleted', 'make it good', 'work until it feels done', 'You can verify it.', 3],
  ],
  real: {
    s: 'You want a messy folder tidied and need to decide how much to hand over.',
    steps: ['Describe the job.', 'Ask for a plan only.', 'Mark which actions need your yes.'],
    prompt: 'I want to hand you this job: [task]. Before doing anything, list in plain words the tools you would need, the steps, how you would know you are finished, and which actions you would ask me to approve.',
    free: 'Any free AI chat for the plan.',
  },
  hw: {
    task: 'Describe one job as an agent brief: goal, tools, finish line, limits, approvals.',
    check: ['A finish line you can check', 'A limit on time or actions', 'Risky actions need approval'],
    model: 'Goal: find 10 internships that fit me. Tool: web search. Done: 10 working links with deadlines. Limit: 20 minutes. Ask before contacting anyone.',
  },
},
{
  t: 'Brief an agent like a teammate', f: 'agents',
  goal: 'Write a brief that works when you are not there.',
  cards: [
    { h: '“Find me a venue”', p: [
      'Dewa asks an agent to find a venue for his cousin’s engagement and goes to lunch. He returns to ten fancy hotels far over budget.',
      'He never said the budget, the date or the area. You would not brief a freelancer like that.',
    ], next: 'What should a brief contain?' },
    { h: 'Five lines', p: [
      'The goal and why. What done looks like. What it may use. What it must not do. What to report back.',
      '“Why” matters. “For a relaxed family engagement” helps it skip nightclubs you never thought to exclude.',
    ], pic: true, next: 'Where does it find what it needs?' },
    { h: 'Hand over the material', p: [
      'Dewa pastes the guest count, a map link and two places the family already likes.',
      'An agent that has to guess where things are spends its effort guessing. It is like giving a designer the logo file instead of saying “you know our logo”.',
    ], next: 'When it says “done”, how does he know?' },
    { h: 'Ask for proof', p: [
      'He asks for a list with a price, a link and the date each price was found, plus anything it could not confirm.',
      '“Done!” proves nothing. A link you can open does. Then he checks two or three himself.',
    ], next: 'One part is often left out.' },
  ],
  pic: ['stack', 'Report back with proof', 'Limits', 'What done means', 'Goal and why'],
  slip: { p: [
    'Dewa says what to do and never what not to do.',
    'An eager agent might email venues or fill in a booking form. “Do not contact or book anything” takes five seconds to write.',
  ] },
  recap: [
    'Goal, done, may use, must not, report.',
    'Give the files and examples.',
    'Ask for proof and check some of it.',
  ],
  example: {
    q: 'Improve this brief: “Research printers for me.”',
    a: '“Find 3 photo printers under Rp 3 million for A4 art prints. Use shop pages. Do not buy. Report price, link, date checked and one drawback each.”',
  },
  q: [
    ['The strongest report is', '8 venues, links and prices attached', 'Everything went well', 'I believe it should work', 'You can check it.', 3],
    ['“Do not book anything” belongs under', 'limits', 'the goal', 'the report', 'It bounds what it may do.', 1],
    ['Explaining why helps the agent', 'make sensible choices you did not list', 'skip checking', 'use fewer words', 'Knowing why, it chooses better.', 1],
  ],
  real: {
    s: 'You want research done for a purchase while you do something else.',
    steps: ['Write the five lines.', 'Run it.', 'Check the report against your “done”.'],
    prompt: 'Goal: [..] because [..].\nDone means: [..].\nYou may use: [..].\nDo not: [..].\nReport: what you found, proof for each, what you could not do, and any guess you made.',
    free: 'Any AI chat with web search.',
    paid: 'Claude Research or Claude Code.',
  },
  hw: {
    task: 'Delegate one real job with the five lines, then grade the result.',
    check: ['All five lines written', 'Proof was checked', 'One improvement to the brief'],
    model: 'It found 8 venues, not 10, and said so. Two prices were old. I added: give the date of each price.',
  },
},
{
  t: 'Teamwork patterns: parallel, pipeline, council', f: 'agents', lab: 'team',
  goal: 'Choose how several chats or agents work together.',
  cards: [
    { h: 'One brain, too many jobs', p: [
      'Dewa asks one long chat to research, write and then criticise a sponsor proposal. The criticism is gentle: “Looks great!”',
      'Of course. It is marking its own homework, just as you cannot proofread your own poster at midnight.',
    ], next: 'What if the work is split?' },
    { h: 'Helpers, side by side or in a line', p: [
      'A main agent can send side jobs to helpers, each with a clean head, that report back a summary.',
      'Parallel means independent pieces at once, like three chapters. Pipeline means stages in order: research, then draft, then review.',
    ], pic: true, next: 'What if the question is a judgement call?' },
    { h: 'Ask a council', p: [
      'For a hard choice, give several helpers the same question, or three different roles, and compare their views yourself.',
      'It costs more, so save it for decisions that matter. Where the views differ is where you should look harder.',
    ], lab: 'Switch between the patterns and notice which work waits for other work.', next: 'How would Dewa fix his proposal?' },
    { h: 'A fresh reviewer', p: [
      'He opens a new chat that sees only the draft and the criteria, not the history.',
      'It spots that the budget numbers do not add up. A reader who did not watch you make it sees what you no longer can.',
    ], next: 'Splitting work has one classic accident.' },
  ],
  pic: ['vs', 'Pipeline', 'Research|Then draft|Then review', 'Parallel', 'Chapter 1|Chapter 2|Chapter 3'],
  slip: { p: [
    'Two helpers edit the same proposal file at the same time.',
    'One overwrites the other. Give each its own piece, and combine at the end.',
  ] },
  recap: [
    'Parallel for independent pieces, pipeline for stages.',
    'A council for judgement calls.',
    'A fresh reviewer catches what the author misses.',
  ],
  example: {
    q: 'Captions for 3 separate campaigns. Which pattern?',
    a: 'Parallel: none depends on another. Give each helper its own brand notes, then check the tone matches at the end.',
  },
  q: [
    ['Summarising 30 unrelated reports suits', 'parallel work', 'a strict pipeline', 'one huge message', 'The pieces do not depend on each other.', 1],
    ['A helper mainly helps by', 'keeping side work out of the main chat', 'removing every check', 'being free to use', 'Only the summary comes back.', 1],
    ['A reviewer who saw only the draft', 'can spot what the author cannot', 'knows the history better', 'always agrees', 'It has no attachment to the work.', 3],
  ],
  real: {
    s: 'A document needs research, writing and a tough review.',
    steps: ['Chat 1 gathers facts.', 'Chat 2 writes from them.', 'Chat 3 reviews with only the draft and criteria.'],
    prompt: 'You did not write this and you have no loyalty to it. Review the draft below against these criteria: [criteria]. List problems by importance, each with the sentence it is in.\n\n[draft]',
    free: 'Separate free chats work as separate helpers.',
  },
  hw: {
    task: 'Run one three-stage pipeline with a fresh chat as reviewer.',
    check: ['Three separate stages', 'The reviewer saw only draft and criteria', 'One problem found or ruled out'],
    model: 'Research, draft, review. The reviewer noticed a number in paragraph two had no source.',
  },
},
{
  t: 'Project: delegate a real task with guardrails', f: 'agents',
  goal: 'Hand over something real and stay in charge.',
  cards: [
    { h: 'Which job first?', p: [
      'Dewa has 140 event photos to organise. He also has bills to pay. Which should an agent get first?',
      'The photos: useful, limited, and safe to redo, especially on copies. Money and deleting stay with him.',
    ], next: 'Should it just start?' },
    { h: 'Plan first', p: [
      'He asks for the plan before any action. The plan says “group by faces”. He changes it to “group by day”.',
      'Correcting a plan costs one sentence. Correcting 140 moved files costs an evening. It is the sketch before the final art.',
    ], pic: true, next: 'It finishes. Does he check every file?' },
    { h: 'Check smartly', p: [
      'He opens thirty at random and every photo flagged as unsure.',
      'Two have wrong dates because the camera clock was off. He would never have guessed that from the summary alone. A few targeted minutes beat hours of rechecking everything.',
    ], next: 'What should he keep from this?' },
    { h: 'Write down what you learned', p: [
      'A short report: the brief, what he changed in the plan, the result, the checks, and what to do differently.',
      'Next time he writes a better brief in two minutes. He will use that skill on every job he hands over.',
    ], next: 'A good start can fool you.' },
  ],
  pic: ['flow', 'Brief', 'Plan', 'Run', 'Check'],
  slip: { p: [
    'The first five photos are sorted perfectly, so Dewa trusts all 140.',
    'Mistakes often hide in the unusual ones. Check a sample from everywhere and all the risky items.',
  ] },
  recap: [
    'Start with a useful, limited, reversible job.',
    'Approve a plan before it acts.',
    'Sample the result and check risky items fully.',
  ],
  example: {
    q: 'The agent’s plan includes “delete duplicate photos”. What do you say?',
    a: '“Do not delete. Move suspected duplicates to a folder called review, and list them.” Then you decide.',
  },
  q: [
    ['A good first job to hand over is', 'sorting copies of files', 'paying bills', 'deleting old email', 'Copies can be thrown away if it goes wrong.', 0],
    ['The cheapest time to fix a mistake is', 'at the plan stage', 'after delivery', 'after sending to others', 'Nothing has been done yet.', 1],
    ['You cannot check everything. So', 'sample, and fully check risky items', 'check nothing', 'ask the agent if all is fine', 'Spend time where mistakes cost most.', 2],
  ],
  real: {
    s: 'A club, class or shop job that eats an evening.',
    steps: ['Write the brief.', 'Approve the plan.', 'Check and note what went wrong.'],
    prompt: 'Before you start, give me your plan in numbered steps and the questions you need answered. Wait for my approval. While working, keep a list of each action you take.',
    free: 'An AI chat with file upload.',
    paid: 'Claude Code for work on files.',
  },
  hw: {
    task: 'Write the report: brief, plan changes, result, checks, and what you would change. Add it under Projects.',
    check: ['The plan was reviewed first', 'Checks are described', 'One lesson learned'],
    model: 'Sorted 140 photo copies by day. Checked 30 at random plus all unsure ones. Two wrong dates from the camera clock.',
  },
},
];
