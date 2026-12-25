# Design

## World

Toy blocks on a table. A unit is a structure of four blocks; each finished session places one. A finished structure gets eyes. The blocks are the only loud thing; everything around them stays neutral.

## Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| page | #F3F4F6 | #121316 | background |
| card | #FFFFFF | #1B1D21 | surfaces |
| sunk | #ECEEF1 | #25282E | tracks, quiet fills |
| ink | #17191C | #ECEEF1 | text |
| muted | #565B64 | #A8AEB8 | secondary text |
| line-strong | #858B95 | #6F7682 | control borders (3:1) |
| primary | #17191C | #ECEEF1 | the one main button |

Blue #2F6BFF, yellow #FFC42E, green #1FA86A and red #F2543D belong to the blocks and always mean progress or an answer. Never decoration.

## Type

Gabarito 600 for headings, Atkinson Hyperlegible Next for reading, 16px base. Sentence case. Tabular numerals wherever numbers change.

## Shape and space

4px grid. Cards 16px radius, buttons 12px, targets at least 44px. No card inside a card, no one-sided accent bars, no gradients.

## Motion

- Ease out: `cubic-bezier(0.23, 1, 0.32, 1)`
- Press 140ms, screen slide 260ms, block drop 640ms (the one showpiece)
- Transform and opacity only, no loops
- Hover only on devices that hover; reduced motion removes movement
