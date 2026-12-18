# utsman.works

Landing page statik untuk **Utsman Agent (Solusi Klinik & Apotek)**: perangkat asisten AI meja praktik untuk pencatatan Rekam Medis Elektronik (SOAP dan ICD-10) lewat suara, pengamanan tagihan kasir serta resep apotek, dan pengingat jadwal kontrol via WhatsApp pasien.

## Struktur Berkas

- `index.html`: halaman utama satu kolom (hero, cara kerja, keamanan, harga, tanya jawab, formulir demo).
- `css/style.css`: token Material Design 3 (terang dan gelap otomatis) dan gaya komponen.
- `assets/i18n.js`: terjemahan bahasa Inggris dan tombol ID/EN (`?lang=en`).
- `assets/clinic-app.js`: tombol paket mengisi formulir; formulir membuka WhatsApp (jika `data-wa` diisi) atau email dengan pesan terisi.
- `assets/`: foto prototipe alat (`utsman-device-watcher.jpg`), ikon situs (`favicon.svg`), gambar Open Graph (`og-image.png`).
- `og.html`: sumber gambar `og-image.png` (tangkapan 1200x630).
- `DESIGN.md`: arah visual, warna, huruf, dan aturan menulis.
- `robots.txt`, `sitemap.xml`: berkas perayapan dan SEO.
- `utsman-id/`: situs baru **utsman.id** (kontainer Nginx sendiri), lihat `utsman-id/README.md`.
- `Dockerfile`, `docker-compose.yml`, `nginx.conf`: konfigurasi kontainer Nginx statik pada jaringan `webnet`.

## Menjalankan di Server

```bash
sudo docker compose up -d --build
```

Kontainer berjalan di port 80 internal dan dihubungkan melalui `web-gateway` untuk domain `utsman.works` dan `www.utsman.works`.
