/* sw.js: guarda no aparelho só a casca pública do painel (página, bibliotecas, fonte e ícones).
   Nunca guarda resposta do banco, conta ou senha: pedido a outro endereço nem passa por aqui.
   VERSAO, ARQUIVOS e SOB_DEMANDA vêm de ferramentas/versao_pwa.py. Rode o script antes de publicar. */
const VERSAO = '61967d840662';
const CASCA = 'painel-dri-' + VERSAO;
const ARQUIVOS = ['./', 'manifest.webmanifest', 'vendor/supabase-2.49.4.js', 'vendor/exceljs-4.4.0.min.js', 'vendor/inter-latin-4.woff2', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-180.png'];
const SOB_DEMANDA = ['vendor/leaflet-1.9.4.js', 'vendor/leaflet-1.9.4.css', 'vendor/mapa-df/regioes.json', 'vendor/mapa-df/ceps.json'];   // mapa do Dom Francisco: guardado só quando a janela abre pela 1ª vez
const url = a => new URL(a, self.registration.scope).href;

self.addEventListener('install', ev => ev.waitUntil(caches.open(CASCA).then(c => c.addAll(ARQUIVOS.map(a => new Request(url(a), {cache: 'reload'}))))));
self.addEventListener('activate', ev => ev.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('painel-dri-') && n !== CASCA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', ev => { if (ev.data === 'atualizar') self.skipWaiting(); });
self.addEventListener('fetch', ev => {
  const p = ev.request, u = new URL(p.url); if (p.method !== 'GET' || u.origin !== location.origin) return;
  const pagina = p.mode === 'navigate' && u.href.split(/[?#]/)[0].replace(/index\.html$/, '') === self.registration.scope;
  // página: sempre a da internet; a guardada só entra sem conexão. Biblioteca, fonte e ícone têm versão no nome: vale a guardada.
  if (pagina) ev.respondWith(fetch(p).catch(() => caches.open(CASCA).then(c => c.match(url('./')))));
  else if (ARQUIVOS.some(a => a !== './' && url(a) === u.href)) ev.respondWith(caches.open(CASCA).then(async c => await c.match(u.href) || fetch(p)));
  else if (SOB_DEMANDA.some(a => url(a) === u.href)) ev.respondWith(caches.open(CASCA).then(async c => { const g = await c.match(u.href); if (g) return g; const r = await fetch(p); if (r.ok) await c.put(u.href, r.clone()); return r; }));
});
