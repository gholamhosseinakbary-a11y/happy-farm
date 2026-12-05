/* ===== بازی ۳: الفبای فارسی ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var TOTAL = 6;

  function run(area, api){
    api.say('instr_alpha');
    var words = MS.shuffle(MS.DATA.WORDS).slice(0, TOTAL);
    var done = 0;

    function nextRound(){
      if (done >= TOTAL) { api.finish(3); return; }
      api.progress(TOTAL, done);
      var word = words[done];

      var wrap = MS.el('div', 'g-scene');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.style.width = '100%';

      var q = MS.el('div', 'g-question', 'این کلمه با کدام حرف شروع می‌شود؟');
      wrap.appendChild(q);

      var face = word.svg ? MS.art.get(word.svg) : word.e;
      var card = MS.el('div', 'alpha-card');
      card.innerHTML =
        '<div class="alpha-emoji">' + face + '</div>' +
        '<div class="alpha-word"><span class="first-letter">' + word.a + '</span>' + word.w.slice(1) + '</div>';
      card.addEventListener('click', function(){ MS.voice.play(word.v); });
      wrap.appendChild(card);

      /* گزینه‌ها */
      var opts = [word.a];
      var pool = MS.shuffle(Object.keys(MS.DATA.LETTER_NAME).concat(MS.DATA.LETTER_DISTRACT));
      pool.forEach(function(L){
        if (opts.length < 3 && opts.indexOf(L) < 0) opts.push(L);
      });
      opts = MS.shuffle(opts);

      var row = MS.el('div', 'alpha-opts');
      opts.forEach(function(L){
        var b = MS.el('button', 'letter-chip', L);
        b.addEventListener('click', function(){
          MS.voice.play(MS.DATA.LETTER_NAME[L] || 'lt_a');
          if (L === word.a) {
            MS.sfx.ding();
            MS.vibrate(40);
            MS.burst(area, window.innerWidth/2 - 20, window.innerHeight/2, '✨');
            done++;
            setTimeout(function(){
              MS.voice.play(word.v, function(){
                MS.voice.play(MS.pick(['praise1','praise2','praise3','praise4']), function(){ nextRound(); });
              });
            }, 350);
          } else {
            MS.sfx.wrong();
            b.classList.add('shake');
            setTimeout(function(){ b.classList.remove('shake'); }, 400);
          }
        });
        row.appendChild(b);
      });
      wrap.appendChild(row);
      area.innerHTML = '';
      area.appendChild(wrap);
    }

    nextRound();
    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'alpha', run: run });
})();
