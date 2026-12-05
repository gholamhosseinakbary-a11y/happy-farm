/* ===== بازی ۸: صدای حیوانات ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var TOTAL = 8;

  function run(area, api){
    var animals = MS.shuffle(MS.DATA.ANIMALS);
    var done = 0;
    api.progress(TOTAL, 0);

    function face(a){ return a.svg ? MS.art.get(a.svg) : a.e; }

    function playQuestion(a){ MS.voice.play('snd_' + a.key); }

    function nextRound(){
      if (done >= TOTAL) {
        api.finish(3);
        return;
      }
      api.progress(TOTAL, done);
      var three = animals.slice(0, 3);
      var correct = three[MS.rnd(3)];
      /* چرخش لیست تا هر راند حیوان‌های تازه بیاید */
      animals = animals.slice(3).concat(animals.slice(0, 3));

      var wrap = MS.el('div', 'g-scene');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.style.gap = '12px';
      wrap.style.width = '100%';

      var q = MS.el('div', 'g-question', 'این صدای کدام حیوان است؟');
      var repeat = MS.el('button', 'icon-btn repeat-btn', '🔊');
      repeat.addEventListener('click', function(){ MS.sfx.click(); playQuestion(correct); });
      q.appendChild(repeat);
      wrap.appendChild(q);

      var row = MS.el('div', 'snd-opts');
      three.forEach(function(a){
        var c = MS.el('div', 'snd-card');
        c.innerHTML = '<div class="sc-e">' + face(a) + '</div><div class="sc-n">' + a.n + '</div>';
        c.addEventListener('click', function(){
          if (a.key === correct.key) {
            MS.sfx.ding();
            MS.vibrate(40);
            done++;
            MS.voice.play('name_' + a.key, function(){
              MS.voice.play(MS.pick(['praise1','praise2','praise3','praise4']), function(){ nextRound(); });
            });
          } else {
            MS.sfx.wrong();
            MS.voice.play(MS.pick(['wrong1','wrong2']));
            c.classList.add('shake');
            setTimeout(function(){ c.classList.remove('shake'); }, 400);
          }
        });
        row.appendChild(c);
      });
      wrap.appendChild(row);
      area.innerHTML = '';
      area.appendChild(wrap);
      playQuestion(correct);
    }

    nextRound();
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'sound', run: run });
})();
