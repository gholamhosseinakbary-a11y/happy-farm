#!/usr/bin/env python3
"""Generate all Persian voice clips for Mazrahe Shadi using edge-tts."""
import asyncio, os, sys
import edge_tts

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "app", "src", "main", "assets", "audio")
VOICE = "fa-IR-DilaraNeural"
os.makedirs(OUT, exist_ok=True)

# (filename, text, rate)
CLIPS = [
    # --- globals ---
    ("welcome",      "سلام! به مزرعه‌ی شادی خوش اومدی. بزن بریم!", "-8%"),
    ("hub_intro",    "کدوم بازی رو بازی می‌کنی؟", "-8%"),
    ("praise1",      "آفرین!", "-5%"),
    ("praise2",      "عالی بود!", "-5%"),
    ("praise3",      "درست بود!", "-5%"),
    ("praise4",      "چه باهوشی!", "-5%"),
    ("praise5",      "براوو! دمت گرم!", "-5%"),
    ("wrong1",       "اشتباه بود! دوباره امتحان کن.", "-8%"),
    ("wrong2",       "نزدیک بود! یکی دیگه رو بزن.", "-8%"),
    ("win",          "آفرین! تمام شد! ستاره‌ها مال تو شد!", "-8%"),
    ("star",         "یه ستاره‌ی دیگه!", "-5%"),
    ("tap_start",    "روی هر بازی که دوست داری بزن.", "-8%"),
    # --- game instructions ---
    ("instr_memory", "کارت‌ها رو بچرخون و جفتِ هر حیوان رو پیدا کن!", "-8%"),
    ("instr_count",  "آیتم‌ها رو بشمار و عددِ درست رو بزن!", "-8%"),
    ("instr_alpha",  "این کلمه با کدوم حرف شروع می‌شه؟", "-8%"),
    ("instr_puzzle", "دو تا تکه رو بزن تا جابه‌جا بشن و عکس کامل بشه!", "-8%"),
    ("instr_paint",  "یه رنگ بردار و نقاشی رو رنگ کن!", "-8%"),
    ("instr_odd",    "یکی از این‌ها با بقیه فرق داره. کدومه؟", "-8%"),
    ("instr_pattern","بعدی چی می‌شه؟ نقش رو ادامه بده!", "-8%"),
    ("instr_sound",  "خوب گوش کن! این صدای کدوم حیوانه؟", "-8%"),
    ("instr_catch",  "سبد رو با انگشت بکش و میوه‌ها رو بگیر! حواست به زنبورها باشه!", "-8%"),
    ("instr_maze",   "جوجه رو با لمس کردن ببر تا هندوانه!", "-8%"),
    # --- animal onomatopoeia ---
    ("snd_rooster", "قوقولی قوقو!", "+0%"),
    ("snd_hen",     "قطر قطر قطر!", "+0%"),
    ("snd_sheep",   "مه مه!", "+0%"),
    ("snd_goat",    "می می!", "+0%"),
    ("snd_cow",     "مو مو!", "+0%"),
    ("snd_donkey",  "عر عر عر!", "+0%"),
    ("snd_dog",     "واق واق!", "+0%"),
    ("snd_cat",     "میو میو!", "+0%"),
    ("snd_duck",    "کوی کوی!", "+0%"),
    ("snd_bee",     "وز وز وز!", "+0%"),
    # --- animal names ---
    ("name_rooster", "خروس", "-8%"),
    ("name_hen",     "مرغ", "-8%"),
    ("name_sheep",   "گوسفند", "-8%"),
    ("name_goat",    "بز", "-8%"),
    ("name_cow",     "گاو", "-8%"),
    ("name_donkey",  "الاغ", "-8%"),
    ("name_dog",     "سگ", "-8%"),
    ("name_cat",     "گربه", "-8%"),
    ("name_duck",    "مرغابی", "-8%"),
    ("name_bee",     "زنبور", "-8%"),
    # --- numbers ---
    ("num1",  "یک", "-10%"),
    ("num2",  "دو", "-10%"),
    ("num3",  "سه", "-10%"),
    ("num4",  "چهار", "-10%"),
    ("num5",  "پنج", "-10%"),
    ("num6",  "شش", "-10%"),
    ("num7",  "هفت", "-10%"),
    ("num8",  "هشت", "-10%"),
    ("num9",  "نه", "-10%"),
    ("num10", "ده", "-10%"),
    # --- letters (letter names) ---
    ("lt_alef", "الف", "-8%"),
    ("lt_a",    "ا", "-8%"),
    ("lt_be",   "بِ", "-8%"),
    ("lt_pe",   "پِ", "-8%"),
    ("lt_te",   "تِ", "-8%"),
    ("lt_khe",  "خِ", "-8%"),
    ("lt_dal",  "دال", "-8%"),
    ("lt_re",   "رِ", "-8%"),
    ("lt_ze",   "زِ", "-8%"),
    ("lt_zhe",  "ژِ", "-8%"),
    ("lt_sin",  "سین", "-8%"),
    ("lt_shin", "شین", "-8%"),
    ("lt_kaf",  "کاف", "-8%"),
    ("lt_gaf",  "گاف", "-8%"),
    ("lt_lam",  "لام", "-8%"),
    ("lt_mim",  "میم", "-8%"),
    ("lt_nun",  "نون", "-8%"),
    ("lt_vav",  "واو", "-8%"),
    ("lt_he",   "هِ", "-8%"),
    ("lt_ye",   "یِ", "-8%"),
    # --- words (alphabet game) ---
    ("w_aftab",   "آفتاب", "-8%"),
    ("w_ab",      "آب", "-8%"),
    ("w_anar",    "انار", "-8%"),
    ("w_boz",     "بز", "-8%"),
    ("w_panir",   "پنیر", "-8%"),
    ("w_tokhmorgh","تخم مرغ", "-8%"),
    ("w_khoroos", "خروس", "-8%"),
    ("w_gav",     "گاو", "-8%"),
    ("w_gandom",  "گندم", "-8%"),
    ("w_morgh",   "مرغ", "-8%"),
    ("w_mahi",    "ماهی", "-8%"),
    ("w_nan",     "نان", "-8%"),
    ("w_hendoone","هندوانه", "-8%"),
    ("w_sebad",   "سبد", "-8%"),
    ("w_kahoo",   "کاهو", "-8%"),
    ("w_limoo",   "لیمو", "-8%"),
    ("w_mooz",    "موز", "-8%"),
    ("w_sib",     "سیب", "-8%"),
    ("w_zanboor", "زنبور", "-8%"),
    # --- misc fun ---
    ("pop_happy",  "مثل آب و رنگ شد!", "-8%"),
    ("paint_done", "چه نقاشی قشنگی!", "-8%"),
    ("album_intro","آلبوم ستاره‌هات رو ببین!", "-8%"),
]

async def gen(name, text, rate, sem):
    path = os.path.join(OUT, f"{name}.mp3")
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        print(f"skip {name}")
        return True
    async with sem:
        for attempt in range(4):
            try:
                com = edge_tts.Communicate(text, VOICE, rate=rate)
                await com.save(path)
                if os.path.getsize(path) > 1000:
                    print(f"ok {name} ({os.path.getsize(path)}B)")
                    return True
            except Exception as e:
                print(f"retry {name} ({attempt}): {e}")
                await asyncio.sleep(1.5 * (attempt + 1))
    print(f"FAIL {name}")
    return False

async def main():
    sem = asyncio.Semaphore(5)
    tasks = [gen(n, t, r, sem) for n, t, r in CLIPS]
    res = await asyncio.gather(*tasks)
    fails = [i for i, ok in enumerate(res) if not ok]
    print(f"\nDone. {res.count(True)}/{len(CLIPS)} ok, fails={len(fails)}")
    if fails:
        sys.exit(1)

asyncio.run(main())
