# MERN Stack Roadmap: Zero to Job-Ready

> A structured, practical path from absolute beginner to an employable MERN Stack Developer. Study in order. A topic is complete only after you understand it, write its notes, solve its QA, and finish its practice tasks.

## Learning rules

1. Learn one subject at a time; create its folder when that subject starts.
2. Every lesson is taught interactively: definition first, then why/where it is used, concepts, syntax, examples, common mistakes, and a small task.
3. Notes and interview questions are written in clear English.
4. Each subject folder contains topic notes and a `qa/` directory for interview questions with answers.
5. Completion is learner-confirmed after studying and practicing; separate revision tests are optional. The push and next command confirms completion.
6. Build the phase project before moving on. The final capstone must combine the complete syllabus.
7. Use Git and GitHub throughout. Never commit secrets such as `.env` files.

---
## Phase 0 — Developer Setup and Web Foundations

- [ ] What happens when you open a website: client, server, request, response
- [ ] Internet basics: IP, DNS, domain, hosting, HTTP/HTTPS, ports
- [ ] Browser basics: address bar, DevTools, Console, Network, Elements, Storage
- [ ] Install and configure VS Code, browser, Node.js LTS, npm, Git
- [ ] Terminal basics: paths, files, folders, commands
- [ ] Git: init, status, add, commit, log, diff, branch, merge, pull, push
- [ ] GitHub: repositories, README, issues, pull requests, .gitignore
- [ ] Markdown basics and writing technical documentation

**Project:** Create a personal developer profile repository and publish a simple static page.

## Phase 1 — HTML

- [x] What HTML is; HTML vs CSS vs JavaScript
- [x] HTML document structure: doctype, html, head, body
- [x] Elements, tags, attributes, nesting, void elements
- [x] Headings, paragraphs, line breaks, horizontal rules
- [x] Text semantics: strong, em, mark, small, code, pre, blockquote, q, abbr, time
- [x] Links: absolute/relative URLs, fragments, target, download, mailto, tel
- [x] Images: src, alt, width/height, responsive images, picture, figure/figcaption
- [x] Lists: ordered, unordered, description, nested lists
- [x] Tables: caption, thead, tbody, tfoot, tr, th, td, scope, colspan, rowspan
- [x] Forms: form, label, input types, name, value, placeholder, required
- [x] Form controls: textarea, select, option, button, fieldset, legend, datalist
- [x] Native validation: required, min/max, minlength/maxlength, pattern, type
- [x] Semantic layout: header, nav, main, section, article, aside, footer
- [x] Audio, video, source, track, iframe, embed considerations
- [x] Metadata: title, description, viewport, charset, favicon, canonical basics
- [x] Script loading: defer, async, module; link rel stylesheet
- [x] Global attributes: id, class, style, hidden, title, data-*
- [x] Accessibility: landmarks, labels, alt text, heading order, keyboard basics
- [x] SEO-friendly HTML and structured content basics
- [x] HTML validation, browser rendering, debugging
- [x] Mini project and HTML interview revision

**Project:** Semantic, accessible multi-page portfolio with a contact form. — Completed

## Phase 2 — CSS

- [x] CSS purpose, syntax, selectors, declarations, comments
- [x] Ways to add CSS; cascade, inheritance, specificity, source order
- [x] Colors, units, variables/custom properties, typography, web fonts
- [x] Box model, box-sizing, width/height, margin, padding, border, outline
- [x] Display, visibility, overflow, positioning, z-index, stacking context
- [x] Flexbox: axes, alignment, wrapping, sizing, gap, common layouts
- [x] Grid: tracks, fractions, repeat, minmax, areas, auto placement
- [x] Responsive design: viewport, media queries, mobile-first, fluid sizing
- [x] Pseudo-classes, pseudo-elements, attribute selectors, combinators
- [x] Backgrounds, gradients, shadows, borders, radius, filters
- [x] Transforms, transitions, keyframes, animations, reduced motion
- [x] Object-fit, aspect-ratio, clipping, responsive images
- [x] Forms and tables styling; accessible focus states
- [x] CSS architecture, naming, reusable components, maintainability
- [x] CSS debugging and browser DevTools

**Project:** [Responsive landing page and dashboard UI](./CSS/projects/responsive-saas-landing-dashboard/README.md) without a CSS framework — Completed.

## Phase 3 — JavaScript Fundamentals

- [x] JavaScript runtime, execution, adding scripts, strict mode
- [x] Variables: var, let, const; scope and hoisting
- [x] Data types, primitive vs reference, typeof, type conversion/coercion
- [x] Operators, comparisons, truthy/falsy, short-circuiting, optional chaining
- [x] Strings and template literals
- [x] Numbers, Math, BigInt basics
- [x] Conditions: if/else, switch, ternary
- [x] Loops: for, while, do-while, for...of, for...in
- [x] Functions: declarations, expressions, arrows, parameters, return
- [x] Default, rest, spread, callback functions
- [x] Arrays: creation, indexing, mutation, iteration, map, filter, reduce, find, some, every, sort
- [x] Objects: properties, methods, destructuring, computed keys, copying, optional chaining
- [x] Set, Map, WeakSet, WeakMap
- [x] Dates, JSON, error types, try/catch/finally, throw
- [x] Execution context, call stack, lexical environment, scope chain, closures
- [x] this, bind, call, apply; arrow-function this
- [x] Prototype chain, constructor functions, classes, inheritance
- [x] Event loop, call stack, task queue, microtasks
- [x] Asynchronous JavaScript: callbacks, Promises, async/await, Promise methods
- [x] Modules: import/export, default/named exports
- [x] Memory basics, garbage collection, shallow vs deep copy
- [x] Debugging, breakpoints, console, reading stack traces
- [x] Clean code, immutability concepts, common pitfalls

**Projects:** Calculator, quiz app, expense tracker, searchable product catalogue.

## Phase 4 — Browser JavaScript and Web APIs

- [ ] DOM tree, selecting elements, traversing, creating/removing elements
- [ ] Text/content, attributes, classes, styles, dataset
- [ ] Events, event object, bubbling, capturing, delegation, preventDefault
- [ ] Forms, validation, FormData, input events
- [ ] Browser storage: localStorage, sessionStorage, cookies
- [ ] Fetch API, HTTP methods, headers, status codes, JSON
- [ ] AbortController, loading/error/empty states
- [ ] URL, URLSearchParams, History API
- [ ] Timers: setTimeout, setInterval, requestAnimationFrame
- [ ] Clipboard, Geolocation and other browser APIs (permissions and security)
- [ ] CORS concept, same-origin policy, preflight basics
- [ ] XSS basics and safe DOM updates
- [ ] Responsive interaction and accessibility

**Project:** API-powered weather/search application with persistent preferences.

## Phase 5 — Developer Workflow and Computer Science Essentials

- [ ] npm, package.json, dependencies, devDependencies, scripts, npx
- [ ] Semantic versioning and package-lock
- [ ] Vite and build tooling concepts
- [ ] Environment variables and configuration safety
- [ ] HTTP request/response lifecycle, REST conventions
- [ ] JSON, serialization, status codes, headers
- [ ] Big O basics, arrays, strings, hash maps, stacks, queues
- [ ] Searching, sorting, recursion, two pointers, sliding window basics
- [ ] Problem solving and JavaScript coding interview practice
- [ ] Git branching workflow, conflict resolution, PR reviews

**Project:** Refactor and document earlier projects; solve a curated set of coding problems.

## Phase 6 — React

- [ ] Why React, SPA, declarative UI, component model
- [ ] Create React app with Vite; project structure and scripts
- [ ] JSX rules, expressions, fragments, rendering
- [ ] Components, props, composition, children
- [ ] Events and event handlers
- [ ] State, useState, updates, batching, derived state
- [ ] Conditional rendering, lists, keys
- [ ] Forms: controlled/uncontrolled, validation, reusable inputs
- [ ] Component lifecycle mental model
- [ ] useEffect, dependencies, cleanup, avoiding unnecessary effects
- [ ] useRef, DOM refs, mutable values
- [ ] useMemo, useCallback, memo and performance trade-offs
- [ ] Custom hooks and reusable logic
- [ ] Context API and avoiding prop drilling
- [ ] useReducer and state modeling
- [ ] React Router: routes, nested routes, params, query strings, navigation, protected layouts
- [ ] API integration, loading/error states
- [ ] Authentication UI, token handling concepts, role-based rendering
- [ ] Error boundaries, Suspense and lazy loading
- [ ] Portals, forwardRef/useImperativeHandle concepts
- [ ] Accessibility, responsive UI, component design
- [ ] Testing basics: React Testing Library and Vitest
- [ ] React DevTools, debugging, rendering performance
- [ ] Production build and deployment

**Projects:** Task manager, admin dashboard, e-commerce frontend.

## Phase 7 — Node.js

- [ ] Node.js runtime, V8, libuv, browser JS vs Node.js
- [ ] Node REPL and command-line execution
- [ ] CommonJS vs ES Modules
- [ ] npm ecosystem, package scripts, nodemon
- [ ] Built-in modules: fs, path, os, http, events, crypto, process
- [ ] Blocking vs non-blocking I/O; async patterns
- [ ] EventEmitter, streams, buffers
- [ ] Create an HTTP server
- [ ] Environment variables, process arguments, configuration
- [ ] Error handling, logging, debugging
- [ ] File uploads and filesystem safety
- [ ] Security and dependency hygiene

**Project:** CLI notes manager and a basic HTTP server.

## Phase 8 — Express.js and REST APIs

- [ ] Express app, server, routing, request and response objects
- [ ] Route parameters, query parameters, body parsing
- [ ] Middleware, order, custom middleware, error middleware
- [ ] Router modularization and MVC architecture
- [ ] REST API design, resource naming, CRUD
- [ ] HTTP methods and status codes
- [ ] Validation and sanitization with a schema validator
- [ ] Centralized error handling and async errors
- [ ] Pagination, filtering, sorting, search
- [ ] CORS, Helmet, rate limiting, request size limits
- [ ] File uploads with Multer and cloud storage concepts
- [ ] API documentation with OpenAPI/Swagger
- [ ] Logging, request IDs, health checks
- [ ] API testing with Postman and automated tests

**Project:** Production-style REST API with validation, pagination and documentation.

## Phase 9 — MongoDB and Mongoose

- [ ] Database, NoSQL, documents, collections, BSON
- [ ] MongoDB installation/Atlas, Compass, connection strings
- [ ] CRUD: insert, find, update, delete
- [ ] Query operators, projection, sorting, pagination
- [ ] Embedded vs referenced documents; schema design
- [ ] Indexes, compound indexes, unique indexes, explain basics
- [ ] Aggregation pipeline: match, project, group, sort, lookup, unwind
- [ ] Data validation, constraints, defaults
- [ ] Relationships and populate
- [ ] Mongoose schemas, models, documents, queries
- [ ] Middleware/hooks, instance/static methods, virtuals
- [ ] Transactions and atomicity basics
- [ ] Connection lifecycle, pooling, error handling
- [ ] Backups, data modeling trade-offs, security

**Project:** Inventory/order database with aggregation reports.

## Phase 10 — Authentication, Authorization and Application Security

- [ ] Authentication vs authorization
- [ ] Password hashing with bcrypt
- [ ] Sessions vs JWT; access and refresh token concepts
- [ ] Cookies, HttpOnly, Secure, SameSite
- [ ] Login, logout, registration, password reset
- [ ] Email verification and OTP flows
- [ ] Role-based and resource-level access control
- [ ] Protecting routes and ownership checks
- [ ] CSRF, XSS, injection, NoSQL injection, brute-force risks
- [ ] Secrets management, environment configuration, key rotation
- [ ] HTTPS, secure headers, rate limits, least privilege
- [ ] Safe file upload and validation
- [ ] Audit logs and security testing

**Project:** Secure multi-role authentication API with reset-password flow.

## Phase 11 — Full MERN Integration

- [ ] Connect React to Express APIs
- [ ] API service layer, Axios instance, interceptors
- [ ] Authentication flow and protected routes
- [ ] Form validation on frontend and backend
- [ ] Global state: Context/useReducer; when to use a state library
- [ ] CRUD workflows and optimistic updates basics
- [ ] Search, filters, pagination, sorting
- [ ] Image/file uploads
- [ ] Notifications, toasts, modal patterns
- [ ] Error, loading, empty, and success states
- [ ] Environment variables for frontend/backend
- [ ] CORS, cookies, credentials and deployment origins
- [ ] Responsive design and accessibility
- [ ] Integration and end-to-end testing

**Project:** Complete role-based management application.

## Phase 12 — Quality, Testing and Maintainable Code

- [ ] Unit, integration, component and end-to-end testing
- [ ] Jest/Vitest, Supertest, React Testing Library, Playwright basics
- [ ] Test data, mocks, fixtures and coverage
- [ ] Linting, formatting, code review
- [ ] SOLID and separation of concerns basics
- [ ] MVC, service layer, repository patterns and trade-offs
- [ ] Logging, monitoring, error tracking
- [ ] Performance: frontend bundle, lazy loading, caching, DB indexes
- [ ] Accessibility checks and cross-browser testing
- [ ] Debugging production issues

## Phase 13 — Deployment and Production Operations

- [ ] GitHub workflow and environment separation
- [ ] Deploy React frontend (e.g. Vercel/Netlify)
- [ ] Deploy Node/Express backend
- [ ] MongoDB Atlas network access and database users
- [ ] Production environment variables and secrets
- [ ] Build/start commands, ports, health checks
- [ ] Domain, DNS, HTTPS and CORS configuration
- [ ] Logs, monitoring, uptime and backups
- [ ] CI/CD basics with GitHub Actions
- [ ] Rollbacks, migrations and release checklist

**Project:** Deploy a complete MERN app with a custom domain and production configuration.

## Phase 14 — Job Readiness

- [ ] JavaScript fundamentals and output-based questions
- [ ] HTML/CSS/accessibility/responsive-design interview questions
- [ ] React concepts, hooks, rendering and scenario questions
- [ ] Node, Express, REST and middleware questions
- [ ] MongoDB queries, schema design and aggregation questions
- [ ] Authentication, security and debugging scenarios
- [ ] DSA practice: arrays, strings, hash maps, stacks, queues, recursion
- [ ] Explain every portfolio project: problem, architecture, decisions, trade-offs
- [ ] Build a clean GitHub profile with pinned, documented projects
- [ ] Resume with measurable project outcomes
- [ ] LinkedIn and job portal profile
- [ ] Portfolio website and live demos
- [ ] Practice self-introduction and project walkthrough
- [ ] HR, behavioral and technical mock interviews
- [ ] Apply consistently, track applications, improve from feedback

**Final portfolio target:**
1. Responsive frontend project with polished UX.
2. Backend REST API with tests and documentation.
3. Full MERN capstone with authentication, roles, CRUD, search, pagination, uploads and deployment.
4. Clear README, architecture diagram, screenshots, live links and setup instructions for every major project.

---

## Final Capstone — Job-Ready MERN Application

Build one substantial real-world application only after the relevant phases are studied. It must include:
- React + Vite responsive frontend with reusable components and accessible forms.
- Node.js + Express modular backend with clean routes/controllers/services.
- MongoDB + Mongoose schemas, references, indexes and aggregation where appropriate.
- Secure authentication, password hashing, cookies/token strategy and role/ownership authorization.
- Full CRUD, validation, search, filtering, sorting and pagination.
- File/image upload, email workflow and notifications where relevant.
- Error handling, logging, security middleware and environment configuration.
- Unit/integration tests, API documentation and Postman collection.
- Deployment, production environment variables, custom domain if available.
- Strong README, screenshots, architecture diagram and live demo.

## Completion standard

A phase is complete only when:
- [ ] All listed topics have been taught and understood.
- [ ] Notes are committed in the subject folder.
- [ ] Interview QA has been answered without blindly memorizing.
- [ ] Exercises are solved and reviewed.
- [ ] Phase project is built, tested and documented.
- [ ] Completed topics are recorded in [ROADMAP-COMPLETED.md](./ROADMAP-COMPLETED.md).

> This roadmap is intentionally comprehensive. We will progress one lesson at a time; the checklist is a syllabus, not a claim that every topic can be mastered in a fixed number of days.
