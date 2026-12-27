export const storageKey = 'mern-stack-kabeerul:selection:v1';
export function defaultSelection(catalog) {
  return { subject: catalog.subjects[0].id, topic: catalog.subjects[0].topics[0].id, view: 'notes' };
}
export function resolveSelection(catalog, value) {
  const subject = catalog.subjects.find(s => s.id === value?.subject);
  if (!subject) return defaultSelection(catalog);
  const topic = subject.topics.find(t => t.id === value?.topic) ?? subject.topics[0];
  const view = value?.view === 'qa' ? 'qa' : value?.view === 'quiz' ? 'quiz' : value?.view === 'project' && subject.projectGuide ? 'project' : 'notes';
  return { subject: subject.id, topic: topic.id, view };
}
export function parseHash(hash) {
  const [subject, topic, view] = String(hash).replace(/^#\/?/, '').split('/');
  if (!subject) return null;
  return { subject, topic, view };
}
export const toHash = value => '#/' + value.subject + '/' + value.topic + (value.view === 'notes' ? '' : '/' + value.view);
export function subjectSelection(catalog, subject) {
  return resolveSelection(catalog, { subject, view: 'notes' });
}
export function stepSelection(catalog, selection, direction) {
  const current = resolveSelection(catalog, selection);
  const subject = catalog.subjects.find(s => s.id === current.subject);
  const index = subject.topics.findIndex(t => t.id === current.topic);
  const topic = subject.topics[index + direction];
  return topic ? { subject: subject.id, topic: topic.id, view: 'notes' } : null;
}
export function selectionForPath(catalog, path, active) {
  const current = resolveSelection(catalog, active);
  const currentSubject = catalog.subjects.find(s => s.id === current.subject);
  const currentTopic = currentSubject.topics.find(t => t.id === current.topic);
  if (currentTopic.notes.includes(path)) return { ...current, view: 'notes' };
  if (currentTopic.qa.includes(path)) return { ...current, view: 'qa' };
  for (const subject of catalog.subjects) {
    if (subject.projectGuide === path) return { subject: subject.id, topic: subject.id === 'dsa-javascript' ? (current.subject === subject.id ? current.topic : subject.topics[0].id) : subject.topics.at(-1).id, view: 'project' };
    for (const topic of subject.topics) {
      if (topic.notes.includes(path)) return { subject: subject.id, topic: topic.id, view: 'notes' };
      if (topic.qa.includes(path)) return { subject: subject.id, topic: topic.id, view: 'qa' };
      if (subject.id === 'dsa-javascript' && topic.notes.some(note => note.replace(/^DSA-JavaScript\//, 'DSA-JavaScript/quiz/').replace(/\.html$/, '.json') === path)) return { subject: subject.id, topic: topic.id, view: 'quiz' };
    }
  }
  return null;
}
