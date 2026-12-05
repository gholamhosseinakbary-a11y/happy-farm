/* ===== بازی ۱: جفت‌یابی هفت‌سین ===== */
(function(){
  "use strict";
  var MS = window.MS;

  function run(area, api){
    api.say('instr_memory');
    var pairCount = 3; /* با هر بار بازی بیشتر می‌شود */
    var last = MS.store.get('ms_mem_pairs', 3);
    pairCount = Math.min(6, last);
    MS.store.set('ms_mem_pairs', pairCount >= 6 ? 6 : pairCount + 1);

    var items = MS.shuffle(MS.DATA.HAFTSIN).slice(0, pairCount);
    var deck = MS.shuffle(items.concat(items));
    var cols = pairCount === 3 ? 3 : (pairCount === 4 ? 4 : 4);

    var grid = MS.el('div', 'mem-grid');
    grid.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
    area.appendChild(grid);

    var open = [], lock = false, matched = 0, mistakes = 0;

    deck.forEach(function(item, idx){
      var card = MS.el('div', 'mem-card');
      var face = item.svg ? MS.art.get(item.svg) : item.e;
      card.innerHTML =
        '<div class="inner">' +
          '<div class="mem-face mem-back">☆</div>' +
          '<div class="mem-face mem-front">' + face + '<div class="mem-name">' + item.n + '</div></div>' +
        '</div>';
      card.dataset.key = item.n;
      card.addEventListener('click', function(){
        if (lock || card.classList.contains('open')) return;
        MS.sfx.pop();
        card.classList.add('open');
        open.push(card);
        if (open.length === 2) {
          lock = true;
          var a = open[0], b = open[1];
          if (a.dataset.key === b.dataset.key) {
            matched++;
            setTimeout(function(){
              a.classList.add('matched'); b.classList.add('matched');
              MS.sfx.ding();
              MS.vibrate(40);
              open = []; lock = false;
              var r = a.getBoundingClientRect();
              MS.burst(area, r.left + r.width/2 - area.getBoundingClientRect().left,
                       r.top + r.height/2 - area.getBoundingClientRect().top, '✨');
              if (matched === pairCount) {
                var stars = mistakes === 0 ? 3 : (mistakes <= 2 ? 2 : 1);
                setTimeout(function(){ api.finish(stars); }, 500);
              }
            }, 350);
          } else {
            mistakes++;
            setTimeout(function(){
              MS.sfx.wrong();
              setTimeout(function(){
                a.classList.remove('open'); b.classList.remove('open');
                open = []; lock = false;
              }, 500);
            }, 250);
          }
        }
      });
      grid.appendChild(card);
    });

    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'memory', run: run });
})();
