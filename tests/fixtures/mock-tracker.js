export const revision = 'a'.repeat(40);
export const sampleHtml = '<!doctype html><html lang="en"><body><main><article class="content"><h2>Fixture lesson</h2></article></main></body></html>';
export const tracker = {
  phases:Array.from({length:16},(_,phase)=>({
    phase:phase===15?'capstone':phase,
    name:'Fixture phase '+phase,
    projectGuide:'Phase-'+phase+'/project.html',
    topics:Array.from({length:3},(_,index)=>({
      number:index+1,
      topic:'Fixture topic '+(index+1),
      status:'notes-ready',
      notes:['Phase-'+phase+'/lesson-'+(index+1)+'.html'],
      qa:['Phase-'+phase+'/qa-'+(index+1)+'.html'],
    })),
  })),
  counts:{roadmapTopics:48},
};
