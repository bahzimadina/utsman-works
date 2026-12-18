# utsman.id

Beranda statik untuk **utsman.id**: agen AI yang menjalankan administrasi, laporan, dan riset untuk perusahaan, organisasi, dan pribadi.

## Struktur Berkas

- `index.html`: beranda (hero map arsip, masalah, tiga jalur, portofolio, cara kerja, kendali data, tanya jawab, ajakan penutup).
- `css/style.css`: token warna krem-emas, komponen, dan tata letak responsif.
- `js/main.js`: tab map arsip, tombol setujui (peragaan), tautan WhatsApp berpesan per segmen, dan event `cta_click` ke `dataLayer`/Plausible bila terpasang.
- `fonts/`: Bricolage Grotesque dan Inter (WOFF2, di-host sendiri).
- `assets/`: foto Utsman, foto alat suara, logo klien, favicon.
- `Dockerfile`, `docker-compose.yml`, `nginx.conf`: kontainer Nginx statik pada jaringan `webnet`.

## Belum ada

- Halaman `/perusahaan`, `/organisasi`, `/pribadi`, `/privasi`. Tombol jalur sementara membuka WhatsApp; tautan privasi menuju bagian "Data Anda tetap di tempatnya".
- Gambar Open Graph 1200x630.
- Redirect 301 `utsman.works` ke `utsman.id` (dipasang di gateway).

## Menjalankan

Lokal:

```bash
python3 -m http.server 8765 --directory utsman-id
```

Server:

```bash
cd utsman-id && sudo docker compose up -d --build
```

Hubungkan kontainer `utsman-id` lewat `web-gateway` untuk domain `utsman.id` dan `www.utsman.id`.
