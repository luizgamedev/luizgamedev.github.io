# Bugs

| ID | Severity | What happened | Steps | Status |
| --- | --- | --- | --- | --- |
| BUG-1 | 1 | The ball passes through a paddle in the right place. Speed had no limit and reached 2,811 px/s. | Keep a rally going for about 45 hits. | Fixed: speed capped at 340. Shortest rally in the same test is now 305 hits. |
| BUG-2 | 2 | The opponent is almost unbeatable: an average simulated player wins 1% of matches. | Run 300 simulated matches. | Fixed: faster opponent with a larger aiming error. Now 46%. |
| BUG-3 | 2 | Clicking the sound button pauses the match. | Start, click "Sound: on". | Fixed: the button no longer takes focus from the game. |
