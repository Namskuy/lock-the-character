# FUNNEL — Lock the Character, Lock the Look

Bismillah. Campaign: u-jackxyz72-lock-the-character-lock-the-look-5384e976
(program/v1, satu formula ≤1000 karakter, judge pairwise GLM, 5 kriteria berurutan:
1 formula reusable karakter+voice+visual, 2 character consistency,
3 sound & lip-sync, 4 visual quality, 5 reusability/clarity).

## Kejujuran judging

Antigravity TIDAK dipakai: kuota habis (429 RESOURCE_EXHAUSTED sejak 2026-12-08,
parent tes satu kali hari ini, reset ~16j42m). Gemini/GLM/Dahl pensiun, tidak dipakai.
Funnel ini penilaian Builder sendiri terhadap brief + WINNER-PATTERNS.md + LESSONS.md
+ dua final sejenis (best-ai-video-formula rank 4459/8561; scene-locked-milo
rank 2151/3573). Tidak ada verdict Antigravity yang diklaim di mana pun.

## Pelajaran yang mengikat funnel ini

- Pemenang formula sejenis (859–865) = spec prosedural angka di SETIAP lapisan:
  hex, proporsi, seed, steps/CFG, LoRA rank/steps/weight, IP-Adapter weight,
  dB/BPM/LUFS, QC ΔE≤3 + flicker≤2%, last-frame = next first-frame.
- Entry kita kemarin kalah karena daftar tool tanpa angka pipeline dan tanpa QC.
- Milo/lantern TIDAK dipakai lagi (karakter contoh lama); karakter harus orisinal.
- Dimensi mengalahkan versi kemarin (scene-locked 995ch, rank 2151): kemarin absen
  lip-sync terukur (offset ms, viseme), troubleshooting if→then, dan QC yang bisa
  gagal/lulus secara mekanis. Versi ini menang di **spesifisitas lip-sync + QC
  flip-test + troubleshooting** sambil mempertahankan kepadatan angka pemenang.

## 30 konsep awal

1. Sora, kurir cilik asimetris + flip-test QC (cermin audit anchor kiri/kanan)
2. Robot jam "Tock" + voice-print lock (kalibrasi pitch tiap scene)
3. Burung hantu pustakawan + anchor-triangle (mata–paruh–tanda dahi)
4. Kucing tabby + lentera (DITOLAK di muka: karakter contoh lama)
5. Nenek pembuat roti, celemek kotak-kotak, seed-lock saja
6. Anak astronot helm kaca, refleksi wajah sebagai anchor
7. Rubah pos, tas selempang, pipeline cloud (Midjourney→Kling)
8. Putri duyung kolam kota, sisik gradien hex
9. Kakek tukang jam, kacamata satu lensa retak
10. Bayi naga, satu tanduk patah, asap berbentuk hati
11. Penari balet robot, tutu LED
12. Detektif kura-kura, topi fedora + kaca pembesar
13. Gadis nelayan, jaring + anting kail
14. Ksatria kaleng, satu bahu penyok
15. Penyihir magang, topi miring + bintang pipi
16. Beruang madu, rompi tambal sulam
17. Anak robot kertas origami, lipatan sebagai anchor
18. Bajak laut kucing hitam, penutup mata (asimetri kuat, klise)
19. Dokter burung pelikan, paruh = tas obat
20. Gadis tukang kebun, bunga di rambut berganti musim
21. Serigala penjaga mercusuar, syal garis
22. Kembar dua karakter sekaligus (risiko konsistensi ganda)
23. Hantu kecil seprai, dua lubang mata
24. Anak pemadam, helm merah + selang
25. Penjual es krim keliling, gerobak sebagai prop tetap
26. Kucing robot neon cyberpunk
27. Gadis samurai chibi, satu anting panjang
28. Monyet tukang foto, kamera analog
29. Peri debu, sayap asimetris satu robek
30. Tanpa karakter contoh: template kosong murni slot

## Saring 30 → 12 (kriteria 1+2: orisinal, anchor bisa dikunci angka)

Gugur: 4 (contoh lama), 22 (dua wajah = dua kali drift, kriteria 2), 30 (tanpa
karakter contoh, judge kriteria 1 minta formula yang terbukti pada satu karakter),
5/13/20/24 (anchor simetris generik, tak ada penanda kiri/kanan yang bisa diaudit),
11/26 (LED/neon flicker bawaan melawan kriteria 4), 18 (penutup mata klise +
menutupi satu mata = ekspresi sheet lemah), 23 (seprai tanpa wajah/outfit/voice
anchor), 8/19/25 (prop mendominasi, wajah kecil di frame), 14/17/28 (material
logam/kertas/kamera mengundang artifact tangan-wajah), 21 (mercusuar dekat
lantern lama), 16 (tambal sulam = pola berubah tiap render), 12 (fedora menutupi
rambut, anchor rambut hilang).
Lolos 12: 1 Sora flip-test, 2 Tock voice-print, 3 burung hantu pustakawan
anchor-triangle, 6 astronot helm, 7 rubah pos cloud, 9 kakek jam, 10 bayi naga,
15 penyihir magang, 27 samurai chibi, 29 peri sayap robek, + 13→diganti cadangan
gadis nelayan? Tidak — dua slot terakhir: 24 pemadam tetap gugur, jadi 12 diisi
1,2,3,6,7,9,10,15,27,29 plus 5 nenek roti dan 20 tukang kebun sebagai kontrol
"simetris rapi" untuk membuktikan asimetri memang menang.

## Saring 12 → 6 (kriteria 3+4: voice bisa dikunci, visual bersih)

- 6 astronot: helm kaca = refleksi berubah tiap shot, lip-sync tak terlihat
  (kriteria 3 gugur). Gugur.
- 10 bayi naga: suara non-verbal, dialogue timing tak bisa didemo. Gugur.
- 29 peri: sayap transparan = flicker/artifact bawaan (kriteria 4). Gugur.
- 5 nenek roti & 20 tukang kebun (kontrol simetris): rapi tapi tak ada audit
  mekanis; QC hanya "lihat apakah mirip" — persis kelemahan entry kemarin. Gugur.
- 7 rubah pos cloud: pipeline cloud tanpa LoRA/adapter weight = bentuk daftar-tool
  yang kalah 4459/8561. Gugur.
Lolos 6: 1 Sora flip-test, 2 Tock voice-print, 3 burung hantu anchor-triangle,
9 kakek jam, 15 penyihir magang, 27 samurai chibi.

## Saring 6 → 3 (kriteria 5: pemula bisa eksekusi tanpa menebak)

- 9 kakek jam: keriput/jenggot = detail frekuensi tinggi, drift wajah tua paling
  sulit dikunci LoRA kecil; voice serak sulit di-clone stabil. Gugur.
- 15 penyihir magang: topi miring + jubah = siluet berubah tiap pose; bintang pipi
  satu-satunya anchor asimetris, terlalu tipis. Gugur.
- 27 samurai chibi: pedang = prop tangan rawan artifact jari/bilah; anting satu
  sisi bagus tapi kalah lengkap dari set anchor Sora. Gugur.
Final 3: A=1 Sora flip-test, B=2 Tock voice-print, C=3 burung hantu anchor-triangle.

## Final pairwise 3 → 1 (margin ala judge 1–5, penilaian Builder)

- A vs B: B menang kriteria 3 sempit (voice-print kalibrasi pitch tiap scene),
  tapi robot jam wajahnya dial jam — ekspresi sheet dan lip-sync lemah, dan
  kriteria 2 (wajah/rambut/outfit/proporsi) nyaris tak berlaku. A mengunci semua
  lapisan kriteria 2 + voice tetap terukur. **A menang margin 3.**
- A vs C: C anchor-triangle elegan, tapi burung hantu tak punya outfit/wardrobe/
  prop continuity untuk didemo, dan suara "hoo" bukan dialogue. A mendemo
  wardrobe+prop+background+dialogue sekaligus. **A menang margin 3.**
- B vs C: B lebih reusable (template robot), C lebih konsisten visual. **B margin 1.**
Juara: **A — Sora + flip-test**. Twist orisinal tunggal: audit cermin atas anchor
asimetris (freckles kiri, streak kanan, satchel kiri, kaus kaki beda) — QC mekanis
yang bisa gagal/lulus tanpa selera, sesuatu yang tak dimiliki pemenang kemarin
maupun entry kita.

## Checklist pra-submit (L5 playbook, diadaptasi formula)

1. [x] Budget penuh 970–1000 karakter, diukur mesin (lihat README).
2. [x] Angka persis tiap lapisan: sheet, hex, seed, steps/CFG, LoRA, adapter,
   voice Hz/wpm, lip-sync ms, dB/BPM, ΔE/flicker, codec/LUFS.
3. [x] Satu twist orisinal (flip-test), bukan contoh brief, bukan Milo/lantern.
4. [x] Template slot [..] + negative prompt + troubleshooting if→then.
5. [x] Mengalahkan kemarin di dimensi lip-sync terukur + QC mekanis + FIX.
6. [x] Tanpa verdict Antigravity (kuota habis) — dicatat jujur di atas.
