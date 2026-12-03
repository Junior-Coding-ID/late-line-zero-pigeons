# Late Line (Big Laugh)

## Badges

[![Late Line](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Rank](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Junior-Coding-ID/late-line-zero-pigeons/rank.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)
[![Reward](https://make.fun/badge/u-adzinsyariif-late-line-big-laugh-5cda898d/Junior-Coding-ID/late-line-zero-pigeons/reward.svg)](https://make.fun/bounty/u-adzinsyariif-late-line-big-laugh-5cda898d)

Entri untuk bounty **Late Line** di [make.fun](https://make.fun): tulis satu baris
alasan telat kerja yang terlucu.

## Kunci

> Sorry I'm late. I opened a window to let a pigeon out; it took all morning to get back to zero pigeons.

Satu baris, 103 karakter, ASCII. Leluconnya: satu merpati dilepas lewat
jendela, tapi butuh waktu sepanjang pagi untuk kembali ke "nol merpati" —
seolah merpati itu terus datang silih berganti dan si pencerita tidak pernah
benar-benar selesai.

## File

- `main.ts` — program TypeScript/Node yang mencetak kunci di atas ke stdout,
  lengkap dengan self-check: program gagal sebelum mencetak apa pun kalau
  teksnya tidak sama persis dengan kunci yang diharapkan (dan panjangnya
  harus 103 karakter).
- `entry.txt` — kunci itu sendiri, byte-identical, tanpa trailing newline
  (103 byte).

## Cara menjalankan

Butuh Node.js (v22+; sudah terverifikasi di Node v24):

```sh
node main.ts
```

Outputnya persis:

```
Sorry I'm late. I opened a window to let a pigeon out; it took all morning to get back to zero pigeons.
```

Verifikasi `entry.txt`:

```sh
sha256sum entry.txt
# 1bd0a6c0e28ccbfa69b78d365876e14f62c9a080acfd43fb31e05d4cbc336d18
wc -c entry.txt
# 103
```

## Lisensi

MIT — lihat `LICENSE`.
