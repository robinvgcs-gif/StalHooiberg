#!/bin/bash
export PATH=$PATH:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin
export ANDROID_AVD_HOME=$HOME/.android/avd; mkdir -p $ANDROID_AVD_HOME uit; adb(){ timeout 60 adb "$@"; }; adb(){ timeout 60 $ANDROID_HOME/platform-tools/adb "$@"; }; pip install -q pillow; P=nl.hooiberg.stal; exec > uit/log.txt 2>&1
stuur(){ git add -f uit; git commit -qm 'uitslag [skip ci]'; git push -q; }
IMG="system-images;android-34;google_apis;x86_64"
date; timeout 400 bash -c 'yes | sdkmanager "system-images;android-34;google_apis;x86_64" emulator platform-tools >/dev/null 2>&1'; date; stuur; true || yes | sdkmanager "$IMG" emulator platform-tools >/dev/null
echo no | avdmanager create avd -n t -k "$IMG" -d pixel_5 >/dev/null
emulator -avd t -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 4096 >uit/emu.txt 2>&1 </dev/null &
adb wait-for-device; for i in $(seq 90); do [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ] && break; sleep 3; done; sleep 15; date; adb shell getprop sys.boot_completed; tail -5 uit/emu.txt; stuur
adb root; sleep 5; adb wait-for-device; adb shell settings put global hide_error_dialogs 1
adb shell dumpsys webviewupdate | grep -i "current webview"
kijk(){ adb exec-out screencap -p > uit/$1.png; python3 - $1 <<'PY'
import sys;from PIL import Image
i=Image.open(f'uit/{sys.argv[1]}.png').convert('RGB');w,h=i.size;c=i.crop((0,int(h*.06),w,int(h*.93))).resize((200,400)).getcolors(99999);m=max(c)
print(f"{sys.argv[1]}: {'LEEG SCHERM' if m[0]>78000 else 'spel in beeld'} (kleur {m[1]} op {m[0]/800:.0f}%)")
i.resize((w//3,h//3)).save(f'uit/{sys.argv[1]}.png')
PY
}
open(){ adb shell am start -W -n $P/.MainActivity | grep -i "status\|TotalTime" | tr '\n' ' '; }
net(){ adb shell "iptables -F OUTPUT; ip6tables -F OUTPUT"; [ $1 = dicht ] && adb shell "iptables -A OUTPUT -p tcp --dport 443 -j DROP; ip6tables -A OUTPUT -p tcp --dport 443 -j DROP; iptables -A OUTPUT -p udp --dport 443 -j DROP"; }
for v in oud nieuw; do
 adb uninstall $P >/dev/null 2>&1; adb install -r $v.apk | tail -1; adb logcat -c
 net open; open; sleep 25; kijk $v-1-normaal
 adb shell am force-stop $P; adb shell pm clear $P >/dev/null; net dicht; open; sleep 6; kijk $v-2-geen-antwoord-6s; sleep 25; kijk $v-2-geen-antwoord-31s; sleep 60; kijk $v-2-geen-antwoord-91s
 stuur; net open; adb shell am force-stop $P; open; sleep 15
 # Android sluit de app op de achtergrond, daarna weer openen
 adb shell input keyevent HOME; sleep 4; adb shell am kill $P; sleep 3; open; sleep 15; kijk $v-3-terug-na-achtergrond
 # hetzelfde, maar al weg voordat het spel geladen was
 adb shell am force-stop $P; adb shell am start -n $P/.MainActivity >/dev/null; sleep 0.7; adb shell input keyevent HOME; sleep 4; adb shell am kill $P; sleep 3; open; sleep 15; kijk $v-4-terug-na-te-vroeg-weg
 # tekenproces stopt
 adb shell am force-stop $P; open; sleep 15; adb shell "ps -A | grep sandboxed"; adb shell "kill -9 \$(pidof com.google.android.webview:sandboxed_process0:org.chromium.content.app.SandboxedProcessService0:0) || pkill -9 -f sandboxed_process"; sleep 15; kijk $v-5-tekenproces-gestopt
 adb shell pidof $P || echo "app is weg"
 # lettergrootte wijzigen terwijl app open is
 adb shell am force-stop $P; open; sleep 12; adb shell settings put system font_scale 1.3; sleep 12; kijk $v-6-lettergrootte; adb shell settings put system font_scale 1.0
 date; echo "--- logcat $v"; adb logcat -d | grep -i "chromium.*CONSOLE\|FATAL\|Render process\|AndroidRuntime: .*hooiberg" | tail -15 | cut -c1-220; stuur
done
pkill -f qemu; pkill -f emulator; $ANDROID_HOME/platform-tools/adb kill-server
