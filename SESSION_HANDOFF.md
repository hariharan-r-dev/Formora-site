# Formora site: session handoff

Written 20 December 2026, last updated 26 December 2026. It covers the marketing site in this folder, not the Formora app.

## Prompt for a new chat

```text
Read SESSION_HANDOFF.md and AGENTS.md in this folder (the Formora marketing site, not the app).
Summarise what is done, what is pending and the next step, checking the files where the notes may be out of date.
Then wait for my task, and update SESSION_HANDOFF.md when we finish.
```

## Where things stand

**Live at https://formora-site.vercel.app**, deployed by Vercel from `main` of https://github.com/hariharan-r-dev/Formora-site.git.

**What it is for now:** approaching clients and collecting people ready to pay. Money paid up front would go to a domain, hosting and storage. So there is no sign-in: every main button says **Join waitlist**, and Pro is **$15 a month, not on sale**.

- Stack: Next.js 16, React 19, TypeScript, Tailwind CSS 4, Geist font
- Run: `npm run dev`. It uses http://localhost:3000, or 3001 when the app is already running on 3000
- Type check and lint passed before the last push (26 December). The live site was then checked at 390px and 1280px: side tab hidden at the top and shown after scrolling, "Join waitlist" opens the form, no page errors.
- Read `AGENTS.md` before writing code: this Next.js version differs from older ones.
- **Phone on the same Wi-Fi:** open `http://<computer's address>:3001`. `next.config.ts` allows `192.168.*.*`, and Windows needs a firewall rule for the port (one named "Formora dev 3001" was added; remove it with `Remove-NetFirewallRule -DisplayName "Formora dev 3001"`).

## The waitlist

- The form is **Formora waitlist** in the app: https://formorahq.vercel.app/f/ab9c26ff-478d-4912-ad64-0b72a40d5b58. It asks name, email, company name (optional), what they would use forms for, and whether they would pay $15 a month.
- Entries are in the app under **Formora waitlist → Results**. No email is sent when someone joins.
- `src/components/waitlist.tsx`: the button, or the email box, which fills the email into the form. Change the form's address here.
- `src/components/formora-embeds.tsx`: loads the app's `embed.js` for a **side tab** (right edge, shows after 400px of scrolling) and a **slider** for every element with the class `formora-open`. Both are options on the app's Share page. A change to the app's `public/embed.js` changes this site, so deploy the app first and check here.

## Files

| File | What it is |
| --- | --- |
| `src/app/page.tsx` | The home page |
| `src/app/pricing/page.tsx` | Pricing page: Free and Pro ("coming soon") cards, Free vs Pro table, FAQ, call to action |
| `src/app/faq`, `privacy`, `terms` | Pages built from the Markdown files in `site-pages/` |
| `site-pages/` | FAQ, privacy policy and terms text. Edit these to change the pages |
| `src/components/markdown.tsx`, `doc-page.tsx` | Read the Markdown and frame those three pages |
| `src/components/site-chrome.tsx` | Shared header, footer, `APP_URL`, button styles and the tick icon |
| `src/components/mobile-menu.tsx` | The menu icon on phones: Why Formora, Price, FAQ |
| `src/components/waitlist.tsx`, `formora-embeds.tsx` | The waitlist button, email box, side tab and slider (see The waitlist) |
| `src/components/feature-sections.tsx` | Question types, theme and results blocks |
| `src/components/theme-preview.tsx` | Clickable theme preview (client component) |
| `src/components/share-tabs.tsx` | "Share it anywhere" tabs (client component) |
| `src/components/demo-video.tsx` | Video player with play, pause and replay only. Starts at 2.7s; play button bottom right |
| `src/components/doodles.tsx` | Small drawings of what the app does, plus the underline and paper plane |
| `src/components/sitting-person.tsx`, `reaching-person.tsx`, `doodle-people.tsx` | Hand-drawn people |
| `src/components/rating-demo.tsx` | Old star rating example. Not used now |
| `src/app/layout.tsx` | Font, page title and search description |
| `src/app/globals.css` | Colour tokens |
| `public/` | Demo video and poster, QR code, link preview picture |
| `demo/make_video.py`, `demo-screenshots/` | Builds the demo video |
| `DESIGN.md` | Colours, type, shapes, header, hero sizes and page order |
| `PRICING_PLAN.md` | Free vs Pro split, competitor comparison, prices and owner decisions |
| `MARKETING_BRIEF.md` | Product facts and claim rules. Price row is current. Audience and colours are still the old proposal |
| `youform-comparison.md` | Competitor research, unverified |
| `.agents/product-marketing.md` | Marketing context (v4) |
| `.claude/skills/` | `copywriting` and `product-marketing`, from coreyhaines31/marketingskills |

## The pages now

**Home**

1. Header: logo, a white menu bar (Why Formora, Price) from 768px, a menu icon below that, and **Join waitlist**
2. Hero: "Everyone, ask with Formora", with an email box and **Join waitlist** under the text
3. White statement card overlapping the hero
4. "See how easy it is": the demo video
5. Question types grid (the app's icons), theme preview, example results panel
6. "Share it anywhere" tabs
7. "Unlimited responses, free to start" sky panel. Phones show a cheering drawing in place of the example answer cards
8. Footer

The "What you can collect" section and the "Uses" menu link are commented out.

**Pricing (`/pricing`):** hero with the email box, Free ($0) and Pro ($15 a month, coming soon) cards, Free vs Pro table, questions, dark call to action, footer. Its buttons join the waitlist.

**FAQ, Privacy, Terms:** linked from the footer, built from `site-pages/`. The privacy policy has a section on the waitlist. The contact address is harishrajkumar2003@gmail.com. The Pricing page has its own short FAQ, so change both when an answer changes.

## Header and hero details (25 December 2026)

- Header text is 16px for the menu links, 20px for the logo, 14px for the "Join waitlist" button. The white menu bar is 44px tall.
- Menu links turn `#3461d6` on hover (token `--color-hover`). Filled buttons darken 20% on hover.
- The header sits 48px in from the edges of the blue box on desktop. The hero text stays in a centred 1152px column.
- Hero headline is 72px from 640px width up (48px below), three lines, left aligned. Both heroes have a 600px minimum height from 1024px width up. Section spacing is about 56 to 80px.
- Home page checked on 26 December 2026 with a desktop screenshot (1366px). Phone width and `/pricing` not yet checked.

## Drawings

All decoration, in the same crayon style: white jumper, blue strokes, one dot eye, one mouth line.

| Where | Person | Shows from |
| --- | --- | --- |
| Statement card | Sits on the edge with a coffee, looking up | All widths |
| "Unlimited responses" panel | Hangs from a rope tied to the "Join waitlist" button and reaches for it | 1280px |
| Share section | Has just thrown the paper plane | 1024px |
| Footer (both pages) | Lies on the top line and waves | 1024px |
| Pricing, Pro card | Peeks over the top with a "Soon" sign | 1024px |

The doodles show what the app does (form being filled, infinity, question and answer, signature, opinion scale, logic, results chart, envelope, paintbrush). The user approved them in place of the earlier stars and sparkles. They show from 1024px. The paintbrush and results chart sit just right of the points in the theme and "See what happens next" blocks.

## Decisions

- **Free plan with unlimited responses, and a Pro plan coming soon.** See the Pricing section. The site says "unlimited responses" only, never "unlimited forms" or "free forever".
- **Main action:** join the waitlist (changed 26 December; it was "create a form").
- **Audience:** startups, freelancers and colleges.
- **Look:** follows mailcoach.app's colours, shapes and page order, with our own font and wording. Accent is blue.
- **No invented proof:** no customer quotes, numbers or ratings.
- **Don't claim:** payments, email or WhatsApp notifications, AI, teams, integrations other than Google Sheets, or any security or legal compliance.
- The headline is "Everyone, ask with Formora": it speaks to all users and keeps the comma, so it reads as an invitation.

## Done this session

1. Built the page in Next.js from the brief
2. Embedded a real Formora form, later replaced by the star rating example
3. Installed the two marketing skills and drafted the marketing context
4. Made the product free and moved the audience from small Indian organisers, to interview screening, to the current three groups
5. Restructured and recoloured the page after mailcoach.app
6. Silenced a hydration warning caused by the ColorZilla browser extension
7. 25 December 2026: planned pricing against competitors, built `/pricing`, moved the header and footer into shared components, built the share tabs, tuned header and hero sizes, and updated the notes

8. 26 December 2026: made the share tabs live, rebuilt the home page sections, added the demo video, and added the hand-drawn people and doodles

## Pricing (owner decisions, 25 December 2026)

Full plan, competitor comparison and feature split: `PRICING_PLAN.md`.

- **Free:** unlimited responses, all 25 question types, logic, scoring, signatures, themes, sharing, views, starts and completion rate, CSV and Google Sheets. Files stay at 4 MB.
- **Pro, coming soon, not on sale:** **$15 a month** (26 December; this replaced $19, and no yearly price is shown). Pro removes the Formora badge, adds drop-off per question, more storage, and later a higher video allowance and an own domain.
- **Moved from free to Pro:** the badge switch and per-question drop-off. **The app does not enforce this yet.** It must be gated before Pro is sold.
- **Build before launch:** email on each new response (marked coming soon on the site).
- **Payments:** Dodo Payments as Merchant of Record. Fees from its pricing page: 4% + 40¢ for US cards, +1.5% international, 4% + 15¢ in India. The subscription surcharge is not yet checked. Razorpay and Stripe notes are from memory.
- **Site:** `/pricing` has Free and Pro cards and a Free vs Pro table. The home page "Start free" section links to it. Both say Pro is coming soon.
- **Open question:** saving answers after every question is built. Free or Pro? Youform charges for it.
- **Brief (25 December 2026):** the Price row and the badge line in `MARKETING_BRIEF.md` now match the pricing plan. The brief also shows popup, slider and email embeds, hidden fields, redirect and optional save-after-each-question are built.
- **Still needed:** monthly costs, the Pro storage limit and free video allowance, the Dodo subscription surcharge, and 5 to 10 conversations about willingness to pay.

## Trial form (published and embedded, 26 December 2026)

Every "Share it anywhere" tab now uses the same example window. Website embed, Popup (the app's `embed.js`, navy button), Share a link and QR code (`public/form-qr.png`, decodes to the form address) are live. Share a link shows the form's link preview card (`public/link-preview.webp` and the title "Try sharing this form" are copies; change them on the site if the form's preview changes). Check the owner may use that picture publicly. Own domain stays a drawing. Email embed is live too: it uses a second form, /f/fe504446-140c-40cf-89b4-004d5438c99c ("Site-form"), whose first question is a 1 to 5 rating. The numbers link to it with `?_a=N`.

The "Website embed" tab under "Share it anywhere" embeds https://formorahq.vercel.app/f/713a6f08-46ab-4e48-bd00-92eba6f4fb3c (`TRY_FORM_URL` in `src/components/share-tabs.tsx`), in a wide, laptop-shaped browser window with an "Open form" link (beside the tab text from 1024px width up, up to 706px wide, form 400px tall from 768px width up; its top 16px is cut off to hide the progress strip). On 26 December a later screenshot showed the planned welcome text and blue look. The rest of the form was not checked against the plan.

The table and ending below are the plan. The ending last seen on the live form was the default "Thank you!". The app has no custom button on ending pages; a redirect with "Ask them first" is the workaround, but score endings override it.

**Welcome:** "Try a Formora form". "See logic, scoring, signatures and uploads as you answer. It takes about 2 minutes." Button: Start.

| # | Question | Type | Options and points |
| --- | --- | --- | --- |
| 1 | What should we call you? | Short text | |
| 2 | {name}, what best describes you? | Choice | Startup, Freelancer, College, Other |
| 3 | What do you need a form for? | Choice | Interview calls, Product feedback, Reviews, Other |
| 4 | What do you need a form for? | Choice | Student data, Event sign-ups, Feedback, Other |
| 5 | How do you follow up on responses today? | Choice | I don't (0), By hand (1), Spreadsheet (2), Automated (3) |
| 6 | How easy was this form to answer? | Star rating | |
| 7 | Show us a form you use today (optional). Help: "A screenshot, up to 4 MB. Leave out other people's details." | File upload | |
| 8 | Sign to try our signature field (optional). Help: "A scribble is fine. This isn't an agreement." | Signature | |
| 9 | Where can we email you? (optional). Help: "We'll only use it to contact you about Formora." | Email | |

**Logic:** Startup or Freelancer see question 3; College or Other see question 4.

**Ending:** "Ready to create your own form, {name}?" Score 0-1: "You can copy your responses to a Google Sheet and follow up from there." Score 2-3: "You already keep track well. Try logic and scoring in your own form." Button: "Create a form" to https://formorahq.vercel.app. If the ending can't hold a button link, put the button under the embed on the site.

**Look (25 December 2026):** copy the hero. Background `#A3BDFF`, text and buttons `#142D6F` (white button text), white answer boxes with a 2px `#142D6F` border, selected choices filled `#142D6F`, stars outline `#142D6F`, Geist. Button hover about 20% darker, `#102459`. Don't use the accent `#1D4ED8` for text on the blue (about 3.6:1). If the app has only ready-made themes, Horizon is closest, Cobalt has the same accent on white. Question 5 must be required so every visitor gets a score. Test both logic paths and both endings before publishing.

The privacy policy must be published before the site goes live with this form, because the plan collects emails, signatures and files.

## Demo video (26 December 2026)

`public/formora-demo.mp4`: silent, captioned, 1920x1080, about 46 seconds, built from `demo-screenshots/` by `demo/make_video.py` (needs Pillow and imageio-ffmpeg). On the home page under "See how easy it is" (`src/components/demo-video.tsx`, poster `public/formora-demo-poster.jpg`). Before publishing: it shows drop-off and a "Buy PRO" button, though Pro is not on sale, and sample answers with real college and company names (VIT Vellore, Infosys, Loyola College).

## Next steps

### Now

- [ ] Join the waitlist once from a real phone and check the entry in Results
- [ ] Show the site to clients, and read **Formora waitlist → Results** regularly
- [ ] Note what people say about $15 a month

### Before taking money

- [ ] Choose a hosting plan that allows commercial use. Vercel's free plan doesn't
- [ ] Decide the name, buy a domain and clear the trademark
- [ ] Set up payments (Dodo Payments was the plan) and have the privacy policy and terms checked
- [ ] In the app: gate the badge switch and per-question drop-off behind Pro, and build email on each new response
- [ ] Add password reset to the app

### Site

- [ ] Re-record the demo video: it shows drop-off, a "Buy PRO" button, the old app header and real college and company names (see Demo video)
- [ ] Change "Your first form is free" on `/pricing` if it is still there
- [ ] Click-test the share tabs: popup, email number links, Copy button and theme circles
- [ ] Add a link preview picture (1200 x 630)

### Growth

- [ ] Talk to 10 people and note their own words in `.agents/product-marketing.md`
- [ ] Update `MARKETING_BRIEF.md` with the new audience and the site colours

## Known issues

- The app's own public pages (formorahq.vercel.app) still say sign up and $19. Only this site was changed.
- The Problems and Switching Dynamics sections of the marketing context still describe the earlier audience.
- `next-env.d.ts` is in `.gitignore`, so it isn't in the repo. `next dev` regenerates it.
- The commits use the git identity Hariharan, harishrajkumar2003@gmail.com, which is now public on the repo.
- The dev server sometimes keeps serving old CSS after `globals.css` changes. Saving the file again with a small edit fixed it.
- `youform-comparison.md` links to a `SESSION_HANDOFF.md` for facts about the app. It means the app's handoff, not this file.
