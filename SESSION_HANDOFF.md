# Formora site: session handoff

Written 20 December 2026, last updated 26 December 2026. It covers the marketing site in this folder, not the Formora app.

## Prompt for a new chat

```text
Read SESSION_HANDOFF.md and AGENTS.md in this folder (the Formora marketing site, not the app).
Summarise what is done, what is pending and the next step, checking the files where the notes may be out of date.
Then wait for my task, and update SESSION_HANDOFF.md when we finish.
```

## Where things stand

A marketing site (home, `/pricing`, `/faq`, `/privacy` and `/terms`), built and running locally. **Not deployed.** Pushed to https://github.com/hariharan-r-dev/Formora-site.git (branch `main`) on 23 December 2026, as five commits: scaffold, marketing docs and skills, landing page, and two handoff notes. Later changes need a new commit and push.

- Stack: Next.js 16.5.3, React 19, TypeScript, Tailwind CSS 4, Geist font
- Run: `npm run dev`. It uses http://localhost:3000, or 3001 when the app is already running on 3000
- Check: on 26 December 2026, after the last change, `npm run lint`, `npx tsc --noEmit` and `npm run build` passed.
- **Pushed (26 December 2026):** everything is on `main`, merged from the branch `site-pages-and-drawings`. The site is still not deployed.
- Read `AGENTS.md` before writing code: this Next.js version differs from older ones.

## Files

| File | What it is |
| --- | --- |
| `src/app/page.tsx` | The home page |
| `src/app/pricing/page.tsx` | Pricing page: Free and Pro ("coming soon") cards, Free vs Pro table, FAQ, call to action |
| `src/app/faq`, `privacy`, `terms` | Pages built from the Markdown files in `site-pages/` |
| `site-pages/` | FAQ, privacy policy and terms text. Edit these to change the pages |
| `src/components/markdown.tsx`, `doc-page.tsx` | Read the Markdown and frame those three pages |
| `src/components/site-chrome.tsx` | Shared header, footer, `APP_URL`, button styles and the tick icon |
| `src/components/feature-sections.tsx` | Question types, theme and results blocks |
| `src/components/theme-preview.tsx` | Clickable theme preview (client component) |
| `src/components/share-tabs.tsx` | "Share it anywhere" tabs (client component) |
| `src/components/demo-video.tsx` | Video player with play, pause and replay only (client component) |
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

1. Header: Formora, a white menu bar (Why Formora, Price), Log in, Create a form
2. Hero: "Startups, build on Formora", text on the right, "Create your first form" and "Free plan, no card needed"
3. White statement card overlapping the hero: "Forms that feel like a conversation. One question, then the next."
4. "See how easy it is": the demo video
5. "Everything you need to ask and follow up": question types grid, theme preview, example results panel. Layout ideas from youform.com
6. "Share it anywhere" tabs: Website embed, Popup, Email embed, Share a link, QR code, Own domain (coming soon)
7. "Unlimited responses, free to start" sky panel: two buttons and three example answer cards
8. Footer

The "What you can collect" section and the "Uses" menu link are commented out.

**Pricing (`/pricing`):** hero "Start free. Pay when you grow.", Free card ($0) and Pro card ($19 a month, $15 a month billed yearly, "Coming soon", disabled button), Free vs Pro table, six FAQ items, dark call to action, footer.

**FAQ, Privacy, Terms:** linked from the footer. The name, address, contact email, date and court city are filled in. The 30 days to reply and to delete an account are confirmed. The contact address is hariharanr.office@gmail.com. The Pricing page has its own short FAQ, so change both when an answer changes.

"Log in" and "Create a form" both go to https://formorahq.vercel.app.

## Header and hero details (25 December 2026)

- Header text is 16px for the menu links and "Log in", 20px for the logo, 14px for the "Create a form" button. The white menu bar is 44px tall.
- Menu links turn `#3461d6` on hover (token `--color-hover`). "Log in" underlines. Filled buttons darken 20% on hover.
- The header sits 48px in from the edges of the blue box on desktop. The hero text stays in a centred 1152px column.
- Hero headline is 72px from 640px width up (48px below), three lines, left aligned. Both heroes have a 600px minimum height from 1024px width up. Section spacing is about 56 to 80px.
- Home page checked on 26 December 2026 with a desktop screenshot (1366px). Phone width and `/pricing` not yet checked.

## Drawings

All decoration, in the same crayon style: white jumper, blue strokes, one dot eye, one mouth line.

| Where | Person | Shows from |
| --- | --- | --- |
| Statement card | Sits on the edge with a coffee, looking up | All widths |
| "Unlimited responses" panel | Hangs from a rope tied to "Create your first form" and reaches for the button | 1280px |
| Share section | Has just thrown the paper plane | 1024px |
| Footer (both pages) | Lies on the top line and waves | 1024px |
| Pricing, Pro card | Peeks over the top with a "Soon" sign | 1024px |

The doodles show what the app does (form being filled, infinity, question and answer, signature, opinion scale, logic, results chart, envelope, paintbrush). The user approved them in place of the earlier stars and sparkles. They show from 1024px. The paintbrush and results chart sit just right of the points in the theme and "See what happens next" blocks.

## Decisions

- **Free plan with unlimited responses, and a Pro plan coming soon.** See the Pricing section. The site says "unlimited responses" only, never "unlimited forms" or "free forever".
- **Main action:** create a form.
- **Audience:** startups, freelancers and colleges.
- **Look:** follows mailcoach.app's colours, shapes and page order, with our own font and wording. Accent is blue.
- **No invented proof:** no customer quotes, numbers or ratings.
- **Don't claim:** payments, email or WhatsApp notifications, AI, teams, integrations other than Google Sheets, or any security or legal compliance.
- The headline keeps its comma ("Startups, build on Formora") so it reads as an invitation while there are no outside users.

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
- **Pro, coming soon, not on sale:** $19 a month. Yearly $15 a month ($180) is my suggestion, unconfirmed. Pro removes the Formora badge, adds drop-off per question, more storage, and later a higher video allowance and an own domain.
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

### Before publishing

- [ ] Check what the page promises, in the real product:
  - Does anything cap the number of responses, such as account storage?
  - How long can a video answer be within 4 MB?
  - What happens when an account's storage fills up?
  - Does the scheduler, resume upload and scoring work as an interview screening user would expect?
- [ ] Have the privacy policy and terms checked (the pages and footer links are built)
- [ ] Publish the Google app, or only test users can connect Google Sheets
- [ ] Add password reset to the app
- [ ] Choose a hosting plan that allows your use. Vercel's free plan doesn't allow commercial use
- [ ] Decide the name, buy a domain and clear the trademark
- [x] Logo and tab icon chosen: a 3x3 dot grid spelling F, in `logo.tsx` and `app/icon.svg`. The user chose the "picking" loader (`dot-loader.tsx`, behind the website embed). `brand/` holds the logo PNGs and the loader to copy into the app. Used in the app too

### Site

- [ ] Change "Your first form is free" on `/pricing`: it can read as if a second form costs money
- [ ] Check the home page and `/pricing` on a phone and at 1024px (only desktop screenshots were checked), then commit and push any fixes
- [ ] Click-test the popup, email number links, Copy button, video buttons and theme circles
- [ ] Re-record or edit the demo video (see Demo video)
- [ ] Confirm the yearly Pro price ($15 a month is only a suggestion) and update the site if it changes
- [ ] In the app: gate the badge switch and per-question drop-off behind Pro, and build email on each new response
- [ ] Decide whether saving answers after every question is free or Pro
- [ ] Check the 600px hero height against both pages in a browser
- [ ] Finish the embedded form against the plan above (questions, both logic paths and endings)
- [ ] Answer the embedded form on a real phone and check the layout and scrolling
- [x] Run `npm run build` (passed 26 December 2026, after the drawings)
- [x] Put the folder under git (done 23 December 2026)
- [ ] Deploy
- [ ] Add a link preview picture (1200 x 630)

### Growth

- [ ] Talk to 10 people from the three audiences and note their own words in `.agents/product-marketing.md`
- [ ] Update `MARKETING_BRIEF.md` with the new audience and the site colours (the price row is done)
- [ ] Confirm the pricing in the Pricing section above, once hosting and storage costs are known

## Known issues

- The Problems and Switching Dynamics sections of the marketing context still describe the earlier audience.
- `next-env.d.ts` is in `.gitignore`, so it isn't in the repo. `next dev` regenerates it.
- The commits use the git identity Hariharan, harishrajkumar2003@gmail.com, which is now public on the repo.
- The dev server sometimes keeps serving old CSS after `globals.css` changes. Saving the file again with a small edit fixed it.
- `youform-comparison.md` links to a `SESSION_HANDOFF.md` for facts about the app. It means the app's handoff, not this file.
