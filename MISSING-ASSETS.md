# Missing material

Things the site would benefit from, but which were left out because they didn't exist, couldn't be verified, or are
private. Nothing on this list appears on the public site as a placeholder.

## To review now

- [ ] **Hidden for now:** BusRoute and Primes plus palindromes are set to `draft: true`. Delete that line in each file's front matter to bring them back. The About bio no longer mentions them, so restore those two sentences too if you want them there.

- [ ] **Read the parts written in your voice** and change anything you disagree with:
  - `projects/busroute.mdx`, "Limitations": the asymmetric 2-opt comparison, the last stop never moving, unreachable
    students silently left off the sheet, and capacity not being used in routing. All come from reading the
    `ArrangeRoutes` code in your documentation.
  - `projects/youngs-modulus-cantilever.mdx`, "What to be careful about": the large-deflection (elastica) check, which
    says a ruler with E = 206 GPa should have sagged about 12 cm at 350 g, not 15.9 cm, and should have curved. Also,
    privately: the best-fit gradient 0.4257 lies outside your own max/min gradient range (0.4300 to 0.4433), so the
    max/min lines in that analysis are probably mislabelled or miscomputed.
  - `projects/variable-mass-atwood.mdx`, "What failed" and "How I would redesign it" (the effect-size estimate, curves
    furthest apart at the start, and the listing in your report using example values with pulley friction and inertia
    switched on).
  - `projects/lower-rocket-coupling.mdx`: check that the club is happy with the CAD diagram, the bending plot and the
    calculation-sheet findings being public. I kept teammates unnamed.
- [ ] **Rössler page** (`research/rossler-chaos.mdx`): the section "Perturbing the parameters" says the parameter
  fits (0.133, 0.167, 0.232) follow the early transient, and that the c > b > a ranking doesn't hold. That reading
  comes from your own plots; check you agree.
- [ ] **FRC page**: add your specific contributions (mechanisms you designed, the season, what changed because of it)
  and any photos of your own team's robot that you can share. The current photo is a licensed photo of another event.

## Content that exists but couldn't be published

| Item | Why it's missing | Where it would go |
| --- | --- | --- |
| Résumé PDF | The existing CV contains a personal phone number and other private details. Make a public version without them. | `public/` + `resume` in `src/data/site.ts` |
| LinkedIn URL | Not found anywhere in the source material. | `linkedin` in `src/data/site.ts` |
| Portrait photo | The only photo available was passport-style. | `showPhoto` in `src/data/site.ts` |
| Primes manuscript PDF and code | The LaTeX source was available, but no public PDF or repository link. | `links` in `research/primes-plus-palindromes.mdx` |
| BusRoute public repository | The repository isn't public, and the code in your documentation contains a hard-coded Google Maps API key. Rotate or restrict that key before ever publishing the code. | `links` in `projects/busroute.mdx` |
| Atwood analysis code | Lost, as the page says; the report has the calibration and smoothed data but only a generic listing. | — |
| Enerjisa internship details | Only the title and dates are known. What did you build? | `src/content/work/enerjisa.md` |
| Awards (MIT EWB, Harvard Physics and Math Bowls) | Listed on the old site without details; left out until confirmed with year and result. | Work page, or a new section |

## Drafts already in the repository (not public)

Run `npm run dev:drafts` to see them. Each needs real content before you set `draft: false`.

- `projects/adaptive-robot-dynamics.mdx`: publish only what you implemented and tested yourself.
- `projects/neural-network-from-scratch.mdx`, `stockpath-lab.mdx`, `forest-fire-simulator.mdx`,
  `ellipse-perimeter.mdx`: descriptions taken from the CV or the old site. Add figures, method and code links, and
  confirm any numbers.

## Infrastructure

- **www.aidanerguner.com** has no DNS record, so it doesn't resolve. To make it redirect to the root domain:
  Cloudflare → aidanerguner.com → DNS → add a proxied `CNAME www → aidanerguner.com`, then add a Redirect Rule
  (`www.aidanerguner.com/*` → `https://aidanerguner.com/${1}`, 301). Left alone because it changes DNS.
- **Notes**: the section is hidden until you publish the first note (see README).
