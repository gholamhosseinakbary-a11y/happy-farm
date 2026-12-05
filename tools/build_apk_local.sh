#!/bin/bash
# ===== ساخت APK بازی «مزرعه شادی» بدون Gradle =====
set -e
P=$(pwd)/..
SDK=${SDK:-$HOME/android-sdk}
export PATH=${JDK:-$HOME/jdk}/bin:$PATH
BT=$SDK/build-tools/34.0.0
PLAT=$SDK/platforms/android-34/android.jar
OUT=$(pwd)/../..
PKG=ir.koodak.mazrahe
PKGDIR=ir/koodak/mazrahe
WORK=/tmp/apkbuild

rm -rf "$WORK" && mkdir -p "$WORK/gen" "$WORK/classes" "$WORK/dex"
mkdir -p "$OUT"

# 1) نسخه‌ی موقت مانیفست با نام بسته (برای سازگاری با Gradle/AGP8 بدون package attr)
sed 's|<manifest xmlns:android|<manifest package="'"$PKG"'" xmlns:android|' \
  "$P/app/src/main/AndroidManifest.xml" > "$WORK/AndroidManifest.xml"
grep -q 'package="' "$WORK/AndroidManifest.xml" || { echo "manifest inject failed"; exit 1; }

# 2) کامپایل منابع
"$BT/aapt2" compile --dir "$P/app/src/main/res" -o "$WORK/res.zip"

# 3) لینک + افزودن assets
"$BT/aapt2" link \
  -o "$WORK/base.apk" \
  -I "$PLAT" \
  --manifest "$WORK/AndroidManifest.xml" \
  -R "$WORK/res.zip" \
  -A "$P/app/src/main/assets" \
  --java "$WORK/gen" \
  --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 1 --version-name 1.0 \
  --auto-add-overlay

# 4) کامپایل جاوا
javac -source 1.8 -target 1.8 \
  -classpath "$PLAT" \
  -d "$WORK/classes" \
  "$WORK/gen/$PKGDIR/R.java" \
  "$P/app/src/main/java/$PKGDIR/MainActivity.java"

# 5) تبدیل به dex
"$BT/d8" --lib "$PLAT" --release \
  --output "$WORK/dex" \
  $(ls "$WORK/classes/$PKGDIR/"*.class)

# 6) افزودن classes.dex به APK
cp "$WORK/dex/classes.dex" "$WORK/classes.dex"
cd "$WORK" && zip -qj base.apk classes.dex

# 7) تراز‌بندی
"$BT/zipalign" -f 4 "$WORK/base.apk" "$WORK/aligned.apk"

# 8) کلید امضا (آزمایشی) و امضا
KS=$(pwd)/mazrahe-debug.keystore
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias mazrahe \
    -storepass mazrahe123 -keypass mazrahe123 \
    -dname "CN=Mazrahe Shadi, O=Koodak, C=IR" \
    -keyalg RSA -keysize 2048 -validity 10000 >/dev/null 2>&1
fi

"$BT/apksigner" sign \
  --ks "$KS" --ks-pass pass:mazrahe123 --ks-key-alias mazrahe \
  --out "$OUT/MazraheShadi-v1.0-debug.apk" \
  "$WORK/aligned.apk"

# 9) تأیید
echo "--- verify ---"
"$BT/apksigner" verify --print-certs "$OUT/MazraheShadi-v1.0-debug.apk" | head -5
"$BT/aapt" dump badging "$OUT/MazraheShadi-v1.0-debug.apk" | head -8
ls -la "$OUT/MazraheShadi-v1.0-debug.apk"
echo "BUILD OK"
