# Form builders compared, and where Formora can stand out

Researched **17 December 2026**.

**Read this first**

- Competitor figures come from [youform.com/compare](https://youform.com/compare/) and the pages it
  links to. They are Youform's statements and were not checked on the competitors' own sites. Most
  were reviewed by Youform between September and December 2026.
- Formpey and FormBharat come from their own sites.
- Formora's side comes from [SESSION_HANDOFF.md](SESSION_HANDOFF.md). It is not live, so it has no
  users. Its planned price is in `PRICING_PLAN.md`.
- Formora's column was updated on **19 December 2026**, and its price and free-plan cells on **25 December 2026** (see `PRICING_PLAN.md`). Competitor figures were not rechecked.

## 1. All tools

Prices are per month unless stated.

| Tool | Free plan | Paid from | Good at | Weak point |
|---|---|---|---|---|
| **Formora (ours)** | Free plan, unlimited responses | Pro planned at $19 ($15 yearly), coming soon, not on sale | One question at a time, logic, scoring, video, drop-off stats | No users yet; no email notifications or payments; Google Sheets is the only integration |
| Youform | Unlimited responses, 1 user | $29 ($20 yearly) | Generous free plan, many integrations | Payments, branding removal, own domain are paid |
| Typeform | 10 responses | $39 (100 responses) | Polished design | Expensive, low limits |
| Google Forms | Free | Not stated | Simple, Google Sheets | Plain look; uploads need Google sign-in |
| Tally | Unlimited (fair use) | $29 | Document-style editor, free payments, EU data | Email check is on the $89 plan |
| Jotform | 5 forms, 100 responses | $39 | Approvals, many features | Small free plan |
| Fillout | 1,000 responses, unlimited seats | $19 | Large free plan, Airtable | Full branding removal is $49 |
| SurveyMonkey | 10 questions per survey | Not stated | Survey reports, can supply respondents | Very limited free plan |
| Qualtrics | 500 responses in total | Not stated | Research-grade surveys | Built for large research teams |
| Heyflow | 14-day trial only | €69 | Sales funnels | Expensive |
| SurveySparrow | 75 responses per quarter | Not stated | Deeper analysis | Very limited free plan |
| Paperform | 30 responses | $24 (yearly) | Payments, appointments | Small free plan |
| Formstack | 14-day trial only | $99 | Documents and signing | Expensive |
| Wufoo | 100 responses, 5 forms | $16.25 (yearly) | Old and simple | 10 fields per free form |
| Cognito Forms | 100 responses | $24 | Repeating sections, workflows | Small free plan |
| Zoho Forms | 500 responses, 3 forms | Not stated | Offline app, approvals | Best inside Zoho |
| Microsoft Forms | 200 responses per form | Not stated | Office users | No payments |
| 123FormBuilder | 100 responses, 5 forms | Not stated | Many form types | 10 fields per free form |
| Formsite | 10 stored results per form | $249.95 a year | Documents, reports | Very limited free plan |
| VideoAsk | Counted in video minutes | Not stated | Video conversations | Cost grows with video length |
| Formpey (India) | Unlimited, with branding | ₹499 (or ₹3,499 a year) | UPI through Razorpay, 0% commission | Only 10 question types |
| FormBharat (India) | Unlimited, early access | Not launched | UPI, WhatsApp share, data in India | Early stage |

Youform also lists Carrd, Leadpages and Luma. They are page builders, not form builders, and are
left out.

## 2. Features

✅ yes · 💰 paid · 🟡 partly · ❌ no · ? not stated

| Feature | Formora | Youform | Typeform | Tally | Formpey | FormBharat |
|---|---|---|---|---|---|---|
| One question at a time | ✅ | ✅ | ✅ | ✅ | ? | ? |
| Logic and scoring | ✅ | ✅ | ✅ | ✅ | 🟡 logic | 🟡 logic |
| Signature | ✅ | ✅ | 💰 | ? | ? | ✅ |
| Question as a video | ✅ | ✅ | ✅ | ? | ? | ? |
| Drop-off stats | ✅ | 💰 | 💰 | ? | ? | ? |
| Payments | ❌ | 💰 Stripe | ? | ✅ Stripe | ✅ UPI | ✅ UPI |
| Email on new response | ❌ | ✅ | ? | ? | ✅ | ✅ |
| Sheets, webhooks | 🟡 Sheets | ✅ | ? | ✅ | ? | ✅ |
| Automatic WhatsApp message | ❌ | ? | ? | ? | ? | ? |
| More than one language | 🟡 one of six per form | 💰 | ✅ | ? | ? | ? |
| Data hosted in India | ✅ (Mumbai) | ❌ (Ireland, files in Asia-Pacific) | ? | ❌ (Europe) | ? | ✅ (their claim) |

## 3. Where the gap is

**Not a gap:** unlimited free responses (Youform, Tally), UPI payment forms (Formpey, FormBharat),
AI building (Youform, FormBharat), more question types (everyone).

**Best opening:** registration and fee forms for small Indian organisers (coaching classes, events,
clubs, workshops), in their own language.

| # | What | Why it stands out | Effort |
|---|---|---|---|
| 1 | A response counts only after the payment is confirmed by the gateway, then seats reduce and a receipt is issued | Stops fake "I paid" entries. No page read says it does this, but none rules it out, so test Formpey first | Medium to large |
| 2 | Tamil, Hindi and English on the same form, free | Youform charges for extra languages | Medium |
| 3 | Seat limit, close date, "form full" message | Needed for events. Already next on the task list. Others have it | Small |
| 4 | Automatic WhatsApp confirmation to the respondent | Not stated by any tool read | Large: needs Meta business approval, costs about ₹0.115 a message (reported) |
| 5 | Trust: data in Mumbai, consent box, one-click delete, auto-delete after N days | India's data protection duties start around 13 May 2027 | Small to medium |
| 6 | Price in rupees, pay per event (for example ₹199 for one form for 30 days) | Organisers with a few events a year avoid subscriptions. Price is a guess to test | Medium |

## 4. Order of work

1. ~~Move the Supabase project to Mumbai.~~ Done on 17 December.
2. ~~Access controls (item 3).~~ Done on 19 December.
3. Deploy, add password reset. **Next.** Vercel's free plan does not allow commercial use.
4. Talk to 10 organisers before building payments.
5. Razorpay payments with confirmation (item 1), then languages, then WhatsApp.

## Limits of this research

- Competitor claims are unverified. "Not stated" does not mean the feature is missing.
- Carrd, Leadpages, Luma, Youform's terms and integration list were not read.
- DPDP and WhatsApp figures come from search summaries of law-firm and news pages. Check them
  before relying on them.

## Other sources

- [Formpey](https://formpey.com/), [FormBharat](https://formbharat.com/)
- [DPDP timeline (Taxmann)](https://www.taxmann.com/post/blog/analysis-indias-dpdp-act-and-rules/)
- [WhatsApp pricing (Meta)](https://developers.facebook.com/docs/whatsapp/pricing)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
