// Paddle Duel: drawing, sound and input. The rules are in logic.js.
(function () {
  "use strict";
  var L = window.PaddleDuelLogic, root = document.querySelector("[data-paddle-duel]");
  if (!L || !root) return;

  var C = L.C, STEP = 1 / 120;
  var canvas = root.querySelector("canvas"), ctx = canvas.getContext("2d");
  var overlay = root.querySelector(".game-overlay"), title = root.querySelector(".game-title");
  var button = root.querySelector(".game-start"), mute = root.querySelector(".game-mute");
  var status = root.querySelector(".game-status");
  var UP = ["ArrowUp", "KeyW"], DOWN = ["ArrowDown", "KeyS"];
  var game = L.create(), state = "ready", keys = {}, touchY = null, last = 0, left = 0, frame = 0;
  var audio = null, sound = true;

  function beep(freq, length) {
    if (!sound || !audio) return;
    var osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + length);
  }

  function play(event) {
    if (event === "wall") beep(220, 0.05);
    else if (event === "paddle") beep(440, 0.06);
    else if (event === "point") beep(150, 0.3);
    else if (event === "win") beep(game.winner === 0 ? 660 : 110, 0.6);
  }

  function draw() {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, C.W, C.H);
    ctx.fillStyle = "#555";
    for (var y = 4; y < C.H; y += 12) ctx.fillRect(C.W / 2 - 1, y, 2, 6);
    ctx.fillStyle = "#fff";
    ctx.font = '16px "Press Start 2P", monospace';
    ctx.textAlign = "center";
    ctx.fillText(game.score[0], C.W / 2 - 40, 28);
    ctx.fillText(game.score[1], C.W / 2 + 40, 28);
    ctx.fillRect(C.PADDLE_X, Math.round(game.left.y - C.PADDLE_H / 2), C.PADDLE_W, C.PADDLE_H);
    ctx.fillRect(C.W - C.PADDLE_X - C.PADDLE_W, Math.round(game.right.y - C.PADDLE_H / 2), C.PADDLE_W, C.PADDLE_H);
    ctx.fillRect(Math.round(game.ball.x - C.BALL / 2), Math.round(game.ball.y - C.BALL / 2), C.BALL, C.BALL);
  }

  function direction() {
    if (touchY !== null) return (touchY - game.left.y) / 4;
    var held = function (code) { return keys[code]; };
    return (DOWN.some(held) ? 1 : 0) - (UP.some(held) ? 1 : 0);
  }

  function show(next, heading, label) {
    state = next;
    cancelAnimationFrame(frame);
    keys = {};
    touchY = null;
    title.textContent = heading;
    button.textContent = label;
    overlay.hidden = false;
    root.classList.remove("is-playing");
  }

  function pause() { if (state === "playing") show("paused", "Paused", "Resume"); }

  function loop(now) {
    left += Math.min((now - last) / 1000, 0.05);
    last = now;
    while (left >= STEP && state === "playing") {
      left -= STEP;
      L.step(game, STEP, direction(), L.cpu(game)).forEach(function (event) {
        play(event);
        if (event === "point") status.textContent = "You " + game.score[0] + ", computer " + game.score[1];
        if (event === "win") {
          var result = (game.winner === 0 ? "You win " : "You lose ") + game.score.join("-");
          status.textContent = result;
          show("over", result, "Play again");
          button.focus({ preventScroll: true });
        }
      });
    }
    draw();
    if (state === "playing") frame = requestAnimationFrame(loop);
  }

  function start() {
    if (state !== "paused") { game = L.create(); status.textContent = ""; }
    if (!audio && window.AudioContext) audio = new AudioContext();
    if (audio && audio.state === "suspended") audio.resume();
    state = "playing";
    overlay.hidden = true;
    root.classList.add("is-playing");
    canvas.focus({ preventScroll: true });
    left = 0;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  }

  // Keys are read only while the game has focus, so the page still scrolls normally.
  canvas.addEventListener("keydown", function (e) {
    if (state !== "playing" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === "Escape" || e.code === "KeyP") { pause(); button.focus({ preventScroll: true }); return; }
    if (UP.concat(DOWN).indexOf(e.code) < 0) return;
    e.preventDefault();
    touchY = null;
    keys[e.code] = true;
  });
  canvas.addEventListener("keyup", function (e) { keys[e.code] = false; });
  canvas.addEventListener("blur", pause);

  function point(e) {
    var box = canvas.getBoundingClientRect();
    touchY = (e.clientY - box.top) / box.height * C.H;
  }
  canvas.addEventListener("pointerdown", function (e) {
    if (state !== "playing") return;
    canvas.setPointerCapture(e.pointerId);
    point(e);
  });
  canvas.addEventListener("pointermove", function (e) { if (touchY !== null) point(e); });
  ["pointerup", "pointercancel"].forEach(function (name) {
    canvas.addEventListener(name, function () { touchY = null; });
  });

  button.addEventListener("click", start);
  // Keep focus on the game when the sound button is clicked; losing it would pause.
  mute.addEventListener("mousedown", function (e) { if (state === "playing") e.preventDefault(); });
  mute.addEventListener("click", function () {
    sound = !sound;
    mute.textContent = sound ? "Sound: on" : "Sound: off";
  });
  document.addEventListener("visibilitychange", function () { if (document.hidden) pause(); });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) { if (!entries[0].isIntersecting) pause(); }).observe(canvas);
  }

  overlay.hidden = false;
  mute.hidden = false;
  draw();
  if (document.fonts && document.fonts.load) document.fonts.load('16px "Press Start 2P"').then(draw);
})();
