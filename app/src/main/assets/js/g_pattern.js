/* ===== بازی ۷: نقش کاشی‌ها (الگوها) ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var TOTAL = 5;

  function run(area, api){
    api.say('instr_pattern');
    var done = 0;

    function nextRound(){
      if (done >= TOTAL) { api.finish(3); return; }
      api.progress(TOTAL, done);

      var pool = MS.shuffle(MS.DATA.PATTERN_ITEMS);
      var A = pool[0], B = pool[1], C = pool[2];
      var kind = done < 3 ? 'AB' : (done === 3 ? 'AAB' : 'ABC');
      var seq = [];
      if (kind === 'AB')  seq = [A, B, A, B, A, '?'];
      if (kind === 'AAB') seq = [A, A, B, A, A, '?'];
      if (kind === 'ABC') seq = [A, B, C, A, B, '?'];
      var answer = seq[5] === '?' ? (kind === 'AB' ? B : kind === 'AAB' ? B : C) : null;

      var wrap = MS.el('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.appendChild(MS.el('div', 'g-question', 'نقش را ادامه بده! بعدی چی می‌شود؟'));

      var row = MS.el('div', 'pat-row');
      seq.forEach(function(s, i){
        var slot = MS.el('div', 'pat-slot' + (s === '?' ? ' q' : ''), s === '?' ? '؟' : s);
        slot.dataset.i = i;
        row.appendChild(slot);
      });
      wrap.appendChild(row);

      var opts = [answer];
      pool.forEach(function(e){ if (opts.length < 3 && opts.indexOf(e) < 0) opts.push(e); });
      opts = MS.shuffle(opts);

      var orow = MS.el('div', 'pat-opts');
      opts.forEach(function(e){
        var b = MS.el('button', 'pat-slot', e);
        b.style.cursor = 'pointer';
        b.addEventListener('click', function(){
          if (e === answer) {
            MS.sfx.ding();
            MS.vibrate(40);
            var q = row.querySelector('.q');
            if (q) { q.textContent = e; q.classList.remove('q'); }
            done++;
            MS.voice.play(MS.pick(['praise1','praise2','praise3','praise4']), function(){ nextRound(); });
          } else {
            MS.sfx.wrong();
            MS.voice.play(MS.pick(['wrong1','wrong2']));
            b.classList.add('shake');
            setTimeout(function(){ b.classList.remove('shake'); }, 400);
          }
        });
        orow.appendChild(b);
      });
      wrap.appendChild(orow);
      area.innerHTML = '';
      area.appendChild(wrap);
    }

    nextRound();
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'pattern', run: run });
})();
