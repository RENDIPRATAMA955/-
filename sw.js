/* PRATAMA SPACE — service worker.
   Halaman: jaringan dulu, cadangan dari cache (jadi pembaruan langsung terlihat).
   File statis: tampil dari cache lalu diperbarui di latar belakang.
   Naikkan CACHE_VERSION setiap kali ada rilis besar. */
const CACHE_VERSION = 'v132-repository-structure-audit';
const CACHE = 'pratama-space-' + CACHE_VERSION;
const CORE = [
  './', 'index.html', 'belajar.html', 'flashcards.html', 'kosakata.html', 'tatabahasa.html',
  'workspace.html', 'guestbook.html', 'profil.html', 'tentang.html', 'keahlian.html', 'proyek.html', 'kontak.html',
  'peringkat.html', 'financial.html', 'replay.html', 'shopping.html',
  'manifest.webmanifest',
  'styles/core/style.css', 'styles/layout/chrome.css', 'styles/layout/multipage.css',
  'styles/components/app-shell.css', 'styles/effects/liquid-glass/liquid-glass.css', 'styles/effects/motion/kanji-motion.css',
  'styles/pages/community/community.css', 'styles/pages/community/ranking.css',
  'styles/pages/learning/kanji-learning.css', 'styles/pages/learning/kanji-card-design.css', 'styles/pages/learning/flashcards.css',
  'styles/pages/finance/financial.css', 'styles/pages/finance/crypto-replay.css', 'styles/pages/finance/jpy-market.css',
  'styles/pages/finance/smiles-guide.css', 'styles/pages/finance/replay-enhancements.css', 'styles/pages/finance/replay-terminal.css',
  'styles/pages/finance/replay-fullscreen.css', 'styles/pages/shopping/shopping.css', 'styles/pages/workspace/workspace-timer.css',
  'scripts/core/app-shell.js', 'scripts/core/app.js', 'scripts/core/auth-gate.js', 'scripts/core/chrome.js',
  'scripts/core/i18n.js', 'scripts/core/sound-manager.js', 'scripts/core/page-navigation.js',
  'scripts/features/learning/belajar.js', 'scripts/features/learning/flashcards.js', 'scripts/features/learning/vocab.js',
  'scripts/features/learning/tata.js', 'scripts/features/learning/kanji-learning.js', 'scripts/features/learning/academy-data.js',
  'scripts/effects/motion/kanji-motion.js', 'scripts/features/community/community.js', 'scripts/features/community/ranking.js',
  'scripts/features/finance/financial-access.js', 'scripts/features/finance/jpy-market.js', 'scripts/features/finance/financial-motion.js', 'scripts/features/finance/crypto-replay.js',
  'scripts/features/finance/replay-enhancements.js', 'scripts/features/finance/replay-terminal.js',
  'scripts/features/shopping/shopping.js', 'scripts/features/profile/settings.js', 'scripts/features/workspace/workspace-timer.js',
  'scripts/services/supabase/supabase-config.js', 'scripts/services/finance/forex-api-config.js',
  'scripts/services/finance/idr-api-config.js', 'scripts/services/finance/workers/oanda-worker.js',
  'scripts/services/finance/workers/twelvedata-worker.js',
  'data/kanji/kanji-n4-data.js', 'data/vocabulary/vocab-n5-data.js', 'data/vocabulary/vocab-n4-data.js',
  'data/grammar/tata-n5-data.js', 'data/configuration/berita.json', 'data/smiles-jpy-idr.json',
  'database/schema/community-schema.sql',
  'assets/pratama-welcome.webp', 'assets/images/foto-rendi.png',
  'assets/images/272E3EEA-48A6-44FC-A0D3-F15FD452E062.png',
  'assets/images/B9203D2A-0A7E-46FC-A817-439DC2F545CD_8CFEA7AB-B36B-4802-B37F-B75E6CD9E500.jpeg',
  'assets/audio/musik.mp3', 'assets/icons/apple-touch-icon.png', 'assets/icons/icon-192.png', 'assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('pratama-space-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.headers.has('range') || url.pathname.endsWith('.mp3')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }).then((hit) => hit || caches.match('index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const refresh = fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || refresh;
    })
  );
});