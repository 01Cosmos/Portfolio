# Asmae Alaoui — Portfolio

**Live site: [portfolio-asmae-alaoui-dev.vercel.app](https://portfolio-asmae-alaoui-dev.vercel.app/)**

A dark, interactive portfolio for a software engineer working in C/C++ systems and full-stack web, built with **React 19, TypeScript, Tailwind CSS v4, Motion and Lucide**, bundled with Vite.

## Concept

The site behaves like a running system:

- **Hero**: oversized editorial name over a live constellation of network nodes (a nod to the `01Cosmos` handle). A working mini **shell** that visitors can type in (`help`, `whoami`, `projects`, `skills`, `cd work`, `./philosophers`, `sudo hire-asmae`…), with Tab completion and ↑/↓ history.
- **About**: an editorial statement, the non-linear path (Physics → Economics → Computer Development → 1337), and four principles.
- **Skills**: tabbed categories. Point at a skill to light up the projects that use it.
- **Work**: seven stacked case-study cards, each with its own animated diagram (a microservices web stack, IRC packets, shell pipes, dining philosophers, a C++ class tree, a Docker network) instead of stock photos. "Read case study" opens a full modal.
- **Journey**: a scroll-drawn timeline of education and experience, plus achievements.
- **Contact**: copy-to-clipboard email, social links and a validated form.

**Visual identity:** graphite `#09090b`, bone ink `#ededf0`, one electric-lime accent `#c6ff3d`. Space Grotesk for display, Inter for text, JetBrains Mono for code. All three are self-hosted with `@fontsource`, so there are no third-party font requests.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs static files to dist/
npm run preview
```

The live version is deployed on Vercel at https://portfolio-asmae-alaoui-dev.vercel.app/.

You can also deploy `dist/` to any static host: Vercel, Netlify, GitHub Pages or Cloudflare Pages. `base: "./"` in `vite.config.ts` makes it work from a sub-path, such as GitHub Pages at `01cosmos.github.io/portfolio`.

## Editing content

**Everything is in `src/data/profile.ts`.** The components are fully data-driven.

| What | Where |
|---|---|
| Name, intro, email, links, phone visibility | `profile` |
| Skills (with the projects each one is used in) | `skillGroups` |
| Projects: description, role, features, **repo URL**, optional `demo` | `projects` |
| Education / experience timeline | `timeline` |
| Achievements | `achievements` |

### Placeholders to fill in

Items with `placeholder: true` show a dashed outline and a small "placeholder" tag. Replace them or delete them:

- **Internship / job** and **certification** entries in the timeline.
- **Hackathon, technical challenge, certification and open-source** cards in achievements.
- **Project repo links** all point to `github.com/01Cosmos`. Swap in each repository's exact URL, and add `demo: "https://…"` wherever a live version exists.
- **Role** on each project says "Developer · 1337 curriculum". Add the team size if you worked in pairs or teams (e.g. "Developer · team of 2").

Other notes:

- The phone number is stored but hidden (`showPhone: false`).
- The project diagrams are illustrative. The ft_transcendence diagram uses generic service names ("service A/B/C"). Rename them to the real services in `visuals/ProjectVisuals.tsx`.
- The old Database Project and its diagram (`visual: "database"`) are still in the code but unused, so you can bring them back by adding the project again.

### Making the contact form deliver messages

By default the form opens the visitor's mail app with the message pre-filled. To receive messages directly, create a free form at Formspree or Web3Forms and put its endpoint in `FORM_ENDPOINT` at the top of `src/components/Contact.tsx`.

## Structure

```
src/
  data/profile.ts            ← all content
  components/
    Nav.tsx                  floating glass nav, active-section pill, scroll progress, mobile menu
    Hero.tsx                 name reveal, CTAs, socials
    Constellation.tsx        canvas node network (pauses off-screen)
    Terminal.tsx             interactive shell
    About.tsx · Skills.tsx · Projects.tsx · Journey.tsx · Contact.tsx · Footer.tsx
    Cursor.tsx               trailing cursor ring (fine pointers only)
    visuals/ProjectVisuals.tsx  six animated SVG diagrams
    ui.tsx                   Reveal, SplitText, SectionHeading, MagneticLink, Chip, brand icons
```

## Accessibility & performance

- Semantic landmarks, a skip link, labelled controls, a focus-trapped modal that closes on Esc, a tablist for skills, and visible focus rings.
- `prefers-reduced-motion` is honoured everywhere: Motion's `reducedMotion="user"`, a static constellation and still diagrams.
- The canvas pauses when off-screen, and the custom cursor is only enabled on mouse or trackpad devices.
- SEO: meta description, Open Graph tags and JSON-LD `Person` schema in `index.html`.
