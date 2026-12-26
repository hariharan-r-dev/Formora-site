# Formora site

The marketing site for Formora, a form builder that asks one question at a time. It is separate from the Formora app (https://formorahq.vercel.app).

Live at https://formora-site.vercel.app, deployed from `main`. It collects a waitlist through a Formora form, using the app's own side tab and slider embeds.

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and the Geist font.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npx tsc --noEmit
npm run build    # needs internet, for the Geist font
```

## Pages

- `/` home page: `src/app/page.tsx`
- `/pricing` Free and Pro plans: `src/app/pricing/page.tsx`
- `/faq`, `/privacy`, `/terms`: text in `site-pages/`
- Waitlist: `src/components/waitlist.tsx` and `formora-embeds.tsx`
- Shared header and footer: `src/components/site-chrome.tsx`

Read `AGENTS.md` before writing code: this Next.js version differs from older ones.

## Notes for working on the site

- `SESSION_HANDOFF.md`: where things stand, decisions and next steps. Start here.
- `PRICING_PLAN.md`: the Free and Pro split and prices.
- `MARKETING_BRIEF.md`: what Formora does and what the site may claim.
- `DESIGN.md`: colours, type, shapes and page order.
- `youform-comparison.md`: competitor research, unverified.
- `.agents/product-marketing.md`: marketing context.
