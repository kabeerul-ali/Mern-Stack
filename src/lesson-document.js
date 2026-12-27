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
  const style = doc.createElement('style');
  style.textContent = `
    html, body { min-height:0!important; height:auto!important; margin:0!important; overflow:hidden!important; }
    article.content { max-width:none!important; padding: 18px 0 18px!important; }
    @media(max-width:680px){article.content{padding:12px 0 16px!important}}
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
