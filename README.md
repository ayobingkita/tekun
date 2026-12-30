# SENP.AI

A free AI course and progress tracker that runs in the browser. 72 short sessions across three levels, from a first prompt to a capstone project. You choose your learning days.

It is written for people who do not code, in English and Indonesian. Add `?lang=id` to the address to open it in Indonesian.

## What is inside

- Pre-test that suggests where to start
- Weekly plan, streak and calendar reminders
- Five steps per session: recall, learn, check, practise, homework
- Lessons told as a story, ending with a recap and a worked example
- Terms you can tap to see what they mean
- A working demo for each of the 18 units, and nine exercises inside lessons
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
| Lessons | `js/data/en/unit01.js` to `unit18.js`, and the same files in `js/data/id/` |
| Word meanings | `js/data/en/glossary.js`, `js/data/id/glossary.js` |
| Screen text | `t('English', 'Indonesia')` next to where it shows |
| Model names, prices, the "checked on" date | `js/facts.js` |
| Pre-test questions | `js/data/pretest.js` |
| Toolbox links | `js/data/toolbox.js` |

Change both languages together. A test fails if a lesson differs in shape between them.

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

Figtree, under the SIL Open Font License (see `fonts/`).
