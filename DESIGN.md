# Formora site design

Colours and shapes follow the look of mailcoach.app (viewed 20 December 2026). Font, wording and content are Formora's own. This replaces the colour proposal in MARKETING_BRIEF.md for the marketing site only.

## Colours

The first three were sampled from a screenshot of the reference.

| Token | Hex | Used for |
| --- | --- | --- |
| `sky` | `#a3bdff` | Hero panel and picture panels |
| `ink` | `#142d6f` | Headings, text, buttons, statement card |
| `cream` | `#f6f4ef` | Page background |
| `soft` | `#3d4d7c` | Secondary text |
| `accent` | `#1d4ed8` | Highlights on white or cream. Too faint for small text on `sky` |
| white | `#ffffff` | Cards, navigation bar, use case panel |

Colours live in `src/app/globals.css`.

## Type

Geist. Headings are semibold with tight letter spacing. The hero headline goes up to 96px.

## Shape

- Buttons are pills.
- Large panels and cards have 24px corners.
- No shadows or gradients. Contrast comes from flat colour blocks.

## Page order

1. Header with a white navigation bar
2. Hero panel: headline left, text right, an example card overlapping the bottom edge
3. Centred heading, then rows that alternate text and picture
4. Tilted navy statement card
5. White panel with use cases
6. Free feature list and buttons
7. Footer
