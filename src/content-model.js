export const githubSource = Object.freeze({
  owner: 'kabeerul-ali',
  repo: 'Mern-Stack',
  branch: 'main',
});

const subjects = [
  ['web-foundations', 'Web Foundations'], ['html', 'HTML'], ['css', 'CSS'],
  ['javascript', 'JavaScript'], ['browser-javascript', 'Browser JavaScript'],
  ['developer-workflow', 'Developer Workflow'], ['react', 'React'],
  ['nodejs', 'Node.js'], ['express', 'Express.js'], ['mongodb', 'MongoDB'],
  ['authentication-security', 'Auth & Security'], ['mern-integration', 'MERN Integration'],
  ['testing', 'Testing & Quality'], ['deployment', 'Deployment'],
  ['job-readiness', 'Job Readiness'], ['capstone', 'Capstone'],
  ['dsa-javascript', 'DSA JavaScript'],
];
export const safePath = path => typeof path === 'string' &&
  /^[A-Za-z0-9][A-Za-z0-9 _.,()/-]*\.html$/.test(path) &&
  path.split('/').every(part => part !== '.' && part !== '..' && part.length > 0);

export function makeCatalog(tracker, revision) {
  if (!Array.isArray(tracker.phases)) throw new Error('Invalid source tracker');
  const phases = tracker.phases.map((phase, index) => {
    const number = phase.phase === 'capstone' ? 15 : Number(phase.phase);
    const [id, label] = subjects[number] ?? [];
    if (!id || number !== index || !phase.topics?.length) throw new Error('Unknown or out-of-order phase: ' + phase.phase);
    const topics = phase.topics.map((topic, i) => {
      if (topic.status !== 'notes-ready' || !topic.notes?.length || !topic.qa?.length || topic.number !== i + 1) {
        throw new Error('Missing lesson or unexpected topic number: ' + topic.topic);
      }
      return {
        id: String(topic.number).padStart(2, '0'),
        title: topic.topic,
        notes: [...new Set(topic.notes)],
        qa: [...new Set(topic.qa)],
        ...(typeof topic.module === 'string' && topic.module.trim() ? { module: topic.module } : {}),
      };
    });
    return { id, label, name: phase.name, topics, ...(phase.projectGuide ? { projectGuide: phase.projectGuide } : {}) };
  });
  const catalog = { source: { repository: githubSource.owner+'/'+githubSource.repo, branch: githubSource.branch, revision }, subjects: phases };
  const paths = contentPaths(catalog);
  if (!paths.every(safePath)) throw new Error('Unsafe HTML path in tracker');
  if (phases.reduce((sum, p) => sum + p.topics.length, 0) !== tracker.counts?.roadmapTopics) throw new Error('Roadmap count mismatch');
  return catalog;
}
export function contentPaths(catalog) {
  return [...new Set(catalog.subjects.flatMap(s => [
    ...s.topics.flatMap(t => [...t.notes, ...t.qa]), ...(s.projectGuide ? [s.projectGuide] : []),
  ]))].sort();
}
