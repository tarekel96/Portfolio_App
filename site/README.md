# tarekelhajjaoui.io

Personal portfolio. React + TypeScript + Material UI, built with Vite, deployed
to Netlify.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
npm run lint
```

## The one thing to know

The profile, technical skills, experience, and project copy live in
[`src/content/`](src/content/).

| I want to change… | Edit |
| --- | --- |
| Name, headline, bio, links, resume, photo | [`src/content/profile.ts`](src/content/profile.ts) |
| Technical skills | [`src/content/profile.ts`](src/content/profile.ts) (`expertise`) |
| Jobs, education, and research | [`src/content/experience.ts`](src/content/experience.ts) |
| Case studies (the `/work/:id` pages) | [`src/content/caseStudies.ts`](src/content/caseStudies.ts) |
| Public project catalog (`/portfolio`) | [`src/content/projects.ts`](src/content/projects.ts) |
| Site URL, route descriptions, nav sections | [`src/content/index.ts`](src/content/index.ts) |
| Static previews and person structured data | [`index.html`](index.html) |
| Colors, fonts, spacing, component defaults | [`src/theme.ts`](src/theme.ts) |

Every content file is typed against [`src/content/types.ts`](src/content/types.ts),
so `npm run build` fails if a required field is missing or misspelled. That is
the safety net — if it builds, the content is structurally valid.

### Adding a case study

Append an object to `caseStudies` in `src/content/caseStudies.ts`. Everything
else is automatic:

- the card on the home page,
- the `/work/{id}` route and page,
- the "next case study" link at the bottom of the previous one,
- the entry in `sitemap.xml`.

Keep professional case studies focused on shareable engineering responsibilities
and qualitative outcomes. Use `link` for publicly accessible code.

### Adding a public project

Add a title, description, stack, and public repository URL to the relevant group
in `src/content/projects.ts`. Add `demo` when a live demo is available. The order
of the groups and projects in that file controls the order on `/portfolio`.

### The resume and the photo

`photoUrl` in `profile.ts` points at the portrait in `public/assets/`.

`resumeUrl` is `null` — there is deliberately no public resume download, so no
PDF is committed and no resume button renders anywhere. To offer one later, drop
the PDF in `public/` and set `resumeUrl` to its path; the header, hero, contact,
and mobile-drawer buttons all appear on their own. Setting either field back to
`null` removes the corresponding UI just as cleanly.

## Structure

```
src/
  content/      All copy and data. Start here.
  theme.ts      Design tokens: palette, type scale, component defaults.
  components/   Shell and shared pieces (Header, Footer, Section, Seo, …).
  sections/     Home page sections, one file each.
  pages/        Routes: Home, PortfolioPage, CaseStudyPage, NotFound.
```

`vite.config.ts` generates `dist/sitemap.xml` from the portfolio and case study
routes at build time. The legacy `/about` and `/resume` paths open the About and
Experience sections on the homepage.

## Conventions

- Layout uses MUI's `sx` prop and CSS Grid. There are no CSS files and no
  styled-components.
- Spacing comes from the theme scale; the `Section` component owns vertical
  rhythm so sections stay consistent.
- Light and dark are both first-class. Anything added to `theme.ts` needs a
  value in both `tokens.light` and `tokens.dark`.
- Motion is minimal, and the reduced-motion preference is honoured globally in
  `theme.ts`.

## Deployment

Netlify builds from [`netlify.toml`](netlify.toml): base `site`, publish
`site/dist`. The SPA redirect there is what makes `/work/:id` resolve on a hard
refresh — don't remove it.
