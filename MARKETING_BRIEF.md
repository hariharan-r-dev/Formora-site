# Formora: brief for marketing

Written 20 December 2026 from the product's code, last updated 25 December 2026.
It covers what Formora is, what can be said about it, and how it looks. Parts marked **Proposal** are suggestions that the owner has not yet decided.

## 1. In short

| | |
| --- | --- |
| **Name** | Formora. Domains and trademarks haven't been cleared (see section 11). |
| **What it is** | A web app for building forms that ask one question at a time, or grouped into pages, and for collecting and reading the answers. |
| **Address** | <https://formorahq.vercel.app> |
| **Stage** | Working first version. No outside users yet. |
| **Price** | Free plan with unlimited responses, no card needed. Pro is **coming soon** at a planned $19 a month ($15 a month billed yearly), not on sale yet. Say "free plan", never "free forever". Details in [PRICING_PLAN.md](PRICING_PLAN.md). |
| **Data** | Database hosted in Mumbai, India. |

## 2. Who it's for (Proposal)

Small organisers in India who collect registrations, applications, orders and feedback: coaching
classes, events, clubs, workshops and small product businesses. Many use Google Forms today.

**Problems to speak to**

- A long page of fields feels like paperwork, and people give up.
- A plain form doesn't look like the business that sent it.
- It's hard to see where people stopped answering.
- Answers have to be copied into a spreadsheet by hand.

## 3. What it does

### Build

- 25 kinds of block: contact details, address, email, phone, website, short and long text, video and
  audio answers, number, date, single and multiple choice, dropdown, yes/no, ranking, matrix, star
  rating, opinion scale, NPS, slider, file upload, signature, scheduler, multi-question page and
  statement.
- Choice questions can show a picture on each option, set side by side with a chosen number per row
  on computers and phones, with or without labels.
- Add an "Other" option with room to type, shuffle the order of options, and on multiple choice limit
  how many can be picked.
- Record or upload a video for a question.
- People can sign by drawing, typing or uploading an image of their signature.
- Type straight onto the form; what you see is what people get.
- Start from blank, from a topic template (job interview, quiz, product review, event registration,
  order request) or from a form you saved as a template.
- About two dozen themes, many with their own artwork. Logo, pictures and video.
- Desktop, tablet and phone preview.

### Make it smart

- Show, hide or skip questions depending on earlier answers.
- Scoring, variables and calculations, with a thank-you page that depends on the result.
- Use an earlier answer inside a later question ("How would you rate your *lamp*?").
- Send people to a web address at the end, straight away or after asking.
- Fill hidden fields from the link, for example to see where each response came from.
- Show a progress bar, a page number, both or neither.

### Share

- A link, a QR code, social buttons and a Copy link button in every header.
- Embed on a website as a page, a full page, a popup, a slider, a popover or a side tab, or send it in
  an email. In an email the first question can be answered with one click, and the form opens on the
  next question.
- Your own preview picture, title and icon for the link.
- A closing date, a response limit, one response per browser and a closed message.
- The form's own buttons and messages in English, Hindi, Tamil, Spanish, French or German (one
  language per form).

### Understand

- Views, starts, completion rate and where people dropped off.
- Optionally save answers after every question, so you can see unfinished responses too (off unless
  switched on).
- A summary of each question, a table of responses, file downloads and CSV export.
- Responses copied to a Google Sheet in the owner's Drive.

### Sign in

Email and password, or **Continue with Google**.

## 4. What not to claim

| Don't say | Because |
| --- | --- |
| Payments, or "collect fees" | Not built. |
| Email, SMS or WhatsApp notifications | Not built. |
| "AI-powered" or "build with AI" | Not built. |
| Slack, Zapier, webhooks or "many integrations" | Google Sheets is the only one. |
| Teams or collaboration | One person per account. |
| Multilingual forms where the respondent picks a language | One language per form, and only Formora's own words are translated. The maker writes the questions. |
| "Unlimited" anything | Files are limited to 4 MB each, with storage limits per account. |
| "Secure", "compliant", "GDPR" or "DPDP ready" | No review has been done. There is no privacy policy yet. |
| Customer numbers, ratings or quotes | There are no customers yet. |

"Data stored in India" refers to Formora's database. Responses sent to Google Sheets are also held
by Google.

## 5. Messages (Proposal)

- **One line:** Forms that feel like a conversation.
- **Alternatives:** "Ask one thing at a time." / "Forms people finish." (Use the second only once
  there are figures to support it.)
- **Short description:** Formora helps you build good-looking forms that ask one question at a time,
  share them with a link or QR code, and see the answers in one place or in Google Sheets.

**Three points to lead with**

1. **Easy to answer:** one question at a time, on phone or computer.
2. **Looks like yours:** themes, logo, pictures and video.
3. **Easy to follow up:** drop-off figures, summaries and Google Sheets.

**Voice:** plain, friendly and direct. Short sentences. "You" for the reader. Sentence case in
headings and buttons. No jargon, hype or exclamation marks.

## 6. Brand

### Name and logo

- Write it **Formora**: capital F, one word.
- There is **no logo yet**. The app shows the name as text in Geist, semibold.
- The browser icon is still the web framework's default "N". **Don't use it** anywhere: it's another
  company's mark. A logo and icon are the first design job.
- Published forms carry a "Powered by **Formora**" badge, which the maker can switch off today. In the plan in [PRICING_PLAN.md](PRICING_PLAN.md), switching it off moves to Pro, and the app must be changed to match before Pro is sold.

### Colours

The app has a neutral look with one accent. **Proposal** for marketing:

| Role | Name | Hex | Where it is in the app |
| --- | --- | --- | --- |
| Accent | Formora indigo | `#4F46E5` | Highlights in the form builder |
| Text and main buttons | Plum ink | `#3C323E` | Builder text and buttons |
| Secondary text | Soft plum | `#655D67` | Builder hints |
| Panel | Mist | `#F7F7F8` | Builder background panels |
| Background | White | `#FFFFFF` | Everywhere |
| Error | Red | `#DC2626` | Refused answers |

On white, contrast is about 6.3:1 for indigo and soft plum and 12.2:1 for plum ink, so all three
are safe for body text.

The log in, sign up and dashboard pages still use plain black and grey (near `#171717`), without the
indigo or plum. Screenshots of them will look more neutral than the builder.

### Block category colours

Used as small soft chips in the builder. Useful for feature icons. Hex values are approximate.

| Category | Hex |
| --- | --- |
| Contact | `#FED7AA` (orange) |
| Text and numbers | `#BAE6FD` (sky) |
| Choice | `#C7D2FE` (indigo) |
| Layout | `#E7E5E4` (stone) |
| Rating | `#D9F99D` (lime) |
| Advanced | `#99F6E4` (teal) |
| Endings | `#F5D0FE` (fuchsia) |

### Typography

- **Geist** for everything (free, SIL Open Font License, on Google Fonts).
- **Geist Mono** only for code.
- Weights: 400 for text, 500 for buttons and labels, 600 for headings.
- **Proposal** for marketing pages: headline 48/56, section heading 30/36, body 16/24, small 14/20.

## 7. Design system

This describes the app as built. Values live in `src/app/globals.css` and `src/components/ui/`.

### Shape and space

| | |
| --- | --- |
| Spacing | Multiples of 4px |
| Corners | 8px in the builder, 10px elsewhere; larger panels about 12px |
| Borders | 1px, very light; 2px on the answer boxes of a published form |
| Shadows | Little to none. Separation comes from grey panels and borders. |

### Buttons

| Kind | Look | Use |
| --- | --- | --- |
| Primary | Filled dark, white text | The one main action |
| Outline | Border, white | Second actions |
| Ghost | No border until hovered | Toolbar and menu actions |
| Destructive | Light red fill, red text | Delete, disconnect |

Heights are 32px by default, 36px large and 28px small. Labels are 14px, medium weight.

### Forms as respondents see them

- One question in the middle of the screen, with a large title.
- Answer boxes at least 48px tall with 18px text.
- Choices are rows with a letter key (A, B, C). They can also sit side by side, or be picture cards.
- A progress bar at the top (or a page number, both or neither); page changes glide.
- On phones, Back and Next stay at the bottom of the screen.

### Icons and components

- Icons: [Lucide](https://lucide.dev) (outline, free under the ISC licence).
- Components: shadcn/ui on Base UI, styled with Tailwind CSS.

### Accessibility

Keyboard use throughout, visible focus outlines, labelled icon buttons, errors shown in words and
colour, and reduced motion respected. It has not had a formal accessibility audit.

## 8. Form themes

Each theme has a background, a text colour and an accent. Good material for showing variety.

| Theme | Background | Text | Accent | Note |
| --- | --- | --- | --- | --- |
| Paper | `#FFFFFF` | `#1C1917` | `#1C1917` | |
| Midnight | `#0F172A` | `#F1F5F9` | `#818CF8` | Dark |
| Ocean | `#ECFEFF` | `#083344` | `#0E7490` | |
| Forest | `#14291F` | `#ECFDF5` | `#6EE7B7` | Dark |
| Sunset | `#FFF7ED` | `#431407` | `#C2410C` | |
| Cobalt | `#FFFFFF` | `#0F172A` | `#1D4ED8` | |
| Porcelain | `#F7F7F5` | `#27272A` | `#27272A` | |
| Teal | `#FFFFFF` | `#134E4A` | `#0F766E` | |
| Rose | `#FFFAFB` | `#500724` | `#BE185D` | |
| Sand | `#F3EEE2` | `#292524` | `#44403C` | |
| Charcoal | `#232326` | `#F4F4F5` | `#F4F4F5` | Dark |
| Apricot | `#FFD9A8` | `#3B1605` | `#7C2D12` | Gradient |
| Mint | `#C7F0E2` | `#06312A` | `#065F46` | Gradient |
| Horizon | `#CFE6F7` | `#0C2A3F` | `#075985` | Gradient |
| Lilac | `#ECE6FB` | `#2E1065` | `#6D28D9` | Gradient |
| Dunes | `#FAF5EC` | `#3B2A14` | `#92400E` | Artwork |
| Meadow | `#F4F8EC` | `#1F2D12` | `#3F6212` | Artwork |
| Bubbles | `#FDF4F0` | `#431A1A` | `#B91C1C` | Artwork |
| Ripple | `#EEF6FB` | `#0B2942` | `#1E40AF` | Artwork |
| Confetti | `#FFFDF7` | `#1F2937` | `#7C3AED` | Artwork |
| Marigold | `#FFD451` | `#2A1C00` | `#2A1C00` | Artwork |
| Blueprint | `#123A63` | `#EEF6FF` | `#7DD3FC` | Dark, artwork |
| Starfield | `#17153B` | `#F5F3FF` | `#FBBF24` | Dark, artwork |
| Aurora | `#08131F` | `#ECFEFF` | `#5EEAD4` | Dark, gradient |
| Contour | `#141416` | `#FAFAFA` | `#FAFAFA` | Dark, artwork |

## 9. Material to make

**Screenshots and short clips**

1. A published form on a phone, in an illustrated theme.
2. The builder with a question selected.
3. The theme gallery.
4. The template window.
5. The Logic diagram.
6. The results summary with drop-off.
7. Responses arriving in a Google Sheet.

Use made-up names and answers. Never show a real respondent's details.

**First pieces:** logo and icon, a one-page website, a 30-second screen recording, three example
forms people can try, and a link preview picture (1200 x 630).

## 10. Against other tools

Don't name competitors in public copy without checking the claim on the day you publish. An earlier
comparison is in [youform-comparison.md](youform-comparison.md); it is unverified research.

## 11. Before promoting it

| Item | Why it matters |
| --- | --- |
| Decide the name and buy a domain | `formora.com` and several variants are taken. No trademark search has been done. |
| Make a logo and icon | See section 6. |
| Add password reset | A user who forgets their password can't get back in. |
| Publish the Google app | Until then only listed test users can sign in with Google or connect Sheets. |
| Write a privacy policy and terms | People will be collecting others' personal details. |
| Check the hosting plan | Vercel's free plan doesn't allow commercial use. |
| Test on real phones | Testing so far used a computer's phone-size view. |
| Review the builder's look | Its layout was modelled closely on an existing form builder. Have this looked at before showing it widely. |
