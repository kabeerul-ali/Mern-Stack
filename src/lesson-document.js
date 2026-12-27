/*
 * Render only repository-owned HTML, in a sandbox without same-origin access.
 * The document's original CSP, styles, Canvas and code-runner scripts are retained.
 * The authenticated bridge only reports layout and navigation/copy events.
 */
import { createLessonBridge } from './lesson-bridge.js';

export function makeLessonDocument(html, token, displayedTitle) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  if (!doc.querySelector('main article.content')) throw new Error('Invalid lesson document');
  // Canonical viewport settings: never let a lesson establish a separate
  // desktop-sized viewport or disable pinch-to-zoom on small screens.
  for (const existing of doc.querySelectorAll('meta[name="viewport" i]')) existing.remove();
  const viewport = doc.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  doc.head.prepend(viewport);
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
    html, body { box-sizing:border-box!important; min-height:0!important; height:auto!important; margin:0!important; min-width:0!important; }
    html { width:100%!important; max-width:var(--mern-frame-width,100%)!important; overflow-x:hidden!important; overflow-y:auto!important; -webkit-text-size-adjust:100%; text-size-adjust:100%; }
    body { width:100%!important; max-width:100%!important; overflow:visible!important; }
    main, article.content { box-sizing:border-box!important; width:100%!important; min-width:0!important; max-width:100%!important; }
    article.content > *, .visual-top > *, .lab-head > *, .lab-body > *, .editor > * { min-width:0; max-width:100%; }
    article.content p, article.content li, article.content a, article.content h2, article.content h3, article.content h4 { overflow-wrap:anywhere; }
    article.content { padding: 20px 0 22px!important; overflow-wrap:break-word; }
    .responsive-table,.table-wrap { display:block; width:100%; max-width:100%; min-width:0; overflow-x:auto!important; overscroll-behavior-x:contain; border-radius:10px; -webkit-overflow-scrolling:touch; }
    .responsive-table { margin:15px 0; border:1px solid #dfe5ee; }
    .responsive-table table { margin:0; }
    .codeblock, .visual, .lab, .practice, .interview { max-width:100%; min-width:0; }
    pre, .console-output { max-width:100%; min-width:0; overflow:auto!important; overscroll-behavior-x:contain; -webkit-overflow-scrolling:touch; }
    .codeblock pre:focus-visible,.table-wrap:focus-visible,.responsive-table:focus-visible { outline:2px solid #45b8a2; outline-offset:-2px; }
    img, video, svg, canvas { max-width:100%; }
    .visual canvas { display:block; width:100%!important; max-width:100%!important; min-width:0; }
    .lab textarea, .lab iframe { display:block; width:100%!important; min-width:0!important; max-width:100%!important; }
    .editor-tabs { min-width:0; max-width:100%; }
    .editor-tabs button { flex-shrink:0; }
    .controls button { max-width:100%; overflow-wrap:anywhere; }
    @media(max-width:780px) {
      article.content { padding:12px 0 18px!important; }
      .lab-body { grid-template-columns:minmax(0,1fr)!important; }
      .output-side { border-left:0!important; border-top:1px solid #dfe5ee!important; }
      .editor-side, .output-side { min-width:0!important; }
    }
    html[data-mern-compact] article.content { padding:12px 0 18px!important; }
    html[data-mern-compact] .lab-body { grid-template-columns:minmax(0,1fr)!important; }
    html[data-mern-compact] .output-side { border-left:0!important; border-top:1px solid #dfe5ee!important; }
    html[data-mern-compact] .editor-side,html[data-mern-compact] .output-side { min-width:0!important; }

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
    html[data-mern-phone] body { font-size:16px; line-height:1.7; }
    html[data-mern-phone] h2 { font-size:23px!important; line-height:1.3; margin-top:26px; }
    html[data-mern-phone] h3 { font-size:19px!important; }
    html[data-mern-phone] h2:first-child { margin-top:0; }
    html[data-mern-phone] ul,html[data-mern-phone] ol { padding-left:22px; }
    html[data-mern-phone] .visual,html[data-mern-phone] .practice,html[data-mern-phone] .interview { padding:12px!important; border-radius:12px; }
    html[data-mern-phone] .visual-top,html[data-mern-phone] .lab-head { gap:12px; }
    html[data-mern-phone] .controls { gap:7px; flex-wrap:wrap; max-width:100%; }
    html[data-mern-phone] .controls button,html[data-mern-phone] .codebar button,html[data-mern-phone] .selector-options button { min-height:44px!important; }
    html[data-mern-phone] .codeblock pre { padding:12px!important; white-space:pre!important; overflow-wrap:normal!important; font-size:13px!important; }
    html[data-mern-phone] .codeblock pre code { white-space:inherit!important; overflow-wrap:inherit!important; }
    html[data-mern-phone] .lab-head { padding:13px 11px!important; }
    html[data-mern-phone] .lab-head .controls { width:100%; }
    html[data-mern-phone] .lab-head .controls button { flex:1 1 auto; padding-inline:9px!important; font-size:12px!important; }
    html[data-mern-phone] .editor-tabs { overflow-x:auto; }
    html[data-mern-phone] .editor-tabs button { min-height:44px; }
    html[data-mern-phone] .editor textarea { font-size:16px!important; line-height:1.55!important; height:260px!important; min-height:180px!important; }
    html[data-mern-phone] .lab iframe { min-height:230px; }
    html[data-mern-phone] .console-output { min-height:160px; font-size:13px; }
    html[data-mern-phone] .interview summary { min-height:44px; padding-block:9px; }
    html[data-mern-phone] .concept { padding:12px!important; }

    @media(max-width:360px) {
      .lab-head .controls button { flex:1 1 90px; }
      .visual { padding:9px!important; }
      .controls button { padding-inline:9px; }
    }
    html[data-mern-small] .lab-head .controls button { flex:1 1 90px; }
    html[data-mern-small] .visual { padding:9px!important; }
    html[data-mern-small] .controls button { padding-inline:9px; }

    html[data-mern-phone] article.content { font-size:16px; line-height:1.7; }
    html[data-mern-phone] .visual-top { align-items:flex-start; }
    html[data-mern-phone] .visual-top .controls { width:100%; }
    html[data-mern-phone] .visual-top .controls button { flex:1 1 auto; }
    html[data-mern-phone] .codebar { flex-wrap:wrap; }
    html[data-mern-phone] .preview-label { flex-wrap:wrap; }
    html[data-mern-small] .lab-head .controls button { flex:1 1 90px; }
    @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto!important}}
  `;
  doc.head.append(style);
  const script = doc.createElement('script');
  script.textContent = createLessonBridge(token);
  doc.body.append(script);
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}
