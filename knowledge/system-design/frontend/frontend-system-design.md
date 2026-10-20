# Frontend System Design: Study Notes

> **Source:** [
Frontend System Design Explained w/ Senior Engineer (Microfrontends, Monorepo, MCP UI, Reactjs)](https://www.youtube.com/watch?v=KuClyhvSzXk) by <Channel name>
> **Watched:** 2026-10-09
> **Tags:** system-design, frontend, micro-frontends, performance, ai-coding

*Notes from a video on the frontend system design concepts every frontend engineer should know, with an AI/agentic-coding lens.*

## Big Picture

- AI is getting good at writing frontend code, so staying competitive means leveling up **system design and architecture**.
- Most system design content is backend-focused; this video covers the frontend side.
- **Key principle:** coding agents drive implementation time toward zero but *increase verification time*. A good AI-era architecture:
  - minimizes verification time,
  - minimizes architectural drift,
  - maximizes velocity.
- The goal is no longer "implement fast" but "build a system that is extremely easy to verify."

**Topics covered:** micro frontends, microservices, API gateway, BFF, load balancing, containers, CDN, design systems, design-to-code MCP, CSS architecture, monorepos, MCP UI, Core Web Vitals, code splitting, rendering strategies, real-time data fetching.

---

## 1. Micro Frontends (and Microservices)

### The problem
- Apps start as monoliths (client and server). As the product grows, many people work in one codebase and the team balloons.
- Example from the talk: a 40-person team whose daily standup took 1.5 hours.
- Amazon's "two-pizza team" (5-9 people). With AI, this shrinks toward a "one-pizza team" because fewer people can do the same work.

### Conway's Law
- A system's architecture mirrors the organization's structure. To get small independent teams, split the system into small independent **vertical slices**.

### Microservices (backend)
- Independent small backends, each with its own API, codebase and deployment.
- Typical blueprint: **API → business logic → persistence layer → database** (SQL or NoSQL).
- Teams communicate only via APIs. Big companies run hundreds to thousands (the speaker's former employer had ~1,000; his team owned 13).

### Micro frontends (frontend)
- Even with microservices, a frontend monolith still means: too many people pushing to one client, risk of one mistake (e.g. a global CSS change) breaking everyone, and high coordination overhead.
- Solution: split the frontend into **independent, separately deployable apps** composed together.
- **Shell (container) app** handles global concerns: routing, language, global state (e.g. is the user logged in), and loads the other micro frontends, passing global state in.
- Example split (Amazon-style): header, product page, cart/payment as separate micro frontends (in reality even more granular).

### Vertical slices
- Micro frontend + one or more microservices in the same domain = a **vertical slice**, owned end-to-end by one team.
- Benefits: independent releases, releases aren't a bottleneck for other teams, teams integrate through APIs.

### Team structure and career implications
- **Feature teams:** full-stack, own a vertical slice, work with coding agents.
- **Platform team:** owns shared infrastructure (servers, frontend tooling, design system).
- Frontend engineers are polarizing into two paths:
  1. **Full-stack / vertically integrated engineer** in a feature team ("a team of one" working with a coding agent across the stack).
  2. **Frontend specialist in the platform/infra team**: building the shell, design system, CSS, building blocks.

### AI angle
- Smaller blast radius for production bugs, smaller localized PRs, less context for the AI, lower risk, **shorter verification time**.
- Microfrontends + microservices are a good fit when many people ship a lot quickly with AI.

---

## 2. API Gateway

- **Problem:** every request needs "edge functions": caching, HTTPS, authentication, content negotiation, rate limiting. Implementing these per microservice (and per client) is repetitive overhead.
- **Solution:** a single entry point (API gateway) in front of the backend services.
  - Client implements edge concerns once (HTTPS handshake, caching, rate limiting).
  - Gateway forwards requests to services, which focus only on their own logic.
- **Security:** services live in a **virtual private cloud**; the only way in is through the gateway.
- **Performance:** client ↔ gateway uses HTTPS; gateway ↔ services can use plain HTTP inside the closed network, saving extra handshake round trips.
- Rule of thumb: once you have a couple of microservices in production, add an API gateway (security, performance, less frontend complexity).

---

## 3. Backend for Frontend (BFF)

### The problem
- The client calls many microservices directly, each with a different API, requiring many fetches and different SDKs/clients.
- Frontend teams depend on backend teams' backlogs and priorities for even tiny API changes, which is very slow.

### The solution
- Add a **backend for frontend**: a backend owned by the frontend/client team that takes client requests and forwards/aggregates calls to microservices.
- The frontend team acts full-stack: owns the client **and** the BFF; backend teams build pure backend services in isolation.

### Per-client BFFs
- Each client (desktop, mobile) gets its own dedicated BFF exposing a tailored API over the same services.
- Avoids **overfetching** (mobile getting data it doesn't need) and **underfetching** (desktop making many requests). A single shared API ends up bloated or unsatisfying for one client.
- The API gateway routes desktop traffic to the desktop BFF and mobile traffic to the mobile BFF.

### What you should know
- At a high level: how to extend a microservice, build a BFF, API design, and a bit of **GraphQL** (a great fit for BFFs).
- Expected of frontend engineers at bigger companies (which tend to offer the best conditions).

---

## 4. Load Balancing

- A single well-optimized Node.js server handles roughly **2,000-10,000 concurrent requests**; beyond that you need to scale.
- **Load balancing:** run identical server instances behind an **application load balancer** that splits traffic among them.
- Many strategies and criteria exist; frontend engineers don't need to go deep.
- Know the concept; ideally be able to set up a small one locally with **Nginx + Docker Compose**.
- Cloud providers (AWS, Google Cloud) provision load balancers in seconds, so manual setup is rare.

---

## 5. Containers (Docker and Kubernetes)

- **Problem:** deploying many microservices and micro frontends with different tech stacks (Python, Node, Vue, Next.js) is a headache.
- **Docker:** package an app as an **image** using a **Dockerfile** (a recipe). The image contains app code + runtime (e.g. Node) + OS (usually Linux).
  - Any host running Docker can run the image with no worrying about versions or dependencies.
- **Container orchestration** (Kubernetes, or ECS on AWS) runs the containers: load balancing, multiple parallel instances, quickly replacing failed containers.
- **Frontend relevance:** you don't need to be a DevOps engineer, but job descriptions mention Kubernetes/ECS/containers. Understand at a high level where they fit in the architecture.

---

## 6. CDN (Content Delivery Network)

- **Problem:** a user far from the origin server (e.g. US user, Europe server) pays a latency cost (~200-250 ms per request round trip) bounded by the speed of light.
- **Solution:** a CDN is a network of **edge locations** worldwide. Static assets (JS, CSS, HTML) are pushed there, and users are served from the closest one.
- A CDN is a **distributed cache**:
  - **Cache hit:** asset served from the CDN.
  - **Cache invalidation:** when the server pushes a new version.
  - **Cache busting:** the bundler technique (e.g. hashed filenames) ensuring users get the latest version.
- Modern CDNs also **compress assets and manage caching policy**.
- Takeaway: a CDN is the fastest, most cost-effective way to improve web performance.

---

## 7. Design Systems

### The problem
- Independent feature teams cause **visual divergence** (e.g. buttons look different on product vs. payment pages), making it obvious they are separate frontends, plus lots of duplicated code.

### The solution
1. **Design tokens:** primary color, borders, font families, etc. Modern approach: **CSS custom properties** (variables) defined globally, probably in the shell, and fed to all micro frontends.
2. **Reusable components:** inputs, buttons, etc., shipped as a UI package that feature teams consume.

- Benefits: consistent UI, no repeated code (**DRY** at the architecture level), centralized **accessibility** and unit testing.

### AI angle
- A solid design system is the difference between consistent, reliable agent output and inconsistent styles and rework.
- Speaker's tip: on a new project, first **extract a design system from the design**, then feed it to the coding agent across sessions. Without it the agent makes things up and the UI looks "vibe coded."

---

## 8. Design-to-Code MCP

- **MCP (Model Context Protocol)** servers let coding agents connect to tools.
- Example: designers build the design system in **Figma**; use the **Figma MCP server** with a coding agent to quickly assemble features in vertical slices.
- This workflow is where most companies are heading. Know what an MCP server is, plug one into your design tool, and maybe build the connection yourself.
- Agents mentioned: **Claude Code** (most used in enterprise) and **Codex**.

---

## 9. CSS Architecture and Atomic CSS

- Take design tokens further with **atomic CSS**: create single-purpose utility classes from tokens (e.g. a `.border` class that applies the defined border).
- **Tailwind CSS** is an implementation of the atomic CSS architecture style.
- There are three other CSS architecture styles (not covered).

---

## 10. Monorepo

- **Problem with many repos** (shell, payments, inventory, etc.): different code styles, dependencies, linting configs, TypeScript usage, quality standards, causing **architectural/code-style drift**. Developers changing teams must relearn everything.
- **Solution:** one repository containing all applications, with shared tooling (e.g. `npm run build` builds every app).
- **AI angle:** a monorepo gives coding agents context across service boundaries. Example: extract a reusable component from a micro frontend into the design system in a **single agent session**. With separate repos, you must juggle multiple repositories and everything is harder.
- **Micro frontends + microservices + monorepo** is described as the most efficient setup for working with AI.

---

## 11. MCP UI

- Combines a traditional website with an **LLM-powered app**: the LLM can respond with **UI components** (e.g. venue cards, maps, input forms), not just text.
- Example: a chat interface for finding event venues rendered venue cards and a map mid-conversation.
- **How it works (high level):**
  - The model harness provides context, including registries of tools and MCP servers.
  - The user prompts; the LLM replies with text **plus an instruction to render a specific component/resource**.
  - The frontend parses the response and renders the component, following the declared resource definition.
- Speaker's view: UI is still valuable and frontend developers are still needed; the future is hybrid LLM + traditional web apps. Knowing this pattern helps you stand out.

---

## 12. Core Web Vitals (Performance)

Three metrics from Google covering loading, interactivity and visual stability:

| Metric | Measures | Dimension |
|---|---|---|
| **LCP** (Largest Contentful Paint) | Time from navigation until the largest element is rendered | Loading speed |
| **INP** (Interaction to Next Paint) | Time from a user interaction until the UI repaints | Interactivity |
| **CLS** (Cumulative Layout Shift) | How much the layout moves while loading | Visual stability |

- **LCP and CLS** relate to initial render; **INP** relates to re-renders (important for component frameworks).

### Critical rendering path
DOM → CSSOM → render tree → layout tree (positions, sizes) → paint operations (to GPU) → composite. In component frameworks add: fetch data → render.

### What hurts each metric
- **LCP:** lots of JavaScript, lots of CSS, heavy data fetching, slow server.
- **CLS:** content shifting as CSS arrives late, fonts load, or data comes in.
- **INP:** slow renders, or re-rendering too many components after state updates (reconciliation + DOM updates + repaint).
- Measure with tools such as **Lighthouse**.

---

## 13. Code Splitting and Lazy Loading

- A bundler normally outputs one big JS file, which hurts Core Web Vitals.
- **Code splitting:** ship only the JavaScript needed for a given page.
  - Easiest approach: **split by route** (e.g. the `/login` page gets only login components; a heavy dashboard with graphs isn't loaded elsewhere).
  - Done by bundlers like **Webpack** or **Vite** working with the router, dynamically loading chunks.
- **Lazy loading** (mental model) vs. **eager loading:** load things on demand (on scroll, on visiting a page, on click) instead of all at once.

---

## 14. Rendering Strategies

| Strategy | How it works | Pros / cons |
|---|---|---|
| **Client-side rendering (CSR / SPA)** | Download static file → fetch data → render in browser | White screen until render; slower; poor for SEO and performance |
| **Static pre-rendering (SSG)** | Pre-render HTML/CSS on the server at build time | Fast, little JS needed; only for mostly static sites |
| **Incremental static generation** | Regenerate only pages that changed (e.g. CMS triggers rebuild on new blog post) | Faster builds; clients re-download only changed parts; built into frameworks like **Next.js** |
| **Server-side rendering (SSR)** | Frontend server requests data from the backend, renders HTML on the server, sends a full page | No white screen, but page isn't interactive until **hydration** (JS builds the virtual DOM and attaches it to existing HTML); may need extra fetching afterward |

- **Caution on SSR:** most complex approach; only worth it when you need very high performance or SEO. Many companies adopt it unnecessarily: "building an F1 car to do the groceries." It brings harder bugs, complex tooling and often slower overall systems. **Prefer simple solutions** unless the use case demands it.

---

## 15. Real-Time Data Fetching

Three ways to get updates outside the plain request/response cycle:

1. **Polling**
   - Repeatedly call an endpoint until something changes (e.g. poll a transaction status until completed) with `setTimeout`.
   - Very simple, but hammers the server, doesn't scale well, and can cause race conditions.
2. **WebSockets**
   - Open a persistent **bidirectional** channel between browser and server.
   - Great for chat-style apps where both sides constantly send messages.
   - Heavy: lots of overhead, resource-intensive on the server, complex. Usually unnecessary.
3. **Server-Sent Events (SSE)**
   - **One-way** streaming from server to client over a single request.
   - Fits **LLM apps**: the client sends one query and the server streams back many tokens (asymmetric traffic).
   - This is what the OpenAI npm package and ChatGPT/Claude web apps use. You can verify it in the browser's **Network tab**: the response shows as an event stream of chunks.
   - Not WebSockets, not polling.

---

## Key Takeaways

1. **Architecture follows org structure** (Conway's Law): split the system into vertical slices owned by small teams.
2. **Micro frontends + microservices + BFF + API gateway** let teams ship independently and reduce coordination cost.
3. **Design systems, monorepos and MCP tooling** keep things consistent and give AI agents the context they need.
4. **Optimize for verification time**, not just implementation speed: smaller surface area per change means easier quality guarantees.
5. **Frontend engineers should know the full stack at a high level:** BFFs, GraphQL, Docker/Kubernetes, load balancing, CDNs, SSE.
6. **Performance is architecture:** Core Web Vitals, code splitting and the right rendering strategy. Keep it simple; avoid SSR unless needed.
7. **Hybrid LLM + UI (MCP UI) and SSE streaming** are the emerging patterns for AI-powered frontends.

---

## Quick Glossary

- **Conway's Law:** system design mirrors organizational structure.
- **Vertical slice:** a feature owned end to end (frontend + backend) by one team.
- **Shell / container app:** the micro frontend that hosts others and handles global concerns.
- **BFF:** backend tailored to one client, owned by the frontend team.
- **API gateway:** single entry point handling edge concerns for backend services.
- **Hydration:** attaching client-side JS (virtual DOM) to server-rendered HTML.
- **Cache busting:** changing asset filenames/hashes so users fetch new versions.
- **MCP:** Model Context Protocol, a standard for connecting AI agents to tools and data.
- **LCP / INP / CLS:** Core Web Vitals for loading, interactivity and visual stability.