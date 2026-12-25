// 36 placement questions: 3 levels, 2 sets each, 6 per set. The first option is the right one; the app shuffles.
const set = (level, n, rows) => rows.map(([skill, q, ...options]) => ({ level, set: n, skill, q, options }));

export default [
  ...set('beginner', 0, [
    ['concepts', 'What does a chatbot like Claude mainly do when it answers?', 'Writes a new reply from patterns it learned', 'Looks up the reply in a list of saved answers', 'Asks a person to type it'],
    ['concepts', 'You start a new chat. What does the model know about yesterday’s chat?', 'Nothing, unless a memory or project feature adds it', 'Everything, because it remembers every earlier chat', 'Only the first message'],
    ['prompting', 'Which request will most likely get a useful email?', 'Ask my landlord to fix the tap by Friday, polite, under 80 words', 'Please write me a really good, clear and very professional email', 'Email'],
    ['agents', 'An AI that searches the web, reads pages and then answers is', 'using tools', 'guessing from memory only', 'training a new model'],
    ['building', 'You want AI to make a small calculator page. Best first step:', 'Describe who uses it and what it must do', 'Ask it for the biggest app with every feature', 'Learn all of programming first'],
    ['judgement', 'A chatbot gives a precise statistic with no source. You', 'check it before using it', 'use it, precise numbers are reliable', 'ask it to say it again'],
  ]),
  ...set('beginner', 1, [
    ['concepts', 'In AI, what is a token?', 'a small chunk of text the model reads or writes', 'a secret password used to open the app', 'one whole conversation'],
    ['concepts', 'A “hallucination” is when a model', 'states something false as if it were true', 'refuses to answer', 'answers slowly'],
    ['prompting', 'The answer is too formal. The best follow-up is', 'Make it sound like a message to a classmate', 'That is wrong, so please try it again', 'Do better'],
    ['agents', 'A Project (or workspace) in a chat app is for', 'keeping files and instructions across chats', 'making the model faster', 'paying for more messages'],
    ['building', 'AI-made code or a web page should be', 'tried out by you before you rely on it', 'trusted as it is, because a model wrote it', 'never changed'],
    ['judgement', 'Which should you keep out of a chatbot?', 'A friend’s ID number', 'A recipe', 'Your own draft poem'],
  ]),
  ...set('intermediate', 0, [
    ['concepts', 'The context window is', 'everything the model can read while answering', 'the size of the app window on your screen', 'the date training ended'],
    ['prompting', 'When giving an example to copy a style, you should also', 'say which parts must change', 'ask for an exact copy', 'remove all other instructions'],
    ['agents', 'What is MCP, the Model Context Protocol?', 'an open standard that connects AI apps to tools', 'a kind of prompt that is written in capital letters', 'a model made only for coding'],
    ['agents', 'What makes something an agent rather than a chat?', 'It acts with tools and reacts to the results in a loop', 'It writes much longer and more detailed answers every time', 'It has a friendlier name'],
    ['building', 'Where should an API key be stored?', 'In an environment variable or secret store', 'In the web page’s JavaScript, out of sight', 'In the README'],
    ['judgement', 'An agent wants to delete files to tidy up. A good setup', 'asks a person to approve first', 'lets it delete to save time', 'hides the action in a log nobody reads'],
  ]),
  ...set('intermediate', 1, [
    ['concepts', 'RAG means', 'finding relevant passages, then answering with them', 'training a model on your files', 'compressing a model so that it can run on a phone'],
    ['prompting', 'A long chat keeps mixing up old and new versions. Best:', 'get a handover summary and start a new chat', 'write in capitals', 'repeat the same message'],
    ['agents', 'A subagent is useful because it', 'does side work in its own context and reports back', 'is free of any cost', 'never needs any instructions from you'],
    ['building', 'In the API, to continue a conversation you', 'send the earlier messages again', 'send only the newest one', 'wait for the model to remember'],
    ['building', 'A structured output schema guarantees', 'the shape of the reply', 'that the facts are correct', 'a lower price'],
    ['judgement', 'A CLAUDE.md or instruction file is best filled with', 'facts such as how to run and test the project', 'general praise and reminders to write good code', 'every chat you ever had'],
  ]),
  ...set('advanced', 0, [
    ['concepts', 'Which problem is fine-tuning worst at solving?', 'Facts that change every week', 'A consistent output style at scale', 'A fixed label format'],
    ['prompting', 'For prompt caching to work, put', 'unchanging material first and changing material last', 'the timestamp first', 'the user’s own question right at the very top'],
    ['agents', 'A tool returns thousands of rows to an agent. Improve it by', 'returning fewer, filtered results', 'raising the reply length', 'removing the tool description'],
    ['building', 'You change the prompt and the model together and scores rise. You', 'cannot tell which change helped', 'know the prompt did it', 'know the model did it'],
    ['building', 'A reply ends with stop_reason "max_tokens". It was', 'cut off', 'refused', 'complete'],
    ['judgement', 'The riskiest combination for prompt injection is', 'private data, untrusted content and a way to send it out', 'a very long system prompt and a small, cheap model', 'a slow network and a large file'],
  ]),
  ...set('advanced', 1, [
    ['concepts', 'Embeddings let you', 'search text by closeness of meaning', 'encrypt documents', 'count tokens exactly'],
    ['prompting', 'Your LLM judge often disagrees with your own grading. You', 'sharpen the rubric and compare again', 'trust the judge', 'keep it and grade only the easy cases'],
    ['agents', 'For a task that outlasts one context window, the agent should', 'keep notes and progress in files', 'be told to remember harder', 'start the whole task again from zero each time'],
    ['building', 'In a local stdio MCP server you must not', 'print to standard output', 'use type hints', 'describe your tools'],
    ['building', 'Grading 10,000 items overnight at lower cost suits', 'batch processing', 'streaming', 'a higher effort setting'],
    ['judgement', 'A held-out test set exists to', 'catch tuning that only fits the known cases', 'make the score look higher', 'save disk space'],
  ]),
];
