/* ===== بازی ۵: رنگ‌آمیزی ===== */
(function(){
  "use strict";
  var MS = window.MS;

  function run(area, api){
    api.say('instr_paint');
    showScenePicker();

    function showScenePicker(){
      var wrap = MS.el('div');
      wrap.style.display = 'flex';
      wrap.style.flexDirection = 'column';
      wrap.style.alignItems = 'center';
      wrap.style.gap = '14px';
      wrap.appendChild(MS.el('div', 'g-question', 'کدام نقاشی را رنگ می‌کنی؟'));
      var row = MS.el('div', 'paint-scenes');
      MS.DATA.PAINT_SCENES.forEach(function(sc){
        var b = MS.el('button', 'ps');
        b.innerHTML = MS.art[sc.svg]();
        b.addEventListener('click', function(){ MS.sfx.click(); openPaint(sc); });
        row.appendChild(b);
      });
      wrap.appendChild(row);
      area.innerHTML = '';
      area.appendChild(wrap);
    }

    function openPaint(scene){
      var wrap = MS.el('div', 'paint-wrap');
      var stage = MS.el('div', 'paint-stage');
      stage.innerHTML = MS.art[scene.svg]();
      var pal = MS.el('div', 'paint-palette');

      var color = MS.DATA.PALETTE[0];
      var chips = [];
      MS.DATA.PALETTE.forEach(function(c, i){
        var ch = MS.el('button', 'paint-color' + (i === 0 ? ' sel' : ''));
        ch.style.background = c;
        ch.addEventListener('click', function(){
          color = c;
          chips.forEach(function(x){ x.classList.remove('sel'); });
          ch.classList.add('sel');
          MS.sfx.click();
        });
        chips.push(ch);
        pal.appendChild(ch);
      });

      var regions = stage.querySelectorAll('.fr');
      var total = regions.length, filled = 0;
      Array.prototype.forEach.call(regions, function(r){
        r.setAttribute('fill', '#FFFFFF');
        r.addEventListener('click', function(){
          r.setAttribute('fill', color);
          MS.sfx.pop();
          MS.vibrate(30);
          if (r.dataset.filled !== '1') { r.dataset.filled = '1'; filled++; }
          if (filled === total) {
            MS.sfx.fanfare();
            setTimeout(function(){ MS.voice.play('paint_done', function(){ api.finish(3); }); }, 300);
          }
        });
      });

      var row = MS.el('div', 'row gap');
      var clear = MS.el('button', 'btn btn-small', 'پاک کردن');
      clear.addEventListener('click', function(){
        Array.prototype.forEach.call(regions, function(r){
          r.setAttribute('fill', '#FFFFFF');
          r.dataset.filled = '0';
        });
        filled = 0;
        MS.sfx.whoosh();
      });
      var back = MS.el('button', 'btn btn-small', 'نقاشی دیگر');
      back.addEventListener('click', function(){ MS.sfx.click(); showScenePicker(); });
      row.appendChild(clear);
      row.appendChild(back);

      wrap.appendChild(stage);
      wrap.appendChild(pal);
      wrap.appendChild(row);
      area.innerHTML = '';
      area.appendChild(wrap);
    }

    api.destroy(function(){});
  }

  window.MS.Games.register({ id:'paint', run: run });
})();
