/* ===== مزرعه شادی — چارچوب بازی ===== */
(function(){
  "use strict";
  var MS = window.MS;

  var current = null;   /* بازی فعال */
  var currentId = null;
  var cleanupFn = null;

  var Games = {
    registry: {},
    register: function(def){ this.registry[def.id] = def; },

    /* شروع بازی */
    start: function(id){
      var def = this.registry[id];
      if (!def) return;
      var meta = null;
      window.MS.DATA.GAMES.forEach(function(g){ if (g.id === id) meta = g; });
      currentId = id;
      cleanup();
      var area = document.getElementById('game-area');
      area.innerHTML = '';
      document.getElementById('game-title').textContent = meta ? meta.n : '';
      document.getElementById('game-progress').innerHTML = '';
      MS.show('screen-game');
      var api = {
        area: area,
        say: function(k, cb){ MS.voice.play(k, cb); },
        sfx: MS.sfx,
        finish: function(stars){ Games.finish(stars); },
        progress: function(total, done){
          var d = document.getElementById('game-progress');
          var html = '';
          for (var i = 0; i < total; i++) {
            html += '<span class="dot ' + (i < done ? 'done' : (i === done ? 'now' : '')) + '"></span>';
          }
          d.innerHTML = html;
        },
        destroy: function(fn){ cleanupFn = fn; }
      };
      current = def;
      def.run(area, api);
    },

    /* پایان بازی و نمایش جوایز */
    finish: function(nStars){
      MS.sfx.fanfare();
      var total = MS.stars.add(nStars);
      MS.vibrate(80);
      var ws = document.getElementById('win-stars');
      var html = '';
      for (var i = 1; i <= 3; i++) html += '<span class="' + (i <= nStars ? 'on' : 'off') + '">★</span>';
      ws.innerHTML = html;
      document.getElementById('overlay-win').classList.remove('hidden');
      var pr = MS.pick(['praise1','praise2','praise3','praise4','praise5']);
      setTimeout(function(){ MS.voice.play('star', function(){ MS.voice.play(pr); }); }, 350);
      MS.refreshStarBadges && MS.refreshStarBadges(total);
    },

    restart: function(){
      document.getElementById('overlay-win').classList.add('hidden');
      if (currentId) this.start(currentId);
    },

    goHome: function(){
      document.getElementById('overlay-win').classList.add('hidden');
      cleanup();
      currentId = null;
      MS.show('screen-hub');
    },

    activeId: function(){ return currentId; }
  };

  function cleanup(){
    if (cleanupFn) { try { cleanupFn(); } catch(e){} cleanupFn = null; }
  }

  window.MS.Games = Games;
})();
