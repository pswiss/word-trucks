#!/bin/bash
# Builds the APK from ../game. Needs: JDK, Ubuntu's aapt, dalvik-exchange, zipalign and apksigner,
# and an android.jar (Robolectric's android-all 15 works). Usage: build.sh android.jar out.apk
set -e
cd "$(dirname "$0")"; J=$1; OUT=$2; rm -rf b; mkdir -p b/cls b/assets
cp -r ../game/* b/assets/
javac --release 8 -nowarn -cp "$J" -d b/cls $(find src -name '*.java')
dalvik-exchange --dex --min-sdk-version=24 --output=b/classes.dex b/cls
aapt package -f -M AndroidManifest.xml -S res -A b/assets -I "$J" -F b/u.apk
(cd b && zip -q -j u.apk classes.dex)
zipalign -f 4 b/u.apk b/a.apk
# The signing key and its password are kept out of the repository. KEY is the key file, KEY_PASS its password.
# Without them a new key is made, and the result can't be installed over an app signed with another key.
KEY=${KEY:-key.jks}
if [ ! -f "$KEY" ]; then
  : "${KEY_PASS:?Set KEY_PASS to a password for the new signing key}"
  keytool -genkeypair -keystore "$KEY" -storepass:env KEY_PASS -alias k -keyalg RSA -keysize 2048 -validity 12000 -dname "CN=Word trucks"
fi
export KEY_PASS
apksigner sign --ks "$KEY" --ks-pass env:KEY_PASS --out "$OUT" b/a.apk
apksigner verify -v "$OUT" | head -5
