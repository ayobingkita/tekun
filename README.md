# Tekun

A free AI course and progress tracker that runs in the browser. 72 short sessions across three levels, from a first prompt to a capstone project. You choose your learning days.

*Tekun* is Indonesian for diligent: the one who keeps at it.

## What is inside

- Pre-test that suggests where to start
- Weekly plan, streak and calendar reminders
- Five steps per session: recall, learn, check, practise, homework
- Nine small interactive exercises
- A project every fourth session
- Toolbox of checked tools and free courses

Progress stays in your browser. Use **Progress → Save backup** to move it to another device.

## Run it

```
node tools/serve.mjs
```

Then open http://localhost:4175. There is no build step and nothing to install.

## Change it

| To change | Edit |
|---|---|
| Lessons | `js/data/level1.js`, `level2.js`, `level3.js` |
| Model names, prices, the "checked on" date | `js/facts.js` |
| Pre-test questions | `js/data/pretest.js` |
| Toolbox links | `js/data/toolbox.js` |

After editing any file the site serves:

```
node tools/stamp-sw.mjs
```

```
node --test
```

The first command updates the offline cache version. A test fails if you forget it.

To check that Toolbox links still open:

```
node tools/check-links.mjs
```

## Fonts

Gabarito and Atkinson Hyperlegible Next, both under the SIL Open Font License (see `fonts/`).
