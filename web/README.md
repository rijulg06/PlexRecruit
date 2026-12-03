# Plex Prep — web (front end)

Next.js 16 + TypeScript + Tailwind v4 + shadcn-style components, themed to match
plextech.studentorg.berkeley.edu. Data is **sample data** (`lib/mock-data.ts`) until
Supabase is connected.

## Run it

```bash
cd web
npm install
cp .env.example .env.local   # then paste the Supabase URL + publishable key
npm run dev                  # http://localhost:3000
```

Pages: `/` (Home), `/referrals`, `/opportunities`, `/questions/new`,
`/companies/[slug]`, and `/styleguide` (every color and component in one place).

## Where things live

| Path | What |
| --- | --- |
| `app/globals.css` | PlexTech colors, font, gradient. **Change colors here only.** |
| `components/ui/` | Base pieces: Button (outline / gradient pills), Card, Badge, Skeleton |
| `components/plex/` | Navbar, Footer, PageTitle, ShapesBackground, FadeIn, FilterChips, cards, lists, EmptyState |
| `lib/types.ts` | Data shapes (Question, Referral, Opportunity, Company) |
| `lib/mock-data.ts` | Sample data. Swap for `lib/data/*` Supabase queries in the next phase |
| `../.mcp.json` | shadcn + Playwright MCPs for Claude Code (Supabase MCP added separately, read-only) |

## Rules

- Components take their content as typed props; no hardcoded text or hex colors inside them.
- Animations respect `prefers-reduced-motion`.
- `.env.local` is gitignored. Only the publishable/anon key goes in the front end, never the secret key.
- Next 16 has `cacheComponents` on: anything that reads params, cookies or live data must sit inside `<Suspense>`
  (see `app/companies/[slug]/page.tsx` for the pattern).
