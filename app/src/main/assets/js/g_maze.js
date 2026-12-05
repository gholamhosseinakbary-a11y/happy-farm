/* ===== بازی ۱۰: مسیر جوجه ===== */
(function(){
  "use strict";
  var MS = window.MS;

  function run(area, api){
    api.say('instr_maze');

    var size = MS.store.get('ms_maze_size', 5);
    if (size >= 7) size = 7;
    MS.store.set('ms_maze_size', 7);

    var N = size;
    /* دیوارها: هر سلول {n,e,s,w} */
    var cells = [];
    for (var i = 0; i < N*N; i++) cells.push({ n:1, e:1, s:1, w:1, seen:false });

    function idx(r, c){ return r*N + c; }

    /* تولید ماز با عقب‌گرد بازگشتی */
    (function carve(r, c){
      cells[idx(r,c)].seen = true;
      var dirs = MS.shuffle(['n','e','s','w']);
      dirs.forEach(function(d){
        var nr = r + (d==='n'?-1:d==='s'?1:0);
        var nc = c + (d==='w'?-1:d==='e'?1:0);
        if (nr < 0 || nc < 0 || nr >= N || nc >= N) return;
        if (cells[idx(nr,nc)].seen) return;
        cells[idx(r,c)][d] = 0;
        var opp = { n:'s', s:'n', e:'w', w:'e' }[d];
        cells[idx(nr,nc)][opp] = 0;
        carve(nr, nc);
      });
    })(0, 0);

    /* کوتاه‌ترین مسیر (BFS) */
    var opt = (function(){
      var dist = new Array(N*N).fill(-1);
      dist[0] = 0;
      var q = [0];
      var D = [ ['n',-N], ['s',N], ['e',1], ['w',-1] ];
      var OPP = { n:'s', s:'n', e:'w', w:'e' };
      while (q.length) {
        var u = q.shift();
        if (u === N*N-1) break;
        var r = Math.floor(u/N), c = u%N;
        D.forEach(function(p){
          var d = p[0], du = p[1];
          if (cells[u][d]) return;
          var nr = r + (d==='n'?-1:d==='s'?1:0);
          var nc = c + (d==='w'?-1:d==='e'?1:0);
          if (nr<0||nc<0||nr>=N||nc>=N) return;
          var v = idx(nr,nc);
          if (dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); }
        });
      }
      return dist[N*N-1];
    })();

    /* رندر */
    var grid = MS.el('div', 'maze-grid');
    grid.style.direction = 'ltr';
    grid.style.gridTemplateColumns = 'repeat(' + N + ',1fr)';
    var cellEls = [];

    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var cl = cells[idx(r,c)];
        var d = MS.el('div', 'mz-cell');
        d.style.borderTop    = (cl.n ? '4px solid #8D5A2B' : 'none');
        d.style.borderRight  = (cl.e ? '4px solid #8D5A2B' : 'none');
        d.style.borderBottom = (cl.s ? '4px solid #8D5A2B' : 'none');
        d.style.borderLeft   = (cl.w ? '4px solid #8D5A2B' : 'none');
        d.dataset.r = r; d.dataset.c = c;
        if (r === N-1 && c === N-1) {
          d.innerHTML = '<span class="mz-emoji">🍉</span>';
        }
        d.addEventListener('click', onCell);
        cellEls.push(d);
        grid.appendChild(d);
      }
    }

    var cr = 0, cc = 0, steps = 0;
    function drawChick(){
      var old = grid.querySelector('.chick-cell');
      if (old) { old.innerHTML = ''; old.classList.remove('chick-cell'); }
      var cur = cellEls[idx(cr, cc)];
      cur.classList.add('chick-cell');
      cur.innerHTML = '<span class="mz-emoji hop">🐥</span>';
    }

    function onCell(e){
      var r = +e.currentTarget.dataset.r;
      var c = +e.currentTarget.dataset.c;
      var dr = r - cr, dc = c - cc;
      var moved = false;
      if (dr === -1 && dc === 0 && !cells[idx(cr,cc)].n) moved = true;
      if (dr === 1  && dc === 0 && !cells[idx(cr,cc)].s) moved = true;
      if (dr === 0  && dc === 1 && !cells[idx(cr,cc)].e) moved = true;
      if (dr === 0  && dc === -1 && !cells[idx(cr,cc)].w) moved = true;
      if (!moved) { MS.sfx.tick(); return; }

      cellEls[idx(cr,cc)].classList.add('trail');
      cr = r; cc = c;
      steps++;
      drawChick();
      MS.sfx.step();

      if (cr === N-1 && cc === N-1) {
        /* رسید! */
        var cur = cellEls[idx(cr,cc)];
        cur.innerHTML = '<span class="mz-emoji">🐣</span>';
        MS.vibrate(60);
        MS.burst(area, area.clientWidth/2, area.clientHeight/2, '🎉');
        var extra = steps - opt;
        var stars = extra <= 2 ? 3 : (extra <= 5 ? 2 : 1);
        setTimeout(function(){ api.finish(stars); }, 700);
      }
    }

    area.appendChild(grid);
    drawChick();
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'maze', run: run });
})();
