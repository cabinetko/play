(function () {
  // Archived CABINET KO build (v0.10.1). A newer build sent a replay / tournament code here:
  // put it back into the address so this version's own engine plays it.
  try {
    var v = sessionStorage.getItem('cko_open');
    if (v) {
      sessionStorage.removeItem('cko_open');
      if (/^[rt]=[A-Za-z0-9_-]{16,400000}$/.test(v)) history.replaceState(null, '', location.pathname + '#' + v);
    }
  } catch (e) {
    // storage blocked: the page still works as a normal old build
  }
  // Saved data: this old build may READ the player's settings and libraries, but everything it
  // WRITES goes to its own "v0.10.1:" keys, so it can never damage what the live version stores.
  try {
    var L = window.localStorage, SP = Storage.prototype, P = 'v0.10.1:', GONE = '\u0000gone';
    var get = SP.getItem, set = SP.setItem, del = SP.removeItem;
    SP.getItem = function (k) {
      if (this !== L) return get.call(this, k);
      var v = get.call(this, P + k);
      return v === GONE ? null : v !== null ? v : get.call(this, k);
    };
    SP.setItem = function (k, v) { return set.call(this, this === L ? P + k : k, v); };
    SP.removeItem = function (k) { return this === L ? set.call(this, P + k, GONE) : del.call(this, k); };
  } catch (e) {
    // no storage at all
  }
  document.title = 'CABINET KO v0.10.1 (archive)';
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('a');
    a.href = '/'; a.textContent = 'ARCHIVED BUILD v0.10.1 - OPEN THE LATEST VERSION';
    var s = a.style;
    s.position = 'fixed'; s.left = '50%'; s.bottom = '6px'; s.transform = 'translateX(-50%)'; s.zIndex = '40';
    s.font = "9px 'Press Start 2P', system-ui, sans-serif"; s.color = '#aab8d8'; s.textDecoration = 'none';
    s.background = 'rgba(11,16,32,0.9)'; s.border = '1px solid #3a4a72'; s.padding = '5px 8px'; s.whiteSpace = 'nowrap';
    s.transition = 'opacity 1s';
    document.body.appendChild(a);
    setTimeout(function () { s.opacity = '0'; setTimeout(function () { a.remove(); }, 1100); }, 9000);
  });
})();
