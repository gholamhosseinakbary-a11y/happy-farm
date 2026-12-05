/* ===== مزرعه شادی — راه‌اندازی، منو، هاب و آلبوم ===== */
(function(){
  "use strict";
  var MS = window.MS;
  var D = MS.DATA;

  /* ---------- ثبت صفحه‌ها ---------- */
  ['screen-menu','screen-hub','screen-game','screen-album'].forEach(MS.reg);

  /* ---------- راه‌اندازی اولیه ---------- */
  function boot(){
    MS.initFirstTouch();

    /* نوار ستاره‌ها (قبل از آلبوم تعریف شود) */
    MS.refreshStarBadges = function(total){
      total = total === undefined ? MS.stars.get() : total;
      var el1 = document.getElementById('album-stars');
      if (el1) el1.textContent = '⭐ ' + MS.fa(total) + ' ستاره';
      return total;
    };

    /* هاب */
    var grid = document.getElementById('hub-grid');
    grid.innerHTML = '';
    D.GAMES.forEach(function(g){
      var card = MS.el('div', 'game-card');
      var face = g.svg ? MS.art.get(g.svg) : g.e;
      card.innerHTML =
        '<div class="gc-emoji">' + face + '</div>' +
        '<div class="gc-name">' + g.n + '</div>' +
        '<span class="gc-season ' + g.season + '">' + D.SEASON_NAMES[g.season] + '</span>';
      card.addEventListener('click', function(){
        MS.sfx.click();
        MS.Games.start(g.id);
      });
      grid.appendChild(card);
    });

    /* آلبوم */
    renderAlbum();
    MS.refreshStarBadges();

    /* منو */
    document.getElementById('btn-play').addEventListener('click', function(){
      MS.sfx.ding();
      MS.voice.play('hub_intro');
      MS.show('screen-hub');
    });

    /* اولین لمس صفحه منو: خوش‌آمد */
    var menuScreen = document.getElementById('screen-menu');
    menuScreen.addEventListener('pointerdown', function h(){
      MS.voice.play('welcome');
      menuScreen.removeEventListener('pointerdown', h);
    }, { once: true });

    /* دکمه‌های خانه و آلبوم */
    document.getElementById('btn-game-home').addEventListener('click', function(){
      MS.sfx.click();
      MS.Games.goHome();
    });
    document.getElementById('btn-win-home').addEventListener('click', function(){
      MS.sfx.click();
      MS.Games.goHome();
    });
    document.getElementById('btn-again').addEventListener('click', function(){
      MS.sfx.click();
      MS.Games.restart();
    });
    document.getElementById('btn-album').addEventListener('click', function(){
      MS.sfx.click();
      MS.voice.play('album_intro');
      renderAlbum();
      MS.show('screen-album');
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function(b){
      b.addEventListener('click', function(){
        MS.sfx.click();
        MS.show(b.dataset.nav);
      });
    });

    /* دکمه gear → قفل والدین */
    document.getElementById('btn-settings').addEventListener('click', function(){
      MS.sfx.click();
      openParentGate();
    });

    /* ---------- قفل والدین: نگه‌داشتن ۲ ثانیه ---------- */
    var hold = document.getElementById('parent-hold');
    var ring = document.getElementById('ring-fg');
    var holdT = null, holdStart = 0;
    function startHold(e){
      e.preventDefault();
      holdStart = Date.now();
      holdT = setInterval(function(){
        var p = Math.min(1, (Date.now() - holdStart) / 2000);
        ring.style.strokeDashoffset = String(327 * (1 - p));
        if (p >= 1) {
          clearInterval(holdT); holdT = null;
          ring.style.strokeDashoffset = '327';
          document.getElementById('overlay-parent').classList.add('hidden');
          document.getElementById('overlay-settings').classList.remove('hidden');
          MS.sfx.ding();
        }
      }, 50);
    }
    function stopHold(){
      if (holdT) { clearInterval(holdT); holdT = null; }
      ring.style.strokeDashoffset = '327';
    }
    hold.addEventListener('pointerdown', startHold);
    hold.addEventListener('pointerup', stopHold);
    hold.addEventListener('pointerleave', stopHold);
    hold.addEventListener('pointercancel', stopHold);

    document.getElementById('btn-parent-close').addEventListener('click', function(){
      MS.sfx.click();
      document.getElementById('overlay-parent').classList.add('hidden');
    });
    document.getElementById('btn-settings-close').addEventListener('click', function(){
      MS.sfx.click();
      document.getElementById('overlay-settings').classList.add('hidden');
    });

    /* کلیدهای تنظیم */
    Array.prototype.forEach.call(document.querySelectorAll('.toggle'), function(t){
      var key = t.dataset.set;
      function paint(){
        var on = MS.settings[key];
        t.classList.toggle('on', on);
        t.textContent = on ? 'روشن' : 'خاموش';
      }
      paint();
      t.addEventListener('click', function(){
        MS.settings[key] = !MS.settings[key];
        MS.store.set('ms_' + key, MS.settings[key]);
        paint();
        MS.sfx.click();
        if (key === 'music') { MS.settings.music ? MS.music.start() : MS.music.stop(); }
      });
    });

    document.getElementById('btn-reset').addEventListener('click', function(){
      MS.stars.reset();
      MS.store.set('ms_mem_pairs', 3);
      MS.store.set('ms_maze_size', 5);
      MS.store.set('ms_pz_idx', 0);
      MS.refreshStarBadges();
      renderAlbum();
      MS.toast('ستاره‌ها پاک شد؛ شروع دوباره!');
      MS.sfx.whoosh();
    });

    /* دکمه بازگشت اندروید */
    window.MS.gameBack = function(){
      var active = document.querySelector('.screen.active');
      var anyOverlay = Array.prototype.some.call(
        document.querySelectorAll('.overlay'), function(o){ return !o.classList.contains('hidden'); });
      if (anyOverlay) {
        Array.prototype.forEach.call(document.querySelectorAll('.overlay'), function(o){ o.classList.add('hidden'); });
        return true;
      }
      if (active && active.id === 'screen-game') { MS.Games.goHome(); return true; }
      if (active && active.id === 'screen-album') { MS.show('screen-hub'); return true; }
      if (active && active.id === 'screen-hub') { MS.show('screen-menu'); return true; }
      return false; /* اجازه خروج از برنامه */
    };

    MS.show('screen-menu');
  }

  /* ---------- رندر آلبوم ---------- */
  function renderAlbum(){
    var g = document.getElementById('album-grid');
    if (!g) return;
    var total = MS.stars.get();
    g.innerHTML = '';
    D.ALBUM.forEach(function(s){
      var unlocked = total >= s.at;
      var face = s.svg ? MS.art.get(s.svg) : s.e;
      var st = MS.el('div', 'sticker' + (unlocked ? '' : ' locked'));
      st.innerHTML =
        '<div class="st-e">' + (unlocked ? face : '🔒') + '</div>' +
        '<div class="st-n">' + s.n + '</div>' +
        (unlocked ? '' : '<div class="st-n">' + MS.fa(s.at) + ' ستاره</div>');
      g.appendChild(st);
    });
    MS.refreshStarBadges();
  }

  function openParentGate(){
    document.getElementById('overlay-parent').classList.remove('hidden');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
