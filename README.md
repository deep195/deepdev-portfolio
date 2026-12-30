# Deepdev Vyas: product manager portfolio

Portfolio of a product manager working on operations and AI products. The page
runs in this order: introduction, approach (with a voice note), eight projects, results, awards, more work, career, contact. One case study runs as a
live console: settlement reconciliation at `/work/recon`. The other seven main
projects also have their own pages at `/work/<id>`.

Built with **Next.js 15** (App Router) and **Tailwind CSS v4**.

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
| Side builds, teardowns, course decks, certifications | `src/data/portfolio.ts` → `sideProjects`, `teardowns`, `courseDecks`, `certifications` |
| Awards | `src/data/portfolio.ts` → `awards` |
| The introduction video (drawings play until it is set) | `src/data/portfolio.ts` → `introVideo` |
| How I approach a problem, and the voice note that reads it | `src/data/portfolio.ts` → `approach`, `voiceNote` |
| The eight main projects and their order | `src/components/home/Work.tsx` → `FEATURED` |
| The pictures next to them | `src/components/home/Pictures.tsx` |
| The result cards | `src/components/home/Results.tsx` → `RESULTS` |
| The four cards and the industries on the first screen | `src/components/home/Hero.tsx` → `CARDS` |
| Scroll motion and the "where am I" bars | `src/components/home/Motion.tsx` |
| Recon data & matching engine | `src/lib/recon/` (`data.ts`, `engine.ts`) |
| Recon console UI | `src/components/recon/ReconConsole.tsx` |
| Recon case-study page | `src/app/work/recon/page.tsx` |
| Colours and type | `src/app/globals.css` (`@theme`), homepage layout in `src/app/home.css` |
| Character images | `public/deepdev-*.webp` |
| Quick answers (FAQ, also feeds structured data and `/llms.txt`) | `src/data/portfolio.ts` → `faqs` |
| A project's own page: its title and search description | `src/data/portfolio.ts` → `page` on a project |
| The date search engines see as last updated | `src/data/portfolio.ts` → `updated` |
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

Mint, green and deep forest on white. Headings are Gabarito and text is Figtree,
both under the SIL Open Font Licence. The header shows how far through each
section a visitor is, and the project list shows which of the eight they are on.
Cards drift and pictures grow as you scroll; with reduced motion nothing moves.

The paper hills and grain behind the green areas are small files in
`public/paper/`, applied at the end of `src/app/home.css`.

Icons are the free Streamline Freehand set (CC BY 4.0). The credit link in the
footer has to stay while they are used.

`public/recon-console.webp` is a screenshot of `/work/recon`. Retake it if the
console's look or figures change.

The character is a set of transparent images in `public/deepdev-*.webp`. To
change one, replace the file and keep its name and proportions.

## Deploy

Vercel is the path of least resistance: import the repo, no env vars needed.

## Still to fill in

- The recon console is a self-initiated case with synthetic data; the case-study
  page says so, and should keep saying so.
