# Nova — Responsive SaaS Landing Page & Dashboard

A polished CSS phase project: a premium dark SaaS marketing page plus a companion workspace dashboard, implemented with semantic HTML and handcrafted external CSS (no framework).

## Pages
- `index.html` — marketing landing page with hero/workspace preview, feature cards, workflow section, pricing and CTA.
- `dashboard.html` — static admin/workspace dashboard with sidebar, KPIs, project progress, activity, team pulse and upcoming events.
- `css/style.css` — design tokens, global reset, component styles, responsive breakpoints and reduced-motion support.

## Run locally
Simply open `index.html` in a browser. For a local static server, from this folder run:

```bash
npx serve .
```

Then visit the URL printed by the server. No build step or dependencies are required. Google Fonts are optional network-loaded typography; fallback fonts are included.

## CSS concepts demonstrated
- CSS custom properties/design tokens and a consistent dark theme
- Flexbox and CSS Grid layouts
- Mobile-first responsive adaptations and breakpoints
- BEM-inspired component naming
- Gradients, shadows, borders, transforms and transitions
- SVG chart illustration and decorative CSS visuals
- Accessible semantic landmarks, focus-visible styles and descriptive labels
- Reduced-motion media query
- Responsive dashboard tables/cards and overflow-safe sizing

## Notes
This is a front-end learning/demo UI. Pricing, metrics, dates and user activity are illustrative static content; no authentication, backend, or interactive data actions are wired. The email contact uses a placeholder address. Images are not required for the visual previews, which are CSS/SVG-built.

## Folder map
```
responsive-saas-landing-dashboard/
├── index.html
├── dashboard.html
├── README.md
└── css/
    └── style.css
```
