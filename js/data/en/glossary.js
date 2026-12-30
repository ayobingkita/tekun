// Words a learner can tap. Each row is [meaning, form, other forms...]; forms are matched whole, any case.
export default [
  ['A test you run again and again on an AI: the same questions, the same way of marking, one score.', 'eval', 'evals'],
  ['What you type to an AI: your question or instruction.', 'prompt', 'prompts'],
  ['The part of an AI product that does the writing. Claude Sonnet is one model.', 'model', 'models'],
  ['One situation you test: what goes in, and what a good answer has to do.', 'test case', 'test cases'],
  ['Your first score, written down before you change anything, so you have something to compare with.', 'baseline'],
  ['Whatever marks an answer pass or fail: a simple rule, an AI, or a person.', 'grader', 'graders'],
  ['A second AI that you ask to mark the answers of the first one.', 'judge', 'judges'],
  ['A short list of what a good answer must do, written so two people would mark it the same way.', 'rubric'],
  ['A small piece of text, often part of a word. AI limits and prices are counted in tokens.', 'token', 'tokens'],
  ['A door that lets one program talk to another. With an API, your app can ask Claude something without the chat window.', 'API'],
  ['A common plug shape that lets an AI assistant use outside tools and data. Short for Model Context Protocol.', 'MCP'],
  ['An AI that takes several steps on its own to finish a job, using tools along the way.', 'agent', 'agents'],
  ['A tidy text format that programs can read, made of names and values.', 'JSON'],
  ['How hard you ask the model to think before it answers. More effort is slower and costs more.', 'effort'],
  ['Everything the model can see right now: your message, the files and the chat so far.', 'context'],
];
