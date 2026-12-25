# Design

## World

A white guidebook that a small block character lives in. Every unit has its own colour and its own little animated story. Colour is visible from the first visit, before anything is finished.

The reference is [agentiquette.dev](https://www.agentiquette.dev/): a white page, centred titles, a character, bright two-tone icons and diagrams you step through. Borrow the charm, not the artwork.

## Kubi

An original yellow block with big eyes, arms and feet (`js/kubi.js`). Yellow belongs to Kubi only.

| Moment | Reaction |
|---|---|
| Idle | breathes, blinks, watches the pointer |
| Tapped | hops |
| Right answer | jumps with raised arms and block confetti |
| Wrong answer | tilts its head and thinks; never sad or scolding |
| Prompt copied, homework ticked, answer chosen in setup | nods |
| Session finished | carries the block in, drops it, celebrates |
| Nothing to do | naps, and wakes when tapped |

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| page, card | #FFFFFF | #14131F, #1B1A2B | background, surfaces |
| ink | #1B1A33 | #F0F0FA | text and the main button |
| muted | see `css/app.css` | | secondary text |

Six unit colours, repeating across the 18 units: blue #2457F5, coral #FF6B4A, green #19B37A, pink #F2609E, teal #12A5B8, orange #FF8A1F. Set `data-hue` on any element and use `--hue` (strong), `--hue-mid`, `--hue-deep`, `--hue-pale` (backgrounds) and `--hue-ink` (text). The root element carries the current unit's hue.

Unfinished pieces are pale with a dashed edge in the same hue. Never grey them out.

## Type

Gabarito for headings, large and usually centred. Figtree for reading, 17px base. Sentence case. Tabular numerals wherever numbers change.

## Shape and space

White page, thin dividers and open space rather than stacked cards. Lists are rows with a unit tile. Buttons and answers have a solid bottom edge and push down when pressed. Targets at least 44px. Icons are two-tone SVG, never emoji.

## Motion

- Unit scenes (`js/scenes.js`) tell one short story, then rest. Tapping replays it.
- A tapped unit icon grows into its scene (view transition).
- Spring easing for Kubi and blocks; controls take 120 to 250ms.
- Scene and arc loops pause off screen; hidden tabs pause everything. Reduced motion shows still poses.
- No animation library.
