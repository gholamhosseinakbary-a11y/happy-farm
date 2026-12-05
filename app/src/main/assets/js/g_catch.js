/* ===== بازی ۹: سبد میوه‌چینی ===== */
(function(){
  "use strict";
  var MS = window.MS;

  function run(area, api){
    api.say('instr_catch');

    var field = MS.el('div', 'catch-field');
    area.style.padding = '0';
    area.appendChild(field);

    var hud = MS.el('div', 'catch-hud');
    var scoreEl = MS.el('div', null, 'امتیاز: ۰');
    var timeEl = MS.el('div', null, '۴۵ ثانیه');
    hud.appendChild(timeEl);
    hud.appendChild(scoreEl);
    field.appendChild(hud);

    var bar = MS.el('div', 'catch-time-bar');
    var barFill = MS.el('div', 'catch-time-fill');
    bar.appendChild(barFill);
    field.appendChild(bar);

    var basket = MS.el('div', 'catch-basket');
    basket.innerHTML = MS.art.get('catch_basket');
    field.appendChild(basket);

    /* ---------- وضعیت ---------- */
    var running = true, raf = null, lastT = 0;
    var score = 0;
    var DURATION = 45, elapsed = 0;
    var items = [];
    var spawnT = 0;
    var bx = 50; /* درصد */

    function setBasket(x){
      bx = Math.max(8, Math.min(92, x));
      basket.style.left = bx + '%';
      basket.style.transform = 'translateX(-50%)';
    }
    setBasket(50);

    function onMove(e){
      var r = field.getBoundingClientRect();
      setBasket(((e.clientX - r.left) / r.width) * 100);
    }
    field.addEventListener('pointerdown', onMove);
    field.addEventListener('pointermove', onMove);

    function spawn(){
      var good = Math.random() > 0.2;
      var e = MS.el('div', 'catch-item');
      e.textContent = good ? MS.pick(MS.DATA.CATCH_GOOD) : MS.DATA.CATCH_BAD[0];
      var x = 6 + MS.rnd(84);
      var it = {
        el: e, x: x, y: -60,
        v: 0, good: good
      };
      var h = field.clientHeight;
      it.v = h * (0.26 + Math.random() * 0.16);
      e.style.left = x + '%';
      field.appendChild(e);
      items.push(it);
    }

    function endGame(){
      running = false;
      if (raf) cancelAnimationFrame(raf);
      var stars = score >= 15 ? 3 : (score >= 8 ? 2 : (score > 0 ? 1 : 1));
      setTimeout(function(){ api.finish(stars); }, 350);
    }

    function loop(t){
      if (!running) return;
      if (!lastT) lastT = t;
      var dt = Math.min(50, t - lastT) / 1000;
      lastT = t;
      elapsed += dt;

      var h = field.clientHeight;
      barFill.style.width = Math.max(0, 100 - (elapsed / DURATION) * 100) + '%';
      timeEl.textContent = MS.fa(Math.max(0, Math.ceil(DURATION - elapsed))) + ' ثانیه';

      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = 0.45 + Math.random() * 0.3; }

      var bh = basket.getBoundingClientRect().height;
      var top = h - bh * 0.9;
      for (var i = items.length - 1; i >= 0; i--) {
        var it = items[i];
        it.y += it.v * dt;
        it.el.style.top = it.y + 'px';
        if (it.y + 46 > top && it.y + 46 < top + bh) {
          var dx = Math.abs(it.x + 3 - bx);
          if (dx < 10) {
            /* گرفته شد */
            MS.burst(field, (it.x/100)*field.clientWidth + 20, top - 10, it.good ? '✨' : '💥');
            if (it.good) { score++; MS.sfx.ding(); MS.vibrate(30); }
            else { score = Math.max(0, score - 1); MS.sfx.buzz(); MS.vibrate(60); }
            scoreEl.textContent = 'امتیاز: ' + MS.fa(score);
            it.el.remove(); items.splice(i, 1);
            continue;
          }
        }
        if (it.y > h + 40) { it.el.remove(); items.splice(i, 1); }
      }

      if (elapsed >= DURATION) { endGame(); return; }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    api.destroy(function(){
      running = false;
      if (raf) cancelAnimationFrame(raf);
      area.style.padding = '';
    });
  }

  window.MS.Games.register({ id:'catch', run: run });
})();
