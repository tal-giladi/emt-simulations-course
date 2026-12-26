# EMT simulations

One HTML player, one file per case (`simulations/player/cases/`). Open `simulations/player/index.html` through any local web server.
Tests: `node tests/run.js`, `node tests/woman-67.js` and `node tests/cases.js` (`node tests/cases.js <case id> 1` prints a whole conversation).
The plan and the standard for every case: `curriculum/plan.md`.

Training material only. Drafts, not reviewed by a clinician, and not a replacement for your protocol.

The learner can name the diagnosis at any time (`dx.js` judges it) and ends the call with Finish. Missing treatment, ALS or transport shows in the summary.
A new home case: copy one that uses `EMT_HOME` (`cases/base.js`), add it to `index.html` and `tests/cases.js`.
`index.html?case=<case id>` opens one case.

Cases (all drafts, not clinically reviewed). Spoilers are in the first line of each file.

- In the player: `woman-67-unwell-at-home`, `man-58-acting-strange`, `woman-34-after-dinner`, `woman-76-confused`, `man-79-cant-sleep`, `man-81-weak-in-bed`
- Written, not in the player: `young-man-outside-bar`
