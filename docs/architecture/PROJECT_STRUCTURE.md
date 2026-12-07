# Arsitektur Folder PRATAMA SPACE

Dokumen ini menjadi peta resmi pengelompokan repository.

## Prinsip

- `index.html`, `manifest.webmanifest`, dan `sw.js` tetap di root sebagai entry point PWA/GitHub Pages.
- Folder `pages/` menampung halaman HTML berdasarkan domain fitur.
- Folder `styles/` menampung CSS berdasarkan fondasi, komponen, halaman, dan efek.
- Folder `scripts/` menampung JavaScript berdasarkan core, fitur, layanan, komponen, dan interaksi.
- Folder `assets/` menampung media; `icons/` tetap menjadi lokasi ikon PWA selama referensinya belum dimigrasikan.
- Folder `database/` menampung skema, migrasi, kebijakan, dan seed database.
- Folder `data/` menampung data materi dan konfigurasi.
- Folder `docs/` menampung dokumentasi teknis dan panduan.
- Folder `tests/` menampung pengujian.

## Struktur target

```text
PRATAMA-SPACE/
├── index.html
├── manifest.webmanifest
├── sw.js
├── README.md
├── pages/
│   ├── dashboard/
│   ├── learning/
│   │   ├── kanji-library/
│   │   ├── vocab-library/
│   │   ├── grammar/
│   │   ├── flashcards/
│   │   └── learning-path/
│   ├── community/
│   │   ├── members/
│   │   ├── ranking/
│   │   ├── smiles/
│   │   └── activity/
│   ├── workspace/
│   │   ├── focus-mode/
│   │   ├── notes/
│   │   ├── tasks/
│   │   └── tools/
│   ├── finance/
│   ├── profile/
│   └── settings/
├── assets/
│   ├── images/
│   ├── avatars/
│   ├── illustrations/
│   ├── audio/
│   ├── video/
│   └── fonts/
├── styles/
│   ├── core/
│   ├── layout/
│   ├── components/
│   ├── navigation/
│   ├── pages/
│   │   ├── dashboard/
│   │   ├── learning/
│   │   ├── community/
│   │   ├── workspace/
│   │   ├── finance/
│   │   └── profile/
│   └── effects/
│       ├── liquid-glass/
│       ├── motion/
│       ├── transitions/
│       └── responsive/
├── scripts/
│   ├── core/
│   │   ├── app-init/
│   │   ├── router/
│   │   └── auth/
│   ├── features/
│   │   ├── learning/
│   │   ├── community/
│   │   ├── ranking/
│   │   ├── workspace/
│   │   ├── finance/
│   │   └── profile/
│   ├── services/
│   │   ├── supabase/
│   │   ├── storage/
│   │   └── synchronization/
│   ├── components/
│   └── effects/
├── data/
│   ├── kanji/
│   ├── vocabulary/
│   ├── grammar/
│   └── configuration/
├── database/
│   ├── migrations/
│   ├── schema/
│   ├── policies/
│   └── seeds/
├── docs/
│   ├── architecture/
│   ├── features/
│   ├── database/
│   └── changelog/
└── tests/
    ├── components/
    ├── features/
    └── integration/
```

## Pemetaan file saat ini ke lokasi target

### Halaman
- Dashboard: `index.html`
- Pusat belajar: `belajar.html`
- Flashcards dan kuis: `flashcards.html`
- Kosakata: `kosakata.html`
- Tata bahasa: `tatabahasa.html`
- Komunitas/guestbook: `guestbook.html`
- Peringkat: `peringkat.html`
- Workspace: `workspace.html`
- Keuangan: `financial.html`, `replay.html`, `shopping.html`
- Profil: `profil.html`, `tentang.html`, `keahlian.html`, `proyek.html`, `kontak.html`

### JavaScript
- Core dan shell: `scripts/core/app-shell.js`, `scripts/core/app.js`, `scripts/core/chrome.js`, `scripts/core/page-navigation.js`, `scripts/core/i18n.js`, `scripts/core/sound-manager.js`, `scripts/features/profile/settings.js`
- Autentikasi dan sinkronisasi: `scripts/core/auth-gate.js`, `scripts/services/supabase/supabase-config.js`, `scripts/features/learning/academy-data.js`
- Learning: `scripts/features/learning/belajar.js`, `scripts/features/learning/flashcards.js`, `scripts/features/learning/kanji-learning.js`, `scripts/effects/motion/kanji-motion.js`, `scripts/features/learning/vocab.js`, `scripts/features/learning/tata.js`
- Community dan ranking: `scripts/features/community/community.js`, `scripts/features/community/ranking.js`
- Workspace: `scripts/features/workspace/workspace-timer.js`
- Finance: `scripts/features/finance/financial-access.js`, `scripts/features/finance/crypto-replay.js`, `scripts/features/finance/replay-enhancements.js`, `scripts/features/finance/replay-terminal.js`, `scripts/features/finance/jpy-market.js`, `oanda-worker.js`, `twelvedata-worker.js`
- Shopping: `scripts/features/shopping/shopping.js`

### CSS
- Fondasi dan layout: `styles/core/style.css`, `styles/layout/multipage.css`, `styles/layout/chrome.css`, `styles/components/app-shell.css`
- Efek: `styles/effects/liquid-glass/liquid-glass.css`, `styles/effects/motion/kanji-motion.css`
- Learning: `styles/pages/learning/flashcards.css`, `styles/pages/learning/kanji-learning.css`, `styles/pages/learning/kanji-card-design.css`
- Community/ranking: `styles/pages/community/community.css`, `styles/pages/community/ranking.css`, `styles/pages/finance/smiles-guide.css`
- Workspace: `styles/pages/workspace/workspace-timer.css`
- Finance: `styles/pages/finance/financial.css`, `styles/pages/finance/crypto-replay.css`, `styles/pages/finance/replay-enhancements.css`, `styles/pages/finance/replay-terminal.css`, `styles/pages/finance/replay-fullscreen.css`, `styles/pages/finance/jpy-market.css`
- Shopping: `styles/pages/shopping/shopping.css`

### Data, database, aset, dan dokumentasi
- Data materi: `data/kanji/kanji-n4-data.js`, `data/vocabulary/vocab-n4-data.js`, `data/vocabulary/vocab-n5-data.js`, `data/grammar/tata-n5-data.js`, `scripts/features/learning/academy-data.js`
- JSON data: `data/configuration/berita.json`, `data/smiles-jpy-idr.json`
- SQL: `database/schema/*.sql`, `supabase/migrations/*.sql`
- Konfigurasi API: `scripts/services/finance/forex-api-config.js`, `scripts/services/finance/idr-api-config.js`
- Dokumentasi: `docs/architecture/DESIGN_NOTES.md`, `docs/features/FOREX_SETUP.md`, `docs/database/SUPABASE_SETUP.md`
- Aset: `assets/`, `icons/`, `assets/images/foto-rendi.png`, `assets/audio/musik.mp3`, dan dua gambar unggahan di root.

## Status migrasi

Struktur folder tujuan sudah dibuat. File runtime yang masih dipanggil menggunakan jalur root **belum dipindahkan**. Pemindahan massal tanpa memperbarui semua HTML, import JavaScript, URL aset di CSS, manifest, workflow GitHub Actions, dan daftar cache Service Worker dapat membuat website/PWA gagal dimuat.

Karena itu, struktur ini adalah fondasi pengelompokan dan peta migrasi; tahap pemindahan file harus dilakukan secara terukur per kelompok, lalu diverifikasi sebelum file sumber lama dihapus.

## Checklist migrasi berikutnya

1. Inventarisasi seluruh referensi file, termasuk pemanggilan dinamis dan `url(...)` CSS.
2. Pindahkan satu kelompok pada satu waktu.
3. Perbarui seluruh referensi relatif pada HTML, CSS, JavaScript, manifest, worker, dan workflow.
4. Perbarui `CORE` dan versi cache di `sw.js`.
5. Uji semua halaman, navigasi, login, sinkronisasi Supabase, PWA install, dan offline fallback.
6. Hapus salinan lama hanya setelah semua pemeriksaan lulus.
