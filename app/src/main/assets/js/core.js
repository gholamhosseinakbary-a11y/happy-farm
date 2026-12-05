/* ===== مزرعه شادی — موتور اصلی ===== */
window.MS = (function(){
  "use strict";

  /* ---------- ذخیره‌سازی امن ---------- */
  var store = {
    get: function(k, d){
      try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }
      catch(e){ return d; }
    },
    set: function(k, v){
      try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){}
    }
  };

  /* ---------- اعداد فارسی ---------- */
  var FA = '۰۱۲۳۴۵۶۷۸۹';
  function fa(n){ return String(n).replace(/\d/g, function(d){ return FA[+d]; }); }

  /* ---------- تنظیمات ---------- */
  var settings = {
    sfx:   store.get('ms_sfx', true),
    voice: store.get('ms_voice', true),
    music: store.get('ms_music', true)
  };

  /* ---------- افکت‌های صوتی (WebAudio) ---------- */
  var actx = null;
  function ctx(){
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === 'suspended') { try { actx.resume(); } catch(e){} }
    return actx;
  }
  function tone(freq, dur, type, vol, when, slideTo){
    var c = ctx(); if (!c || !settings.sfx) return;
    var t = c.currentTime + (when || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(dur, vol, when){
    var c = ctx(); if (!c || !settings.sfx) return;
    var t = c.currentTime + (when || 0);
    var len = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, len, c.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random()*2-1) * (1 - i/len);
    var s = c.createBufferSource(); s.buffer = buf;
    var g = c.createGain(); g.gain.value = vol || 0.15;
    var f = c.createBiquadFilter(); f.type='lowpass'; f.frequency.value = 1200;
    s.connect(f); f.connect(g); g.connect(c.destination);
    s.start(t);
  }
  var sfx = {
    click: function(){ tone(660, .08, 'triangle', .15); },
    pop:   function(){ tone(520, .12, 'sine', .25, 0, 180); },
    ding:  function(){ tone(784, .18, 'sine', .22); tone(1046, .22, 'sine', .18, .06); },
    star:  function(){ tone(880, .12, 'sine', .2); tone(1174, .12, 'sine', .2, .08); tone(1568, .2, 'sine', .22, .16); },
    wrong: function(){ tone(220, .22, 'sawtooth', .12); tone(185, .25, 'sawtooth', .12, .1); },
    buzz:  function(){ tone(140, .3, 'sawtooth', .16); tone(110, .3, 'sawtooth', .12, .05); },
    whoosh:function(){ noise(.25, .18); },
    step:  function(){ tone(420, .06, 'square', .1); },
    fanfare: function(){
      var n = [523, 659, 784, 1046];
      for (var i=0;i<n.length;i++) tone(n[i], .16, 'triangle', .2, i*.11);
      tone(1318, .35, 'sine', .22, n.length*.11);
    },
    tick:  function(){ tone(900, .04, 'square', .08); }
  };

  /* ---------- گفتار فارسی (کلیپ‌های ضبط‌شده) ---------- */
  var curVoice = null;
  var voice = {
    play: function(key, onend){
      if (!settings.voice) { if (onend) setTimeout(onend, 250); return; }
      try {
        if (curVoice) { curVoice.pause(); curVoice = null; }
        var a = new Audio('audio/' + key + '.mp3');
        curVoice = a;
        if (onend) { a.onended = onend; a.onerror = function(){ setTimeout(onend, 150); }; }
        a.play().catch(function(){ if (onend) setTimeout(onend, 150); });
      } catch(e){ if (onend) setTimeout(onend, 150); }
    },
    stop: function(){ try { if (curVoice) curVoice.pause(); } catch(e){} }
  };

  /* ---------- موسیقی ملایم ---------- */
  var musicTimer = null;
  var SCALE = [293.66, 311.13, 349.23, 392.0, 440.0, 466.16, 587.33, 622.25]; // گام شور aprox.
  var music = {
    start: function(){
      if (musicTimer || !settings.music) return;
      var step = function(){
        var c = ctx();
        if (c && settings.music) {
          var f = SCALE[Math.floor(Math.random()*SCALE.length)];
          var t = c.currentTime;
          var o = c.createOscillator(), g = c.createGain();
          o.type = 'triangle'; o.frequency.value = f;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
          o.connect(g); g.connect(c.destination);
          o.start(t); o.stop(t + 1.5);
        }
        musicTimer = setTimeout(step, 900 + Math.random()*700);
      };
      step();
    },
    stop: function(){ if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; } }
  };

  /* ---------- مسیریابی صفحه‌ها ---------- */
  var screens = {};
  function show(id){
    Object.keys(screens).forEach(function(k){ screens[k].classList.remove('active'); });
    var el = screens[id] || document.getElementById(id);
    el.classList.add('active');
    if (id !== 'screen-game') { voice.stop(); music.start(); } else { music.stop(); }
  }
  function reg(id){ screens[id] = document.getElementById(id); }

  /* ---------- ستاره‌ها ---------- */
  var stars = {
    get: function(){ return store.get('ms_stars', 0); },
    add: function(n){
      var s = this.get() + n;
      store.set('ms_stars', s);
      return s;
    },
    reset: function(){ store.set('ms_stars', 0); }
  };

  /* ---------- توست ---------- */
  var toastTimer = null;
  function toast(msg, ms){
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ t.classList.add('hidden'); }, ms || 1600);
  }

  /* ---------- پاره‌خط تصادفی ---------- */
  function rnd(n){ return Math.floor(Math.random()*n); }
  function pick(arr){ return arr[rnd(arr.length)]; }
  function shuffle(arr){
    var a = arr.slice();
    for (var i = a.length-1; i > 0; i--) {
      var j = rnd(i+1), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, cls, html){
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function vibrate(ms){ try { navigator.vibrate && navigator.vibrate(ms); } catch(e){} }

  /* ---------- جلوه ستاره در محل ---------- */
  function burst(container, x, y, emoji){
    var b = el('div', 'fx-burst', emoji || '✨');
    b.style.left = (x - 13) + 'px';
    b.style.top = (y - 13) + 'px';
    container.appendChild(b);
    setTimeout(function(){ b.remove(); }, 650);
  }

  var firstTouch = false;
  function initFirstTouch(){
    document.addEventListener('pointerdown', function h(){
      firstTouch = true;
      ctx();
      if (settings.music) music.start();
      document.removeEventListener('pointerdown', h);
    }, { once: true });
  }

  return {
    store: store, fa: fa, settings: settings,
    sfx: sfx, voice: voice, music: music,
    show: show, reg: reg, stars: stars, toast: toast,
    rnd: rnd, pick: pick, shuffle: shuffle, el: el,
    vibrate: vibrate, burst: burst, initFirstTouch: initFirstTouch
  };
})();
