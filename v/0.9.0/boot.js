// Loading layer shown from the first paint until the game's first screen is built (external file: CSP script-src 'self').
// The game reports preload progress through window.__boot and calls done() when the select screen exists.
(function () {
  var el = document.getElementById('boot');
  if (!el) return;
  var fill = document.getElementById('boot-fill'), msg = document.getElementById('boot-msg');
  var finished = false, started = false;
  function say(text) { if (msg) msg.textContent = text; }
  // Can this browser draw the game at all? (A throwaway context, released at once. The game still tries to start either way.)
  var noGL = false;
  try {
    var c = document.createElement('canvas');
    var gl = c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl');
    noGL = !gl;
    var lose = gl && gl.getExtension && gl.getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
  } catch (e) { noGL = true; }
  var NO_GL = 'THIS BROWSER HAS WEBGL TURNED OFF AND THE GAME NEEDS IT. TRY AN UP-TO-DATE CHROME, SAFARI, FIREFOX OR EDGE.';
  function fail(text) { if (finished) return; el.className = 'fail'; say(noGL ? NO_GL : text); }
  if (noGL) say(NO_GL);
  window.__boot = {
    progress: function (p) {
      if (finished) return;
      if (!started) { started = true; el.className = 'on'; if (!noGL) say('LOADING'); }
      if (fill) fill.style.width = Math.max(6, Math.min(100, Math.round(p * 100))) + '%';
    },
    done: function () {
      if (finished) return;
      finished = true;
      if (noGL) {   // without WebGL the picture comes out wrong: keep the explanation up, one tap dismisses it
        el.className = 'fail'; say(NO_GL + ' TAP HERE TO TRY ANYWAY.');
        el.addEventListener('pointerdown', function () { if (el.parentNode) el.parentNode.removeChild(el); });
        return;
      }
      el.className = 'out';   // fades by CSS; no timer needed, the layer ends up hidden and click-through
      el.addEventListener('transitionend', function () { if (el.parentNode) el.parentNode.removeChild(el); });
    }
  };
  // A script that never arrives, or a start-up crash, would otherwise leave "LOADING" on screen for ever.
  window.addEventListener('error', function (e) {
    var t = e && e.target;
    if (t && t.tagName === 'SCRIPT') { if (!started) fail('COULD NOT LOAD THE GAME. CHECK THE CONNECTION AND RELOAD.'); }
    else if (t === window) fail('THE GAME COULD NOT START IN THIS BROWSER. TRY AN UP-TO-DATE CHROME, SAFARI, FIREFOX OR EDGE.');
  }, true);
  setTimeout(function () { if (!finished && el.className !== 'fail' && !noGL) say('STILL LOADING. SLOW CONNECTION?'); }, 20000);
})();
