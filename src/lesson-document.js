/*
 * Render only repository-owned HTML, in a sandbox without same-origin access.
 * The document's original CSP, styles, Canvas and code-runner scripts are retained.
 * The authenticated bridge only reports layout and navigation/copy events.
 */
export function makeLessonDocument(html, token, displayedTitle) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  if (!doc.querySelector('main article.content')) throw new Error('Invalid lesson document');
  const first = doc.querySelector('main article.content')?.firstElementChild;
  if (first?.matches('h1,h2') && displayedTitle &&
      first.textContent.trim().toLowerCase() === displayedTitle.trim().toLowerCase()) first.remove();
  // Give wide tables a self-contained scrolling region without changing their data.
  for (const table of doc.querySelectorAll('main article.content table')) {
    if (!table.parentElement?.matches('.table-wrap,.responsive-table')) {
      const wrapper = doc.createElement('div');
      wrapper.className = 'responsive-table';
      table.before(wrapper);
      wrapper.append(table);
    }
  }
  for (const region of doc.querySelectorAll('.table-wrap,.responsive-table,.codeblock pre')) {
    region.setAttribute('tabindex','0');
    region.setAttribute('aria-label',region.matches('pre')?'Scrollable code example':'Scrollable table');
  }
  const style = doc.createElement('style');
  style.textContent = `
    html, body { min-height:0!important; height:auto!important; margin:0!important; overflow:hidden!important; }
    main, article.content { width:100%; min-width:0; max-width:100%!important; }
    article.content { padding: 20px 0 22px!important; overflow-wrap:break-word; }
    .responsive-table,.table-wrap { max-width:100%; overflow:auto!important; overscroll-behavior-x:contain; border-radius:10px; }
    .responsive-table { margin:15px 0; border:1px solid #dfe5ee; }
    .responsive-table table { margin:0; }
    .codeblock, .visual, .lab, .practice, .interview { max-width:100%; min-width:0; }
    .codeblock pre, .console-output { max-width:100%; overflow:auto!important; overscroll-behavior-x:contain; }
    .codeblock pre:focus-visible,.table-wrap:focus-visible,.responsive-table:focus-visible { outline:2px solid #45b8a2; outline-offset:-2px; }
    img, video, svg { max-width:100%; }
    .lab textarea { max-width:100%; }
    @media(max-width:780px) {
      article.content { padding:12px 0 18px!important; }
      .lab-body { grid-template-columns:minmax(0,1fr)!important; }
      .output-side { border-left:0!important; border-top:1px solid #dfe5ee!important; }
      .editor-side, .output-side { min-width:0!important; }
    }
    @media(max-width:600px) {
      body { font-size:16px; line-height:1.7; }
      h2 { font-size:23px!important; line-height:1.3; margin-top:26px; }
      h3 { font-size:19px!important; }
      h2:first-child { margin-top:0; }
      ul,ol { padding-left:22px; }
      .visual, .practice, .interview { padding:12px!important; border-radius:12px; }
      .visual-top, .lab-head { gap:12px; }
      .controls { gap:7px; flex-wrap:wrap; max-width:100%; }
      .controls button, .codebar button, .selector-options button { min-height:44px!important; }
      .codeblock pre { padding:12px!important; white-space:pre!important; overflow-wrap:normal!important; font-size:13px!important; }
      .codeblock pre code { white-space:inherit!important; overflow-wrap:inherit!important; }
      .lab-head { padding:13px 11px!important; }
      .lab-head .controls { width:100%; }
      .lab-head .controls button { flex:1 1 auto; padding-inline:9px!important; font-size:12px!important; }
      .editor-tabs { overflow-x:auto; }
      .editor-tabs button { min-height:44px; }
      .editor textarea { font-size:16px!important; line-height:1.55!important; height:260px!important; min-height:180px!important; }
      .lab iframe { min-height:230px; }
      .console-output { min-height:160px; font-size:13px; }
      .interview summary { min-height:44px; padding-block:9px; }
      .concept { padding:12px!important; }
    }
    @media(max-width:360px) {
      .lab-head .controls button { flex:1 1 90px; }
      .visual { padding:9px!important; }
      .controls button { padding-inline:9px; }
    }
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}
  `;
  doc.head.append(style);
  const script = doc.createElement('script');
  script.textContent = `(() => {
    const token = ${JSON.stringify(token)};
    const send = (type, payload = {}) => parent.postMessage({channel:'mern-lesson',token,type,...payload}, '*');
    let frame = 0, previous = 0;
    function measure() {
      frame = 0;
      const main = document.querySelector('main');
      if (!main) return;
      const height = Math.ceil(main.getBoundingClientRect().height) + 2;
      if (height !== previous) { previous = height; send('resize', {height}); }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    observer.observe(document.querySelector('main article'));
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    document.fonts?.ready.then(schedule);
    document.addEventListener('toggle', schedule, true);
    document.addEventListener('click', event => {
      const a = event.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href) return;
      // Keep documentation links as normal user-initiated external tabs.
      if (/^(https?:|mailto:|tel:)/i.test(href)) {
        a.target = '_blank'; a.rel = 'noopener noreferrer'; return;
      }
      event.preventDefault();
      if (href[0] === '#') {
        const id = decodeURIComponent(href.slice(1));
        const target = document.getElementById(id);
        if (target) send('anchor',{offset:target.getBoundingClientRect().top});
      } else if (!/^[a-z][a-z0-9+.-]*:/i.test(href) && !href.startsWith('//')) {
        send('navigate',{href});
      }
    });
    // Keep the existing copy-selection fallback; request top-level clipboard as well.
    document.addEventListener('click', event => {
      const button = event.target.closest('.code-copy');
      if (button) {
        const text = button.closest('.codeblock')?.querySelector('code')?.textContent;
        if (typeof text === 'string') send('copy', {text});
      } else if (event.target.closest('button')?.textContent === 'Copy file') {
        const text = Array.from(document.querySelectorAll('.lab textarea')).find(el => el.getClientRects().length > 0)?.value;
        if (typeof text === 'string') send('copy', {text});
      }
    });
    send('ready'); schedule();
    setTimeout(schedule, 150); setTimeout(schedule, 800);
  })();`;
  doc.body.append(script);
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}
