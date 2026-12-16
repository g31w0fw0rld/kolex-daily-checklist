// Banco de pruebas del panel, con respuestas de la API de Kolex de la misma forma
// que las vistas el 2026-12-16 (misiones de Counter-Strike, Kings League y
// Esports World Cup; spinner/user), con un id de usuario inventado. La memoria
// de la app (TanStack Query) se imita con un cliente falso colgado de #app como
// lo cuelga React: las mismas claves de consulta, `state.data`,
// `state.dataUpdatedAt`, `subscribe` y `refetchQueries`.
//
// Uso:  npm install jsdom      (en cualquier carpeta; JSDOM=<ruta> si no está aquí)
//       node docs/prueba-jsdom.js
//
// La fuente se puede apuntar a otra copia con KOLEX_FUENTE. Al final se corren
// dos CONTROLES NEGATIVOS: la misma prueba de lectura contra una copia en
// memoria con la escucha anulada, y otra con la lectura de la memoria de la app
// anulada, que tienen que fallar. Si pasaran, el banco no estaría midiendo eso.
//
// Tres cosas de jsdom que hay que tener presentes:
//   - DOMContentLoaded llega en el tick siguiente al constructor: hay que
//     esperar un turno antes de mirar el DOM.
//   - Sin `pretendToBeVisual`, document.hidden es true y el diálogo se aplazaría
//     siempre.
//   - No hay layout: las posiciones del tooltip se miran en el navegador.
process.env.TZ = 'America/Mexico_City';

const fs = require('fs');
const { JSDOM } = require(process.env.JSDOM || 'jsdom');

const FUENTE = fs.readFileSync(process.env.KOLEX_FUENTE
  || __dirname + '/../kolex-daily-checklist.user.js', 'utf8');

let ok = 0, fail = 0;
function check(name, cond, extra) {
  if (cond) { ok++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra !== undefined ? '  → ' + extra : '')); }
}
const tick = (ms) => new Promise((r) => setTimeout(r, ms || 60));
// Chrome separa «p.m.»/«PM» con un espacio estrecho (U+202F) y Node con uno normal.
const n = (s) => String(s || '').replace(/[\u00a0\u202f]/g, ' ');

// ---------------------------------------------------------------------------
// Datos
// ---------------------------------------------------------------------------
const UID = 1234567;
const T0 = Date.UTC(2026, 11, 16, 20, 10);           // miércoles, 14:10 en México
const DIA = 86400000;
const iso = (ms) => new Date(ms).toISOString();

function rw(moneda, n) {
  const r = { card_templates: [], coins: 0, coronas: 0, craftingcoins: 0, pack_templates: [], silvercoins: 0 };
  r[moneda] = n;
  return r;
}
function q(id, cat, title, subGroup, min, max, ca, completed, rewards) {
  return {
    categoryId: cat, completed: completed ? iso(completed) : null, description: '', id,
    progress: { claimAvailable: ca, completedTier: completed ? 1 : 0, currentLevel: 1, levelTier: completed ? 1 : 0, max, min, rewards, totalLevels: 1, totalTiers: 1 },
    rewardResources: { cardTemplates: [] }, singleTier: true, subGroup, title,
  };
}
function misiones(extra) {
  return Object.assign({ dailyEndAt: '2026-12-16T23:59:59.999Z', weeklyEndAt: '2026-12-20T23:59:59.999Z', achievements: [], daily: [], weekly: [], monthly: [] }, extra);
}
const API = 'https://api.kolex.gg/api/v1/';
const urlMis = (cat) => API + 'achievements/' + UID + '/user?categoryIds=' + cat + '&language=es-MX';

const CATEGORIAS = { success: true, data: [
  { id: 1, name: 'Counter-Strike', slug: 'cs' },
  { id: 73, name: 'Kings League', slug: 'kingsleague' },
  { id: 205, name: 'Esports World Cup', slug: 'ewc' },
  { id: 2, name: 'Streamers', slug: 'streamers' },
] };
// Kings League: Daily Login cobrado hace 5 minutos; rachas 3/7 y 16/30.
const KL = { success: true, data: misiones({
  daily: [
    q(48558, 73, 'Complete 1 Market Purchase', 'market', 0, 1, false, null, rw('coronas', 200)),
    q(48543, 73, 'Daily Login', 'misc', 1, 1, false, T0 - 5 * 60000, rw('coronas', 500)),
  ],
  weekly: [q(51000, 73, 'Open 3 Packs', 'pack', 2, 3, false, null, rw('coronas', 500)),
    q(51010, 73, 'Daily Login', 'misc', 3, 7, false, null, rw('coronas', 5000))],
  monthly: [q(51318, 73, 'Daily Login', 'misc', 16, 30, false, null, rw('coronas', 25000))],
}) };
// Counter-Strike: Daily Login listo para cobrar y «Spin 10 times» terminado sin cobrar.
const CS = { success: true, data: misiones({
  daily: [
    q(40001, 1, 'Daily Login', 'misc', 1, 1, true, null, rw('silvercoins', 2000)),
    q(40002, 1, 'Spin 10 times', 'misc', 10, 10, true, null, rw('silvercoins', 5000)),
    q(40003, 1, 'Open Pack', 'pack', 0, 1, false, null, rw('silvercoins', 1000)),
  ],
}) };
// Esports World Cup: el último cobro fue ayer.
const EWC = { success: true, data: misiones({
  daily: [q(50001, 205, 'Daily Login', 'misc', 0, 1, false, T0 - DIA, rw('silvercoins', 2000))],
}) };
const VACIA = (cat) => ({ success: true, data: misiones({}) });
const GIRO = (prox, quedan) => ({ success: true, data: { lastSpin: iso(prox - 30 * 60000), nextSpin: iso(prox), totalLeft: quedan || 0 } });

// La memoria de la app. `poner` es lo que hacen la app al recibir y su
// setQueryData (al girar, al llegar un evento por WebSocket); `servidor` es lo
// que devolvería una recarga de esa consulta.
const kMis = (cat, uid) => ['quests', 'user', { categoryId: cat, userId: uid === undefined ? UID : uid }];
const K_GIRO = ['spinner', 'userSpins'];
function clienteFalso(reloj, estado) {
  const qs = [];
  const subs = [];
  const hash = (k) => JSON.stringify(k);
  const buscar = (k) => qs.find((x) => x.queryHash === hash(k));
  const cli = {
    servidor: {},
    getQueryCache: () => ({ getAll: () => qs.slice(), subscribe: (fn) => { subs.push(fn); return () => {}; } }),
    getQueryData: (k) => { const x = buscar(k); return x ? x.state.data : undefined; },
    poner(k, data, at) {
      let x = buscar(k);
      const nuevo = !x;
      if (!x) { x = { queryKey: k, queryHash: hash(k), state: {} }; qs.push(x); }
      x.state = { data, dataUpdatedAt: data === undefined ? 0 : (at === undefined ? reloj.t : at) };
      subs.forEach((fn) => fn({ type: nuevo ? 'added' : 'updated', query: x }));
    },
    // Como la de verdad: la respuesta llega un rato después.
    refetchQueries(f) {
      const cuales = qs.filter((x) => (f.predicate ? f.predicate(x) : x.queryHash === hash(f.queryKey)));
      cuales.forEach((x) => estado.refetch.push(x.queryHash));
      return new Promise((ok) => setTimeout(() => {
        cuales.forEach((x) => {
          const r = cli.servidor[x.queryHash];
          if (r !== undefined) cli.poner(x.queryKey, r);
        });
        ok();
      }, 40));
    },
  };
  return cli;
}

// ---------------------------------------------------------------------------
// Montaje
// ---------------------------------------------------------------------------
const HTML = '<!DOCTYPE html><html><head><title>Kolex - Quests</title></head><body>'
  + '<nav><button aria-label="Counter-Strike"></button><button aria-label="Kings League"></button>'
  + '<button aria-label="Esports World Cup"></button><a href="/wheel">Prize Wheel</a></nav><div id="root"></div></body></html>';

function mount(opts) {
  opts = opts || {};
  const dom = new JSDOM(HTML, { url: opts.url || 'https://kolex.gg/quests', runScripts: 'dangerously', pretendToBeVisual: true });
  const win = dom.window;
  const reloj = { t: opts.t || T0 };
  win.Date.now = () => reloj.t;
  if (opts.lang !== 'en') Object.defineProperty(win.navigator, 'languages', { get: () => ['es-MX', 'es'], configurable: true });
  const estado = { oculto: false, xhrs: 0, fetches: 0, alerts: [], intervalos: [], clicks: [], refetch: [] };
  Object.defineProperty(win.document, 'hidden', { get: () => estado.oculto, configurable: true });
  win.alert = (m) => estado.alerts.push(m);
  win.setInterval = (fn) => { estado.intervalos.push(fn); return estado.intervalos.length; };

  // El XHR de la aplicación. El script le envuelve open/send en el prototipo,
  // que es lo que hace en el sitio.
  class FakeXHR {
    constructor() { estado.xhrs++; this._l = {}; this.responseType = ''; this.status = 0; this.responseText = ''; this.responseURL = ''; }
    open(m, u) { this._m = m; this._u = u; }
    send() { /* el banco responde a mano */ }
    addEventListener(tp, f) { (this._l[tp] = this._l[tp] || []).push(f); }
    _emit(tp) { (this._l[tp] || []).forEach((f) => f.call(this, { type: tp })); }
  }
  win.XMLHttpRequest = FakeXHR;
  win.fetch = (input) => {
    estado.fetches++;
    const r = estado.respuestaFetch || { status: 200, body: '{}' };
    const url = typeof input === 'string' ? input : input.url;
    const res = { status: r.status, url, clone: () => ({ text: () => Promise.resolve(r.body) }) };
    return Promise.resolve(res);
  };
  win.document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => estado.clicks.push(b.getAttribute('aria-label'))));
  win.document.querySelector('a[href="/wheel"]').addEventListener('click', (e) => { e.preventDefault(); estado.clicks.push('wheel'); });
  // La app: un div#app con la raíz de React en `__reactContainer$…` y, unos
  // nodos más abajo, el proveedor con el cliente en memoizedProps.client.
  if (opts.app) {
    const cli = clienteFalso(reloj, estado);
    const app = win.document.createElement('div');
    app.id = 'app';
    app['__reactContainer$prueba'] = { memoizedProps: {}, child: { memoizedProps: { children: null }, sibling: { memoizedProps: { client: cli } } } };
    win.document.body.appendChild(app);
    estado.cli = cli;
  }
  if (opts.antes) opts.antes(win, estado);

  win.eval(opts.fuente || FUENTE);

  // Lo que hace la aplicación: pedir y recibir. El listener de la propia app se
  // pone antes de send, como hace axios con su onload.
  function sitio(url, body, status, metodo) {
    const x = new win.XMLHttpRequest();
    x.open(metodo || 'GET', url);
    let recibido = null;
    x.addEventListener('load', () => { recibido = x.responseText; });
    x.send();
    x.status = status || 200;
    x.responseText = typeof body === 'string' ? body : JSON.stringify(body);
    x.responseURL = url;
    x._emit('load');
    return recibido;
  }
  const tic = () => estado.intervalos.forEach((f) => f());
  const $ = (sel) => win.document.querySelector(sel);
  const filas = () => Array.from(win.document.querySelectorAll('#kolex-checklist-panel .kx-w__line')).map((r) => ({
    k: r.querySelector('.kx-w__k').textContent.replace(/\s*›$/, ''),
    v: r.querySelector('.kx-w__v').textContent,
    tip: n(r.getAttribute('title') || r.getAttribute('data-kx-tip') || ''),
    tono: (r.className.match(/kx-w__line--(done|todo|claim|off)/) || [])[1],
    nodo: r,
  }));
  const fila = (k) => filas().find((f) => f.k === k);
  const cli = estado.cli || null;
  return { dom, win, reloj, estado, sitio, tic, $, filas, fila, cli };
}

// ---------------------------------------------------------------------------
// Pruebas
// ---------------------------------------------------------------------------
async function main() {
  console.log('Arranque sin datos');
  {
    const m = mount(); await tick();
    check('el panel existe', !!m.$('#kolex-checklist-panel'));
    const f = m.filas();
    check('las tres categorías de la semilla, pendientes', ['Counter-Strike', 'Kings League', 'Esports World Cup'].every((k) => m.fila(k) && m.fila(k).v === 'Pendiente'), JSON.stringify(f.map((x) => x.k + '=' + x.v)));
    check('la ruleta sin dato, en gris', m.fila('Tirada gratis') && m.fila('Tirada gratis').v === '—' && m.fila('Tirada gratis').tono === 'off');
    check('resumen 0/3', m.$('.kx-w__big').textContent === 'Daily Login 0/3', m.$('.kx-w__big').textContent);
    check('reinicio a las 6 p.m. en hora de México', /Reinicio a las 6:00 p\.m\. · en 3 h 50 min/.test(n(m.$('.kx-w__sub').textContent)), m.$('.kx-w__sub').textContent);
    check('la casilla del aviso viene encendida', m.$('.kx-w__check input').checked === true);
    check('la etiqueta de la casilla dice la hora', /\(6:00 p\.m\.\)/.test(n(m.$('.kx-w__check span').textContent)), m.$('.kx-w__check span').textContent);
    check('ninguna petición propia (XHR)', m.estado.xhrs === 0, m.estado.xhrs);
    check('ninguna petición propia (fetch)', m.estado.fetches === 0, m.estado.fetches);
    m.win.close();
  }

  console.log('Lectura de las respuestas del sitio');
  {
    const m = mount(); await tick();
    m.sitio(API + 'categories/extended?language=es-MX', CATEGORIAS);
    const recibido = m.sitio(urlMis(73), KL);
    check('la aplicación recibe la respuesta intacta', recibido === JSON.stringify(KL));
    let kl = m.fila('Kings League');
    check('Kings League cobrado hoy: premio y ✅', kl && kl.v === '500 Coronas ✅' && kl.tono === 'done', kl && kl.v);
    check('su tooltip da la hora del cobro', kl && /Cobrado hoy a las 2:05 p\.m\.: 500 Coronas\./.test(kl.tip), kl && kl.tip);
    check('y las dos rachas con su premio', kl && /Racha semanal: 3\/7 días → 5,000 Coronas\./.test(kl.tip) && /Racha mensual: 16\/30 días → 25,000 Coronas\./.test(kl.tip), kl && kl.tip);
    check('resumen 1/3', m.$('.kx-w__big').textContent === 'Daily Login 1/3');

    m.sitio(urlMis(1), CS);
    const cs = m.fila('Counter-Strike');
    check('Counter-Strike listo para cobrar', cs && cs.v === 'Reclámalo' && cs.tono === 'claim', cs && cs.v);
    const spin = m.fila('↳ Counter-Strike: Spin 10 times');
    check('misión terminada y sin cobrar, en su fila', spin && spin.v === '5,000 Silver' && /diaria/.test(spin.tip), JSON.stringify(m.filas().map((x) => x.k)));
    check('el Daily Login no sale repetido como extra', !m.fila('↳ Counter-Strike: Daily Login'));

    m.sitio(urlMis(205), EWC);
    const ewc = m.fila('Esports World Cup');
    check('Esports World Cup cobrado AYER sale pendiente', ewc && ewc.v === 'Pendiente' && ewc.tono === 'todo', ewc && ewc.v);
    check('con el premio en el tooltip', ewc && /último reinicio \(6:00 p\.m\.\): 2,000 Silver\./.test(ewc.tip), ewc && ewc.tip);

    m.sitio(urlMis(4), VACIA(4));
    check('una categoría sin misiones no se lista', m.filas().length === 5, JSON.stringify(m.filas().map((x) => x.k)));
    m.sitio(urlMis(205), VACIA(205));
    check('una categoría de la semilla que deja de traer misiones se quita', !m.fila('Esports World Cup'));
    check('y el resumen cuenta solo las que quedan', m.$('.kx-w__big').textContent === 'Daily Login 1/2', m.$('.kx-w__big').textContent);

    const antes = m.$('.kx-w__list').firstChild;
    m.tic();
    check('un tic sin cambios no rehace la lista', m.$('.kx-w__list').firstChild === antes);

    m.sitio(urlMis(1), '{roto');
    check('una respuesta rota no tumba el panel', !!m.fila('Counter-Strike'));
    m.sitio(urlMis(1), KL, 500);
    check('una respuesta de error no se lee', m.fila('Counter-Strike').v === 'Reclámalo');
    check('el banco solo hizo las peticiones del «sitio»', m.estado.xhrs === 8 && m.estado.fetches === 0, m.estado.xhrs + '/' + m.estado.fetches);
    m.win.close();
  }

  console.log('La lectura por fetch');
  {
    const m = mount(); await tick();
    m.estado.respuestaFetch = { status: 200, body: JSON.stringify(KL) };
    await m.win.fetch(urlMis(73));
    await tick();
    check('una respuesta por fetch también se lee', m.fila('Kings League') && m.fila('Kings League').v === '500 Coronas ✅');
    m.win.close();
  }

  console.log('La ruleta');
  {
    const m = mount(); await tick();
    m.sitio(API + 'spinner/user?language=es-MX', GIRO(T0 + 10 * 60000));
    const g = m.fila('Tirada gratis');
    check('cuenta atrás de la tirada gratis', g && g.v === 'en 10 min' && g.tono === 'off', g && g.v);
    check('su tooltip da la hora', g && /llega a las 2:20 p\.m\. \(vuelve 30 minutos/.test(g.tip), g && g.tip);
    m.reloj.t = T0 + 11 * 60000; m.tic();
    check('al llegar la hora, ¡Lista!', m.fila('Tirada gratis').v === '¡Lista!' && m.fila('Tirada gratis').tono === 'claim');
    m.sitio(API + 'spinner/user?language=es-MX', GIRO(T0 + 41 * 60000, 1));
    check('totalLeft > 0 también es «lista»', m.fila('Tirada gratis').v === '¡Lista!');
    m.win.close();
  }

  console.log('El aviso del reinicio');
  {
    const m = mount(); await tick();
    m.sitio(urlMis(73), KL);
    m.sitio(urlMis(1), CS);
    m.tic();
    check('antes del reinicio no hay aviso', m.estado.alerts.length === 0 && m.$('.kx-w__alert').hidden);
    m.reloj.t = Date.UTC(2026, 11, 17, 0, 0, 1); m.tic(); await tick();
    check('al cruzar las 00:00 UTC salta el diálogo, una vez', m.estado.alerts.length === 1, m.estado.alerts.length);
    check('el diálogo nombra las categorías', /\(6:00 p\.m\.\)/.test(n(m.estado.alerts[0])) && /Counter-Strike/.test(m.estado.alerts[0] || '') && /Kings League/.test(m.estado.alerts[0] || ''), m.estado.alerts[0]);
    check('el título lleva la marca', m.win.document.title.indexOf('🎁 ') === 0, m.win.document.title);
    check('la banda cuenta las tres', !m.$('.kx-w__alert').hidden && /en 3 categorías/.test(m.$('.kx-w__alert').textContent), m.$('.kx-w__alert').textContent);
    check('Kings League vuelve a pendiente', m.fila('Kings League').v === 'Pendiente');
    m.tic(); await tick();
    check('un segundo tic no repite el diálogo', m.estado.alerts.length === 1);
    m.win.document.title = 'Kolex - Spinner'; m.tic();
    check('si el sitio cambia el título, la marca vuelve', m.win.document.title === '🎁 Kolex - Spinner', m.win.document.title);
    m.$('.kx-w__alert').click();
    check('pulsar la banda la quita', m.$('.kx-w__alert').hidden);
    check('y quita la marca del título', m.win.document.title === 'Kolex - Spinner', m.win.document.title);
    m.win.close();
  }
  {
    // Otra pestaña ya avisó del día: aquí, banda y título, sin diálogo.
    const m = mount({ antes: (win) => win.localStorage.setItem('kolex-checklist-amanecer', '2026-12-17') }); await tick();
    m.reloj.t = Date.UTC(2026, 11, 17, 0, 0, 1); m.tic(); await tick();
    check('con el día ya avisado en otra pestaña, sin diálogo', m.estado.alerts.length === 0);
    check('pero con banda', !m.$('.kx-w__alert').hidden);
    m.win.close();
  }
  {
    // Pestaña de fondo: el diálogo espera a que vuelvas.
    const m = mount(); await tick();
    m.estado.oculto = true;
    m.reloj.t = Date.UTC(2026, 11, 17, 0, 0, 1); m.tic(); await tick();
    check('con la pestaña oculta el diálogo no sale', m.estado.alerts.length === 0);
    check('pero el título ya lleva la marca', m.win.document.title.indexOf('🎁') === 0);
    m.estado.oculto = false;
    m.win.document.dispatchEvent(new m.win.Event('visibilitychange')); await tick();
    check('al volver a la pestaña, sale', m.estado.alerts.length === 1, m.estado.alerts.length);
    m.win.close();
  }
  {
    // Aviso apagado.
    const m = mount(); await tick();
    const casilla = m.$('.kx-w__check input');
    casilla.checked = false; casilla.dispatchEvent(new m.win.Event('change'));
    m.reloj.t = Date.UTC(2026, 11, 17, 0, 0, 1); m.tic(); await tick();
    check('con el aviso apagado no hay diálogo', m.estado.alerts.length === 0);
    check('ni marca en el título', m.win.document.title === 'Kolex - Quests', m.win.document.title);
    check('ni banda', m.$('.kx-w__alert').hidden);
    casilla.checked = true; casilla.dispatchEvent(new m.win.Event('change')); await tick();
    check('al encenderlo con algo pendiente, banda en el acto', !m.$('.kx-w__alert').hidden);
    check('sin diálogo', m.estado.alerts.length === 0);
    m.win.close();
  }
  {
    // Si no falta nada, el reinicio no avisa... de lo de ayer: al cruzar, todo
    // vuelve a faltar, así que aquí se prueba el otro lado: todo cobrado HOY.
    const m = mount({ t: Date.UTC(2026, 11, 17, 1, 0) }); await tick();
    const hoy = Date.UTC(2026, 11, 17, 0, 30);
    const todo = (cat, n) => ({ success: true, data: misiones({ dailyEndAt: '2026-12-17T23:59:59.999Z', daily: [q(n, cat, 'Daily Login', 'misc', 1, 1, false, hoy, rw('silvercoins', 2000))] }) });
    m.sitio(urlMis(1), todo(1, 1)); m.sitio(urlMis(73), todo(73, 2)); m.sitio(urlMis(205), todo(205, 3));
    check('todo cobrado: 3/3 con ✅', m.$('.kx-w__big').textContent === 'Daily Login 3/3 ✅', m.$('.kx-w__big').textContent);
    const casilla = m.$('.kx-w__check input');
    casilla.checked = false; casilla.dispatchEvent(new m.win.Event('change'));
    casilla.checked = true; casilla.dispatchEvent(new m.win.Event('change'));
    check('y encender el aviso no saca banda', m.$('.kx-w__alert').hidden);
    m.win.close();
  }

  console.log('Rachas que ya no llegan');
  {
    const sab = Date.UTC(2026, 11, 19, 15, 0);   // sábado
    const m = mount({ t: sab }); await tick();
    const d = { success: true, data: misiones({
      dailyEndAt: '2026-12-19T23:59:59.999Z',
      daily: [q(1, 73, 'Daily Login', 'misc', 0, 1, true, null, rw('coronas', 500))],
      weekly: [q(2, 73, 'Daily Login', 'misc', 1, 7, false, null, rw('coronas', 5000))],
      monthly: [q(3, 73, 'Daily Login', 'misc', 17, 30, false, null, rw('coronas', 25000))],
    }) };
    m.sitio(urlMis(73), d);
    const kl = m.fila('Kings League');
    check('semana 1/7 el sábado: ya no llega', kl && /Racha semanal: 1\/7 días\. Esta semana ya no llega a 7\./.test(kl.tip), kl && kl.tip);
    check('mes 17/30 el día 19: todavía llega', kl && /Racha mensual: 17\/30 días → 25,000 Coronas\./.test(kl.tip), kl && kl.tip);
    m.win.close();
  }

  console.log('Racha completa sin cobrar');
  {
    const m = mount(); await tick();
    const d = JSON.parse(JSON.stringify(KL));
    d.data.weekly[1] = q(51010, 73, 'Daily Login', 'misc', 7, 7, true, null, rw('coronas', 5000));
    m.sitio(urlMis(73), d);
    const r = m.fila('↳ Kings League: Daily Login (semanal)');
    check('la racha semanal sale con su periodo en la etiqueta', r && r.v === '5,000 Coronas', JSON.stringify(m.filas().map((x) => x.k)));
    m.win.close();
  }

  console.log('El cobro (POST /achievements/{id}/claim)');
  {
    const m = mount(); await tick();
    m.sitio(urlMis(1), CS);
    check('antes del cobro, Reclámalo', m.fila('Counter-Strike').v === 'Reclámalo');
    const recibido = m.sitio(API + 'achievements/40001/claim?language=es-MX',
      { success: true, data: q(40001, 1, 'Daily Login', 'misc', 1, 1, false, T0 + 60000, rw('silvercoins', 2000)) }, 200, 'POST');
    check('la app recibe la respuesta del cobro intacta', /"id":40001/.test(recibido || ''));
    const cs = m.fila('Counter-Strike');
    check('tras el cobro, ✅ con la hora del cobro', cs && cs.v === '2,000 Silver ✅' && /a las 2:11 p\.m\./.test(cs.tip), cs && (cs.v + ' | ' + cs.tip));
    check('la misión extra sigue (no se cobró)', !!m.fila('↳ Counter-Strike: Spin 10 times'));
    m.sitio(API + 'achievements/40002/claim', { success: true }, 200, 'POST');
    check('un cobro sin misión en la respuesta usa el id de la URL', !m.fila('↳ Counter-Strike: Spin 10 times'), JSON.stringify(m.filas().map((x) => x.k)));
    m.sitio(API + 'achievements/99999/claim', { success: true }, 200, 'POST');
    check('el cobro de una misión desconocida no toca nada', m.fila('Counter-Strike').v === '2,000 Silver ✅' && m.filas().length === 4);
    m.win.close();
  }
  {
    // Control: un cobro que FALLA (4xx) no marca nada.
    const m = mount(); await tick();
    m.sitio(urlMis(1), CS);
    m.sitio(API + 'achievements/40001/claim', { success: false, message: 'already claimed' }, 400, 'POST');
    check('un cobro con error deja la fila en Reclámalo', m.fila('Counter-Strike').v === 'Reclámalo');
    m.win.close();
  }

  console.log('Ir a la categoría y a la ruleta');
  {
    const m = mount(); await tick();
    m.fila('Kings League').nodo.click();
    check('la fila pulsa el botón de la categoría del sitio', m.estado.clicks.join() === 'Kings League', m.estado.clicks.join());
    m.fila('Tirada gratis').nodo.click();
    check('la de la ruleta, su enlace', m.estado.clicks.join() === 'Kings League,wheel', m.estado.clicks.join());
    m.win.close();
  }

  console.log('La ficha');
  {
    const m = mount(); await tick();
    m.$('.kx-w__btn--info').click(); await tick(200);
    const modal = m.$('#kolex-checklist-modal');
    check('el ℹ️ abre la ficha', !!modal);
    check('con cinco datos en la cabecera', modal && modal.querySelectorAll('.kx-modal__k').length === 5);
    check('con la hora del reinicio en «Cómo funciona»', modal && /las 6:00 p\.m\. en tu hora/.test(n(modal.textContent)));
    check('el foco va a Aceptar', m.win.document.activeElement && m.win.document.activeElement.textContent === 'Aceptar');
    m.win.document.dispatchEvent(new m.win.KeyboardEvent('keydown', { key: 'Escape' })); await tick(250);
    check('Escape la cierra', !m.$('#kolex-checklist-modal'));
    m.win.close();
  }

  console.log('Inglés');
  {
    const m = mount({ lang: 'en' }); await tick();
    m.sitio(urlMis(1), CS);
    check('en inglés: «Claim it» y «Pending»', m.fila('Counter-Strike').v === 'Claim it' && m.fila('Kings League').v === 'Pending');
    check('los números con el formato inglés', m.fila('↳ Counter-Strike: Spin 10 times').v === '5,000 Silver');
    m.win.close();
  }

  console.log('La memoria de la app');
  {
    // Lo que la app ya tenía antes de que el panel arrancara: categorías por id
    // (no por la barra), Counter-Strike y la ruleta.
    const m = mount({ app: true, antes: (win, e) => {
      e.cli.poner(['categories'], [
        { id: 205, name: 'Esports World Cup', slug: 'ewc' }, { id: 73, name: 'Kings League', slug: 'kingsleague' },
        { id: 1, name: 'Counter-Strike', slug: 'cs' }, { id: 2, name: 'Streamers', slug: 'streamers' }]);
      e.cli.poner(kMis(1), CS.data, T0 - 2 * 60000);
      e.cli.poner(K_GIRO, GIRO(T0 + 10 * 60000).data, T0 - 2 * 60000);
      e.cli.poner(['quests', 'user', { categoryId: 1 }], undefined);
      e.cli.poner(kMis(205, 0), undefined);
    } });
    await tick(150);
    check('lee Counter-Strike de la memoria, sin que pase nada por la red', m.fila('Counter-Strike') && m.fila('Counter-Strike').v === 'Reclámalo', m.fila('Counter-Strike') && m.fila('Counter-Strike').v);
    check('y la ruleta', m.fila('Tirada gratis') && m.fila('Tirada gratis').v === 'en 10 min', m.fila('Tirada gratis') && m.fila('Tirada gratis').v);
    check('el orden es el de la barra lateral, no el de la API', m.filas().slice(0, 3).map((f) => f.k).join() === 'Counter-Strike,Kings League,Esports World Cup', m.filas().map((f) => f.k).join());
    check('ninguna petición propia', m.estado.xhrs === 0 && m.estado.fetches === 0);

    // Al girar, la app mete la hora nueva en su memoria sin volver a pedirla.
    m.cli.poner(K_GIRO, GIRO(T0 + 30 * 60000).data); await tick(150);
    check('tras un giro, la cuenta atrás nueva sin recargar', m.fila('Tirada gratis').v === 'en 30 min', m.fila('Tirada gratis').v);

    // Un evento por WebSocket o la relectura tras el cobro: setQueryData.
    const cobrado = JSON.parse(JSON.stringify(CS.data));
    cobrado.daily[0] = q(40001, 1, 'Daily Login', 'misc', 1, 1, false, T0, rw('silvercoins', 2000));
    m.cli.poner(kMis(1), cobrado); await tick(150);
    check('un cambio en la memoria se pinta en el acto', m.fila('Counter-Strike').v === '2,000 Silver ✅', m.fila('Counter-Strike').v);

    // Lo más viejo no pisa a lo más nuevo: Kings League leído ahora por la
    // red, y la memoria trae una copia de hace una hora, aún sin cobrar.
    m.sitio(urlMis(73), KL);
    const viejo = JSON.parse(JSON.stringify(KL.data));
    viejo.daily[1] = q(48543, 73, 'Daily Login', 'misc', 1, 1, true, null, rw('coronas', 500));
    m.cli.poner(kMis(73), viejo, T0 - 60 * 60000); await tick(150);
    check('una copia más vieja de la memoria no deshace un cobro', m.fila('Kings League').v === '500 Coronas ✅', m.fila('Kings League').v);

    // Las entradas sin usuario no cuentan.
    const listo = JSON.parse(JSON.stringify(EWC.data));
    listo.daily[0] = q(50001, 205, 'Daily Login', 'misc', 1, 1, true, null, rw('silvercoins', 2000));
    m.cli.poner(kMis(205, 0), listo); await tick(150);
    check('una consulta con userId 0 no se lee', m.fila('Esports World Cup').v === 'Pendiente', m.fila('Esports World Cup').v);
    m.win.close();
  }

  console.log('El ↻');
  // La app de la prueba: al pulsar una categoría de la barra la pone activa y
  // descarga sus misiones si no las tenía, que es lo que hace Kolex.
  const conBarra = (datos) => (win, e) => {
    e.cli.poner(['activeCategory'], 1);
    e.cli.poner(kMis(1), CS.data, T0 - 2 * 60000);
    e.cli.poner(kMis(205, 0), undefined);
    const ids = { 'Counter-Strike': 1, 'Kings League': 73, 'Esports World Cup': 205 };
    win.document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => {
      const id = ids[b.getAttribute('aria-label')];
      e.cli.poner(['activeCategory'], id);
      if (!e.cli.getQueryData(kMis(id)) && datos[id]) e.cli.poner(kMis(id), datos[id]);
    }));
  };
  {
    const cobrado = JSON.parse(JSON.stringify(CS.data));
    cobrado.daily[0] = q(40001, 1, 'Daily Login', 'misc', 1, 1, false, T0 - 60000, rw('silvercoins', 2000));
    const m = mount({ app: true, antes: conBarra({ 73: KL.data, 205: EWC.data }) });
    await tick(150);
    m.cli.servidor[JSON.stringify(kMis(1))] = cobrado;
    check('antes del ↻, Kings League sin leer', m.fila('Kings League').v === 'Pendiente');
    const boton = m.$('.kx-w__btn--reload');
    check('el ↻ está en la cabecera, con su tooltip', !!boton && /le pide a Kolex que recargue/.test(boton.getAttribute('title') || ''));
    boton.click(); await tick(10);
    check('mientras lee, gira y no se puede volver a pulsar', boton.disabled && boton.classList.contains('kx-w__btn--busy'));
    await tick(300);
    check('recarga lo que la app tiene: Counter-Strike, ya cobrado', m.fila('Counter-Strike').v === '2,000 Silver ✅', m.fila('Counter-Strike').v);
    check('sin recargar la entrada con userId 0', m.estado.refetch.every((h) => h.indexOf('"userId":0') < 0) && m.estado.refetch.some((h) => h.indexOf('"userId":1234567') >= 0), m.estado.refetch.join(' | '));
    check('abre las que no tiene con la barra y vuelve a la de antes', m.estado.clicks.join() === 'Kings League,Esports World Cup,Counter-Strike', m.estado.clicks.join());
    check('Kings League leído', m.fila('Kings League').v === '500 Coronas ✅', m.fila('Kings League').v);
    check('Esports World Cup leído (cobrado ayer: pendiente)', m.fila('Esports World Cup').v === 'Pendiente' && /2,000 Silver/.test(m.fila('Esports World Cup').tip));
    check('la nota dice que leyó todo', !m.$('.kx-w__note').hidden && m.$('.kx-w__note').textContent === 'Leído ahora.', m.$('.kx-w__note').textContent);
    check('y el botón vuelve a su estado', !boton.disabled && !boton.classList.contains('kx-w__btn--busy'));
    m.estado.clicks.length = 0;
    boton.click(); await tick(300);
    check('con todo en memoria, un segundo ↻ no toca la barra', m.estado.clicks.length === 0, m.estado.clicks.join());
    m.win.close();
  }
  {
    // La ruleta también se recarga, si la app la tiene.
    const m = mount({ app: true, antes: (win, e) => {
      e.cli.poner(K_GIRO, GIRO(T0 + 10 * 60000).data, T0 - 2 * 60000);
      e.cli.servidor[JSON.stringify(K_GIRO)] = GIRO(T0 - 60000, 1).data;
    } });
    await tick(150);
    check('la ruleta, antes: en 10 min', m.fila('Tirada gratis').v === 'en 10 min');
    m.$('.kx-w__btn--reload').click(); await tick(300);
    check('tras el ↻, la ruleta recargada', m.estado.refetch.indexOf(JSON.stringify(K_GIRO)) >= 0 && m.fila('Tirada gratis').v === '¡Lista!', m.fila('Tirada gratis').v);
    m.win.close();
  }
  {
    // En la ruleta, cambiar de categoría te saca de la página: no se hace.
    const m = mount({ app: true, url: 'https://kolex.gg/wheel', antes: conBarra({ 73: KL.data, 205: EWC.data }) });
    await tick(150);
    m.$('.kx-w__btn--reload').click(); await tick(300);
    check('fuera de la portada y Quests no recorre la barra', m.estado.clicks.length === 0, m.estado.clicks.join());
    check('y dice cuáles quedaron sin leer', /^Sin leer: Kings League, Esports World Cup\./.test(m.$('.kx-w__note').textContent), m.$('.kx-w__note').textContent);
    m.win.close();
  }
  {
    // En la portada sí.
    const m = mount({ app: true, url: 'https://kolex.gg/', antes: conBarra({ 73: KL.data, 205: EWC.data }) });
    await tick(150);
    m.$('.kx-w__btn--reload').click(); await tick(300);
    check('en la portada sí recorre la barra', m.estado.clicks.join() === 'Kings League,Esports World Cup,Counter-Strike', m.estado.clicks.join());
    m.win.close();
  }
  {
    const m = mount(); await tick();
    m.$('.kx-w__btn--reload').click(); await tick(100);
    check('sin la app a la vista, lo dice', /No encuentro la memoria de la app/.test(m.$('.kx-w__note').textContent), m.$('.kx-w__note').textContent);
    check('y no hace nada más', m.estado.clicks.length === 0 && m.estado.xhrs === 0 && m.estado.fetches === 0);
    m.win.close();
  }
  {
    const m = mount({ app: true, lang: 'en', url: 'https://kolex.gg/wheel', antes: conBarra({}) });
    await tick(150);
    m.$('.kx-w__btn--reload').click(); await tick(300);
    check('la nota en inglés', /^Not read: Kings League, Esports World Cup\./.test(m.$('.kx-w__note').textContent), m.$('.kx-w__note').textContent);
    m.win.close();
  }

  console.log('La cabecera: el @icon incrustado y la @description');
  {
    // El @icon va como data: URI de PNG, no apuntando al favicon del sitio: el
    // 2026-08-31 OpenUserJS rechazó con un 500 un @icon remoto que GitHub y
    // GreasyFork habían aceptado, y la causa no se llegó a saber. Un data: URI no
    // se descarga ni se olfatea. El PNG es el favicon que declara kolex.gg
    // (cdn.kolex.gg/assets/images/favicon.png, 48×48), sacado el 2026-12-16.
    // La comprobación recibe la fuente para poder pasarle una copia en el control.
    const revisarIcono = (fuente) => {
      const cab = fuente.slice(0, fuente.indexOf('==/UserScript=='));
      const icon = (cab.match(/@icon\s+(\S+)/) || [])[1] || '';
      const crudo = Buffer.from(icon.replace(/^data:image\/png;base64,/, ''), 'base64');
      return {
        icon,
        esDataPng: /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(icon),
        esPng: crudo.length > 500 && crudo[0] === 0x89 && crudo[1] === 0x50 && crudo[2] === 0x4e && crudo[3] === 0x47,
        bytes: crudo.length,
      };
    };
    const r = revisarIcono(FUENTE);
    check('hay @icon', !!r.icon);
    check('es un data: URI de PNG, no una URL remota', r.esDataPng, r.icon.slice(0, 60));
    check('y decodifica a un PNG de verdad', r.esPng, r.bytes + ' bytes');
    // Control negativo, sobre una copia en memoria: con el favicon remoto tiene que fallar.
    const remota = FUENTE.replace(/(\/\/ @icon\s+)\S+/, '$1https://cdn.kolex.gg/assets/images/favicon.png');
    const rr = revisarIcono(remota);
    check('control: con un @icon remoto, la comprobación lo rechaza', remota !== FUENTE && !rr.esDataPng && !rr.esPng, rr.icon);
    // GreasyFork rechaza más de 500 caracteres, y desde su API eso se ve igual que
    // un webhook muerto.
    const desc = ((FUENTE.match(/\/\/ @description\s+(.+)/) || [])[1] || '').trim();
    check('la @description cabe en GreasyFork (≤ 500)', desc.length > 0 && desc.length <= 500, desc.length);
  }

  console.log('Lo que el script no hace');
  {
    check('sin GM_notification', FUENTE.indexOf('GM_notification') < 0);
    const codigo = FUENTE.replace(/\/\/.*$/gm, '');
    check('un solo alert() en el código, el del diálogo', (codigo.match(/\balert\(/g) || []).length === 1, (codigo.match(/\balert\(/g) || []).length);
    check('ningún fetch ni XHR propio', !/new XMLHttpRequest|\bfetch\(/.test(codigo));
    check('ningún POST ni PUT en el código', !/['"]POST['"]|['"]PUT['"]/i.test(codigo));
    // El ↻ solo corre al pulsarlo: una definición y una llamada, la del botón.
    check('refrescar() solo se llama desde el botón', (codigo.match(/\brefrescar\(/g) || []).length === 2
      && (codigo.match(/alPulsarRecargar/g) || []).length === 2 && /addEventListener\('click', alPulsarRecargar\)/.test(codigo),
      (codigo.match(/\brefrescar\(/g) || []).length + '/' + (codigo.match(/alPulsarRecargar/g) || []).length);
    check('de la memoria de la app solo se recarga, nunca se escribe', !/setQueryData|invalidateQueries|removeQueries|resetQueries/.test(codigo));
  }

  console.log('Control negativo: la escucha anulada');
  {
    const ancla = 'alResponder(x.responseURL || x.__kxUrl, x.status, texto);';
    check('el ancla del control existe en la fuente', FUENTE.indexOf(ancla) >= 0);
    const copia = FUENTE.replace(ancla, 'void texto;');
    check('la copia de verdad cambió', copia !== FUENTE);
    const m = mount({ fuente: copia }); await tick();
    m.sitio(urlMis(73), KL);
    check('sin la escucha, Kings League NO se da por cobrado', m.fila('Kings League') && m.fila('Kings League').v === 'Pendiente', m.fila('Kings League') && m.fila('Kings League').v);
    m.win.close();
  }

  console.log('Control negativo: la lectura de la memoria anulada');
  {
    const ancla = 'if (q && esConsultaNuestra(q.queryKey) && leerConsulta(q)) cambio = true;';
    check('el ancla del control existe en la fuente', FUENTE.indexOf(ancla) >= 0);
    const copia = FUENTE.replace(ancla, 'void q;');
    check('la copia de verdad cambió', copia !== FUENTE);
    const m = mount({ fuente: copia, app: true, antes: (win, e) => { e.cli.poner(kMis(1), CS.data, T0 - 2 * 60000); } });
    await tick(150);
    check('sin esa lectura, Counter-Strike NO sale para cobrar', m.fila('Counter-Strike') && m.fila('Counter-Strike').v === 'Pendiente', m.fila('Counter-Strike') && m.fila('Counter-Strike').v);
    m.win.close();
  }

  console.log('\n' + ok + ' bien, ' + fail + ' mal');
  if (fail) { console.log('FALLOS'); process.exitCode = 1; }
}

main().catch((e) => { console.error(e); console.log('FALLOS'); process.exitCode = 1; });
