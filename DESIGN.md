---
name: utsman.id
description: Lemari arsip Utsman. Agen AI yang menyiapkan berkas, Anda yang menyetujui.
colors:
  cream: "#FBF8F2"
  wash: "#F6EFDD"
  paper: "#FFFDF8"
  folder-1: "#EFE2C2"
  folder-2: "#F3E8CC"
  line: "#E9DDBF"
  line-soft: "#F0E6CF"
  gold: "#B98B1E"
  gold-deep: "#8A6510"
  gold-press: "#735409"
  gold-text: "#7A5B0E"
  gold-soft: "#E3C675"
  ink: "#1C1917"
  ink-2: "#4F4A44"
  navy: "#142033"
  navy-2: "#1E2D45"
  on-navy: "#F3EEE4"
  on-navy-2: "#C9C2B4"
typography:
  display:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(40px, 6.4vw, 74px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.8vw, 46px)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "-0.02em"
  quote:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 500
    lineHeight: 1.45
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"tnum\""
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1
rounded:
  stamp: "8px"
  record-tab: "12px"
  folder-tab: "14px"
  r: "16px"
  r-lg: "24px"
  pill: "999px"
spacing:
  s1: "8px"
  s2: "16px"
  s3: "24px"
  s4: "32px"
  s5: "48px"
  s6: "72px"
  s7: "112px"
components:
  button-gold:
    backgroundColor: "{colors.gold-deep}"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-gold-hover:
    backgroundColor: "{colors.gold-press}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "#FFFFFF"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "#38332E"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-line-hover:
    backgroundColor: "{colors.wash}"
  button-cream:
    backgroundColor: "{colors.on-navy}"
    textColor: "{colors.navy}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 24px"
    height: "48px"
  button-sm:
    padding: "0 18px"
    height: "42px"
  folder-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.gold-text}"
    rounded: "{rounded.folder-tab}"
    padding: "12px 20px 14px"
  folder-tab-layer-1:
    backgroundColor: "{colors.folder-2}"
    textColor: "{colors.ink}"
  folder-tab-layer-2:
    backgroundColor: "{colors.folder-1}"
    textColor: "{colors.ink}"
  folder-back-1:
    backgroundColor: "{colors.folder-2}"
    rounded: "{rounded.r-lg}"
  folder-back-2:
    backgroundColor: "{colors.folder-1}"
    rounded: "{rounded.r-lg}"
  folder:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.r-lg}"
    padding: "32px 32px 48px"
  document:
    backgroundColor: "#FFFFFF"
    rounded: "{rounded.r}"
    padding: "20px 22px"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.gold-text}"
    rounded: "{rounded.stamp}"
    padding: "5px 12px"
  stamp-approved:
    backgroundColor: "{colors.gold-deep}"
    textColor: "#FFFFFF"
  lane:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.r-lg}"
    padding: "32px"
  lane-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.folder-tab}"
    padding: "0 20px"
    height: "46px"
  record:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.r-lg}"
    padding: "32px"
  record-tab:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.gold-text}"
    typography: "{typography.label}"
    rounded: "{rounded.record-tab}"
    padding: "0 16px"
    height: "32px"
  track-number:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.gold-text}"
    size: "48px"
  close-band:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    padding: "112px 0"
---

# Design System: utsman.id

## Overview

**Creative North Star: "Lemari Arsip Utsman"**

Beranda utsman.id adalah lemari arsip. Tiga map bertab mewakili tiga jalur (Perusahaan, Organisasi, Pribadi). Isinya bukan janji, tetapi berkas yang sudah disusun Utsman dan sedang menunggu persetujuan. Semua bentuk diturunkan dari benda kantor kertas: map bertab, lembar dokumen, stempel status, catatan bertanggal, dan garis langkah kerja. Sistem ini menolak default kategori AI: kotak chat di atas gradasi ungu, kisi bento, dan ikon glyph yang mengambang.

Nadanya kalem dan profesional, tetapi tetap terasa muda (Gen Z) lewat display grotesk yang rapat, tombol pil, dan gerak kecil yang responsif. Permukaan krem bergradasi halus ke wash emas. Emas adalah satu-satunya aksen. Biru tua hanya muncul di pita penutup dan kaki halaman, sebagai tanda halaman sudah sampai di ujung.

Utsman hadir sebagai orang, bukan logo abstrak. Potret bundarnya bercincin emas di nav, di dalam baris judul, di panel agen setiap map, di tab setiap kartu jalur, dan di pita penutup. Lingkaran foto itu berfungsi seperti tanda tangan di setiap berkas.

**Key Characteristics:**
- Krem hangat dengan gradasi radial lembut, tidak pernah putih datar atau gelap penuh.
- Emas sebagai satu aksen: tombol utama, teks penanda, stempel, cincin foto, titik langkah.
- Map, tab, dan lembar dokumen sebagai bahasa bentuk utama.
- Potret Utsman bundar bercincin emas sebagai identitas di setiap titik penting.
- Bricolage Grotesque untuk judul, Inter untuk badan, angka tabular di seluruh halaman.
- Setiap CTA membuka WhatsApp dengan pesan terisi sesuai segmen.

## Colors

Palet kertas arsip yang hangat: krem, kertas map, satu emas, tinta coklat-hitam, dan biru tua untuk penutup.

### Primary
- **Emas Arsip** (#B98B1E): aksen murni. Cincin foto, garis stempel, titik langkah, garis lintasan, batas hover. Tidak dipakai untuk teks kecil.
- **Emas Tua** (#8A6510): isi tombol utama (teks putih) dan stempel yang sudah disetujui. Juga warna cincin fokus keyboard.
- **Emas Tekan** (#735409): hover tombol emas.
- **Teks Emas** (#7A5B0E): teks beraksen di atas krem atau kertas. Kata penegas di judul, nama tab terpilih, label `dt`, tab rekam jejak, jam pada catatan, angka langkah.
- **Emas Muda** (#E3C675): garis tombol bergaris, ujung gradasi lintasan, warna seleksi teks, scrollbar, cincin fokus di atas biru tua.

### Neutral
- **Krem** (#FBF8F2): latar halaman dan latar panel agen.
- **Wash** (#F6EFDD): ujung gradasi hero dan bagian berselang, latar kutipan, hover tombol bergaris dan tautan nav.
- **Kertas** (#FFFDF8): map depan, tab terpilih, lembar, kartu jalur, rekam jejak.
- **Map 1** (#EFE2C2) dan **Map 2** (#F3E8CC): tab yang tidak terpilih dan dua lembar map di belakang.
- **Garis** (#E9DDBF) dan **Garis Lembut** (#F0E6CF): batas lembar dan pemisah baris.
- **Tinta** (#1C1917): teks utama, tombol hitam.
- **Tinta 2** (#4F4A44): teks pendukung, lead, keterangan.

### Secondary
- **Biru Tua** (#142033) dan **Biru Tua 2** (#1E2D45): pita penutup (gradasi radial dari atas) dan kaki halaman.
- **Krem di Biru** (#F3EEE4) dan **Krem di Biru 2** (#C9C2B4): teks dan tombol krem di atas biru tua.

### Named Rules
**The One Gold Rule.** Emas adalah satu-satunya warna aksen. Tidak ada hijau sukses, merah peringatan, atau warna segmen. Status "disetujui" pun tetap emas, hanya berubah dari garis ke isi.

**The Gold Text Rule.** Teks beraksen selalu memakai Teks Emas (#7A5B0E), bukan Emas Arsip (#B98B1E), supaya kontras di atas krem tetap lolos AA.

**The Navy Ending Rule.** Biru tua hanya untuk penutup dan kaki halaman. Di tengah halaman, permukaan selalu krem, wash, atau kertas.

## Typography

**Display Font:** Bricolage Grotesque (bobot 500 sampai 700, self-hosted woff2, fallback ui-sans-serif dan system-ui). Grotesk yang rapat dan sedikit nakal, membawa sisi muda tanpa kehilangan wibawa.

**Body Font:** Inter (bobot 400 sampai 600, self-hosted woff2). Netral dan mudah dibaca di ponsel. Seluruh body memakai `font-variant-numeric: tabular-nums`, jadi angka rupiah, jam, dan tanggal selalu rata.

### Hierarchy
- **Display** (600, clamp 40px sampai 74px, line-height 1.04, tracking -0.035em): hanya judul hero. Boleh memuat foto Utsman di dalam baris dan satu frasa Teks Emas.
- **Headline** (600, clamp 30px sampai 46px, line-height 1.1, tracking -0.03em, lebar maks 760px): judul bagian. Judul penutup memakai skala serupa (clamp 28px sampai 44px, line-height 1.15).
- **Title** (600, 19px sampai 22px, tracking -0.02em): judul rekam jejak dan langkah (22px), nama jalur di tab kartu dan judul dokumen (21px), nama tab map dan pertanyaan FAQ (19px).
- **Quote** (Bricolage 500, 19px, line-height 1.45): kalimat yang diucapkan atau dikirim pengguna di dalam map.
- **Body** (Inter 400, 17px, line-height 1.6; 16px di bawah 720px): paragraf. Lead hero 17px sampai 19px, lebar maks 600px. Paragraf panjang dibatasi 62ch.
- **Label** (Inter 600, 13px sampai 13.5px): label `dt` jalur, tab rekam jejak, petunjuk tab map. Huruf kalimat biasa, tidak pernah kapital semua.

### Named Rules
**The No Eyebrow Rule.** Tidak ada label kecil berhuruf kapital di atas judul. Kategori diletakkan di benda yang memang punya label, seperti tab map atau tab rekam jejak.

**The Balanced Heading Rule.** Judul memakai `text-wrap: balance`, paragraf memakai `text-wrap: pretty`.

## Layout

Wadah utama selebar `min(1120px, 100% - 48px)`, nav sedikit lebih lebar (1200px). Lemari arsip di hero dibatasi 1040px. Ritme jarak memakai skala 8px: 8, 16, 24, 32, 48, 72, 112. Bagian standar berjarak 112px atas dan bawah (72px di bawah 720px). Bagian berselang memakai gradasi wash ke krem.

Komposisi per bagian:
- **Hero:** teks terpusat (maks 940px), dua tombol pil, lalu lemari tiga tab di bawahnya. Puncak map depan terlihat di layar pertama. Hero berpadding 72px di atas dan 104px di bawah (96px di bawah 720px) agar bayangan map tidak terpotong, dengan cahaya emas lembut di belakang lemari.
- **Map:** dua kolom 1.45fr dan 1fr (dokumen dan panel agen), satu kolom di bawah 960px.
- **Jalur:** tiga kartu dengan `grid-template-rows: subgrid` dua baris, sehingga daftar dan tombol sejajar lintas kartu. Masalah tiap segmen kini tinggal di baris pertama kartu, bukan di bagian terpisah. Menumpuk dengan jarak 64px di bawah 960px supaya tab kartu punya ruang.
- **Rekam jejak:** daftar vertikal, tiap baris 88px logo, isi, dan tautan.
- **Cara kerja:** tiga langkah horizontal dengan garis gradasi emas, berubah vertikal di bawah 960px.
- **Data dan FAQ:** dua kolom asimetris (0.85fr dan 1.15fr; 1fr dan 1.4fr), menumpuk di bawah 960px. Foto alat berrasio 5:4.

Breakpoint: 960px (nav link disembunyikan, kisi menumpuk) dan 720px (ukuran mobile). `scroll-padding-top` 88px untuk nav lengket.

## Elevation & Depth

Kedalaman datang dari kertas yang bertumpuk, bukan dari bayangan dramatis. Bayangan selalu berwarna emas tua transparan, lembut, dan menyebar.

**Shadow Vocabulary:**
- **Angkat** (`0 2px 4px rgba(122,91,14,.08), 0 24px 56px rgba(122,91,14,.14)`): map depan, kartu jalur saat hover atau terpilih, foto alat.
- **Tombol emas** (`0 1px 2px rgba(122,91,14,.25), 0 8px 20px rgba(185,139,30,.25)`): hanya tombol emas.
- **Tepi lembar belakang** (`0 -6px 18px -12px rgba(122,91,14,.3)`): dua lembar map di belakang map depan, supaya tepi atasnya terbaca.
- **Cincin foto** (`0 0 0 2px cream, 0 0 0 3.5px gold`): bukan bayangan, tetapi cincin ganda di sekitar potret.

Nav memakai kaca krem (`rgba(251,248,242,.86)` dengan blur 14px) dan garis bawah muncul setelah digulir 8px.

### Named Rules
**The Paper Stack Rule.** Map depan selalu punya dua lembar utuh di belakangnya (`.back--1` Map 2 naik 20px, `.back--2` Map 1 naik 40px), dan tiap tab menempel di lembarnya sendiri. Kedalaman dibaca dari tumpukan, bukan dari bayangan tebal.

**The Warm Shadow Rule.** Bayangan tidak pernah abu-abu atau hitam. Selalu emas tua transparan, dan tidak pernah berupa bayangan offset keras.

## Shapes

Bentuk utama adalah kertas bersudut lembut dan tab map. Map, lembar belakang, dan kartu bersudut 24px (20px di bawah 720px), dokumen dan kutipan 16px, tab map dan tab kartu jalur 14px (hanya sudut atas), tab rekam jejak 12px (hanya sudut atas), stempel 8px. Semua tombol, tautan nav, dan tautan rekam jejak berbentuk pil (999px). Potret dan angka langkah selalu bundar.

Kartu jalur dan rekam jejak memakai sudut kiri atas 0 karena tab menempel di sana, sehingga kartu dan tab terbaca sebagai satu map. Map depan dan dua lembar belakangnya membulat penuh. Garis tepi selalu 1px warna Garis, kecuali stempel (1.5px emas) dan angka langkah (2px emas).

### Named Rules
**The Round Signature Rule.** Potret Utsman selalu bundar dan selalu bercincin emas: 36px di nav, 0.92em di dalam judul, 40px di panel agen, 26px di tab kartu jalur, 112px di penutup, 32px di kaki. Satu-satunya pengecualian adalah foto alat di bagian data (persegi panjang 5:4, sudut 24px), karena itu foto benda, bukan tanda tangan.

## Components

### Tombol
Pil tegas dengan tinggi lega. Tinggi 48px (42px untuk varian kecil), padding samping 24px (18px), Inter 600 16px. Varian: **emas** (aksi utama per bagian dan CTA segmen), **tinta** (Mulai diskusi di nav, Setujui di map), **garis** (aksi kedua di hero), **krem** (CTA kedua dan ketiga di atas biru tua). Saat ditekan turun 1px. Transisi 0.3s dengan easing out. Tombol Setujui yang sudah dipakai menjadi `disabled` berwarna #5C564F dengan teks "Selesai, tercatat".

### Nav
Lengket, tinggi 72px, kaca krem. Kiri: avatar bundar 36px bercincin emas lalu "utsman" dengan ".id" berwarna emas tua (Bricolage 700, 21px). Tengah: tautan pil 15px yang mendapat latar wash saat hover. Kanan: tombol tinta kecil. Tautan nav hilang di bawah 960px.

### Lemari dan Tab Map (signature)
Tiga tab `role="tab"` di atas tumpukan, kisi tiga kolom. Setiap tab membawa `data-layer`: 0 adalah map depan (Kertas, sejajar map, nama Teks Emas), 1 naik 20px berwarna Map 2, 2 naik 40px berwarna Map 1, masing-masing sejajar dengan lembar belakangnya. Hover mengangkat tab belakang 4px lagi. Saat tab dipilih, skrip membagi ulang lapisan: yang dipilih jadi 0, sisanya 1 dan 2 berurutan. Panel memakai `role="tabpanel"` dan `hidden`. Keyboard: panah kiri dan kanan, Home, End. Saat berganti, panel masuk dengan fade, naik 14px, dan blur 4px selama 0.6s. Di bawah 720px petunjuk tab disembunyikan dan nama tab terpusat 16px.

### Isi Map
- **Catatan asal:** sumber berkas di kiri, jam di kanan (Teks Emas, 600).
- **Kutipan:** latar wash, sudut 16px, Bricolage 500 19px. Ini kalimat asli pengguna.
- **Dokumen:** lembar putih bergaris 1px, sudut 16px. Kepala berisi judul 21px dan stempel. Baris label dan nilai dipisah Garis Lembut, nilai rata kanan (menumpuk di mobile).
- **Stempel:** garis emas 1.5px, sudut 8px, teks Teks Emas 12.5px. Setelah disetujui terisi Emas Tua, teks putih, miring -3 derajat dan membesar 1.04, isi teks "Disetujui HH.MM".
- **Panel agen:** latar krem, potret 40px, lalu langkah kerja.
- **Langkah:** daftar bernomor dengan titik 16px bergaris emas dan garis penghubung vertikal. `is-done` terisi emas, `is-now` tebal dengan halo emas 4px.

Setiap map wajib ditutup catatan "Contoh ilustrasi. Nama dan angka dibuat untuk peragaan."

### Kartu Jalur
Kartu kertas berpadding 32px dengan subgrid dua baris: daftar `dl` dan tombol emas selebar kartu di dasar. Nama jalur duduk di tab map di kiri atas kartu (tinggi 46px, Bricolage 21px) bersama avatar Utsman 26px bercincin emas. Daftar dibuka baris "Masalahnya" (isi Tinta 2, tanpa garis atas), lalu Untuk, Fokus, Keluaran (label `dt` 13px Teks Emas, isi 16px). Hover atau `is-focus` memberi bayangan Angkat dan batas Emas Muda pada kartu dan tabnya. `is-focus` juga naik 4px (dipicu dari tautan nav per segmen).

### Rekam Jejak
Kartu kertas dengan tab di kiri atas (tinggi 32px, label 13px Teks Emas berisi segmen dan bidang, dipisah titik tengah). Logo 72x64px `object-fit: contain`, judul 22px, deskripsi 62ch, tautan pil bergaris Emas Muda dengan ikon panah SVG garis 1.8px. Hanya klien nyata yang sudah dikonfirmasi.

### Lintasan Langkah
Tiga langkah dengan lingkaran angka 48px (latar kertas, garis emas 2px, Bricolage 20px Teks Emas) dihubungkan garis 2px bergradasi Emas Arsip ke Emas Muda. Horizontal di desktop, vertikal di bawah 960px.

### Poin Data
Ikon SVG garis 44px di lingkaran wash (stroke Teks Emas 1.8px), judul 20px, paragraf Tinta 2. Ikon digambar inline, tidak pernah glyph font atau emoji.

### FAQ
Elemen `details` dan `summary` asli, dipisah garis 1px. Pertanyaan Bricolage 600 19px. Penanda berupa chevron dari dua garis Teks Emas yang berputar 180 derajat saat terbuka (0.35s). Isi FAQ di halaman harus sama dengan data terstruktur FAQPage.

### Pita Penutup
Gradasi radial Biru Tua 2 ke Biru Tua, padding 112px. Potret 112px bercincin biru dan emas, judul krem, tiga tombol CTA segmen (emas untuk perusahaan, krem untuk organisasi dan pribadi; selebar penuh di mobile), lalu catatan bahwa pesan dibuka di WhatsApp pengguna sendiri. Fokus di atas biru tua memakai Emas Muda.

### Kaki Halaman
Biru tua, brand 18px dengan ".id" Emas Muda, tautan 15px yang bergaris bawah saat hover, nomor WhatsApp tertulis lengkap.

### CTA WhatsApp dan Pelacakan
Setiap CTA segmen adalah tautan dengan `data-wa="perusahaan|organisasi|pribadi"`. Skrip mengganti `href` menjadi `https://wa.me/6281315566687?text=...` dengan pesan terisi sesuai segmen, dan membuka tab baru (`rel="noopener"`). Tanpa JavaScript, tautan tetap ke wa.me. Elemen yang perlu diukur memberi `data-track="<nama>"`. Saat diklik, skrip mengirim `{event: "cta_click", cta, segment}` ke `window.dataLayer` bila ada, dan `plausible("CTA", {props})` bila terpasang. Tab map dan tombol Setujui juga terlacak (`map_tab`, `map_setujui`). Penamaan `data-track` memakai pola `bagian_aksi`, misalnya `hero_pilih_jalur`, `jalur_organisasi`, `close_pribadi`.

### Gerak
Satu easing untuk semuanya: `cubic-bezier(.16,1,.3,1)`. Durasi 0.25s untuk hover tautan, 0.3s untuk tombol, 0.4s sampai 0.45s untuk kartu dan tab, 0.5s sampai 0.6s untuk stempel dan panel map. Tab map berpindah lapisan dalam 0.5s. Baris dokumen dan langkah masuk berurutan selama 0.35s (geser 6px; jeda baris dokumen 0.05s sampai 0.2s, langkah 0.1s sampai 0.3s) hanya saat map tampil. `prefers-reduced-motion` mematikan semua animasi, transisi, dan smooth scroll.

## Do's and Don'ts

### Do:
- **Do** memakai krem (#FBF8F2) sebagai latar dan gradasi halus ke wash (#F6EFDD) untuk hero dan bagian berselang.
- **Do** memakai Emas Tua (#8A6510) untuk tombol utama dan Teks Emas (#7A5B0E) untuk teks beraksen.
- **Do** menampilkan potret Utsman bundar bercincin emas di nav, judul hero, panel agen, tab kartu jalur, dan penutup.
- **Do** menunjukkan pekerjaan sebagai berkas: kutipan masuk, dokumen keluaran, stempel status, langkah kerja.
- **Do** memberi label "Contoh ilustrasi" pada setiap skenario dengan nama dan angka buatan.
- **Do** memakai tombol pil (999px) dengan tinggi minimal 42px untuk semua aksi.
- **Do** memasang `data-wa` dan `data-track` pada setiap CTA segmen.
- **Do** menulis dalam bahasa Indonesia dengan kalimat pendek, kata kerja aktif, dan sapaan "Anda". Utsman disebut sebagai orang ketiga ("Utsman menyiapkan berkasnya"); "kami" hanya untuk komitmen studio (pemasangan, perjanjian, biaya).
- **Do** menjaga angka tetap tabular dan menulis jam dengan titik (08.12) serta rupiah lengkap (Rp 1.500.000).

### Don't:
- **Don't** memakai kotak chat, gradasi ungu, kisi bento, atau glyph ikon mengambang sebagai visual utama.
- **Don't** menambah warna aksen kedua, termasuk hijau untuk status sukses.
- **Don't** memakai Emas Arsip (#B98B1E) untuk teks kecil.
- **Don't** menaruh label kecil berhuruf kapital di atas judul.
- **Don't** memakai em dash dalam teks.
- **Don't** memakai biru tua di tengah halaman.
- **Don't** memakai bayangan abu-abu, hitam, atau offset keras.
- **Don't** menampilkan potret Utsman dalam bingkai persegi.
- **Don't** mengarang testimoni, angka hasil, atau logo klien. Rekam jejak hanya eudeka.id, Hummatech, dan Al-Hikmah PCV.
- **Don't** memajang harga.
