# Dev log

## 2026-12-27
- Done: slices 1 to 4. Rules are in logic.js, separate from drawing and input,
  so QA can test them without a browser (`node tools/paddle-duel/test.js`).
- Decided: tune the opponent with simulated players (sharp, average, beginner)
  instead of guessing. They win 99%, 46% and 26% of matches.
- Decided: the game reads keys only while it has focus, and pauses when it loses
  focus or scrolls away, because it lives inside an article.
- Next: a person needs to play it. Then close gold and write the postmortem.
