// QA for Paddle Duel. Run: node tools/paddle-duel/test.js
const L = require("../../assets/games/paddle-duel/logic.js"), C = L.C;
let failed = 0;
const check = (name, ok, info = "") => { if (!ok) failed++; console.log((ok ? "PASS " : "FAIL ") + name + (info ? "  (" + info + ")" : "")); };
const rng = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const DT = 1 / 120;

// Slice 1: movement and walls
{ const g = L.create(rng(1)); for (let i = 0; i < 600; i++) L.step(g, DT, -1, 1);
  check("paddles stop at the edges", g.left.y === C.PADDLE_H / 2 && g.right.y === C.H - C.PADDLE_H / 2); }
{ const g = L.create(rng(1)); g.wait = 0; g.ball.vx = 10; g.ball.vy = 200; let walls = 0, out = false;
  for (let i = 0; i < 600; i++) { walls += L.step(g, DT, 0, 0).includes("wall"); out = out || g.ball.y < 0 || g.ball.y > C.H; }
  check("ball bounces off both walls and stays in", walls >= 4 && !out, walls + " bounces"); }

// Slice 2: paddle angle, scoring, serve reset
const shot = off => { const g = L.create(rng(1)); g.wait = 0; g.ball.x = 40; g.ball.y = 100 + off; g.ball.vx = -130;
  for (let i = 0; i < 60 && g.ball.vx < 0; i++) L.step(g, DT, 0, 0); return g.ball; };
check("hit angle follows the contact point", shot(-15).vy < -50 && Math.abs(shot(0).vy) < 1 && shot(15).vy > 50);
{ const g = L.create(rng(1)); g.wait = 0; g.ball.vx = -130; g.left.y = 180; let ev = [];
  for (let i = 0; i < 300 && !ev.includes("point"); i++) ev = L.step(g, DT, 0, 0);
  check("a miss scores and resets the serve", g.score[1] === 1 && g.ball.x === C.W / 2 && g.wait > 0 && g.serveTo === -1); }
// Two perfect players: how long can a rally run before the rules break?
{ let worst = Infinity, top = 0;
  for (let s = 1; s <= 50; s++) { const g = L.create(rng(s)); const r = rng(s + 99); let n = 0;
    for (let i = 0; i < 120 * 300; i++) { const off = (r() - 0.5) * 30;
      g.left.y = g.right.y = Math.max(17, Math.min(183, g.ball.y + off));
      const ev = L.step(g, DT, 0, 0); top = Math.max(top, g.speed); if (ev.includes("paddle")) n = g.rally; if (ev.includes("point")) break; }
    worst = Math.min(worst, n); }
  check("ball never passes through a paddle that is in the right place", worst >= 200, "shortest rally " + worst + ", top speed " + Math.round(top)); }

// Slice 3: opponent, win, restart
// A simulated player: sees the ball late, aims with an error, never exceeds paddle speed.
function match(seed, lag, error) {
  const g = L.create(rng(seed)), r = rng(seed + 7), seen = []; let aim = 0, t = 0;
  while (g.winner < 0 && t < 1800) {
    seen.push(g.ball.y); if (seen.length > lag / DT) seen.shift();
    const target = g.ball.vx < 0 ? seen[0] + aim : 100;
    const ev = L.step(g, DT, (target - g.left.y) / 6, L.cpu(g));
    if (ev.includes("paddle")) aim = (r() - 0.5) * 2 * error;
    t += DT;
  }
  return { g, t };
}
const season = (lag, error) => { let wins = 0, time = 0, stuck = 0, N = 300;
  for (let s = 1; s <= N; s++) { const m = match(s * 31, lag, error); wins += m.g.winner === 0; stuck += m.g.winner < 0; time += m.t; }
  return { win: Math.round(100 * wins / N), min: (time / N / 60).toFixed(1), stuck }; };
const show = o => o.win + "% wins, " + o.min + " min a match, " + o.stuck + " unfinished";
{ const { g } = match(5, 0.1, 10); check("first to 7 wins and play stops", Math.max(...g.score) === 7 && L.step(g, DT, 0, 0).length === 0, g.score.join("-"));
  const n = L.create(); check("a new game starts at 0-0", n.score.join() === "0,0" && n.winner < 0); }
const sharp = season(0.08, 10), average = season(0.15, 18), beginner = season(0.22, 24);
check("a sharp player usually wins", sharp.win >= 65 && sharp.win < 100, show(sharp));
check("an average player gets a fair match", average.win >= 35 && average.win <= 65, show(average));
check("a beginner can still win sometimes", beginner.win >= 8, show(beginner));
check("every match ends", sharp.stuck + average.stuck + beginner.stuck === 0);
module.exports = { check, rng, DT };
if (require.main === module) { console.log(failed ? failed + " failed" : "all passed"); process.exitCode = failed ? 1 : 0; }
