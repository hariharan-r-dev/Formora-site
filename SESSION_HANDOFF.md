# Formora site: session handoff

Written 20 December 2026. It covers the marketing site in this folder, not the Formora app.

## Prompt for a new chat

```text
Read SESSION_HANDOFF.md and AGENTS.md in this folder (the Formora marketing site, not the app).
Summarise what is done, what is pending and the next step, checking the files where the notes may be out of date.
Then wait for my task, and update SESSION_HANDOFF.md when we finish.
```

## Where things stand

A one-page landing site, built and running locally. **Not deployed.** Pushed to https://github.com/hariharan-r-dev/Formora-site.git (branch `main`) on 23 December 2026, as four commits: scaffold, marketing docs and skills, landing page, handoff notes. Later changes need a new commit and push.

- Stack: Next.js 16.5.3, React 19, TypeScript, Tailwind CSS 4, Geist font
- Run: `npm run dev`, then http://localhost:3000
- Check: `npm run lint` and `npx tsc --noEmit` passed after the last change. `npm run build` last passed before the colour, rating and headline changes. None of the three has been run since the headline size and spacing edits.
- Read `AGENTS.md` before writing code: this Next.js version differs from older ones.

## Files

| File | What it is |
| --- | --- |
| `src/app/page.tsx` | The whole page |
| `src/app/layout.tsx` | Font, page title and search description |
| `src/app/globals.css` | Colour tokens |
| `src/components/rating-demo.tsx` | Star rating example in the hero |
| `DESIGN.md` | Colours, type, shapes and page order |
| `MARKETING_BRIEF.md` | Product facts and claim rules. Out of date on price, audience and colours |
| `youform-comparison.md` | Competitor research, unverified |
| `.agents/product-marketing.md` | Marketing context (v4) |
| `.claude/skills/` | `copywriting` and `product-marketing`, from coreyhaines31/marketingskills |

## The page now

1. Header: Formora, links to Why Formora, Uses and Price, Log in, Create a form
2. Hero: "Startups, build on Formora", free and unlimited responses text, star rating card
3. Three rows: easy to answer, looks like yours, easy to follow up
4. Statement card
5. Use cases: startups (interview calls), freelancers (product feedback), one-question reviews, colleges (student data)
6. Free feature list with file limits
7. Footer

"Log in" and "Create a form" both go to https://formorahq.vercel.app.

## Decisions

- **Free, with unlimited responses.** A pricing plan may be decided later.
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

## Later on 20 December 2026

- Hero headline is now 96px from 640px width up (60px below), with `tracking-tight` and `leading-[1.05]`. Not yet confirmed by eye.
- Confirmed: the star rating example saves nothing.

## Trial form (planned, not yet built)

A real Formora form to embed in place of the star rating example, so visitors can try the features and leave their details. The owner builds and publishes it in the Formora app, then shares the link.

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

The privacy policy must be published before this goes live, because it collects emails, signatures and files.

## Next steps

### Before publishing

- [ ] Check what the page promises, in the real product:
  - Does anything cap the number of responses, such as account storage?
  - How long can a video answer be within 4 MB?
  - What happens when an account's storage fills up?
  - Does the scheduler, resume upload and scoring work as an interview screening user would expect?
- [ ] Write a privacy policy and terms, and link them in the footer. Candidates and students will send personal data
- [ ] Publish the Google app, or only test users can connect Google Sheets
- [ ] Add password reset to the app
- [ ] Choose a hosting plan that allows your use. Vercel's free plan doesn't allow commercial use
- [ ] Decide the name, buy a domain and clear the trademark
- [ ] Make a logo and browser icon

### Site

- [ ] Build and publish the trial form above, then embed it in place of the star rating example (and remove "Nothing is saved")
- [ ] Click through the stars and check the layout on a real phone
- [ ] Run `npm run build`
- [x] Put the folder under git (done 23 December 2026)
- [ ] Deploy
- [ ] Add a link preview picture (1200 x 630)

### Growth

- [ ] Talk to 10 people from the three audiences and note their own words in `.agents/product-marketing.md`
- [ ] Update `MARKETING_BRIEF.md` with the free price, new audience and colours
- [ ] Decide pricing, once hosting and storage costs are known

## Known issues

- `next-env.d.ts` is in `.gitignore`, so it isn't in the repo. `next dev` regenerates it.
- The commits use the git identity Hariharan, harishrajkumar2003@gmail.com, which is now public on the repo.
- On 23 December 2026 `npx tsc --noEmit` and `npm run lint` passed. `npm run build` is still not re-run.

- The dev server sometimes keeps serving old CSS after `globals.css` changes. Saving the file again with a small edit fixed it.
- The Problems and Switching Dynamics sections of the marketing context still describe the earlier audience.
- `youform-comparison.md` links to a `SESSION_HANDOFF.md` for facts about the app. It means the app's handoff, not this file.
