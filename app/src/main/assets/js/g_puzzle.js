/* ===== بازی ۴: پازل چهار فصل ===== */
(function(){
  "use strict";
  var MS = window.MS;

  function run(area, api){
    api.say('instr_puzzle');
    var scenes = MS.DATA.PUZZLE_SCENES;
    var idx = MS.store.get('ms_pz_idx', 0);
    MS.store.set('ms_pz_idx', (idx + 1) % scenes.length);
    var scene = scenes[idx % scenes.length];

    var N = 3;
    var wrap = MS.el('div', 'puzzle-wrap');
    var left = MS.el('div');
    left.style.display = 'flex';
    left.style.flexDirection = 'column';
    left.style.alignItems = 'center';
    left.style.gap = '8px';

    var grid = MS.el('div', 'puzzle-grid');
    grid.style.direction = 'ltr';
    grid.style.gridTemplateColumns = 'repeat(3,1fr)';

    var mini = MS.el('div', 'pz-mini');
    mini.style.backgroundImage = 'url(' + scene.img + ')';
    left.appendChild(mini);
    left.appendChild(MS.el('div', 'pz-label', 'این می‌شود!'));

    /* ترتیب تکه‌ها: pos[i] = کدام تکه در خانه i است */
    var pos = [];
    for (var i = 0; i < N*N; i++) pos.push(i);
    /* به‌هم‌ریختن با ۶ جابه‌جایی تصادفی */
    for (var s = 0; s < 8; s++) {
      var a = MS.rnd(N*N), b = MS.rnd(N*N);
      var t = pos[a]; pos[a] = pos[b]; pos[b] = t;
    }
    var sel = null, moves = 0;

    function solved(){
      for (var i = 0; i < pos.length; i++) if (pos[i] !== i) return false;
      return true;
    }

    function build(){
      grid.innerHTML = '';
      for (var i = 0; i < N*N; i++) {
        var tile = MS.el('div', 'pz-tile');
        var p = pos[i];
        var col = p % N, row = Math.floor(p / N);
        tile.style.backgroundImage = 'url(' + scene.img + ')';
        tile.style.backgroundSize = (N*100) + '% ' + (N*100) + '%';
        tile.style.backgroundPosition = (col * 100/(N-1)) + '% ' + (row * 100/(N-1)) + '%';
        tile.dataset.i = i;
        tile.addEventListener('click', onTile);
        grid.appendChild(tile);
      }
    }

    function onTile(e){
      var tile = e.currentTarget;
      if (sel === null) {
        sel = tile;
        tile.classList.add('sel');
        MS.sfx.click();
        return;
      }
      if (sel === tile) { sel.classList.remove('sel'); sel = null; return; }
      var i = +sel.dataset.i, j = +tile.dataset.i;
      var t = pos[i]; pos[i] = pos[j]; pos[j] = t;
      sel.classList.remove('sel');
      sel = null;
      moves++;
      MS.sfx.pop();
      build();
      if (solved()) {
        MS.vibrate(60);
        var stars = moves <= 4 ? 3 : (moves <= 8 ? 2 : 1);
        setTimeout(function(){ api.finish(stars); }, 450);
      }
    }

    build();
    wrap.appendChild(grid);
    wrap.appendChild(left);
    area.appendChild(wrap);
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'puzzle', run: run });
})();
