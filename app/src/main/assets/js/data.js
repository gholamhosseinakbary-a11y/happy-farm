/* ===== مزرعه شادی — داده‌ها ===== */
window.MS.DATA = (function(){
  "use strict";

  /* آیتم‌های هفت‌سین برای بازی حافظه */
  var HAFTSIN = [
    { e:'🌱', n:'سبزه' },
    { e:'🐟', n:'ماهی' },
    { e:'🥚', n:'تخم‌مرغ' },
    { e:'🍎', n:'سیب' },
    { e:'🧄', n:'سیر' },
    { e:'🍵', n:'سماور' },
    { e:'🍬', n:'شیرینی' },
    { e:'🌷', n:'گل' }
  ];

  /* حیوانات برای بازی صداها و عمومی */
  var ANIMALS = [
    { key:'rooster', e:'🐓', n:'خروس' },
    { key:'hen',     e:'🐔', n:'مرغ' },
    { key:'sheep',   e:'🐑', n:'گوسفند' },
    { key:'goat',    e:'🐐', n:'بز' },
    { key:'cow',     e:'🐄', n:'گاو' },
    { key:'donkey',  svg:'donkey', n:'الاغ' },
    { key:'dog',     e:'🐕', n:'سگ' },
    { key:'cat',     e:'🐈', n:'گربه' },
    { key:'duck',    e:'🦆', n:'مرغابی' },
    { key:'bee',     e:'🐝', n:'زنبور' }
  ];

  /* حروف و کلمات برای بازی الفبا */
  var LETTER_NAME = {
    'آ':'lt_alef','ا':'lt_a','ب':'lt_be','پ':'lt_pe','ت':'lt_te','خ':'lt_khe',
    'د':'lt_dal','ر':'lt_re','ز':'lt_ze','س':'lt_sin','ک':'lt_kaf','گ':'lt_gaf',
    'ل':'lt_lam','م':'lt_mim','ن':'lt_nun','ه':'lt_he','و':'lt_vav','ی':'lt_ye','ش':'lt_shin','ژ':'lt_zhe'
  };
  var LETTER_DISTRACT = ['د','ر','ش','و','ی','ژ','ن','م','ل','ه'];

  var WORDS = [
    { w:'آفتاب',  a:'آ', e:'🌞', v:'w_aftab' },
    { w:'آب',     a:'آ', e:'💧', v:'w_ab' },
    { w:'انار',   a:'ا', svg:'pomegranate', v:'w_anar' },
    { w:'بز',     a:'ب', e:'🐐', v:'w_boz' },
    { w:'پنیر',   a:'پ', e:'🧀', v:'w_panir' },
    { w:'تخم‌مرغ', a:'ت', e:'🥚', v:'w_tokhmorgh' },
    { w:'خروس',   a:'خ', e:'🐓', v:'w_khoroos' },
    { w:'گاو',    a:'گ', e:'🐄', v:'w_gav' },
    { w:'گندم',   a:'گ', e:'🌾', v:'w_gandom' },
    { w:'مرغ',    a:'م', e:'🐔', v:'w_morgh' },
    { w:'ماهی',   a:'م', e:'🐟', v:'w_mahi' },
    { w:'نان',    a:'ن', e:'🍞', v:'w_nan' },
    { w:'هندوانه', a:'ه', e:'🍉', v:'w_hendoone' },
    { w:'سبد',    a:'س', svg:'basket', v:'w_sebad' },
    { w:'کاهو',   a:'ک', e:'🥬', v:'w_kahoo' },
    { w:'لیمو',   a:'ل', e:'🍋', v:'w_limoo' },
    { w:'موز',    a:'م', e:'🍌', v:'w_mooz' },
    { w:'سیب',    a:'س', e:'🍎', v:'w_sib' },
    { w:'زنبور',  a:'ز', e:'🐝', v:'w_zanboor' }
  ];

  /* گروه‌های بازی «یکی فرق داره» */
  var ODD_POOL = {
    fruits:  ['🍎','🍌','🍇','🍉','🍊','🍒','🍐'],
    veggies: ['🥕','🌽','🍅','🥒','🥬','🧅'],
    farm:    ['🐓','🐑','🐐','🐄','🐔'],
    wild:    ['🦔','🐿️','🦋','🐞'],
    toys:    ['🧸','🎈','⚽','🎲','🪀'],
    kitchen: ['🍳','🍵','🍽️','🥄','🥛']
  };
  var ODD_PAIRS = [
    ['fruits','veggies'], ['veggies','fruits'],
    ['farm','wild'], ['wild','farm'],
    ['toys','kitchen'], ['kitchen','toys'],
    ['farm','fruits'], ['toys','fruits']
  ];

  /* الگوها */
  var PATTERN_ITEMS = ['🍉','🍇','🌰','🍯','🍬','🍊','🍎','🥜'];

  /* میوه‌های بازی سبد */
  var CATCH_GOOD = ['🍎','🍇','🍒','🍑','🍊','🍓'];
  var CATCH_BAD  = ['🐝'];

  /* آیتم‌های شمارش */
  var COUNT_ITEMS = [
    { svg:'pomegranate' },
    { e:'🍎' },
    { e:'🥚' },
    { e:'🌷' },
    { e:'🍂' }
  ];

  /* پلاگین‌های رنگ */
  var PALETTE = ['#E23B3B','#F58B2D','#FFD84D','#6FBF5B','#2DB6A9','#3E8ED0','#7A5CB8','#F26BB0','#8D5A2B','#4A3524'];

  /* صحنه‌های پازل */
  var PUZZLE_SCENES = [
    { img:'img/season_spring.png', n:'بهارِ نوروز' },
    { img:'img/season_summer.png', n:'تابستانِ گندم‌چینی' },
    { img:'img/season_autumn.png', n:'پاییزِ انار' },
    { img:'img/season_winter.png', n:'شب یلدا' }
  ];

  /* صحنه‌های رنگ‌آمیزی */
  var PAINT_SCENES = [
    { id:'rooster', n:'خروس', svg:'paint_rooster' },
    { id:'fish',    n:'ماهیِ عید', svg:'paint_fish' },
    { id:'tile',    n:'کاشی ایرانی', svg:'paint_tile' }
  ];

  /* آیتم‌های آلبوم */
  var ALBUM = [
    { e:'🌱', n:'سبزه', at:3 },
    { e:'🐟', n:'ماهی عید', at:6 },
    { svg:'pomegranate', n:'انار', at:9 },
    { e:'🌾', n:'گندم', at:12 },
    { e:'🍉', n:'هندوانه یلدا', at:15 },
    { e:'🦆', n:'مرغابی', at:18 },
    { e:'🌷', n:'لاله', at:21 },
    { svg:'donkey', n:'الاغ', at:24 },
    { e:'🐓', n:'خروس', at:27 },
    { e:'🧄', n:'سیر', at:30 },
    { e:'🥚', n:'تخم‌مرغ رنگی', at:33 },
    { e:'🐐', n:'بز', at:36 },
    { e:'🐝', n:'زنبور', at:39 },
    { svg:'basket', n:'سبد میوه', at:42 },
    { e:'🐄', n:'گاو', at:45 },
    { e:'🍎', n:'سیب', at:48 },
    { e:'🧀', n:'پنیر', at:51 },
    { e:'🌰', n:'گردو', at:54 },
    { e:'🍵', n:'سماور', at:57 },
    { svg:'chick', n:'جوجه', at:60 },
    { e:'🐑', n:'گوسفند', at:63 },
    { e:'🌞', n:'آفتاب', at:66 },
    { e:'🥕', n:'هویج', at:70 },
    { e:'⭐', n:'ستاره‌ی بزرگ', at:75 }
  ];

  /* بازی‌ها */
  var GAMES = [
    { id:'memory',  n:'جفت‌یابی هفت‌سین', e:'🌱', season:'spring', instr:'instr_memory',  desc:'جفتِ هر آیتمِ عید را پیدا کن' },
    { id:'count',   n:'شمارشِ انار',      e:'🍎', season:'autumn', instr:'instr_count',   desc:'بشمار و عددِ درست را بزن' },
    { id:'alpha',   n:'الفبای فارسی',     e:'🔤', season:'spring', instr:'instr_alpha',   desc:'کلمه با کدام حرف شروع می‌شود؟' },
    { id:'puzzle',  n:'پازلِ چهار فصل',   e:'🧩', season:'summer', instr:'instr_puzzle',  desc:'تکه‌ها را جابه‌جا کن' },
    { id:'paint',   n:'رنگ‌آمیزی',        e:'🎨', season:'spring', instr:'instr_paint',   desc:'نقاشی‌ها را رنگ کن' },
    { id:'odd',     n:'یکی فرق دارد!',    e:'🔍', season:'summer', instr:'instr_odd',     desc:'کدام با بقیه فرق دارد؟' },
    { id:'pattern', n:'نقشِ کاشی‌ها',     e:'🍇', season:'winter', instr:'instr_pattern', desc:'نقش را ادامه بده' },
    { id:'sound',   n:'صدای حیوانات',     e:'🔊', season:'summer', instr:'instr_sound',   desc:'این صدای کیست؟' },
    { id:'catch',   n:'سبدِ میوه‌چینی',   e:'🧺', season:'summer', instr:'instr_catch',   desc:'میوه‌ها را بگیر!' },
    { id:'maze',    n:'مسیرِ جوجه',       e:'🐥', season:'winter', instr:'instr_maze',    desc:'جوجه را به هندوانه برسان' }
  ];

  var SEASON_NAMES = { spring:'بهار', summer:'تابستان', autumn:'پاییز', winter:'زمستان' };

  return {
    HAFTSIN: HAFTSIN, ANIMALS: ANIMALS, WORDS: WORDS, LETTER_NAME: LETTER_NAME,
    LETTER_DISTRACT: LETTER_DISTRACT, ODD_POOL: ODD_POOL, ODD_PAIRS: ODD_PAIRS,
    PATTERN_ITEMS: PATTERN_ITEMS, CATCH_GOOD: CATCH_GOOD, CATCH_BAD: CATCH_BAD,
    COUNT_ITEMS: COUNT_ITEMS, PALETTE: PALETTE, PUZZLE_SCENES: PUZZLE_SCENES,
    PAINT_SCENES: PAINT_SCENES, ALBUM: ALBUM, GAMES: GAMES, SEASON_NAMES: SEASON_NAMES
  };
})();
