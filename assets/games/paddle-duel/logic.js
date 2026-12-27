// Paddle Duel: game rules only (no drawing, sound or input), so they can be tested in Node.
(function (root) {
  "use strict";

  var C = {
    W: 320, H: 200,
    PADDLE_W: 6, PADDLE_H: 34, PADDLE_X: 12, PADDLE_SPEED: 190,
    BALL: 6, SERVE_SPEED: 130, SPEED_UP: 1.05, MAX_SPEED: 340, MAX_ANGLE: Math.PI / 3,
    SERVE_DELAY: 0.8, WIN: 7,
    CPU_SPEED: 0.8, CPU_ERROR: 23
  };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function create(random) {
    var g = {
      left: { y: C.H / 2 }, right: { y: C.H / 2 },
      ball: { x: C.W / 2, y: C.H / 2, vx: 0, vy: 0 },
      score: [0, 0], speed: C.SERVE_SPEED, wait: C.SERVE_DELAY, serveTo: 1,
      rally: 0, winner: -1, cpuAim: 0, random: random || Math.random
    };
    return g;
  }

  function serve(g) {
    var angle = (g.random() - 0.5) * Math.PI / 3;
    g.speed = C.SERVE_SPEED;
    g.ball.vx = Math.cos(angle) * g.speed * g.serveTo;
    g.ball.vy = Math.sin(angle) * g.speed;
  }

  function resetBall(g, serveTo) {
    g.ball.x = C.W / 2; g.ball.y = C.H / 2; g.ball.vx = g.ball.vy = 0;
    g.serveTo = serveTo; g.wait = C.SERVE_DELAY; g.rally = 0;
  }

  function movePaddle(p, dir, dt) {
    p.y = clamp(p.y + clamp(dir, -1, 1) * C.PADDLE_SPEED * dt, C.PADDLE_H / 2, C.H - C.PADDLE_H / 2);
  }

  function hitPaddle(g, p, side) {
    var b = g.ball, half = (C.PADDLE_H + C.BALL) / 2;
    if (Math.abs(b.y - p.y) > half) return false;
    var angle = clamp((b.y - p.y) / half, -1, 1) * C.MAX_ANGLE;
    g.speed = Math.min(g.speed * C.SPEED_UP, C.MAX_SPEED); // uncapped, the ball outruns the collision check
    g.rally++;
    b.vx = Math.cos(angle) * g.speed * side;
    b.vy = Math.sin(angle) * g.speed;
    return true;
  }

  // The computer chases the ball, slower than the player and with a new aiming
  // error on every shot. It drifts back to the middle when the ball moves away.
  function cpu(g) {
    var target = g.ball.vx > 0 ? g.ball.y + g.cpuAim : C.H / 2;
    return clamp((target - g.right.y) / 8, -1, 1) * C.CPU_SPEED;
  }

  function point(g, who) {
    g.score[who]++;
    resetBall(g, who === 0 ? 1 : -1);
    if (g.score[who] >= C.WIN) g.winner = who;
    return g.winner >= 0 ? "win" : "point";
  }

  // Advances the game. left/right are -1 (up) to 1 (down). Returns what happened.
  function step(g, dt, left, right) {
    var events = [], b = g.ball, r = C.BALL / 2;
    if (g.winner >= 0) return events;
    movePaddle(g.left, left, dt);
    movePaddle(g.right, right, dt);
    if (g.wait > 0) {
      g.wait -= dt;
      if (g.wait <= 0) serve(g);
      return events;
    }
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.y < r) { b.y = r; b.vy = Math.abs(b.vy); events.push("wall"); }
    if (b.y > C.H - r) { b.y = C.H - r; b.vy = -Math.abs(b.vy); events.push("wall"); }

    var faceL = C.PADDLE_X + C.PADDLE_W + r, faceR = C.W - faceL;
    if (b.vx < 0 && b.x <= faceL && b.x >= C.PADDLE_X && hitPaddle(g, g.left, 1)) {
      b.x = faceL; g.cpuAim = (g.random() - 0.5) * 2 * C.CPU_ERROR; events.push("paddle");
    }
    if (b.vx > 0 && b.x >= faceR && b.x <= C.W - C.PADDLE_X && hitPaddle(g, g.right, -1)) { b.x = faceR; events.push("paddle"); }

    if (b.x < -C.BALL) events.push(point(g, 1));
    else if (b.x > C.W + C.BALL) events.push(point(g, 0));
    return events;
  }

  var api = { C: C, create: create, step: step, cpu: cpu };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PaddleDuelLogic = api;
})(typeof window === "undefined" ? globalThis : window);
