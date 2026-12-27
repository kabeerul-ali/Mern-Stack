/*
 * Static GitHub lesson content is rendered as native DOM on phones. Never
 * insert its markup with innerHTML: the allow-list below excludes scripts,
 * iframes, forms, event handlers, styles and active/remote resources. Only
 * isolated widget documents are allowed to execute repository scripts.
 */
const ALLOWED = new Set('article section div p h1 h2 h3 h4 h5 h6 ul ol li code pre strong b em i span small br hr blockquote details summary table thead tbody tfoot tr th td a button label input dl dt dd kbd samp mark'.split(' '));
const DROP = new Set('script style iframe object embed link meta base svg math template noscript img video audio canvas'.split(' '));
const SAFE_ATTR = new Set(['class','id','role','aria-label','aria-live','aria-hidden','aria-expanded','aria-pressed','aria-describedby','aria-labelledby','tabindex','start','colspan','rowspan','scope','open','disabled','checked','title']);
const external = /^(https?:|mailto:|tel:)/i;
export function safeLessonHref(value) {
  if (typeof value !== 'string' || /[\u0000-\u001f\u007f]/.test(value)) return null;
  value=value.trim();
  if (!value || value.startsWith('//')) return null;
  try {
    const url = new URL(value,'https://content.invalid/');
    return ['http:','https:','mailto:','tel:'].includes(url.protocol) &&
      (external.test(value) || url.origin==='https://content.invalid') ? value : null;
  } catch { return null; }
}

function isolate(doc, selected, customSection = false) {
  const isolated = doc.cloneNode(true);
  const article = isolated.querySelector('main article.content');
  if (customSection) {
    // The handcrafted CSS introduction script references every section.
    // Keep its DOM for the runtime but expose only the selected exercise.
    // No repository code executes outside the sandbox.
    const sections = [...article.children];
    for (let i=0;i<sections.length;i++) {
      if(i!==selected) sections[i].style.setProperty('display','none','important');
    }
  } else {
    article.replaceChildren(selected.cloneNode(true));
    article.style.setProperty('padding','0','important');
  }
  return '<!doctype html>\n'+isolated.documentElement.outerHTML;
}

export function prepareNativeLesson(html, displayedTitle, dom = document) {
  const source = new DOMParser().parseFromString(html,'text/html');
  const original = source.querySelector('main article.content');
  if (!original) throw new Error('Invalid lesson document');
  if (original.firstElementChild?.matches('h1,h2') && displayedTitle &&
      original.firstElementChild.textContent.trim().toLowerCase()===displayedTitle.trim().toLowerCase())
    original.firstElementChild.remove();
  const data=source.querySelector('script#lesson-data[type="application/json"]');
  const custom=!!original.querySelector('[data-lab],canvas');
  const widgets=[];
  const article=dom.createElement('article');
  article.className='content';
  article.setAttribute('aria-label',original.getAttribute('aria-label') || 'Lesson content');
  function addWidget(parent,raw,title,lazy=false) {
    const mount=dom.createElement('div');
    mount.className='native-widget';
    parent.append(mount);
    widgets.push({mount,html:raw,title,lazy});
  }
  function copy(node, parent) {
    if(node.nodeType===3) { parent.append(dom.createTextNode(node.textContent));return; }
    if(node.nodeType!==1) return;
    const tag=node.localName;
    if(DROP.has(tag))return;
    if(data && (node.id==='diagram'||node.id==='lab') &&
        node.matches('div.visual,div.lab')) {
      addWidget(parent,isolate(source,node),node.id==='diagram'?'Interactive diagram':'Try the code');
      return;
    }
    // CSS intro uses a unique multi-section runtime. Its readable text stays
    // native; its script-driven controls are available in the section sandbox.
    if(custom && (node.hasAttribute('data-lab')||node.querySelector(':scope > canvas')||
        node.matches('.controls,.selector-options,.quiz,.selected-info,.feedback')))return;
    if(tag==='button'&&!node.classList.contains('code-copy'))return;
    if(tag==='input'&&!['checkbox','radio'].includes(node.type))return;
    if(!ALLOWED.has(tag)){for(const child of node.childNodes)copy(child,parent);return;}
    const el=dom.createElement(tag);
    for(const {name,value} of node.attributes) {
      if(SAFE_ATTR.has(name)) el.setAttribute(name,value);
    }
    if(tag==='a'){
      const href=safeLessonHref(node.getAttribute('href'));
      if(href){
        el.setAttribute('href',href);
        if(external.test(href)){el.target='_blank';el.rel='noopener noreferrer';}
      }
    }
    if(tag==='button')el.type='button';
    if(tag==='input')el.type=node.type;
    if(tag==='pre'){el.tabIndex=0;el.setAttribute('aria-label','Scrollable code example');}
    if(tag==='table'&&!parent.matches('.table-wrap')){
      const wrapper=dom.createElement('div');
      wrapper.className='table-wrap';
      wrapper.tabIndex=0;
      wrapper.setAttribute('aria-label','Scrollable data table');
      parent.append(wrapper);
      wrapper.append(el);
    }else parent.append(el);
    for(const child of node.childNodes)copy(child,el);
    if(custom && node.parentElement===original && tag==='section' &&
        node.querySelector('canvas,[data-lab],#quiz,button:not(.code-copy)')){
      const index=[...original.children].indexOf(node);
      addWidget(el,isolate(source,index,true),'Interactive '+(node.querySelector('h2,h3')?.textContent.trim()||'exercise'),true);
    }
  }
  for(const child of original.childNodes)copy(child,article);
  return {article,widgets};
}
