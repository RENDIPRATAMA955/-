# Struktur Repository PRATAMA SPACE

Dokumen ini menjelaskan struktur aktual repository `RENDIPRATAMA955/-`. Repository ini dikelola terpisah dari repository `RENDIPRATAMA955/PRATAMA-SPACE`.

## Prinsip penataan

- File HTML publik tetap di root. Nama file seperti `index.html`, `belajar.html`, dan `workspace.html` adalah URL yang sudah digunakan situs; memindahkannya akan mengubah URL publik.
- `manifest.webmanifest` dan `sw.js` tetap di root sebagai entry point PWA.
- CSS ditempatkan di `styles/`, JavaScript runtime di `scripts/`, data materi di `data/`, dan media di `assets/`.
- Skema SQL aplikasi berada di `database/schema/`. Migrasi yang dikelola Supabase CLI tetap di `supabase/migrations/`.
- Workflow otomatis hanya mengelola repository ini. Workflow penyalinan dari repository lain sudah dihapus.

## Struktur aktual

```text
/
├── *.html                         # halaman publik; sengaja tetap di root
├── README.md
├── manifest.webmanifest
├── sw.js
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
│   ├── configuration/             # berita.json
│   ├── grammar/                   # data tata bahasa
│   ├── kanji/                     # data kanji
│   ├── vocabulary/                # data kosakata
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
├── pages/                         # ruang pengembangan halaman modular berikutnya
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
│   └── migrations/                 # dipertahankan untuk kompatibilitas Supabase CLI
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

## Referensi dan cache

Setiap pemindahan stylesheet, script, ikon, gambar, atau data harus disertai pembaruan referensi HTML, konfigurasi terkait, dan daftar precache pada `sw.js`. Naikkan `CACHE_VERSION` saat merilis perubahan aset agar perangkat pengguna mengambil cache baru.

## Catatan kompatibilitas

Folder `pages/` disiapkan untuk pemecahan halaman menjadi modul di masa depan. Saat ini, file HTML runtime tidak dipindahkan ke sana karena mempertahankan URL publik adalah prioritas. Folder `database/migrations/` juga disiapkan untuk migrasi umum, sedangkan migrasi Supabase tetap berada di lokasi standar CLI.