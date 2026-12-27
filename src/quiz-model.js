// Quiz data is served as JSON from the same pinned GitHub content revision as lessons.
// No source strings are interpreted as HTML, JavaScript, or executable code.
export const QUIZ_COUNT = 20;
const levels = new Set(['beginner', 'intermediate', 'advanced']);
const text = (value, limit = 12000) => typeof value === 'string' && value.trim().length > 0 && value.length <= limit;
const samePaths = (a, b) => Array.isArray(a) && a.length === b.length &&
  a.every((path, index) => path === b[index]);
const safeQuizPath = path => typeof path === 'string' &&
  /^[A-Za-z0-9-]+\/quiz\/[0-9]{2,3}-[a-z0-9]+(?:-[a-z0-9]+)*\.json$/.test(path);

export function makeQuizIndex(manifest, catalog) {
  const expected = new Map();
  catalog.subjects.forEach((subject, phase) => subject.topics.forEach(topic => {
    const directory = topic.notes[0].split('/')[0];
    const id = directory + '/' + topic.id;
    if (expected.has(id)) throw new Error('Duplicate roadmap topic');
    expected.set(id, {subject, topic, phase:phase === 15 ? 'capstone' : phase, directory});
  }));
  if (manifest?.schemaVersion !== 1 || manifest.questionsPerTopic !== QUIZ_COUNT ||
      !Array.isArray(manifest.topics) || manifest.topicCount !== expected.size ||
      manifest.topics.length !== expected.size || manifest.questionCount !== expected.size * QUIZ_COUNT) {
    throw new Error('Incomplete quiz manifest');
  }
  const index = new Map();
  const paths = new Set();
  for (const entry of manifest.topics) {
    const match = expected.get(entry?.id);
    if (!match) throw new Error('Unknown quiz topic');
    const {subject, topic, phase, directory} = match;
    const key = subject.id + '/' + topic.id;
    if (index.has(key) || paths.has(entry.path) || entry.subject !== directory ||
        entry.phase !== phase || entry.topicNumber !== Number(topic.id) || entry.title !== topic.title ||
        entry.questionCount !== QUIZ_COUNT || !samePaths(entry.lessonPaths, topic.notes) ||
        !samePaths(entry.qaPaths, topic.qa) || !safeQuizPath(entry.path) ||
        !entry.path.startsWith(directory + '/quiz/' + topic.id + '-')) {
      throw new Error('Invalid quiz mapping: ' + key);
    }
    index.set(key, entry);
    paths.add(entry.path);
  }
  return index;
}

export function validateQuiz(bank, entry) {
  if (bank?.schemaVersion !== 1 || bank.id !== entry.id || bank.subject !== entry.subject ||
      bank.phase !== entry.phase || bank.topicNumber !== entry.topicNumber || bank.title !== entry.title ||
      bank.questionCount !== QUIZ_COUNT || !samePaths(bank.lessonPaths, entry.lessonPaths) ||
      !samePaths(bank.qaPaths, entry.qaPaths) || !Array.isArray(bank.questions) ||
      bank.questions.length !== QUIZ_COUNT) {
    throw new Error('Quiz does not match this roadmap topic');
  }
  const ids = new Set();
  const allowed = new Set([...entry.lessonPaths, ...entry.qaPaths]);
  function validSource(source) {
    return allowed.has(source?.path) && text(source.section, 1000) && text(source.evidence);
  }
  for (const q of bank.questions) {
    if (!q || !text(q.id, 200) || !q.id.startsWith(entry.id + '/') || ids.has(q.id) ||
        !text(q.prompt) || !Array.isArray(q.options) || q.options.length !== 4 ||
        !q.options.every(option => text(option)) || new Set(q.options.map(option => option.trim())).size !== 4 ||
        !Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= 4 ||
        !text(q.explanation) || !levels.has(q.difficulty) || !text(q.kind, 80) ||
        !validSource(q.source) || (q.secondarySource && !validSource(q.secondarySource)) ||
        ('code' in q && (!text(q.code) || !text(q.language, 80)))) {
      throw new Error('Invalid quiz question');
    }
    ids.add(q.id);
  }
  return bank;
}

export function emptyAttempt(bank) {
  return {index:0, answers:Array(bank.questions.length).fill(null), submitted:false};
}
export function restoreAttempt(bank, value) {
  const count = bank.questions.length;
  if (!value || !Array.isArray(value.answers) || value.answers.length !== count ||
      !value.answers.every(answer => answer === null || (Number.isInteger(answer) && answer >= 0 && answer < 4))) {
    return emptyAttempt(bank);
  }
  const index = Number.isInteger(value.index) && value.index >= 0 && value.index < count ? value.index : 0;
  return {index, answers:[...value.answers], submitted:value.submitted === true && value.answers.every(answer => answer !== null)};
}
export function quizScore(bank, answers) {
  const correct = bank.questions.reduce((sum, q, i) => sum + Number(answers[i] === q.answerIndex), 0);
  const answered = bank.questions.filter((_, i) => Number.isInteger(answers[i]) && answers[i] >= 0 && answers[i] < 4).length;
  return {correct, incorrect:answered-correct, answered, total:bank.questions.length, percent:Math.round(100*correct/bank.questions.length)};
}
