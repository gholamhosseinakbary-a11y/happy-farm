#!/bin/bash
# Generate AI art assets for Mazrahe Shadi kids game
set -e
IMG=/home/z/my-project/mazrahe-shadi/app/src/main/assets/img
mkdir -p "$IMG"

gen() { # gen <file> <size> <prompt>
  local out="$IMG/$1"
  if [ -s "$out" ] && [ $(stat -c%s "$out") -gt 20000 ]; then echo "skip $1"; return; fi
  echo "generating $1 ..."
  for i in 1 2 3; do
    if z-ai image -p "$3" -o "$out" -s "$2" >/dev/null 2>&1 && [ $(stat -c%s "$out") -gt 20000 ]; then
      echo "ok $1 ($(stat -c%s $out)B)"; return; fi
    sleep 2
  done
  echo "FAIL $1"
}

gen icon.png 1024x1024 "Cute cartoon rooster mascot with friendly big eyes and a warm smile, standing in front of a small colorful Iranian adobe clay village house, a pomegranate tree beside it, children's mobile game app icon style, flat vector cartoon, bright cheerful colors, thick rounded outlines, glossy playful finish, centered composition, plain sky-blue background, no text, no letters, no words"

gen title.png 1344x768 "A happy parade of cute cartoon farm animals walking in a row: fluffy white sheep, beige goat, proud orange rooster, spotted cow, white duck, orange cat, brown dog, in a colorful Iranian village street with adobe clay houses and colorful windows, children's game splash illustration, flat vector cartoon style, bright saturated colors, wide banner composition, no text, no letters, no words"

gen hub_bg.png 1440x720 "Wide panoramic children's game background of a happy Iranian village in daytime: adobe clay houses with colorful wooden windows and light brown domes, golden wheat field on one side, a pomegranate tree full of red fruits on the other side, blossoming almond tree, distant snowy mountains, turquoise sky with soft clouds, flat vector cartoon style, soft warm pastel colors, cheerful and clean, empty middle area for buttons, no text, no letters, no characters"

gen season_spring.png 1024x1024 "Children's flat vector cartoon illustration of Persian Nowruz spring celebration: a table with green sprouts growing in a decorated dish, a glass bowl with two orange goldfish, painted colorful eggs, red apples, purple hyacinth flowers and pink tulips, blossoming branches outside, bright spring colors, cheerful children's book style, clean composition, no text, no letters, no words"

gen season_summer.png 1024x1024 "Children's flat vector cartoon illustration of a golden wheat field in summer harvest: ripe golden wheat, round haystacks, a friendly smiling scarecrow with a straw hat, deep blue sky with fluffy white clouds and warm sun, green trees far away, cheerful children's book style, clean composition, no text, no letters, no words"

gen season_autumn.png 1024x1024 "Children's flat vector cartoon illustration of a pomegranate orchard in autumn: a tree full of round red pomegranates, yellow and orange fallen leaves on the ground, a woven basket full of pomegranates, warm golden light, rolling hills far away, cheerful children's book style, clean composition, no text, no letters, no words"

gen season_winter.png 1024x1024 "Children's flat vector cartoon illustration of Persian Yalda night: a cozy floor blanket with juicy red watermelon slices, whole red pomegranates, bowls of nuts and raisins, a shiny copper samovar with tea glasses, warm glowing lamp, dark blue night window with crescent moon and stars outside, cozy warm colors, children's book style, clean composition, no text, no letters, no words"

echo "--- results ---"
ls -la "$IMG"
