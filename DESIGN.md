# Formora site design

Colours and shapes follow the look of mailcoach.app (viewed 20 December 2026). Font, wording and content are Formora's own. This replaces the colour proposal in MARKETING_BRIEF.md for the marketing site only. Updated 26 December 2026.

## Colours

The first three were sampled from a screenshot of the reference.

| Token | Hex | Used for |
| --- | --- | --- |
| `sky` | `#a3bdff` | Hero panel and picture panels |
| `ink` | `#142d6f` | Headings, text, buttons |
| `cream` | `#f6f4ef` | Page background |
| `soft` | `#3d4d7c` | Secondary text |
| `accent` | `#1d4ed8` | Highlights on white or cream. Too faint for small text on `sky` |
| `hover` | `#3461d6` | Menu link text on hover |
| white | `#ffffff` | Cards, navigation bar, use case panel |

Colours live in `src/app/globals.css`.

## Type

Geist. Headings are semibold with tight letter spacing.

| Where | Size |
| --- | --- |
| Hero headline | 72px from 640px width up, 48px below |
| Section headings | 36px, 48px from 640px width up |
| Header menu links | 16px, medium |
| Header logo | 20px, semibold |
| Buttons | 14px, semibold |

## Shape

- Buttons are pills. Filled buttons darken 20% on hover (ink mixed with black).
- The hero panel has 32px corners. Other large panels and cards have 24px corners.
- The header's white menu bar is a 44px-tall pill. Menu links turn the `hover` colour. Below 768px a menu icon replaces the bar.
- The header sits 48px in from the edges of the hero panel on desktop. Hero text stays in a centred 1152px column.
- Both page heroes have a 600px minimum height from 1024px width up.
- Sections are spaced about 56 to 80px apart.
- Both pages use small drawings of what the app does (`src/components/doodles.tsx`), one or two per section and never over text. No generic stars or sparkles. Below 1024px only the underlines show.
- Hand-drawn people share one style: white jumper, blue crayon strokes, see-through face, one dot eye, one mouth line.
- No shadows or gradients, except the small popup example in the share tabs. Contrast comes from flat colour blocks.

## Page order

**Home**

1. Header with a white navigation bar (menu icon on phones) and "Join waitlist"
2. Hero panel: headline left, text and an email box right, the white statement card overlapping the bottom edge
3. "See how easy it is" demo video with a play button, then a centred heading and three rows: a grid of question types, a clickable theme preview, and an example results panel
4. "Share it anywhere" tabs: text on the left, an example window on the right
5. "Unlimited responses, free to start" sky panel: centred heading and buttons, three example answer cards rising from the bottom (a cheering drawing on phones)
6. Footer

**Pricing**

1. Header and hero panel
2. Free and Pro cards (Pro has a dashed border and a "Coming soon" tag)
3. White panel with the Free vs Pro table
4. Questions (six collapsible items)
5. Navy call-to-action panel
6. Footer
