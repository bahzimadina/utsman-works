# DESIGN.md: Utsman Agent

## Arah
Halaman ringkas untuk dokter, pengelola klinik, dan apoteker di Indonesia. Material Design 3 dipakai sebagai sistem (peran warna, skala bentuk, tombol pil, chip, list, text field). Nuansanya mengacu ke situs layanan kesehatan Eropa seperti tandemhealth.ai: latar netral hangat, banyak ruang kosong, judul serif editorial, tombol pil berwarna aksen, dan kartu antarmuka kaca di atas foto buram. Yang diambil hanya nuansanya; warna, logo, dan teks tetap milik Utsman.

Satu elemen yang menonjol: kartu kaca "dikte jadi SOAP" di atas foto alat yang diburamkan. Barisnya muncul berurutan sekali saat halaman dibuka. Bagian lain sengaja tenang.

## Ciri Utsman
Utsman adalah persona asisten: pria berpeci hitam dan berkemeja biru tua, wajah yang sama dengan yang tampil di layar bundar alat prototipe.
- **Lingkaran** adalah bentuk khas Utsman (meniru layar bundar alatnya): potret dan avatar selalu bundar. Potret perkenalan dikelilingi dua cincin bergelombang (mint dan toska) yang menggambarkan suara.
- **Logo**: peci di atas lingkaran layar, dengan garis denyut suara di dalamnya (`favicon.svg`, logo di top app bar, `og.html`).
- **Suara Utsman**: orang pertama, singkat, sopan, menyapa dokter dengan "Dok". Contoh: "Sudah saya susun, Dok. Simpan?". Utsman tidak pernah mengambil keputusan medis; kalimatnya selalu mengembalikan keputusan ke dokter.
- Logo dan kalimat memakai "Utsman"; nama lengkap "Utsman Agent" dipakai di judul halaman, meta, dan data terstruktur.
- Foto: `utsman.jpg` (perkenalan), `utsman-core.jpg` (avatar kecil), `utsman-device-watcher.jpg` (alat).
- Warna `--peci` (`#1C1917`, gelap: `#E7E5E4`) hanya untuk peci di logo.

## Warna
| Token | Terang | Gelap | Dipakai untuk |
|---|---|---|---|
| accent | `#9EF2E3` | `#9EF2E3` | Tombol pil utama, bilah pengumuman, ikon langkah, logo |
| on-accent | `#062A25` | `#062A25` | Teks di atas mint |
| primary | `#00695E` | `#82D5C7` | Tautan, cincin kedua potret |
| surface | `#FAFAF9` | `#0C0A09` | Latar halaman |
| surface-low | `#F5F5F4` | `#131110` | Bagian berselang (cara kerja, harga, demo) |
| surface-lowest | `#FFFFFF` | `#161412` | Kartu, daftar harga, formulir |
| on-surface | `#1C1917` | `#F5F5F4` | Teks utama |
| on-surface-variant | `#57534E` | `#A8A29E` | Teks pendukung |
| outline-variant | `#E2DFDC` | `#2E2A27` | Garis pemisah, tepi input |

Netral hangat (keluarga *stone*) untuk ketenangan, mint sebagai satu-satunya aksen. Kartu kaca di hero selalu terang di kedua mode. Mode gelap mengikuti setelan perangkat (`prefers-color-scheme`).

## Huruf
- **Newsreader** (serif, 400) untuk h1, h2, angka besar, harga, kutipan Utsman, dan transkrip dikte.
- **Plus Jakarta Sans** (400 sampai 700) untuk teks badan, tombol, label, dan h3.
- Angka harga dan dosis memakai `tabular-nums`.

## Bentuk
8px chip kecil, 12px input dan kotak transkrip, 16px kartu, 24px blok besar (media hero, foto alat, daftar harga, formulir), penuh untuk tombol, chip, dan pilihan bahasa.

## Struktur halaman
0. Bilah pengumuman mint (tautan ke catatan pengembangan alat).
1. Hero: judul serif, penjelasan, 2 tombol pil, 3 lencana kepatuhan, media (foto buram + kartu kaca), 3 angka.
2. Perkenalan Utsman: potret bundar dengan cincin bergelombang + satu kalimat Utsman.
3. Cara kerja: 3 kartu (ruang periksa, kasir dan apotek, WhatsApp).
4. Keamanan: foto alat di kiri, 4 poin berikon di kanan.
5. Harga: satu daftar 3 baris + jadwal pemasangan 3 hari.
6. Tanya jawab: 4 pertanyaan.
7. Ajakan demo: formulir 4 isian (WhatsApp atau email).
8. Kaki halaman: logo, dua kolom tautan.

## Bahasa
Indonesia (bawaan, teksnya langsung di HTML) dan Inggris (kamus di `assets/i18n.js`). Tombol ID/EN di top app bar; pilihan disimpan di browser dan di URL (`?lang=en`). Setiap teks yang diterjemahkan diberi `data-i18n="kunci"`, atribut memakai `data-i18n-attr="alt:kunci"`. Teks baru di HTML wajib diberi kunci dan terjemahannya ditambahkan ke kamus `EN`.

## Formulir demo
Nomor WhatsApp diisi di atribut `data-wa` pada `<form id="demo-form">` (format 62..., tanpa +). Kalau terisi, tombol utama membuka WhatsApp dengan pesan terisi dan email jadi tombol teks. Kalau kosong, hanya email.

## Aturan menulis
Kalimat pendek, kata kerja aktif, sapaan "Anda". Tanpa label huruf kapital di atas judul, tanpa em dash, tanpa klaim tanpa dasar. Angka yang dipakai (±5 detik, ±45 menit, 3 hari, harga) berasal dari proposal.
