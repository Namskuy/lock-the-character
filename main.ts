// Lock the Character, Lock the Look — writes one reusable AI-video formula.
// Original character "Sora"; twist: flip-test QC over asymmetric identity anchors.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "SORA LOCK",
  "1 SHEET 2048px/#808080:front/¾/profile/back+5 expr. SORA='3.5-head girl,round face,3 freckles LEFT cheek,black bob#1C1C22,teal streak RIGHT#0FA3A3,mustard coat#E8A812,brown satchel#7A4A21 LEFT hip,socks L-teal/R-mustard' verbatim",
  "2 Flux.1-dev seed7319 28st CFG3.5;LoRA r16 1800st lr1e-4 w.85;IP-Adapter+.70;key1280x720.",
  "3 SHOT'[SORA][ACTION][CAM 35mm push-in][LIGHT 4500K soft]gouache seed7319' NEG'extra fingers,morph,outfit swap,text'. Img2vid 5s24fps motion.35;last frame=next first;wardrobe/prop/bg lock.",
  "4 VOICE 1st,clone60s:240±10Hz 150wpm stab.65 sim.85;≤12w lines,.4s pause;lipsync≤40ms,lips shut m/b/p.",
  "5 SOUND ambience-28dBFS;ukulele84BPM-20dB duck-6 speech;SFX@contact:steps-18dB,bell1568Hz-22dB.",
  "6 FLIP-TEST mirror:freckles/streak/satchel/socks swap sides,else regen same seed;pass ΔE≤3,flicker≤2%,face≥.85 vs sheet.",
  "7 Upscale2x→1920x1080,RIFE24→48fps;H.264 CRF16 16Mbps,AAC320k,-14LUFS/-1dBTP.",
  "FIX drift→adapter.85;color→hex/ΔE;lipflap→audio-1st;flicker→motion.25+denoise.35.",
].join("\n");

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORMULA, "utf8");

// Self-check the gate: 1..1000 characters, marker present, read-back identical.
const written = readFileSync(outPath, "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 1000) throw new Error(`gate: ${chars} chars`);
if (!written.includes("FLIP-TEST")) throw new Error("gate: marker missing");
if (written !== FORMULA) throw new Error("gate: read-back mismatch");
console.log(`entry.txt written: ${chars} chars`);
