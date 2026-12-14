# Lock the Character, Lock the Look — Sora Lock

[![Make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![Rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Namskuy/lock-the-character/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![Reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/Namskuy/lock-the-character/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976

One reusable AI-video formula (≤1000 characters) that keeps an original animated
character — Sora, a 3.5-head courier girl with deliberately asymmetric identity
anchors — recognizable in every shot, with one locked voice, cued sound, and a
polished finish. The twist is the **flip-test**: mirror any shot and her freckles,
hair streak, satchel, and mismatched socks must swap sides exactly, or the
identity has drifted and the shot is regenerated on the same seed.

## Run

```sh
node main.ts            # writes /output/entry.txt
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Node 22.18+. The program self-checks the gate (1–1000 characters, marker present,
read-back identical) and prints the measured character count.

## Formula (exact entry text, 998 characters measured)

```text
SORA LOCK
1 SHEET 2048px/#808080:front/¾/profile/back+5 expr. SORA='3.5-head girl,round face,3 freckles LEFT cheek,black bob#1C1C22,teal streak RIGHT#0FA3A3,mustard coat#E8A812,brown satchel#7A4A21 LEFT hip,socks L-teal/R-mustard' verbatim
2 Flux.1-dev seed7319 28st CFG3.5;LoRA r16 1800st lr1e-4 w.85;IP-Adapter+.70;key1280x720.
3 SHOT'[SORA][ACTION][CAM 35mm push-in][LIGHT 4500K soft]gouache seed7319' NEG'extra fingers,morph,outfit swap,text'. Img2vid 5s24fps motion.35;last frame=next first;wardrobe/prop/bg lock.
4 VOICE 1st,clone60s:240±10Hz 150wpm stab.65 sim.85;≤12w lines,.4s pause;lipsync≤40ms,lips shut m/b/p.
5 SOUND ambience-28dBFS;ukulele84BPM-20dB duck-6 speech;SFX@contact:steps-18dB,bell1568Hz-22dB.
6 FLIP-TEST mirror:freckles/streak/satchel/socks swap sides,else regen same seed;pass ΔE≤3,flicker≤2%,face≥.85 vs sheet.
7 Upscale2x→1920x1080,RIFE24→48fps;H.264 CRF16 16Mbps,AAC320k,-14LUFS/-1dBTP.
FIX drift→adapter.85;color→hex/ΔE;lipflap→audio-1st;flicker→motion.25+denoise.35.
```

Selection funnel (30→12→6→3→1) and judging honesty note: see `FUNNEL.md`.
No Antigravity verdict exists for this entry (quota exhausted); selection was
the Builder's own judgement against the brief and winner playbook.
