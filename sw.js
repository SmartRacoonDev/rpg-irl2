const CACHE = 'solo-rpg-v1';
const FILES = [
  '/index22.html', '/core.js', '/boutique.js', '/combat.js',
  '/competences.js', '/craft.js', '/firebase.js', '/journal.js',
  '/bestiaire.js', '/maledictions.js', '/pierres.js', '/popups.js',
  '/quetes.js', '/enchantement.js', '/guilde.js', '/marche.js'
];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES))
));
self.addEventListener('fetch', e => e.respondWith(
  caches.match(e.request).then(r => r || fetch(e.request))
));