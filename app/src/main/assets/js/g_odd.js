/* ===== بازی ۶: یکی فرق دارد! ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var TOTAL = 5;

  function run(area, api){
    api.say('instr_odd');
    var done = 0, mistakes = 0;

    function nextRound(){
      if (done >= TOTAL) {
        var stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
        api.finish(stars);
        return;
      }
      api.progress(TOTAL, done);

      var pair = MS.pick(MS.DATA.ODD_PAIRS);
      var poolA = MS.DATA.ODD_POOL[pair[0]];
      var poolB = MS.DATA.ODD_POOL[pair[1]];
      var three = MS.shuffle(poolA).slice(0, 3);
      var odd = MS.pick(poolB);
      var items = MS.shuffle(three.concat([odd]));
      /* مطمئن شو تکراری بین «سه‌تایی» و فرق‌دار نیست */
      var guard = 0;
      while (three.indexOf(odd) >= 0 && guard < 10) { odd = MS.pick(poolB); guard++; }

      var wrap = MS.el('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.appendChild(MS.el('div', 'g-question', 'یکی از این‌ها با بقیه فرق دارد. کدام؟'));

      var grid = MS.el('div', 'odd-grid');
      items.forEach(function(e){
        var c = MS.el('div', 'odd-card', e);
        c.addEventListener('click', function(){
          if (e === odd) {
            MS.sfx.ding();
            MS.vibrate(40);
            MS.burst(area, window.innerWidth/2, window.innerHeight/2, '🎉');
            done++;
            MS.voice.play(MS.pick(['praise1','praise2','praise3','praise4','praise5']), function(){ nextRound(); });
          } else {
            mistakes++;
            MS.sfx.wrong();
            MS.voice.play(MS.pick(['wrong1','wrong2']));
            c.classList.add('shake');
            setTimeout(function(){ c.classList.remove('shake'); }, 400);
          }
        });
        grid.appendChild(c);
      });
      wrap.appendChild(grid);
      area.innerHTML = '';
      area.appendChild(wrap);
    }

    nextRound();
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'odd', run: run });
})();
