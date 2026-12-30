# Design

## World

SENP.AI teaches AI by letting you operate it. A plain white frame holds working demos, one per unit, and a small yellow cube lives in them. Character: hands-on, direct, a little cheeky.

The test for any new element: if the app's name were swapped, would this still fit some other app? If yes, make it specific to what the lesson does.

The first reference was [agentiquette.dev](https://www.agentiquette.dev/). Borrow its charm and its two-tone row icons, not its layout or artwork.

## Demos

`js/demos.js`, one per unit, in unit order. Loaded on demand. Welcome shows unit 1, Today and each unit page show their own.

- A stage: one solid level colour, white paper on it, white controls.
- It makes sense before anything is touched, and every control works by keyboard and is at least 44px.
- Kubi does the thing (walks the plug into the socket, walks an agent's steps) and reacts to the result.
- Invented data says it is an example. Prices come from `js/facts.js`.

## Kubi

A solid yellow cube with visible sides, dot eyes and thin limbs (`js/kubi.js`). Yellow belongs to Kubi and to the thing a demo points at.

Kubi is always attached to something: the demo it works, the progress track it walks, the list it stands on, the week's stack of blocks.

| Moment | Reaction |
|---|---|
| Idle | breathes, blinks, watches the pointer |
| Tapped | hops |
| Right answer | jumps with raised arms and small cubes bursting |
| Wrong answer | tilts its head and thinks; never sad or scolding |
| Prompt copied, homework ticked, setup answered | nods |
| Session finished | carries its block in, drops it, celebrates |
| Nothing to do | naps, and wakes when tapped |

## Colour

White page, ink text, ink main button. One colour per level, so colour says where you are: Beginner blue `#2457F5`, Intermediate green `#139A68`, Advanced coral `#EF5A3C`. Set `data-hue` and use `--hue`, `--hue-mid`, `--hue-ink` (text) and `--stage` (behind white text). Strong colour appears only in demos, icons, structures and progress. No tinted boxes for decoration.

## Type

Figtree only, weights 400, 500 and 600. Six sizes: 13, 15, 17, 20, 24 and 32px, plus 48px for the welcome heading on wide screens. Text is left-aligned; on wide screens the content column sits in the middle of the space beside the rail. Sentence case. Tabular numerals where numbers change.

Short captions, labels and buttons take no full stop.

## Shape

4px spacing grid. Three corner sizes: 8, 12 and 16px (4px only on the tiny chart blocks). Buttons are flat. Rows are separated by thin lines, not put in cards.

## Layout

A bottom bar below 900px, a 240px rail on the left from 900px. Today puts the week and homework beside the lesson from 1100px.

## Motion

- One curve for controls (`--ease`), 120 to 400ms.
- Bounce only for Kubi and for things that fall or slide in a demo.
- Only Kubi's breathing and blinking loop.
- Reduced motion shows still poses. No animation library.
