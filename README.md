# aidanerguner.com

The source for Aidan Erguner's engineering notebook site, built with [Astro](https://astro.build) as a fully static
site and served by a Cloudflare Worker with static assets.

## Requirements

- Node **24** (Astro 7 needs ≥ 22.23.4). `.nvmrc` and `.node-version` pin it, so `nvm use` is enough.
- npm

```bash
nvm use
npm install
npm run dev          # http://localhost:4321
npm run dev:drafts   # the same, with draft entries shown
npm run build        # static output in dist/
npm run preview      # serve dist/ locally
npm run check        # type-check .astro, .ts and content
```

## Deploying

Cloudflare **Workers Builds** is connected to this GitHub repository (Worker name `portfolio`):

- A push to `main` builds with `npm run build` and deploys with `npx wrangler deploy` to **aidanerguner.com**.
- A push to any other branch uploads a preview version and comments a `*.workers.dev` preview URL on the commit.

`wrangler.jsonc` sets the Worker name, compatibility date and how static assets are served (`dist/`, the custom
`404.html`, trailing-slash handling). `public/_headers` sets long-lived caching for hashed files in `/_astro/`.

To deploy by hand instead: `npx wrangler login`, then `npm run build && npx wrangler deploy`.

To roll back: Cloudflare dashboard → Workers & Pages → `portfolio` → Deployments → pick an earlier version →
**Rollback**. The site from before the redesign is also preserved as the git tag `legacy-astro-2026-09`.

## Where things live

```
src/
  content/              all writing, one file per entry (this is the only folder you normally edit)
    projects/           project case studies (.mdx)
    research/           research entries (.mdx)
    work/               experience and education (.md)
    notes/              short notes (.mdx); the Notes page appears only once one is published
  content.config.ts     the fields each kind of entry accepts
  data/site.ts          name, email, GitHub, LinkedIn, résumé, navigation
  assets/               images that go through Astro's optimiser (put project photos here)
  components/           page parts; sketches/ holds the build-time r(n) plot (computed data, not a drawing)
  layouts/              Base (every page) and CaseStudy (projects, research, notes)
  lib/                  small helpers: IK solver, primes, 2-opt, sounds, formatting
  pages/                one file per route
  styles/               global.css (tokens and base), prose.css (long-form text)
public/                 copied as-is: favicon, og.png, _headers
scripts/og.html         source of public/og.png (`npm run og` regenerates it with Chrome)
```

## Adding or editing a project

1. Create `src/content/projects/<slug>.mdx`. The slug becomes the URL: `/projects/<slug>/`.
2. Fill in the front matter (copy from an existing project). The important fields:

   | Field | Meaning |
   | --- | --- |
   | `title`, `summary` | Shown everywhere; the summary is one or two sentences. |
   | `description` | Longer text for the project list and search engines. |
   | `date` | Used for ordering, e.g. `2025-10-01`. |
   | `period`, `duration`, `team`, `contribution`, `tools` | The metadata row on the case study. |
   | `status` | `Completed`, `Ongoing`, `In progress` or `Archived`. |
   | `result` | Optional one-line outcome. Only real, documented results. |
   | `tags` | Pills on the project row. |
   | `thumbnail` | Path to an image in `src/assets/…`, e.g. `../../assets/projects/x/cover.jpg`. |
   | `sketch` | Only `rn`: the build-time r(n) plot for the primes entry. Everything else uses a real image. |
   | `thumbnailAlt`, `thumbnailKind` | Alt text, and `photo` / `cad` / `plot` / `screenshot` / `illustration`. Photos fill the frame; plots, CAD and screenshots are shown whole. |
   | `links` | `[{ label: Code, href: https://… }]`. Only real, public links. |
   | `featured`, `order` | Featured entries appear on the homepage, lowest `order` first (three are shown). |
   | `draft` | `true` hides it from the public site. |

3. Write the body in Markdown. Use `##` headings: they are numbered automatically and listed in the side table of
   contents. A suggested structure for an engineering case study: problem, constraints, approach, model, implementation,
   testing, results, limitations, what I would change.

### Components available in MDX (no import needed)

```mdx
<Figure src={photo} alt="…" kind="photo" caption="What the reader should notice." source="Where it came from" />
<Equation n="1" tex="E = mc^2" />          {/* numbered display equation */}
<Note>A handwritten margin note.</Note>
<TechnicalCaption label="Table 1.">…</TechnicalCaption>
<ProjectGallery images={[{ src: a, alt: '…' }, { src: b, alt: '…' }]} />
```

Images from other people need a licence that allows reuse (e.g. Wikimedia Commons, CC BY or CC BY-SA) and a
credit with links in the caption, as on the FRC page. Note in the caption if you edited the image.

Import images at the top of the file: `import photo from '../../assets/projects/x/photo.jpg';`. Figures number
themselves (Fig. 1, Fig. 2…). Inline maths is `$…$` and display maths is `$$…$$` (KaTeX). Fenced code blocks are
highlighted.

## Research entries

`src/content/research/<slug>.mdx` works like a project, with `abstract`, `authors`, `area` and a `status` of
`Working paper`, `Independent investigation`, `Computational study`, `In progress`, `Archived`, `Preprint` or
`Published`. Use the label that is literally true. If the full write-up already lives on a project page, set
`project: <project-slug>` and leave the body empty: the research list will link to the project instead.

## Work and education

One `.md` file per role in `src/content/work/`: `org`, `role`, optional `roles` (a progression, shown with arrows),
`start`, `end`, `location`, `kind` (`experience` or `education`), `summary`, `related` links, and `order` within its
group. Bullet points go in the body.

## Notes

Copy `src/content/notes/_template.mdx`, rename it, write it and set `draft: false`. As soon as one note is published,
"Notes" appears in the navigation and the `/notes/` page (a list view and a sketchbook view) is generated. Until then
the section does not exist publicly.

## Personal details, résumé and links

Edit `src/data/site.ts`:

- `linkedin`: set the URL to show a LinkedIn link in the footer and on About.
- `resume`: put a PDF in `public/` (for example `public/Aidan-Erguner-Resume.pdf`) and set `resume` to
  `/Aidan-Erguner-Resume.pdf`. **Check it first**: no phone number, address, ID numbers or other private details.
- `showPhoto`: reserved for a portrait; no photo is published at the moment.

## Drafts

Set `draft: true` on any entry to keep it off the public site, out of the RSS feed and out of the sitemap.
`npm run dev:drafts` (or `SHOW_DRAFTS=1 npm run build`) shows drafts locally with a "draft" badge.
Several unfinished entries are already in the repository as drafts; see `MISSING-ASSETS.md`.

## Accuracy rules for this site

Everything published here should be something Aidan actually did, stated at the strength the evidence supports.
No invented results, metrics, awards or roles; team results are attributed to the team; computational evidence is not
called a proof; archived or exploratory work is labelled that way. When unsure, leave it out or keep it as a draft.

## Design

Warm paper background, IBM Plex Mono for headings and navigation, IBM Plex Sans for reading, Caveat for handwritten
captions. Colours are CSS variables at the top of `src/styles/global.css`. Motion is limited to short transitions and
respects `prefers-reduced-motion`. Interface sounds are synthesised in the browser, off by default, and remembered per
visitor.
