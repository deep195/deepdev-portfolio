# Deepdev Vyas: product manager portfolio

Portfolio of a product manager working on operations and AI products. The page
runs in this order: client work, awards, more projects, career, skills, FAQ, contact. One case study runs as a
live console: settlement reconciliation at `/work/recon`.

Built with **Next.js 15** (App Router), **Tailwind CSS v4**, and **Motion**.

**Repo:** https://github.com/deep195/deepdev-portfolio

## Run it

Needs **Node 20 or newer** (built and tested on Node 24).

```bash
git clone https://github.com/deep195/deepdev-portfolio.git
cd deepdev-portfolio
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use
`npm.cmd install`, `npm.cmd run dev`, etc.

No environment variables, no API keys, no database. Everything is static.

## Where to edit things

| What | File |
| --- | --- |
| Name, tagline, links, email | `src/data/portfolio.ts` → `profile` |
| The four career steps (title, org, points, stat) | `src/data/portfolio.ts` → `acts` |
| Skills and skill groups | `src/data/portfolio.ts` → `skillClusters` |
| Projects & case studies | `src/data/portfolio.ts` → `projects` |
| Side builds, teardowns, certifications | `src/data/portfolio.ts` → `sideProjects`, `teardowns`, `certifications` |
| Awards | `src/data/portfolio.ts` → `awards` |
| Which projects get a picture tile, and their order | `src/components/Work.tsx` → `PICTURED` |
| The pictures in those tiles | `src/components/work/Pictures.tsx` |
| Recon data & matching engine | `src/lib/recon/` (`data.ts`, `engine.ts`) |
| Recon console UI | `src/components/recon/ReconConsole.tsx` |
| Recon case-study page | `src/app/work/recon/page.tsx` |
| Colours and type | `src/app/globals.css` (`@theme`) |
| Character images | `public/deepdev-*.webp` |
| Quick answers (FAQ, also feeds structured data and `/llms.txt`) | `src/data/portfolio.ts` → `faqs` |
| Site address used by canonical links, sitemap and share cards | `src/lib/site.ts` |
| Section order | `src/app/page.tsx` |

Everything on the page reads from the data file. Add a project by appending one
object to `projects`. Set `href` to an internal route when the project has a
live page on this site (the reconciliation console does); use `liveUrl` and
`githubUrl` for everything else.

## The reconciliation console

`/work/recon` is a working settlement-reconciliation console, not a screenshot.
It ingests a synthetic month of payment captures, runs a three-pass matcher, and
surfaces every break with a reason code, an owner, and an age.

- **Seeded, not random.** `SEED = 20261031` in `src/lib/recon/data.ts` means every
  visitor sees the same month, same breaks, same rupees. The "New sample data" button
  reseeds for demos, which changes the numbers.
- **Deterministic on both sides.** `buildRecon(seed)` is pure. The server page and
  the client console call it independently and get identical figures, so no data
  is passed through props.
- **Rules over ML.** Exact pass, then a ₹1 tolerance pass, then an orphan pass. Five documented
  trade-offs live on the case-study page: rules before models, a ₹1 tolerance, a
  T+2 timing window, no auto-journaling, and a closed reason-code vocabulary.
- **Fictional by design.** Merchants, volumes, and fee rates are modelled, not
  client data. The case-study page separates what is real (matching logic, fee
  treatment, break taxonomy) from what is modelled and what is not built.

To regenerate the dataset, edit the seeded generator in `src/lib/recon/data.ts`
and the matching passes in `src/lib/recon/engine.ts`. Figures in the case-study
prose are computed from the same `buildRecon()` call, so they stay true when the
data changes.

## The look

Rounded light grey tiles on white, with marigold as the one accent. Each main
project has a tile with a picture drawn from its own numbers, and "Read more"
opens the full case study on top. Colours and type live in the `@theme` block of
`src/app/globals.css`.

Apple devices show their own San Francisco font through the system font stack.
Everything else loads Inter. San Francisco itself must not be hosted here: its
licence does not allow it.

`public/recon-console.webp` is a screenshot of `/work/recon`. Retake it if the
console's look or figures change.

The character is a set of transparent images in `public/deepdev-*.webp`. To
change one, replace the file and keep its name and proportions.

## Deploy

Vercel is the path of least resistance: import the repo, no env vars needed.

## Still to fill in

- The recon console is a self-initiated case with synthetic data; the case-study
  page says so, and should keep saying so.
