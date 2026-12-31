<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# Jehan Zaib Portfolio: agent context

## Rules
- The only call to action is Fiverr: `https://www.fiverr.com/jehanzaib_007`. No contact form, email or LinkedIn. English only.
- The GitHub repo is public. Never commit private client data.
- Pushing `main` deploys to jehanzaib007.com through Vercel. Do not push without the owner's go-ahead.
- Reviews are word-for-word from Fiverr. Never edit or invent one.
- Readers are small business owners, mostly in the US, and mostly not technical. Write in plain words.

## Stack
Next.js App Router with static export, React 19, Tailwind 4, Framer Motion, Lenis. Do not run `npm run build` while the dev server is running: they share `.next`.

## Where things are
- `src/lib/projects.ts`: client projects, their colours and case study text. `group` decides which filter it appears under on the Work page.
- `src/lib/content.ts`: services, audiences, reviews, steps, FAQs.
- `src/lib/roadmap.ts`: the guide sent to clients after launch. `/roadmap?for=shop` opens it with a kind of business chosen (`trades`, `wellness`, `advice`, `coach`, `property`, `shop`). Sales figures are markers, never promises.
- `src/lib/plan.ts`: questions, jobs and rules behind `/plan`, the page sent to clients when their website is finished. This is the main purpose of the site: moving finished-website clients to marketing, automation, AI and app work. `setup` and `monthly` are estimates that decide what fits a budget.
- Every page speaks first to a client whose website is already finished. In `src/lib/content.ts`, `serviceGroups` puts what comes after the website first and website building last; `nextSteps`, `nextFaqs` and each audience's `next` are for that client, while `steps` and `faqs` are about having a website made.
- The reader is usually one person with a new or very small business: few customers, little money, unsure what comes first. Don't write as if they have a team, a customer list or too many calls.
- `src/lib/story.ts`: one client's story, without the name, used by `/case-study` and the homepage.
- `src/lib/packages.ts`: website sizes and add-ons for the package builder at `/pricing#together`. An add-on without a `once` or `monthly` price says "Quoted for you".
- `src/lib/answers.ts`: the articles at `/answers`, written from questions clients ask often. Add one to a group and it appears in the list, the search box and the sitemap. When prices are rechecked, change `checked` and `checkedOn`. The calculators are in `src/components/site/Answers.tsx` and repeat prices from the pricing page, so change both.
- `src/lib/meta.ts` and `src/lib/og.tsx`: page metadata and case study share images.
- `src/components/site/`: everything the pages use. `site.css` (all styles), `Nav`, `Film` (homepage opening), `Tale` (phone story), `Shot` (site scrolling in a frame), `Story` (case study template), `ui` (shared sections), `Voices` (reviews by worry), `Starter` (fill-in-the-blanks message), `Figures` (rolling numbers), `Road` (the parts of `/roadmap`, which share one small store kept in the reader's browser).
- Each review in `content.ts` has a `key`: the exact words from it that get the yellow marker. It must match the review text.
- `src/app/sitemap.ts` builds its list from the data files. Add new fixed pages by hand.
- Older files directly in `src/components/`, `src/components/ui/` and the `*Client.tsx` case study files belong to the previous dark design and are not used by any page.

## Design
- White pages, ink `#0e0f10`, night `#0a0c10`. One typeface, Instrument Sans: narrow and heavy for headings.
- Colour comes only from clients' own brands. Pictures are real captures of client websites in `public/images/sites/`.
- No glow, gradients, grain, custom cursor or italic accents.
- `tokens.css` sets light heading colours for the old design; `site.css` resets them with `main h1, main h2...`.
- Do not branch on `window` in values used for the first render: it breaks hydration.

## Client names and Google
Clients must not find this site when they search for their own name or domain. On every page Google can index, describe projects by type of business (`kind`), never by name: no client names, web addresses, links or named `alt` text. Only `/work/<slug>` story pages may use a name, and those are `noindex` and left out of the sitemap. `vercel.json` keeps the project pictures out of image search. Do not block these in robots.txt, or Google can't see the `noindex`.
