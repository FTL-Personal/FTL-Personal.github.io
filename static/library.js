(function () {
  var q = document.getElementById('q'), grid = document.getElementById('grid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.card'));
  var catBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter-cat]'));
  var altBtn = document.getElementById('altOnly'), count = document.getElementById('count'), empty = document.getElementById('empty');
  var state = { cat: '', alt: false, text: '' };
  function apply() {
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (!state.cat || c.dataset.cat === state.cat) && (!state.alt || c.dataset.alt === 'yes') &&
        (!state.text || c.dataset.search.indexOf(state.text) !== -1);
      c.hidden = !ok; if (ok) shown++;
    });
    count.textContent = shown + (shown === 1 ? ' recipe' : ' recipes');
    empty.hidden = shown !== 0;
  }
  catBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.cat = b.dataset.filterCat;
      catBtns.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      apply();
    });
  });
  altBtn.addEventListener('click', function () {
    state.alt = !state.alt; altBtn.setAttribute('aria-pressed', state.alt ? 'true' : 'false'); apply();
  });
  q.addEventListener('input', function () { state.text = q.value.trim().toLowerCase(); apply(); });
})();
