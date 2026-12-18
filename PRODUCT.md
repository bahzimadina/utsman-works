# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Tiga segmen, masing-masing punya jalur sendiri di situs:

- **Perusahaan:** tim operasional dan manajemen, terutama EdTech dan perusahaan teknologi. Pekerjaannya: menyatukan AI dengan SOP, rekam data, dan batas akses divisi, lalu memindahkan tugas lintas divisi tanpa ketik ulang.
- **Organisasi:** pengurus komunitas, yayasan, lembaga, dan DKM masjid. Pengurusnya bergilir dan tidak teknis. Pekerjaannya: koordinasi anggota, notulensi, rekap program, laporan kas/infaq, arsip yang mudah dicari.
- **Pribadi:** profesional, peneliti, pembelajar. Pekerjaannya: riset cepat, draf tulisan, ringkasan bacaan, pengingat tugas, mencatat ide sebelum lupa.

Pengunjung datang untuk menilai apakah ini cocok dengan alur kerja mereka, lalu memilih jalurnya dan memulai diskusi.

## Product Purpose
`utsman.id` adalah wajah komersial utama berbahasa Indonesia untuk Utsman: agen AI yang menjalankan alur kerja nyata (administrasi, koordinasi, riset), dengan alat suara di meja kerja sebagai salah satu pintu masuknya (tekan tombol, bicara, jadi draf terstruktur).

Berhasil berarti pengunjung dari tiap segmen paham dalam sekali baca apa yang dikerjakan untuk mereka, memilih jalurnya, dan menghubungi lewat kanal segmen itu.

## Positioning
Agen AI yang menjalankan pekerjaan nyata, bukan sekadar kotak chat generik: terstruktur, aman secara data, dan sesuai ritme kerja lokal Indonesia. Dirangkai ke dokumen, formulir, dan kanal (termasuk WhatsApp) yang sudah dipakai sehari-hari; dimulai dari satu alur kecil yang paling menyita waktu; keputusan akhir selalu di tangan manusia. Satu-satunya yang menggabungkan agen ini dengan perangkat suara fisik buatan sendiri.

## Operating Context
- Kerja berlangsung di grup WhatsApp, dokumen, formulir, dan aplikasi yang sudah berjalan di kantor atau organisasi. Agen menyambung ke sana, bukan menggantikannya.
- Cara kerja tiga langkah: (1) petakan batas data dan output yang wajib diverifikasi manusia, (2) rangkai ke alur asli, (3) evaluasi minggu pertama lalu kunci aturan yang paling sering dipakai.
- Kontak masuk dipisah per segmen (WhatsApp / formulir / Cal.com), dengan event tracking klik CTA per segmen.

## Capabilities and Constraints
- Sitemap: `/` (beranda), `/perusahaan`, `/organisasi`, `/pribadi`, `/privasi`.
- Bahasa utama Indonesia. Situs incumbent punya kamus Inggris (`assets/i18n.js`, `?lang=en`); apakah utsman.id ikut dua bahasa belum diputuskan.
- Situs statik di kontainer Nginx (`Dockerfile`, `nginx.conf`, jaringan `webnet` lewat `web-gateway`).
- Target Lighthouse > 90, responsif mobile dan desktop.
- Alat suara hanya mendengar saat tombol ditekan; rekaman dihapus setelah jadi tulisan.
- Isolasi ruang kerja: data perusahaan, organisasi, dan pribadi tidak bercampur; rincian dituangkan dalam perjanjian tertulis per klien. Rancangan mengacu pada UU Pelindungan Data Pribadi.
- Human-in-the-loop: persetujuan, keputusan final, dan pengiriman eksternal tetap oleh pengguna.
- Harga tidak dipajang; disesuaikan setelah memahami alur kerja.
- **utsman.works:** diputuskan 301 redirect per path ke utsman.id. Akibatnya FAQ "Apa bedanya utsman.id dengan utsman.works?" dan tautan utsman.works di footer dari dokumen rencana perlu diganti atau dihapus.
- `med.utsman.works` (solusi klinik & apotek) hidup terpisah; posisinya terhadap utsman.id belum diputuskan.
- Terbuka: nomor WhatsApp bisnis per segmen, akun Cal.com, alamat email resmi di domain utsman.id.

## Brand Commitments
- Nama: Utsman / `utsman.id`. Persona: pria berpeci hitam, berkemeja biru tua; potret dan avatar bundar (aset di `assets/`).
- Suara: kalimat pendek, kata kerja aktif, sapaan "Anda", jujur ("Kalau belum bisa kami bantu, kami sampaikan terus terang"). Tanpa em dash, tanpa label huruf kapital di atas judul, tanpa klaim tanpa dasar.
- Studio teknologi di Bandung, Jawa Barat.

## Evidence on Hand
- Klien/pengguna nyata (dikonfirmasi): **eudeka.id** (Perusahaan, EdTech & pelatihan), **Hummatech** / hummatech.com (Perusahaan, teknologi & rekayasa), **Al-Hikmah PCV** / alhikmah-pcv.org (Organisasi, DKM/komunitas). Tangkapan layar di `assets/portfolio/`.
- Skenario incumbent yang bisa dipakai ulang: DKM (dikte kas/infaq dan notulen rapat), kantor (permintaan klien di grup WhatsApp yang lupa ditagihkan), pribadi (ide di jalan jadi daftar tugas).
- Foto alat dan persona: `assets/utsman*.jpg`, `assets/avatar-*.jpg`, ilustrasi segmen `assets/ilustrasi-*.svg`.
- Tidak ada: testimoni tertulis, angka hasil terukur, logo klien resmi, liputan media. Jangan dikarang.

## Product Principles
1. Kerjakan pekerjaan, bukan percakapan: setiap klaim menunjuk ke keluaran nyata (draf, laporan, ringkasan, pengingat).
2. Mulai kecil: satu alur yang paling menyita waktu sebelum diperluas.
3. Manusia memutuskan: agen menyiapkan, pengguna menyetujui.
4. Data tetap di tempatnya dan terpisah per ruang kerja.
5. Tiga segmen, satu agen: tiap jalur bicara dengan bahasa pekerjaannya sendiri.

## Accessibility & Inclusion
Pengurus organisasi tidak teknis dan sering membuka dari ponsel: bahasa sederhana, target sentuh lega, alur kontak tanpa langkah rumit. Standar minimal WCAG 2.1 AA.
