# Paddle Duel: GDD

## Pitch
Two paddles, one ball. First to 7 points wins.

## Core loop
Serve -> rally -> someone misses -> point -> serve again.

## Controls
Player: W / S or arrow keys, or drag on the screen. Esc or P pauses. Opponent: computer.

## Rules
- Ball speeds up 5% on every paddle hit, up to a maximum (added after BUG-1).
- Hit angle depends on where the ball meets the paddle, up to 60 degrees.
- The side that loses a point receives the next serve.

## Opponent
Slower than the player, with a new aiming error on every shot. It returns to the
middle when the ball moves away. Fast but sloppy plays better than slow but
precise (BUG-2).

## Look and sound
Black background, white shapes, a short beep on hits and points.
