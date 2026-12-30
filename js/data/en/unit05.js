// Unit 5, sessions 17-20: Making things. One story: Citra, a designer, and a small bakery she helps.
export default [
{
  t: 'Web pages and small apps with Artifacts', f: 'building',
  goal: 'Make a working page by describing it.',
  cards: [
    { h: 'A mockup that does nothing', p: [
      'Citra, a designer, draws a lovely order calculator for a friend’s bakery. The friend taps it and nothing happens. It is only a picture.',
      'Making it work used to mean hiring a developer, which the bakery cannot afford. Citra feels stuck at the last step, and it is frustrating.',
    ], next: 'Is there a way for her to make it real?' },
    { h: 'Describe it, and it appears', p: [
      'In Claude, an Artifact is a piece of work shown beside the chat: a document, a design or a small working tool.',
      'She describes the tool in plain words and the AI writes the code. She never has to read it. Her job is the brief and the testing, which designers already know.',
    ], next: 'What makes a good description?' },
    { h: 'Describe how it is used', p: [
      '“The baker opens this on her phone, types how many boxes, and sees the price.”',
      'Who opens it, on what device, what they do first and what they see after. Ask for one screen with one job before asking for five.',
    ], next: 'It appears on screen. Is it done?' },
    { h: 'Try to break it', p: [
      'She taps every button, types zero and then letters, and turns the phone sideways.',
      'Then she reports in plain words: “I typed 0 and it showed a price anyway.” She is running a usability test, and the AI is the one who fixes.',
    ], pic: true, next: 'One big request spoils this.' },
  ],
  pic: ['cycle', 'Describe', 'Try it', 'Report what broke', 'Fix'],
  slip: { p: [
    'Citra asks for a full ordering platform with accounts and payments in one go.',
    'It comes out half working and hard to check. Small working steps are easier to test.',
  ] },
  recap: [
    'An Artifact turns a description into a working thing.',
    'Describe who uses it and what happens.',
    'Test it yourself and report what broke.',
  ],
  example: {
    q: 'A button does nothing. How do you report it?',
    a: '“I typed 3 boxes and tapped Total. Nothing changed. I expected to see the price.” Say the action, what happened and what you expected.',
  },
  q: [
    ['The best first request is', 'one screen that does one job', 'a full app with user accounts, payments and admin pages', 'something modern and cool that will impress the client', 'Start small, then extend.', 2],
    ['A button does nothing. Report:', 'I tapped Save; nothing changed', 'Everything is completely broken, please go and fix all of it', 'The code that you wrote for this is clearly very bad', 'Say the action and what you saw.', 3],
    ['Who decides that it works?', 'you, by using it', 'the model, by telling you that it has checked everything', 'nobody, because a generated tool cannot really be checked', 'Try it yourself first.', 3],
  ],
  real: {
    s: 'You keep splitting bills or counting orders on paper.',
    steps: ['Describe one tool you would use.', 'Test it on your phone.', 'Ask for two fixes.'],
    prompt: 'Make a small tool as an artifact.\nWho uses it: [who], on a phone.\nJob: [one job].\nThey enter: [inputs]. They see: [result].\nOne screen, large buttons, plain words. Ask me anything you must know first.',
    free: 'Claude Artifacts work on the free plan.',
  },
  hw: {
    task: 'Build one tool, test it with five inputs including a strange one, and note results.',
    check: ['It does its one job', 'Five inputs tried', 'One fix made'],
    model: 'Bill splitter. 0 people showed “Infinity”. I asked for a friendly message and it was fixed.',
  },
},
{
  t: 'Images: generate and direct', f: 'prompting',
  goal: 'Get an image that matches what you pictured.',
  cards: [
    { h: '“Beautiful bread” looks like plastic', p: [
      'The bakery needs a poster photo and has no photographer. Citra types “beautiful bread” into an image tool.',
      'She gets a shiny, odd loaf that no one would eat. The word “beautiful” told it almost nothing.',
    ], next: 'Which tool, and what should she say?' },
    { h: 'Pick a tool that makes images', p: [
      'Claude can draw diagrams and simple vector graphics, but it does not generate photos.',
      'ChatGPT, Gemini and Canva can create images, with free limits. Claude can still help her write the description before she pastes it there.',
    ], next: 'What goes into that description?' },
    { h: 'Direct it like a shoot', p: [
      'Subject, setting, light, camera angle, style and shape.',
      '“Sourdough on a wooden table, soft morning light from the left, seen from above, square, space at the top for a title.” That is how you would brief a photographer.',
    ], pic: true, next: 'The first try is close but not right. Now what?' },
    { h: 'Change one thing per try', p: [
      'She changes only the light, then only the angle. Now she knows what each does.',
      'Text she adds later in Canva, because letters inside generated images often come out wrong. And she never passes it off as a real photo of this bakery’s bread.',
    ], next: 'Changing everything at once hides the cause.' },
  ],
  pic: ['flow', 'Subject', 'Light and angle', 'Style and shape', 'Image'],
  slip: { p: [
    'Citra changes five things between tries and gets something better, but cannot say why.',
    'Change one detail at a time, so you can repeat what worked.',
  ] },
  recap: [
    'Use an image tool for photos.',
    'Give subject, light, angle, style and shape.',
    'Change one detail per try and be honest.',
  ],
  example: {
    q: 'The loaf looks flat and dull. What do you change?',
    a: 'Only the light: “warm side light from the left with soft shadows”. Keep the rest the same and compare.',
  },
  q: [
    ['What controls mood most directly?', 'the direction and warmth of light', 'the file name that you give to the picture when you save', 'adding the word amazing several times to the description', 'You can see light change the mood.', 2],
    ['To learn what a change does', 'alter one detail per try', 'rewrite the whole of the description again every single time', 'simply ask the tool to make the picture a lot better now', 'Then you know the cause.', 3],
    ['Which is not acceptable?', 'a fake photo of a real official', 'an invented cartoon mascot for your own small food stall', 'a simple drawn diagram that explains the water cycle', 'It can mislead about a real person.', 3],
  ],
  real: {
    s: 'A poster or menu picture with no designer budget.',
    steps: ['Describe with six details.', 'Make three tries, one change each.', 'Add text in Canva.'],
    prompt: 'Photo-style image of [subject] on [setting]. Soft morning light from the left, seen slightly from above, warm natural colours, plain background with empty space at the top, square. No text in the image.',
    free: 'Gemini, ChatGPT or Canva free tiers.',
  },
  hw: {
    task: 'Make three versions, one change each, and say which you would use and why.',
    check: ['One change per try', 'Choice explained', 'No real person shown'],
    model: 'Changed light, angle, background. The top view read best on a phone.',
  },
},
{
  t: 'Slides and documents', f: 'prompting',
  goal: 'Turn your points into a clear deck or document.',
  cards: [
    { h: 'Twenty pretty, empty slides', p: [
      'The bakery owner wants a loan for a second oven. Citra asks AI for “a pitch deck”.',
      'She gets twenty glossy slides with invented market figures. Pretty, and useless in front of a lender who asks where the numbers come from.',
    ], next: 'What should come before design?' },
    { h: 'Story first', p: [
      'She agrees on the outline: what should the lender know, feel and decide?',
      'Moving a line in an outline takes seconds. Redrawing twenty slides takes an evening. You wireframe before you polish, and this is the same habit.',
    ], next: 'How should each slide work?' },
    { h: 'One point per slide', p: [
      'The title states the point, “We turn away 15 orders a day”, and the slide proves it.',
      'If it needs tiny text, it is two slides. Reading only the titles should tell the whole story.',
    ], pic: true, next: 'Where do the files come from?' },
    { h: 'Real files, real numbers', p: [
      'With file creation on, Claude can make editable slides and documents. Canva or Google Slides are good for finishing.',
      'Every number comes from the owner’s records. Then she says it aloud once and cuts what she skipped.',
    ], next: 'A chart can quietly lie.' },
  ],
  pic: ['flow', 'Audience', 'Outline', 'Slides', 'Rehearse'],
  slip: { p: [
    'The deck shows a neat chart with figures Citra never gave.',
    'Remove it or find the real number. One invented figure makes a lender doubt all the others.',
  ] },
  recap: [
    'Agree on the outline before design.',
    'One point per slide, stated in the title.',
    'Use only numbers you can source.',
  ],
  example: {
    q: 'Improve the slide title “Sales”.',
    a: '“Orders doubled since March, and the oven cannot keep up.” The title now carries the point.',
  },
  q: [
    ['A strong slide title', 'states the point', 'only names which section of the presentation this is', 'is made as long and detailed as it can possibly be', 'The title carries the message.', 2],
    ['When should you design?', 'after the outline is agreed', 'before you know anything about who the audience will be', 'only if there happens to be time left to add animations', 'Outlines are cheap to change.', 1],
    ['A chart has a figure you never gave', 'remove it or source it', 'keep it, because it looks about right for this business', 'round it off so that it becomes a little safer to show', 'Invented figures damage trust.', 3],
  ],
  real: {
    s: 'A five-minute presentation next week.',
    steps: ['Get an outline and argue with it.', 'Ask for slides.', 'Present once aloud and cut.'],
    prompt: 'I have 5 minutes to get [audience] to [decision]. My facts:\n- [fact and source]\n- [fact and source]\nPropose 5 slides, each title a full statement. Use only my facts and flag gaps.',
    free: 'Claude with file creation, or Google Slides.',
  },
  hw: {
    task: 'Make a five-slide deck and time yourself.',
    check: ['Each title states a point', 'Numbers have a source', 'Under five minutes'],
    model: 'Titles read as a story: orders peak at lunch, we turn people away, an oven fixes it. 4 minutes 20.',
  },
},
{
  t: 'Project: your own one-page site', f: 'building',
  goal: 'Make a page showing who you are and what you made.',
  cards: [
    { h: '“Send me your portfolio”', p: [
      'A lead asks Citra for a link. Her portfolio has been “almost ready” for a year, because she keeps redesigning it.',
      'Designers know this pain: your own site is the hardest client. The lead expects it this week.',
    ], next: 'What is the smallest useful version?' },
    { h: 'Four blocks', p: [
      'Who you are in one line. Two or three things you made. What you want next. How to reach you.',
      'That is enough to start a conversation. A link to real work beats a skill bar that says “Figma 90%”.',
    ], pic: true, next: 'What should not be there?' },
    { h: 'Anyone can see it', p: [
      'Use a work email or profile you are happy for strangers to see.',
      'No home address, ID numbers or birth date. Also leave out client work you are not allowed to show.',
    ], next: 'It still does not feel perfect. Publish anyway?' },
    { h: 'Plain and online wins', p: [
      'She asks Claude to build it as an Artifact from her four blocks, then reads it on her phone and fixes what is hard to read.',
      'A plain page that exists beats a perfect one on her laptop. She will improve it later in the Career unit.',
    ], next: 'Decoration can replace substance.' },
  ],
  pic: ['stack', 'Contact', 'What you made', 'Who you are'],
  slip: { p: [
    'The page fills with buzzwords, ratings and animations, and no work.',
    'Visitors want to see what you did. Show the thing, then say one line about it.',
  ] },
  recap: [
    'Four blocks are enough.',
    'Publish nothing you want private.',
    'A plain live page beats a perfect hidden one.',
  ],
  example: {
    q: 'Write the one line for a designer who also automates tasks.',
    a: '“Designer who makes small tools that remove boring work.” It says what they do without a list of buzzwords.',
  },
  q: [
    ['The most convincing item is', 'a link to something you made', 'a rating that shows you are 90 percent skilled in AI', 'a long list of the most popular current buzzwords', 'People can judge for themselves.', 1],
    ['Which stays off a public page?', 'your home address', 'the city where you are currently based and working', 'a screenshot of a project that you made yourself', 'Strangers do not need it.', 2],
    ['Online but plain is', 'better than perfect but unpublished', 'not yet worth sharing with anyone at all until later', 'a clear sign to clients that your skill level is weak', 'You can improve a live page.', 3],
  ],
  real: {
    s: 'Someone asks what you can do and you send one link.',
    steps: ['Write the four blocks yourself.', 'Have Claude build it.', 'Read it on your phone and fix.'],
    prompt: 'Build a one-page personal site as an artifact, phone first.\nName and line: [..]\nThings I made with links: [..]\nWhat I want next: [..]\nContact: [..]\nPlain, readable, no skill bars, no invented text.',
    free: 'Claude Artifacts.',
  },
  hw: {
    task: 'Finish the page and add its link or a screenshot under Projects.',
    check: ['Four blocks', 'No private data', 'Readable on a phone'],
    model: 'Line: designer who automates admin. Made: prompt kit, fact-check, bill splitter. Next: internship. Contact: work email.',
  },
},
];
