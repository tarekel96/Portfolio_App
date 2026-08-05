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

**All site copy is data in [`src/content/`](src/content/).** Components read
from it and never hardcode text. To change what the site says, edit a content
file — you should not need to open a component.

| I want to change… | Edit |
| --- | --- |
| Name, headline, bio, links, resume, photo | [`src/content/profile.ts`](src/content/profile.ts) |
| The six capability cards under About | [`src/content/profile.ts`](src/content/profile.ts) (`capabilities`) |
| Jobs, dates, bullet points | [`src/content/experience.ts`](src/content/experience.ts) |
| Case studies (the `/work/:id` pages) | [`src/content/caseStudies.ts`](src/content/caseStudies.ts) |
| Skills and education | [`src/content/skills.ts`](src/content/skills.ts) |
| Site URL, SEO description, nav sections | [`src/content/index.ts`](src/content/index.ts) |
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

Set `confidential: true` on professional work — it renders the notice explaining
that the description is deliberately high level. Only set `link` when public code
genuinely exists.

To link a case study from a job, add its `id` to that role's `caseStudyIds` in
`experience.ts`.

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
  pages/        Routes: Home, CaseStudyPage, NotFound.
```

`vite.config.ts` imports the content model to generate `dist/sitemap.xml` at
build time, so the sitemap can never drift from the case studies.

## Conventions

- Layout uses MUI's `sx` prop and CSS Grid. There are no CSS files and no
  styled-components.
- Spacing comes from the theme scale; the `Section` component owns vertical
  rhythm so sections stay consistent.
- Light and dark are both first-class. Anything added to `theme.ts` needs a
  value in both `tokens.light` and `tokens.dark`.
- Motion is minimal, and the reduced-motion preference is honoured globally in
  `theme.ts`.

## Content accuracy

`experience.ts`, `caseStudies.ts`, and `skills.ts` contain `TODO(tarek)` comments
marking claims that need confirmation before publication — a performance metric,
a job title, and the framing of TypeScript/MUI experience. Resolve the comment
when you confirm the fact; don't add unverified numbers.

Professional case studies are written to respect employer confidentiality: no
internal service names, storage locations, proprietary schemas, raw business
rules, or production architecture detail. Keep it that way when editing.

## Deployment

Netlify builds from [`netlify.toml`](netlify.toml): base `site`, publish
`site/dist`. The SPA redirect there is what makes `/work/:id` resolve on a hard
refresh — don't remove it.
