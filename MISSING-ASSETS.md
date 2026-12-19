# Missing material

Things the site would benefit from, but which were left out because they didn't exist, couldn't be verified, or are
private. Nothing on this list appears on the public site as a placeholder.

## To review now

- [ ] **Read the retrospective sections written in your voice** and change anything you disagree with:
  - `projects/variable-mass-atwood.mdx`, sections "What failed" and "How I would redesign it" (the effect-size
    estimate, the observation that the model curves are furthest apart at t ≈ 0.1 s, the position-equation slip in the
    slides, and that the code used SciPy's adaptive RK45 rather than a fixed-step RK4).
  - `projects/busroute.mdx`, section "Limitations" (assignment by list order, the symmetric 2-opt formula on an
    asymmetric matrix, the single Distance Matrix request, no departure time). These come from reading
    `RoutingService.java` in the Java version.
- [ ] **FRC page**: the team results table comes from your CV. Add your specific contributions (mechanisms you
  designed, the season, what changed because of it) and any CAD renders or photos you have permission to share.

## Content that exists but couldn't be published

| Item | Why it's missing | Where it would go |
| --- | --- | --- |
| Résumé PDF | The existing CV contains a personal phone number and other private details. Make a public version without them. | `public/` + `resume` in `src/data/site.ts` |
| LinkedIn URL | Not found anywhere in the source material. | `linkedin` in `src/data/site.ts` |
| Portrait photo | The only photo available was passport-style. | `showPhoto` in `src/data/site.ts` |
| Primes manuscript PDF and code | The LaTeX source was available, but no public PDF or repository link. | `links` in `research/primes-plus-palindromes.mdx` |
| BusRoute screenshots and public repository | None available; the repository isn't public. | `src/assets/projects/busroute/`, `links` |
| Atwood raw data and code | Lost, as the page says. If you find them, the analysis can be re-run and the page updated. | — |
| Enerjisa internship details | Only the title and dates are known. What did you build? | `src/content/work/enerjisa.md` |
| Awards (MIT EWB, Harvard Physics and Math Bowls) | Listed on the old site without details; left out until confirmed with year and result. | Work page, or a new section |

## Drafts already in the repository (not public)

Run `npm run dev:drafts` to see them. Each needs real content before you set `draft: false`.

- `projects/adaptive-robot-dynamics.mdx`: publish only what you implemented and tested yourself.
- `projects/wpi-high-power-rocketry.mdx`: your documented contributions only; no flight claims until a flight is
  documented.
- `projects/neural-network-from-scratch.mdx`, `stockpath-lab.mdx`, `forest-fire-simulator.mdx`,
  `ellipse-perimeter.mdx`, `airsoft-trajectory.mdx`, `youngs-modulus-cantilever.mdx`: descriptions taken from the
  CV or the old site. Add figures, method and code links, and confirm any numbers.

## Infrastructure

- **www.aidanerguner.com** has no DNS record, so it doesn't resolve. To make it redirect to the root domain:
  Cloudflare → aidanerguner.com → DNS → add a proxied `CNAME www → aidanerguner.com`, then add a Redirect Rule
  (`www.aidanerguner.com/*` → `https://aidanerguner.com/${1}`, 301). Left alone because it changes DNS.
- **Notes**: the section is hidden until you publish the first note (see README).
