/**
 * A small isolated iframe protocol: height reports are idempotent and
 * recoverable. The channel token and WindowProxy prevent unrelated frames
 * from sending navigation or copy events.
 */
export function createLessonBridge(token) {
  return `(() => {
    const token = ${JSON.stringify(token)};
    const send = (type, payload = {}) => parent.postMessage({channel:'mern-lesson',token,type,...payload}, '*');
    let timer = 0, previous = 0, acknowledged = false;
    const main = document.querySelector('main');
    const article = document.querySelector('main article');
    const root = document.documentElement;
    let width = 0;
    // The embedding viewport can be inflated by a wide table or iframe on
    // mobile WebKit. The parent's constrained width is authoritative.
    function fit(requested) {
      const available = Number.isFinite(requested) && requested > 0 && requested <= 10000
        ? Math.floor(requested) : Math.round(window.innerWidth || 0);
      if (!root || !available || width === available) return;
      width = available;
      root.style.setProperty('--mern-frame-width',available + 'px');
      root.toggleAttribute('data-mern-compact',available <= 780);
      root.toggleAttribute('data-mern-phone',available <= 600);
      root.toggleAttribute('data-mern-small',available <= 360);
    }
    fit();
    function measure(force = false) {
      if (!main) return;
      // Measure actual content, not the viewport height. This works even
      // before the frame is visible and does not depend on animation frames.
      const bounds = main.getBoundingClientRect();
      const articleBounds = article?.getBoundingClientRect?.();
      const height = Math.ceil(Math.max(bounds.height, main.scrollHeight,
        articleBounds ? articleBounds.bottom - bounds.top : 0)) + 2;
      if (height > 0 && (force || height !== previous)) {
        previous = height;
        send('resize', {height});
      }
    }
    function schedule() {
      if (timer) return;
      timer = setTimeout(() => { timer = 0; measure(); }, 40);
    }
    // Parent can request the same height again if the first message was
    // delivered before its listener, or the browser delayed background work.
    window.addEventListener('message', event => {
      const data = event.data;
      if (event.source !== parent || data?.channel !== 'mern-lesson-parent' || data?.token !== token) return;
      if (data.type === 'measure') { fit(data.width); measure(true); }
      if (data.type === 'ack') acknowledged = true;
    });
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(schedule);
      if (main) observer.observe(main);
      if (article) observer.observe(article);
    } else if (typeof MutationObserver === 'function' && main) {
      const observer = new MutationObserver(schedule);
      observer.observe(main,{subtree:true,childList:true,attributes:true,characterData:true});
    }
    window.addEventListener('resize', schedule);
    window.addEventListener('load', () => measure(true));
    document.fonts?.ready?.then(() => measure(true)).catch(() => {});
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
        if (target) send('anchor',{offset:target.getBoundingClientRect().top + window.scrollY});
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
    // Do not wait for requestAnimationFrame: browsers may stop it for
    // offscreen or sandboxed iframes, including subsequent lesson parts.
    measure(true);
    [150, 600, 1500, 3000, 6000].forEach(delay =>
      setTimeout(() => { if (!acknowledged) measure(true); }, delay)
    );
  })();`;
}
