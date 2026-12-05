/* ===== بازی ۲: شمارش انار ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var TOTAL = 5;

  function run(area, api){
    api.say('instr_count');
    var done = 0;
    api.progress(TOTAL, 0);
    nextRound();

    function scatter(count){
      var box = MS.el('div', 'count-box');
      var pts = [], tries;
      for (var i = 0; i < count; i++) {
        tries = 0;
        var x, y, ok;
        do {
          ok = true;
          x = 8 + MS.rnd(78);      /* درصد */
          y = 8 + MS.rnd(74);
          for (var j = 0; j < pts.length; j++) {
            var dx = pts[j][0] - x, dy = pts[j][1] - y;
            if (dx*dx + dy*dy < 16*16) { ok = false; break; }
          }
          tries++;
        } while (!ok && tries < 80);
        pts.push([x, y]);
        var it = MS.pick(MS.DATA.COUNT_ITEMS);
        var d = MS.el('div', 'count-item');
        d.innerHTML = it.svg ? MS.art.get(it.svg) : '<span class="emoji">' + it.e + '</span>';
        d.style.left = x + '%';
        d.style.top = y + '%';
        box.appendChild(d);
      }
      return box;
    }

    function nextRound(){
      var small = done < 3;
      var n = small ? 1 + MS.rnd(5) : 2 + MS.rnd(8); /* ۱..۵ سپس ۲..۹ */
      if (n > 10) n = 10;
      var wrap = MS.el('div', 'g-scene');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.style.width = '100%';

      var q = MS.el('div', 'g-question', 'چند تا می‌بینی؟');
      wrap.appendChild(q);
      wrap.appendChild(scatter(n));

      /* سه گزینه */
      var opts = [n];
      var d1 = n - 1 - MS.rnd(2), d2 = n + 1 + MS.rnd(2);
      if (d1 < 1) d1 = n + 1;
      if (d2 > 10) d2 = n - 1;
      if (d1 === d2) d2 = (d2 >= 10) ? d2 - 2 : d2 + 1;
      if (d1 >= 1 && d1 !== n && opts.indexOf(d1) < 0) opts.push(d1);
      if (d2 >= 1 && d2 !== n && opts.indexOf(d2) < 0) opts.push(d2);
      var k = 1;
      while (opts.length < 3 && n + k <= 10) { if (opts.indexOf(n+k) < 0) opts.push(n+k); k++; }
      opts = MS.shuffle(opts);

      var row = MS.el('div', 'num-opts');
      opts.forEach(function(v){
        var b = MS.el('button', 'num-chip', MS.fa(v));
        b.addEventListener('click', function(){
          if (v === n) {
            MS.sfx.ding();
            MS.vibrate(40);
            api.progress(TOTAL, done + 1);
            MS.voice.play('num' + n, function(){
              MS.voice.play(MS.pick(['praise1','praise2','praise3','praise4']));
              setTimeout(nextRound, 900);
            });
          } else {
            MS.sfx.wrong();
            MS.voice.play(MS.pick(['wrong1','wrong2']));
            b.classList.add('shake');
            setTimeout(function(){ b.classList.remove('shake'); }, 400);
          }
        });
        row.appendChild(b);
      });
      wrap.appendChild(row);
      area.innerHTML = '';
      area.appendChild(wrap);
      done === 0 && api.say('instr_count');
    }
  }

  window.MS.Games.register({ id:'count', run: run });
})();
