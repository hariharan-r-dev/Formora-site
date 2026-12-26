# Formora pricing plan: free and paid features

Drafted **25 December 2026**. Owner decisions made the same day are in section 7. The site shows this split; the app does not yet enforce it. Last checked against `MARKETING_BRIEF.md` on 25 December 2026.

**Sources and limits**

- Competitor facts come from `youform-comparison.md`, which took them from youform.com/compare and youform.com/pricing. They are Youform's statements, not checked on the competitors' own sites.
- "Built" for Formora means listed in `MARKETING_BRIEF.md` section 3. Rows marked **check** need confirming in the app before the site says anything.
- Monthly costs are unknown. Prices rest on comparison only. See `SESSION_HANDOFF.md`, Pricing section.

## 1. The rule for the split

1. **Free has to beat the other free plans on what people compare first.** People open the free plans side by side. Youform and Tally give unlimited responses, logic, Google Sheets and signatures for nothing, so Formora's free plan must at least match them.
2. **Paid is what competitors also charge for, at about half the price.** Youform's Pro costs $29 a month ($20 yearly) and Tally's costs $29. A buyer who needs branding removal, advanced analytics or bigger files should find Formora Pro cheaper with the same things.
3. **Never charge for a feature Formora doesn't have.** Payments, email alerts, webhooks and team seats are not built. They are on the roadmap in section 5, not on the pricing page.
4. **Paid limits follow cost.** Storage, file size and video are what cost money. Responses and forms cost almost nothing, so they stay unlimited.

## 2. What Youform does (the closest comparison)

| | Free ($0) | Pro ($29, or $20 yearly) | Business ($89, or $60 yearly) |
| --- | --- | --- | --- |
| Forms and responses | Unlimited | Unlimited | Unlimited |
| Logic and calculations | Yes | Yes | Yes |
| Integrations (Sheets, Slack, Zapier, webhooks) | Yes | Yes | Yes |
| Signatures and uploads | Up to 10 MB a file | No file-size limit | No file-size limit |
| Video and audio answers | 25 a month | More | More |
| Branding | Youform badge | Removed, own logo | Removed |
| Payments (Stripe), own domain, fonts | No | Yes | Yes |
| Partial submissions, drop-off and advanced analytics | No | Yes | Yes |
| Team members | 1 | 3 | 5 |
| Email and SMS verification, activity log | No | No | Yes |

Tally, Typeform, Fillout and Jotform follow the same pattern. The free plan is a full builder, and the paid plans sell branding, analytics, custom domain, payments, bigger limits and teams.

## 3. Proposed Formora split

### Free: match or beat every competitor's free plan

| Feature | Built? | Why it is free | Beats |
| --- | --- | --- | --- |
| Unlimited responses | Yes | Everyone big offers it. Charging for it loses the comparison. ("Unlimited forms" is not supported by the brief, so the site does not say it) | Typeform (10), Jotform (100), Fillout (1,000) |
| All 25 kinds of question and screen | Yes | Core product | Wufoo and 123FormBuilder (10 fields a form) |
| Logic, scoring, calculations, earlier answers in later questions | Yes | Youform, Tally and Typeform all include them | Matches |
| Signatures | Yes | Free at Youform, paid at Typeform | Typeform |
| Themes (about two dozen), templates, your logo | Yes | Makes a first form look good | Matches |
| Link, QR code, embed code, closing date, response limit | Yes | Basic sharing | Matches |
| Views, starts and completion rate | Yes | Basic stats | Matches |
| Per-question summary, response table, CSV export | Yes | Basic results | Matches |
| Google Sheets copy | Yes | Youform and Tally include integrations | Matches |
| Buttons and messages in one of six languages, per form | Yes | Youform charges for more than one language | Youform |
| Files up to 10 MB each, with an account storage cap | **Check** (4 MB now) | Matches Youform's free limit. Raise from 4 MB only if storage costs allow | Matches |
| Video and audio answers, a monthly allowance | **Check** | Youform gives 25 a month | Matches |
| Data stored in Mumbai | Yes | A reason for Indian users to pick Formora | Youform (Ireland), Tally (Europe) |
| Formora badge on forms | Yes | Free users advertise Formora | n/a |

### Pro: what people pay for

| Feature | Built? | Competitor charges for it | Notes |
| --- | --- | --- | --- |
| Remove the Formora badge | Yes (free today) | Youform Pro, Fillout $49 | **Move from free to Pro.** The home page, price page and brief currently say it's free |
| Drop-off per question | Yes (free today) | Youform Pro, Typeform | **Move from free to Pro.** Keep views, starts and completion rate free |
| Larger files and more storage | Limits exist | Youform Pro (no limit) | Pro limit to be set from storage cost |
| Unlimited video and audio answers | **Check** | Youform Pro | Pro raises or removes the free allowance |
| Your own preview picture, title and icon for the link | Yes | Often paid | Light white-labelling. Could stay free if it feels too stingy |
| Custom domain | **Check** | Youform Pro | Build only if cheap to build |
| Extra form languages on one form | No | Youform charges | Unbuilt. Free plan keeps one language per form |

### Business: leave out for now

Youform's $89 plan sells email and SMS verification, an activity log and extra seats. None of that is built, and one person per account is the current model. Add a second paid plan only if a customer asks.

## 4. Suggested prices

| Plan | Monthly | Yearly (per month) | Compared with |
| --- | --- | --- | --- |
| Free | $0 | $0 | Same as Youform and Tally |
| Pro | **$15** | none shown | Fillout $19, Youform and Tally $29 |
| India | about ₹499 | about ₹399 | Formpey ₹499 |

**Decided 26 December 2026: $15 a month, not on sale.** The waitlist form asks whether people would pay it. The notes below were written for $19.

Confirm with 5 to 10 conversations. $9 was too low, since payment fees (4% + 40¢, plus 1.5% internationally, at Dodo Payments) would take about 10% of it. At $19, Pro matches Fillout and is about a third below Youform and Tally, so lead with design and Mumbai hosting, not price alone.

## 5. Gaps that stop Formora winning against Youform today

A buyer comparing the two at $19 against $29 will see these missing:

| Missing | Competitors | Build priority |
| --- | --- | --- |
| Email on each new response | Youform, Formpey, FormBharat | **High.** Table stakes, and cheap |
| Payments | Youform Pro, Tally, Formpey (UPI), FormBharat (UPI) | High for the Indian organiser market. Razorpay for UPI, or Dodo as Merchant of Record |
| Webhooks | Youform, Tally | Medium. Unlocks Zapier and Slack |
| Team members | Youform (3 and 5) | Low until someone asks |
| Partial submissions | Youform Pro | **Already built** (optional "save answers after every question"). Needs a free or Pro decision, see section 7 |
| Custom domain | Youform Pro | Medium, if hosting allows |

Until email alerts and webhooks exist, Formora Pro is a tool for people who care about design and results, not for teams wiring forms into other tools. Say that plainly rather than hiding it.

## 6. Where Formora can honestly win

- **Price:** about half of Youform and Tally.
- **Look:** one question at a time, themes and videos on every plan.
- **Data in Mumbai,** with prices in rupees.
- **Languages:** six for buttons and messages. Hindi and Tamil are included on the free plan.
- **Free forms don't lose basics:** logic, scoring and signatures are free.

Claims the brief forbids stay forbidden: no "free forever", no "secure" or "compliant", no customer numbers, no payment or notification claims until built.

## 7. Owner decisions (25 December 2026)

1. **Badge switch and per-question drop-off move from free to Pro.** Yes.
2. **File limit stays at 4 MB** on both plans.
3. **Custom domain and unlimited video: coming soon** (not built). The site labels them so.
4. **Email on each new response: build before launch.** Listed as coming soon on both plans.
5. **Pro price: $15 a month** (26 December 2026; it replaced $19). No yearly price is shown.

6. **Open:** saving answers after every question (unfinished responses) is built. Youform charges for it. Free or Pro? Also built and free on the site today: redirect at the end, hidden fields, popup, slider and email embeds (Youform charges for redirect).
7. **Wording:** the site says "unlimited responses" only. The brief supports no "unlimited forms", so that claim was removed. Video is "higher allowance", not "unlimited".

**Consequences**

- The app currently lets everyone switch off the badge and see drop-off. It must gate both behind Pro, or Free users keep them. Don't sell Pro until it does.
- Payments need a Pro checkout. Use Dodo Payments as planned. Fees at $15: about $1.2 on an international card (4% + 1.5% + 40¢), excluding the subscription surcharge.
- Larger storage and unlimited video need a Pro storage limit and a free monthly video allowance. Both limits are still to be set from costs.

## 8. After the decisions

- Update the `/pricing` page: rebuild the comparison table with Free and Pro columns, copying section 3.
- Update the home page "Everything is free" section.
- Update `MARKETING_BRIEF.md` and `.agents/product-marketing.md` (business model, claims table).
- Add the plan to `SESSION_HANDOFF.md`.
