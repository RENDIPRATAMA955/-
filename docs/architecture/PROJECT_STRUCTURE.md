# Struktur Repository PRATAMA SPACE

Dokumen ini menjelaskan struktur aktual repository `RENDIPRATAMA955/-`. Repository ini dikelola terpisah dari repository `RENDIPRATAMA955/PRATAMA-SPACE`.

## Prinsip penataan

- Sumber 16 halaman HTML disimpan di `pages/` dan dikelompokkan berdasarkan nama halaman.
- Workflow GitHub Pages menyalin HTML dari `pages/` ke root artefak deployment. Karena itu URL publik seperti `/index.html`, `/belajar.html`, dan `/workspace.html` tetap sama.
- `manifest.webmanifest` dan `sw.js` tetap di root repository dan artefak deployment sebagai entry point PWA.
- CSS ditempatkan di `styles/`, JavaScript runtime dan tooling di `scripts/`, data materi di `data/`, dan media di `assets/`.
- Skema SQL aplikasi berada di `database/schema/`. Migrasi yang dikelola Supabase CLI tetap di `supabase/migrations/`.
- Workflow otomatis hanya mengelola repository ini. Workflow penyalinan dari repository lain sudah dihapus.

## Struktur aktual

```text
/
├── README.md
├── manifest.webmanifest
├── sw.js
├── .github/
│   └── workflows/
├── assets/
│   ├── audio/
│   ├── avatars/
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   ├── illustrations/
│   ├── video/
│   └── pratama-welcome.webp
├── data/
│   ├── configuration/
│   ├── grammar/
│   ├── kanji/
│   ├── vocabulary/
│   └── smiles-jpy-idr.json
├── database/
│   ├── migrations/
│   ├── policies/
│   ├── schema/
│   └── seeds/
├── docs/
│   ├── architecture/
│   ├── changelog/
│   ├── database/
│   └── features/
├── pages/
│   ├── index.html
│   ├── belajar.html
│   ├── financial.html
│   ├── flashcards.html
│   ├── guestbook.html
│   ├── keahlian.html
│   ├── kontak.html
│   ├── kosakata.html
│   ├── peringkat.html
│   ├── profil.html
│   ├── proyek.html
│   ├── replay.html
│   ├── shopping.html
│   ├── tatabahasa.html
│   ├── tentang.html
│   └── workspace.html
├── scripts/
│   ├── core/
│   ├── effects/
│   ├── features/
│   ├── services/
│   ├── update-news.mjs
│   └── update-smiles-rate.py
├── styles/
│   ├── components/
│   ├── core/
│   ├── effects/
│   ├── layout/
│   ├── navigation/
│   └── pages/
├── supabase/
│   └── migrations/
└── tests/
    ├── components/
    ├── features/
    └── integration/
```

## Lokasi file runtime utama

### Stylesheet

- `styles/core/style.css`
- `styles/layout/chrome.css`, `styles/layout/multipage.css`
- `styles/components/app-shell.css`
- `styles/effects/liquid-glass/liquid-glass.css`, `styles/effects/motion/kanji-motion.css`
- `styles/pages/learning/`
- `styles/pages/community/`
- `styles/pages/finance/`
- `styles/pages/shopping/`
- `styles/pages/workspace/`

### JavaScript

- `scripts/core/`: shell, autentikasi, navigasi, chrome, i18n, dan utilitas aplikasi.
- `scripts/features/learning/`: pusat belajar, flashcards, kanji, kosakata, tata bahasa, dan sinkronisasi data akademi.
- `scripts/features/community/`: komunitas dan peringkat.
- `scripts/features/finance/`: market, replay, dan akses fitur keuangan.
- `scripts/features/profile/`: pengaturan profil.
- `scripts/features/shopping/` dan `scripts/features/workspace/`: fitur masing-masing.
- `scripts/services/supabase/`: konfigurasi Supabase.
- `scripts/services/finance/`: konfigurasi dan source worker untuk layanan market.

## Build dan deployment

Workflow `.github/workflows/deploy-pages.yml` membentuk artefak situs di `_site/`:
1. Menyalin aset, script, data, stylesheet, konfigurasi, dan file pendukung ke `_site/`.
2. Menyalin seluruh `pages/*.html` ke root `_site/`.
3. Mengunggah `_site/` ke GitHub Pages.

Langkah kedua penting: browser tetap menerima HTML di root URL, sehingga path relatif aset, navigasi internal, manifest, dan service worker tetap mengarah ke lokasi publik yang sama.

Untuk preview lokal dengan struktur deployment yang sama, jalankan dari root repository:

```bash
mkdir -p _site
rsync -a --exclude='.git' --exclude='pages' --exclude='_site' ./ _site/
cp pages/*.html _site/
python -m http.server 8000 --directory _site
```

## Referensi dan cache

Setiap pemindahan stylesheet, script, ikon, gambar, atau data harus disertai pembaruan referensi halaman, konfigurasi terkait, dan daftar precache pada `sw.js`. Naikkan `CACHE_VERSION` saat merilis perubahan aset agar perangkat pengguna mengambil cache baru.

## Catatan kompatibilitas

Jangan mengubah workflow deployment menjadi upload langsung dari root repository, karena HTML sekarang berada di `pages/`. Jika workflow tidak membentuk artefak `_site/` dan menyalin halaman ke root artefak, GitHub Pages tidak akan menemukan `index.html` di root situs.
