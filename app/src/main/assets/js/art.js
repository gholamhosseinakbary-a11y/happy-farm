/* ===== مزرعه شادی — تصاویر وکتوری ===== */
window.MS.art = (function(){
  "use strict";

  var S = 'stroke="#4A3524" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';

  function svgWrap(vb, body){
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '">' + body + '</svg>';
  }

  /* --- انار --- */
  function pomegranate(){
    return svgWrap('0 0 100 100',
      '<circle cx="50" cy="58" r="36" fill="#E23B3B" ' + S + '/>' +
      '<path d="M42 24 Q40 12 30 12 Q38 16 36 24 Q44 18 50 22 Q56 16 64 22 Q62 14 70 12 Q60 12 58 24 Q54 20 50 24 Q46 20 42 24 Z" fill="#8D2B27" ' + S + '/>' +
      '<circle cx="38" cy="50" r="7" fill="#fff" opacity=".35"/>' +
      '<circle cx="50" cy="58" r="22" fill="#FF7B76" opacity=".35"/>'
    );
  }

  /* --- الاغ --- */
  function donkey(){
    return svgWrap('0 0 120 100',
      '<line x1="30" y1="72" x2="30" y2="90" ' + S + ' stroke-width="7"/>' +
      '<line x1="45" y1="74" x2="45" y2="92" ' + S + ' stroke-width="7"/>' +
      '<line x1="72" y1="72" x2="72" y2="90" ' + S + ' stroke-width="7"/>' +
      '<line x1="86" y1="74" x2="86" y2="92" ' + S + ' stroke-width="7"/>' +
      '<ellipse cx="58" cy="52" rx="34" ry="24" fill="#9FA6B2" ' + S + '/>' +
      '<circle cx="90" cy="34" r="16" fill="#B8BFCA" ' + S + '/>' +
      '<path d="M82 22 Q74 4 82 2 Q88 4 88 20" fill="#9FA6B2" ' + S + '/>' +
      '<path d="M98 22 Q106 4 98 2 Q92 4 92 20" fill="#9FA6B2" ' + S + '/>' +
      '<path d="M74 22 Q80 14 90 16" fill="none" stroke="#6E7684" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="103" cy="40" rx="7" ry="5" fill="#E2E6EC" ' + S + '/>' +
      '<circle cx="94" cy="30" r="2.6" fill="#3B3B3B"/>' +
      '<path d="M24 48 Q6 44 10 30 Q16 40 26 40" fill="#9FA6B2" ' + S + '/>' +
      '<path d="M30 34 Q44 26 58 30" fill="none" stroke="#6E7684" stroke-width="5" stroke-linecap="round"/>'
    );
  }

  /* --- سبد --- */
  function basket(){
    return svgWrap('0 0 100 100',
      '<path d="M20 40 Q50 10 80 40" fill="none" stroke="#8D5A2B" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M14 42 H86 L78 86 Q50 94 22 86 Z" fill="#C98B4B" ' + S + '/>' +
      '<path d="M20 56 H80" stroke="#8D5A2B" stroke-width="5"/>' +
      '<path d="M24 70 H76" stroke="#8D5A2B" stroke-width="5"/>' +
      '<path d="M34 42 L32 86 M50 42 L50 88 M66 42 L68 86" stroke="#8D5A2B" stroke-width="4"/>'
    );
  }

  /* --- جوجه --- */
  function chick(){
    return svgWrap('0 0 100 100',
      '<circle cx="50" cy="55" r="30" fill="#FFD84D" ' + S + '/>' +
      '<path d="M20 55 Q4 48 8 36 Q18 44 26 46" fill="#FFD84D" ' + S + '/>' +
      '<circle cx="42" cy="46" r="4" fill="#3B3B3B"/>' +
      '<path d="M56 46 L74 50 L56 56 Z" fill="#F58B2D" ' + S + '/>' +
      '<line x1="42" y1="86" x2="42" y2="94" ' + S + ' stroke-width="5"/>' +
      '<line x1="58" y1="86" x2="58" y2="94" ' + S + ' stroke-width="5"/>' +
      '<path d="M30 58 Q42 66 54 62" fill="none" stroke="#4A3524" stroke-width="4" stroke-linecap="round"/>'
    );
  }

  /* ================= صحنه‌های رنگ‌آمیزی ================= */
  /* همه نواحی رنگ‌شدنی class="fr" دارند */

  function paint_rooster(){
    return svgWrap('0 0 400 400', '<g fill="#FFFFFF" stroke="#4A3524" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' +
      '<circle class="fr" cx="330" cy="70" r="34"/>' + /* خورشید */
      '<ellipse class="fr" cx="200" cy="380" rx="230" ry="60"/>' + /* زمین */
      '<path class="fr" d="M120 330 Q70 340 50 300 Q90 300 110 280 Q100 320 120 330 Z"/>' + /* دم */
      '<path class="fr" d="M130 320 Q80 360 60 340 Q100 345 120 310 Z"/>' +
      '<path class="fr" d="M140 320 Q110 380 80 380 Q120 370 135 325 Z"/>' +
      '<ellipse class="fr" cx="210" cy="250" rx="95" ry="85"/>' + /* بدن */
      '<path class="fr" d="M170 240 Q140 200 170 185 Q210 180 225 215 Q235 245 210 260 Q185 265 170 240 Z"/>' + /* بال */
      '<path class="fr" d="M205 160 Q200 130 220 122 Q228 140 250 132 Q262 148 285 140 Q290 165 268 170 L240 175 Z"/>' + /* تاج */
      '<path class="fr" d="M265 178 L315 190 L268 205 Z"/>' + /* منقار */
      '<path class="fr" d="M262 210 Q275 235 258 240 Q245 232 250 212 Z"/>' + /* ریش */
      '<circle class="fr" cx="252" cy="182" r="9"/>' + /* چشم */
      '<line class="fr" x1="185" y1="335" x2="185" y2="375"/>' + /* پا */
      '<line class="fr" x1="225" y1="335" x2="225" y2="375"/>' +
      '<path class="fr" d="M185 375 L165 385 M185 375 L205 385"/>' +
      '<path class="fr" d="M225 375 L205 385 M225 375 L245 385"/>' +
      '<path class="fr" d="M60 250 Q55 230 70 225 Q60 240 75 245 Q68 258 60 250 Z"/>' + /* سبزه */
      '<path class="fr" d="M90 260 Q100 240 115 245 Q100 252 105 265 Q95 272 90 260 Z"/>' +
      '</g>'
    );
  }

  function paint_fish(){
    return svgWrap('0 0 400 400', '<g fill="#FFFFFF" stroke="#4A3524" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' +
      '<ellipse class="fr" cx="200" cy="370" rx="170" ry="26"/>' + /* زیر‌دستی */
      '<path class="fr" d="M110 120 A90 90 0 1 0 290 120 L110 120 Z"/>' + /* کاسه */
      '<path class="fr" d="M118 150 A82 82 0 0 0 282 150 A82 60 0 0 1 118 150 Z" opacity="1"/>' + /* آب */
      '<path class="fr" d="M170 210 Q140 190 145 165 Q175 170 185 195 Z"/>' + /* دم ماهی */
      '<ellipse class="fr" cx="205" cy="205" rx="48" ry="34"/>' + /* بدن ماهی */
      '<path class="fr" d="M200 175 Q215 150 235 155 Q230 175 220 180 Z"/>' + /* بالای ماهی */
      '<path class="fr" d="M195 235 Q205 255 220 250 Q218 235 210 230 Z"/>' + /* زیر ماهی */
      '<circle class="fr" cx="232" cy="196" r="7"/>' + /* چشم ماهی */
      '<circle class="fr" cx="160" cy="120" r="9"/>' + /* حباب‌ها */
      '<circle class="fr" cx="185" cy="95" r="7"/>' +
      '<circle class="fr" cx="210" cy="115" r="5"/>' +
      '<ellipse class="fr" cx="140" cy="330" rx="22" ry="12"/>' + /* سنگ‌ریزه */
      '<ellipse class="fr" cx="185" cy="340" rx="18" ry="11"/>' +
      '<ellipse class="fr" cx="235" cy="332" rx="24" ry="13"/>' +
      '<path class="fr" d="M255 330 Q250 280 265 255 Q278 285 272 330 Z"/>' + /* گیاه */
      '<path class="fr" d="M270 330 Q285 290 300 280 Q295 315 285 330 Z"/>' +
      '</g>'
    );
  }

  function paint_tile(){
    var petals = '';
    for (var i = 0; i < 8; i++) {
      petals += '<path class="fr" d="M200 60 Q222 105 200 145 Q178 105 200 60 Z" transform="rotate(' + (i*45) + ' 200 200)"/>';
    }
    var corners = '';
    var cc = [[55,55],[345,55],[55,345],[345,345]];
    for (var j = 0; j < 4; j++) {
      corners += '<circle class="fr" cx="' + cc[j][0] + '" cy="' + cc[j][1] + '" r="26"/>';
    }
    return svgWrap('0 0 400 400', '<g fill="#FFFFFF" stroke="#4A3524" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">' +
      '<rect class="fr" x="8" y="8" width="384" height="384" rx="30"/>' + /* زمینه کاشی */
      corners +
      petals +
      '<circle class="fr" cx="200" cy="200" r="46"/>' + /* مرکز */
      '<circle class="fr" cx="200" cy="200" r="20"/>' +
      '</g>'
    );
  }

  /* --- سبد با میوه برای بازی سبد --- */
  function catch_basket(){
    return svgWrap('0 0 120 90',
      '<path d="M40 6 Q60 -12 80 6" fill="none" stroke="#8D5A2B" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M12 28 H108 L96 82 Q60 92 24 82 Z" fill="#C98B4B" stroke="#4A3524" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M18 48 H102" stroke="#8D5A2B" stroke-width="5"/>' +
      '<path d="M22 64 H98" stroke="#8D5A2B" stroke-width="5"/>' +
      '<path d="M36 28 L34 82 M60 28 L60 84 M84 28 L86 82" stroke="#8D5A2B" stroke-width="4"/>'
    );
  }

  var registry = {
    pomegranate: pomegranate,
    donkey: donkey,
    basket: basket,
    chick: chick,
    catch_basket: catch_basket
  };

  return {
    get: function(name){ return registry[name] ? registry[name]() : ''; },
    paint_rooster: paint_rooster,
    paint_fish: paint_fish,
    paint_tile: paint_tile
  };
})();
