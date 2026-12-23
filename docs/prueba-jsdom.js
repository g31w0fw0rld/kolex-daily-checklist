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
const { JSDOM, VirtualConsole } = require(process.env.JSDOM || 'jsdom');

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
  + '<nav><a href="/">Inicio</a><button aria-label="Counter-Strike"></button><button aria-label="Kings League"></button>'
  + '<button aria-label="Esports World Cup"></button><a href="/wheel">Prize Wheel</a></nav><div id="root"></div></body></html>';

function mount(opts) {
  opts = opts || {};
  // jsdom no navega: avisa con un error «not-implemented» sin la URL. Se
  // cuentan, y lo demás sigue saliendo por la consola como siempre.
  const navegaciones = [];
  const vc = new VirtualConsole();
  // jsdom 26 y siguientes: forwardTo; antes, sendTo.
  if (vc.forwardTo) vc.forwardTo(console, { jsdomErrors: 'none' }); else vc.sendTo(console, { omitJSDOMErrors: true });
  vc.on('jsdomError', (e) => {
    if (/navigation/i.test(e.message)) navegaciones.push(e.message);
    else console.error(e.stack || e.message);
  });
  const dom = new JSDOM(HTML, { url: opts.url || 'https://kolex.gg/quests', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
  const win = dom.window;
  const reloj = { t: opts.t || T0 };
  win.Date.now = () => reloj.t;
  if (opts.lang !== 'en') Object.defineProperty(win.navigator, 'languages', { get: () => ['es-MX', 'es'], configurable: true });
  // Los idiomas del navegador y el que elegiste en Kolex, que su app guarda en
  // localStorage.i18nextLng.
  if (opts.idiomas) Object.defineProperty(win.navigator, 'languages', { get: () => opts.idiomas, configurable: true });
  if (opts.i18nextLng) win.localStorage.setItem('i18nextLng', opts.i18nextLng);
  const estado = { oculto: false, xhrs: 0, fetches: 0, alerts: [], intervalos: [], clicks: [], refetch: [], navegaciones };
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
  // El enlace de la ruleta, como en el sitio: solo con Counter-Strike activa.
  // `sinRuleta` monta con otra categoría activa (sin el enlace), y el botón de
  // Counter-Strike lo hace aparecer un momento después, salvo con
  // `ruletaNunca`. `sinBarra` quita los botones de categoría.
  const enlaceRuleta = win.document.querySelector('a[href="/wheel"]');
  enlaceRuleta.addEventListener('click', (e) => { e.preventDefault(); estado.clicks.push('wheel'); });
  win.document.querySelector('a[href="/"]').addEventListener('click', (e) => { e.preventDefault(); estado.clicks.push('inicio'); });
  if (opts.sinRuleta || opts.sinBarra) enlaceRuleta.remove();
  if (opts.sinBarra) win.document.querySelectorAll('nav button').forEach((b) => b.remove());
  win.document.querySelectorAll('nav button').forEach((b) => b.addEventListener('click', () => {
    estado.clicks.push(b.getAttribute('aria-label'));
    if (b.getAttribute('aria-label') === 'Counter-Strike' && !opts.ruletaNunca && !enlaceRuleta.isConnected) {
      setTimeout(() => win.document.querySelector('nav').appendChild(enlaceRuleta), 40);
    }
  }));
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

// La recarga del reinicio. jsdom no navega: location.reload() solo deja un
// aviso «not implemented», que mount() cuenta en `navegaciones`. La página
// nueva es otro montaje a la misma hora, con lo que la vieja dejó en
// localStorage y en sessionStorage (en jsdom cada ventana tiene los suyos), y
// oculta si la vieja lo estaba.
async function recargada(m, opts) {
  const copia = (st) => { const o = {}; for (let i = 0; i < st.length; i++) o[st.key(i)] = st.getItem(st.key(i)); return o; };
  const local = copia(m.win.localStorage);
  const sesion = copia(m.win.sessionStorage);
  const t = m.reloj.t;
  const oculto = m.estado.oculto;
  m.win.close();
  const o = opts || {};
  const m2 = mount(Object.assign({}, o, { t, antes: (win, e) => {
    Object.keys(local).forEach((k) => win.localStorage.setItem(k, local[k]));
    Object.keys(sesion).forEach((k) => win.sessionStorage.setItem(k, sesion[k]));
    e.oculto = oculto;
    if (o.antes) o.antes(win, e);
  } }));
  await tick();
  return m2;
}
const MARCA = 'kolex-checklist-recarga';
const marcaDe = (m) => JSON.parse(m.win.sessionStorage.getItem(MARCA) || 'null');
const utc17 = (h, mi, s) => Date.UTC(2026, 11, 17, h, mi, s || 0);
// El día nuevo de Kings League: su Daily Login con id nuevo, por cobrar.
const klNuevo = () => { const d = JSON.parse(JSON.stringify(KL)); d.data.daily[1] = q(48561, 73, 'Daily Login', 'misc', 1, 1, true, null, rw('coronas', 500)); return d; };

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
    check('reinicio a las 10 p.m. en hora de México', /Reinicio a las 10:00 p\.m\. · en 7 h 50 min/.test(n(m.$('.kx-w__sub').textContent)), m.$('.kx-w__sub').textContent);
    check('la casilla del aviso viene encendida', m.$('.kx-w__check input').checked === true);
    check('la etiqueta de la casilla dice la hora', /\(10:00 p\.m\.\)/.test(n(m.$('.kx-w__check span').textContent)), m.$('.kx-w__check span').textContent);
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
    check('con el premio en el tooltip', ewc && /último reinicio \(10:00 p\.m\.\): 2,000 Silver\./.test(ewc.tip), ewc && ewc.tip);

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
    // Las 00:00 UTC (6 p.m.) eran el corte de 1.0.0 y no son el de Kolex: ahí el
    // sitio pone su cuenta atrás a cero, pero las misiones siguen cobradas. El
    // corte es a las 04:00 UTC (10 p.m.).
    m.reloj.t = Date.UTC(2026, 11, 17, 0, 0, 1); m.tic(); await tick();
    check('a las 00:00 UTC (6 p.m.) ya no avisa', m.estado.alerts.length === 0 && m.$('.kx-w__alert').hidden, m.estado.alerts.length);
    check('ni recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    check('y lo cobrado sigue cobrado', m.fila('Kings League').v === '500 Coronas ✅', m.fila('Kings League').v);
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('al cruzar las 04:00 UTC (10 p.m.), el título lleva la marca', m.win.document.title.indexOf('🎁 ') === 0, m.win.document.title);
    check('la banda cuenta las tres', !m.$('.kx-w__alert').hidden && /en 3 categorías/.test(m.$('.kx-w__alert').textContent), m.$('.kx-w__alert').textContent);
    check('Kings League vuelve a pendiente', m.fila('Kings League').v === 'Pendiente');
    check('y en ese mismo segundo recarga la página', m.estado.navegaciones.length === 1, m.estado.navegaciones);
    check('el diálogo, todavía no: sale después de recargar', m.estado.alerts.length === 0, m.estado.alerts.length);
    const marca = marcaDe(m);
    check('la marca: el día, la primera, el diálogo debido y los Daily Login de antes del corte',
      marca && marca.dia === '2026-12-17T04' && marca.n === 1 && marca.debeDialogo === true && marca.at === utc17(4, 0, 1)
      && marca.ids[73] === 48543 && marca.ids[1] === 40001 && !(205 in marca.ids), JSON.stringify(marca));
    m.reloj.t = utc17(4, 0, 5); m.tic(); await tick(100);
    check('una sola recarga, aunque la página siga ahí', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);

    const m2 = await recargada(m);
    check('la página nueva borra la marca', m2.win.sessionStorage.getItem(MARCA) === null);
    check('enseña la banda y la marca del título', !m2.$('.kx-w__alert').hidden && m2.win.document.title.indexOf('🎁 ') === 0, m2.win.document.title);
    check('pero no avisa hasta leer lo que trae Kolex', m2.estado.alerts.length === 0);
    m2.sitio(urlMis(73), klNuevo()); await tick();
    check('con el día nuevo leído, salta el diálogo, una vez', m2.estado.alerts.length === 1, m2.estado.alerts.length);
    check('el diálogo nombra las categorías', /\(10:00 p\.m\.\)/.test(n(m2.estado.alerts[0])) && /Counter-Strike/.test(m2.estado.alerts[0] || '') && /Kings League/.test(m2.estado.alerts[0] || ''), m2.estado.alerts[0]);
    check('Kings League, por cobrar', m2.fila('Kings League').v === 'Reclámalo', m2.fila('Kings League').v);
    m2.reloj.t = utc17(4, 3); m2.tic(); await tick(100);
    check('un tic después no repite el diálogo', m2.estado.alerts.length === 1);
    check('ni vuelve a recargar: esta página ya es de después del corte', m2.estado.navegaciones.length === 0, m2.estado.navegaciones.length);
    m2.win.document.title = 'Kolex - Spinner'; m2.tic();
    check('si el sitio cambia el título, la marca vuelve', m2.win.document.title === '🎁 Kolex - Spinner', m2.win.document.title);
    m2.$('.kx-w__alert').click();
    check('pulsar la banda la quita', m2.$('.kx-w__alert').hidden);
    check('y quita la marca del título', m2.win.document.title === 'Kolex - Spinner', m2.win.document.title);
    m2.win.close();
  }
  {
    // Otra pestaña ya avisó del día: aquí, banda y título, y la recarga, que
    // cada pestaña necesita la suya; el diálogo, no.
    const m = mount({ antes: (win) => win.localStorage.setItem('kolex-checklist-amanecer', '2026-12-17T04') }); await tick();
    m.sitio(urlMis(73), KL);
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('con el día ya avisado en otra pestaña, sin diálogo', m.estado.alerts.length === 0);
    check('pero con banda', !m.$('.kx-w__alert').hidden);
    check('esta pestaña también recarga', m.estado.navegaciones.length === 1 && marcaDe(m) && marcaDe(m).debeDialogo === false, JSON.stringify(marcaDe(m)));
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), klNuevo()); await tick();
    check('y tras recargar sigue sin diálogo', m2.estado.alerts.length === 0, m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Lo que dejó 1.0.0 al avisar y darlo por visto a las 6 p.m.: el sello era
    // solo la fecha, la misma que la del día que empieza a las 04:00 UTC (10
    // p.m.). No puede tapar ese aviso.
    const m = mount({ antes: (win) => {
      win.localStorage.setItem('kolex-checklist-amanecer', '2026-12-17');
      win.localStorage.setItem('kolex-checklist-visto', '2026-12-17');
    } }); await tick();
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('el sello viejo, solo con la fecha, no tapa el aviso de las 10 p.m.: banda', !m.$('.kx-w__alert').hidden);
    check('y la recarga lleva el diálogo debido', marcaDe(m) && marcaDe(m).debeDialogo === true, JSON.stringify(marcaDe(m)));
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), klNuevo()); await tick();
    check('que sale tras recargar', m2.estado.alerts.length === 1, m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Pestaña de fondo: recarga aunque acabes de usarla (no la estás
    // mirando), y el diálogo de la página nueva espera a que vuelvas.
    const m = mount(); await tick();
    m.sitio(urlMis(73), KL);
    m.estado.oculto = true;
    m.reloj.t = utc17(3, 59, 58);
    m.win.dispatchEvent(new m.win.Event('keydown'));
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('con la pestaña oculta el título lleva la marca', m.win.document.title.indexOf('🎁') === 0);
    check('y recarga en el corte aunque se usara hace 3 s', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), klNuevo()); await tick();
    check('la página nueva, oculta, no saca el diálogo', m2.estado.alerts.length === 0, m2.estado.alerts.length);
    m2.estado.oculto = false;
    m2.win.document.dispatchEvent(new m2.win.Event('visibilitychange')); await tick();
    check('al volver a la pestaña, sale', m2.estado.alerts.length === 1, m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Si dejas la pestaña mientras la recarga espera, recarga en ese momento,
    // sin esperar al tic.
    const m = mount(); await tick();
    m.reloj.t = utc17(3, 59, 55);
    m.win.dispatchEvent(new m.win.Event('pointerdown'));
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('a la vista y en uso, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    m.estado.oculto = true;
    m.win.document.dispatchEvent(new m.win.Event('visibilitychange')); await tick();
    check('al irte de la pestaña, recarga', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    m.win.close();
  }
  {
    // Aviso apagado: ni aviso ni recarga. Encenderlo después, con la página
    // aún de antes del corte, la recarga (ya sin diálogo: no lo pidió nadie).
    const m = mount(); await tick();
    const casilla = m.$('.kx-w__check input');
    casilla.checked = false; casilla.dispatchEvent(new m.win.Event('change'));
    m.reloj.t = Date.UTC(2026, 11, 17, 4, 0, 1); m.tic(); await tick();
    check('con el aviso apagado no hay diálogo', m.estado.alerts.length === 0);
    check('ni marca en el título', m.win.document.title === 'Kolex - Quests', m.win.document.title);
    check('ni banda', m.$('.kx-w__alert').hidden);
    m.reloj.t = utc17(4, 2); m.tic(); await tick();
    check('ni recarga', m.estado.navegaciones.length === 0 && marcaDe(m) === null, m.estado.navegaciones.length);
    m.reloj.t = utc17(5, 0);
    casilla.checked = true; casilla.dispatchEvent(new m.win.Event('change')); await tick();
    check('al encenderlo con algo pendiente, banda en el acto', !m.$('.kx-w__alert').hidden);
    check('sin diálogo', m.estado.alerts.length === 0);
    m.tic(); await tick();
    check('y en el siguiente tic recarga la página de antes del corte, sin diálogo debido', m.estado.navegaciones.length === 1 && marcaDe(m) && marcaDe(m).debeDialogo === false, JSON.stringify(marcaDe(m)));
    m.win.close();
  }
  {
    // Si no falta nada, el reinicio no avisa... de lo de ayer: al cruzar, todo
    // vuelve a faltar, así que aquí se prueba el otro lado: todo cobrado HOY.
    const m = mount({ t: Date.UTC(2026, 11, 17, 9, 0) }); await tick();
    const hoy = Date.UTC(2026, 11, 17, 8, 30);
    const todo = (cat, n) => ({ success: true, data: misiones({ dailyEndAt: '2026-12-17T23:59:59.999Z', daily: [q(n, cat, 'Daily Login', 'misc', 1, 1, false, hoy, rw('silvercoins', 2000))] }) });
    m.sitio(urlMis(1), todo(1, 1)); m.sitio(urlMis(73), todo(73, 2)); m.sitio(urlMis(205), todo(205, 3));
    check('todo cobrado: 3/3 con ✅', m.$('.kx-w__big').textContent === 'Daily Login 3/3 ✅', m.$('.kx-w__big').textContent);
    const casilla = m.$('.kx-w__check input');
    casilla.checked = false; casilla.dispatchEvent(new m.win.Event('change'));
    casilla.checked = true; casilla.dispatchEvent(new m.win.Event('change'));
    check('y encender el aviso no saca banda', m.$('.kx-w__alert').hidden);
    m.win.close();
  }

  console.log('La recarga del reinicio');
  // Una pestaña con Kings League leída por la tarde, todavía antes del corte.
  const antesDelCorte = async (opts) => {
    const m = mount(opts); await tick();
    m.sitio(urlMis(73), KL);
    return m;
  };
  const cruzar = async (m) => { m.reloj.t = utc17(4, 0, 1); m.tic(); await tick(); };
  const usar = (m, t) => { m.reloj.t = t; m.win.dispatchEvent(new m.win.Event('pointerdown')); };
  {
    // El servidor aún no cambió de día: la página nueva trae el mismo Daily
    // Login de ayer (mismo id, cobrado ayer). Recarga otra vez al minuto.
    const m = await antesDelCorte();
    await cruzar(m);
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), KL); await tick();
    check('si Kolex trae aún el día anterior, sin diálogo', m2.estado.alerts.length === 0, m2.estado.alerts.length);
    m2.reloj.t += 59000; m2.tic(); await tick();
    check('ni recarga antes del minuto', m2.estado.navegaciones.length === 0, m2.estado.navegaciones.length);
    m2.reloj.t += 1000; m2.tic(); await tick();
    check('al minuto, la segunda recarga', m2.estado.navegaciones.length === 1 && marcaDe(m2) && marcaDe(m2).n === 2 && marcaDe(m2).debeDialogo === true, JSON.stringify(marcaDe(m2)));
    check('que sigue recordando el Daily Login de antes del corte', marcaDe(m2) && marcaDe(m2).ids[73] === 48543, JSON.stringify(marcaDe(m2)));
    const m3 = await recargada(m2);
    m3.sitio(urlMis(73), klNuevo()); await tick();
    check('con el día nuevo, el diálogo', m3.estado.alerts.length === 1, m3.estado.alerts.length);
    m3.win.close();
  }
  {
    // Lo mismo, reconocido por el id: el Daily Login de ayer sin cobrar
    // (por cobrar, sin `completed`) solo se distingue del de hoy por el id.
    const m = mount(); await tick();
    const sinCobrar = () => { const d = JSON.parse(JSON.stringify(KL)); d.data.daily[1] = q(48543, 73, 'Daily Login', 'misc', 1, 1, true, null, rw('coronas', 500)); return d; };
    m.sitio(urlMis(73), sinCobrar());
    await cruzar(m);
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), sinCobrar()); await tick();
    m2.reloj.t += 60000; m2.tic(); await tick();
    check('el mismo id que antes del corte, aun por cobrar, es el día anterior', m2.estado.navegaciones.length === 1 && m2.estado.alerts.length === 0, m2.estado.navegaciones.length + '/' + m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Lo leído DESPUÉS del corte no se apunta como «de antes»: puede ser ya
    // el de hoy, y recargar no lo cambiaría. Para leer algo entre el corte y
    // la recarga, la recarga tiene que esperar: estás usando la página.
    const m = await antesDelCorte();
    usar(m, utc17(3, 59, 55));
    await cruzar(m);
    check('en uso, la recarga espera', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    m.reloj.t = utc17(4, 0, 10);
    m.sitio(urlMis(73), klNuevo());
    m.reloj.t = utc17(4, 0, 30); m.tic(); await tick();
    check('el Daily Login leído tras el corte no va en la marca', m.estado.navegaciones.length === 1 && marcaDe(m) && !(73 in marcaDe(m).ids), JSON.stringify(marcaDe(m)));
    const m2 = await recargada(m);
    m2.sitio(urlMis(73), klNuevo()); await tick();
    check('y traerlo otra vez no es «el día anterior»: diálogo', m2.estado.alerts.length === 1 && m2.estado.navegaciones.length === 0, m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Tope: tres recargas. Si la tercera también trae el día anterior, avisa
    // con lo que hay y no recarga más.
    const m = await antesDelCorte();
    await cruzar(m);
    let p = m;
    for (let i = 2; i <= 3; i++) {
      p = await recargada(p);
      p.sitio(urlMis(73), KL); await tick();
      p.reloj.t += 60000; p.tic(); await tick();
    }
    check('la tercera recarga va marcada como tal', marcaDe(p) && marcaDe(p).n === 3, JSON.stringify(marcaDe(p)));
    const ult = await recargada(p);
    ult.sitio(urlMis(73), KL); await tick();
    ult.reloj.t += 5 * 60000; ult.tic(); await tick();
    check('tras la tercera, sin más recargas', ult.estado.navegaciones.length === 0, ult.estado.navegaciones.length);
    check('y con el diálogo', ult.estado.alerts.length === 1, ult.estado.alerts.length);
    ult.win.close();
  }
  {
    // A la vista y en uso: espera 20 s desde lo último que pulsaste o tecleaste.
    const m = await antesDelCorte();
    usar(m, utc17(3, 59, 50));
    await cruzar(m);
    check('con un clic hace 11 s, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    m.reloj.t = utc17(4, 0, 9); m.tic(); await tick();
    check('a los 19 s, tampoco', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    m.reloj.t = utc17(4, 0, 11); m.tic(); await tick();
    check('a los 21 s, sí', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    m.win.close();
  }
  {
    // Con un diálogo abierto, no; y sin plazo: espera lo que haga falta, sin
    // diálogo propio mientras (la banda y el título ya avisan). jsdom no tiene
    // layout: el diálogo «a la vista» se finge con su getClientRects.
    const m = await antesDelCorte();
    const oculto = m.win.document.createElement('div');
    oculto.setAttribute('role', 'dialog');
    m.win.document.body.appendChild(oculto);
    const abierto = m.win.document.createElement('div');
    abierto.setAttribute('aria-modal', 'true');
    abierto.getClientRects = () => [{ width: 300, height: 200 }];
    m.win.document.body.appendChild(abierto);
    await cruzar(m);
    check('con un diálogo abierto, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    m.reloj.t = utc17(4, 45); m.tic(); await tick();
    check('tres cuartos de hora después sigue esperando, sin diálogo', m.estado.navegaciones.length === 0 && m.estado.alerts.length === 0, m.estado.navegaciones.length + '/' + m.estado.alerts.length);
    abierto.remove();
    m.reloj.t = utc17(4, 45, 30); m.tic(); await tick();
    check('al cerrarlo, recarga (uno montado pero sin pintar no cuenta)', m.estado.navegaciones.length === 1 && marcaDe(m) && marcaDe(m).debeDialogo === true, m.estado.navegaciones.length);
    m.win.close();
  }
  {
    // Con texto escrito en un campo, no; un campo vacío, sí.
    const m = await antesDelCorte();
    const campo = m.win.document.createElement('input');
    campo.type = 'search';
    m.win.document.body.appendChild(campo);
    campo.value = 'AWP Dragon';
    campo.focus();
    await cruzar(m);
    check('con texto en el campo enfocado, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    campo.value = '';
    m.reloj.t = utc17(4, 0, 31); m.tic(); await tick();
    check('con el campo vacío, sí', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    m.win.close();
  }
  {
    // El equipo dormía a las 10 p.m.: la pestaña, cargada a las 9 p.m., no
    // vuelve a correr hasta que despierta a las 3 a.m. Recarga entonces.
    const m = await antesDelCorte({ t: utc17(3, 0) });
    m.reloj.t = utc17(9, 0); m.tic(); await tick();
    check('al despertar, recarga la página de antes del corte', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    check('con el diálogo debido', marcaDe(m) && marcaDe(m).debeDialogo === true, JSON.stringify(marcaDe(m)));
    m.win.close();
  }
  {
    // Una página cargada después del corte, con lo guardado de ayer en el
    // panel, no recarga: lo que trae la app ya es de después del corte.
    const m = await antesDelCorte();
    const local = {};
    for (let i = 0; i < m.win.localStorage.length; i++) local[m.win.localStorage.key(i)] = m.win.localStorage.getItem(m.win.localStorage.key(i));
    m.win.close();
    const m2 = mount({ t: utc17(4, 5), antes: (win) => Object.keys(local).forEach((k) => win.localStorage.setItem(k, local[k])) });
    await tick();
    check('el panel la da por pendiente', m2.fila('Kings League') && m2.fila('Kings League').v === 'Pendiente', m2.fila('Kings League') && m2.fila('Kings League').v);
    m2.reloj.t = utc17(4, 6); m2.tic(); await tick();
    check('pero la página, abierta después del corte, no recarga', m2.estado.navegaciones.length === 0, m2.estado.navegaciones.length);
    m2.win.close();
  }
  {
    // Sin sessionStorage la página nueva no sabría que debe el diálogo: no se
    // recarga, se avisa en el acto y no se vuelve a intentar.
    const m = await antesDelCorte({ antes: (win) => {
      Object.defineProperty(win, 'sessionStorage', { get: () => { throw new Error('sin sessionStorage'); }, configurable: true });
    } });
    await cruzar(m);
    check('sin sessionStorage, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
    check('y avisa sin recargar', m.estado.alerts.length === 1, m.estado.alerts.length);
    m.reloj.t = utc17(4, 5); m.tic(); await tick();
    check('una sola vez', m.estado.alerts.length === 1 && m.estado.navegaciones.length === 0, m.estado.alerts.length);
    m.win.close();
  }
  {
    // La marca de otro día no vale: la deja una pestaña que recargó ayer.
    const m = mount({ t: utc17(4, 5), antes: (win) => win.sessionStorage.setItem(MARCA, JSON.stringify({ dia: '2026-12-16T04', n: 1, at: Date.UTC(2026, 11, 16, 4, 1), ids: {}, debeDialogo: true })) });
    await tick();
    check('la marca de otro día se borra', m.win.sessionStorage.getItem(MARCA) === null);
    m.sitio(urlMis(73), klNuevo());
    m.reloj.t = utc17(4, 6); m.tic(); await tick();
    check('y no saca diálogo', m.estado.alerts.length === 0, m.estado.alerts.length);
    m.win.close();
  }
  {
    // Recargó en una categoría sin misiones (o la app no trajo nada): a los
    // 20 s avisa con lo que hay.
    const m = await antesDelCorte();
    await cruzar(m);
    const m2 = await recargada(m);
    m2.reloj.t += 19000; m2.tic(); await tick();
    check('sin lectura, a los 19 s aún espera', m2.estado.alerts.length === 0, m2.estado.alerts.length);
    m2.reloj.t += 2000; m2.tic(); await tick();
    check('a los 21 s, el diálogo', m2.estado.alerts.length === 1 && m2.estado.navegaciones.length === 0, m2.estado.alerts.length);
    m2.win.close();
  }
  {
    // Apagar el aviso mientras la recarga espera la cancela.
    const m = await antesDelCorte();
    usar(m, utc17(3, 59, 55));
    await cruzar(m);
    const casilla = m.$('.kx-w__check input');
    casilla.checked = false; casilla.dispatchEvent(new m.win.Event('change'));
    m.reloj.t = utc17(4, 2); m.tic(); await tick();
    check('con el aviso apagado a tiempo, no recarga', m.estado.navegaciones.length === 0, m.estado.navegaciones.length);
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

  {
    // El 1 de enero antes de las 04:00 UTC el día de Kolex empezó el 31, pero lo
    // que se cobre ya cuenta para enero: la racha de enero todavía llega.
    const m = mount({ t: Date.UTC(2027, 0, 1, 3, 0) }); await tick();
    m.sitio(urlMis(73), { success: true, data: misiones({
      daily: [q(1, 73, 'Daily Login', 'misc', 1, 1, true, null, rw('coronas', 500))],
      monthly: [q(3, 73, 'Daily Login', 'misc', 1, 28, false, null, rw('coronas', 25000))],
    }) });
    const kl = m.fila('Kings League');
    check('el 1 de enero a las 9 p.m. del 31 en México, la racha de enero todavía llega', kl && /Racha mensual: 1\/28 días → 25,000 Coronas\./.test(kl.tip), kl && kl.tip);
    m.win.close();
  }

  console.log('El corte de las 10 p.m.: a la 01:22 UTC, con el dato de la noche del 2026-12-16, todavía no');
  {
    // Tal como lo dio la API a la 01:22 UTC del 17 (las 7:22 p.m. en México):
    // `dailyEndAt` ya en el día 17, y el Daily Login cobrado a las 18:36 UTC del
    // 16, al 100 % y sin nada que cobrar. El sitio no lo había reiniciado.
    const m = mount({ t: Date.UTC(2026, 11, 17, 1, 22) }); await tick();
    m.sitio(urlMis(1), { success: true, data: misiones({
      dailyEndAt: '2026-12-17T23:59:59.999Z',
      daily: [q(40001, 1, 'Daily Login', 'misc', 1, 1, false, Date.parse('2026-12-16T18:36:23.850Z'), rw('silvercoins', 2000))],
      weekly: [q(40010, 1, 'Daily Login', 'misc', 4, 7, false, null, rw('silvercoins', 10000))],
      monthly: [q(40020, 1, 'Daily Login', 'misc', 17, 28, false, null, rw('silvercoins', 50000))],
    }) });
    const cs = m.fila('Counter-Strike');
    check('Counter-Strike sigue cobrado', cs && cs.v === '2,000 Silver ✅' && cs.tono === 'done', cs && cs.v);
    check('el tooltip da la hora del cobro', cs && /Cobrado hoy a las 12:36 p\.m\./.test(n(cs.tip)), cs && cs.tip);
    check('el `dailyEndAt` del día 17 no mueve el reinicio', /Reinicio a las 10:00 p\.m\. · en 2 h 38 min/.test(n(m.$('.kx-w__sub').textContent)), m.$('.kx-w__sub').textContent);
    m.win.close();
  }

  // Kolex con «Español» en Settings → General → Language: el servidor manda los
  // títulos de las misiones traducidos. Las tres lecturas, tal como estaban en
  // la memoria de la app a las 03:29 UTC del 17 (las 9:29 p.m. en México), con
  // sus ids, premios y horas de cobro reales.
  const lecturaEs = (cat) => {
    const Q = (id, title, sub, min, max, hecho, moneda, n) => q(id, cat, title, sub, min, max, false, hecho ? Date.parse(hecho) : null, rw(moneda, n));
    const L = 'Inicio de sesión diario';
    if (cat === 1) return { success: true, data: misiones({ dailyEndAt: '2026-12-17T23:59:59.999Z',
      daily: [Q(48541, L, 'misc', 1, 1, '2026-12-16T18:36:23.850Z', 'silvercoins', 2000),
        Q(48553, 'Compra completa en el mercado 1', 'market', 0, 1, null, 'silvercoins', 1000),
        Q(48551, '1 Ventas en el Mercado en una semana', 'market', 0, 1, null, 'silvercoins', 1000),
        Q(48550, 'Girar 10 veces', 'misc', 10, 10, '2026-12-16T18:36:36.468Z', 'silvercoins', 5000),
        Q(48549, 'Girar 1 vez', 'misc', 1, 1, '2026-12-16T18:36:29.909Z', 'silvercoins', 1000),
        Q(48548, 'Abre 5 packs', 'pack', 0, 5, null, 'silvercoins', 5000),
        Q(48547, 'Abre tu Pack', 'pack', 0, 1, null, 'silvercoins', 1000),
        Q(48544, '1 Intercambios en una semana', 'trade', 0, 1, null, 'silvercoins', 1000)],
      weekly: [Q(50984, L, 'misc', 4, 7, null, 'silvercoins', 10000),
        Q(50995, 'Completa 10 Compras en el mercado', 'market', 0, 10, null, 'silvercoins', 2500),
        Q(50994, '10 Ventas en el Mercado en una semana', 'market', 0, 10, null, 'silvercoins', 2500),
        Q(50993, 'Abre 30 packs', 'pack', 0, 30, null, 'silvercoins', 10000),
        Q(50992, 'Girar 100 veces', 'misc', 100, 100, '2026-12-15T19:12:05.603Z', 'silvercoins', 10000),
        Q(50985, '10 Intercambios en una semana', 'trade', 0, 10, null, 'silvercoins', 2500)],
      monthly: [Q(51317, 'Completa 50 Compras en el mercado', 'market', 0, 50, null, 'silvercoins', 10000),
        Q(51316, '50 Ventas en el Mercado en una semana', 'market', 4, 50, null, 'silvercoins', 10000),
        Q(51315, 'Abre 100 packs', 'pack', 0, 100, null, 'silvercoins', 50000),
        Q(51314, 'Girar 500 veces', 'misc', 500, 500, '2026-12-07T16:21:58.122Z', 'silvercoins', 50000),
        Q(51313, '50 Intercambios en una semana', 'trade', 0, 50, null, 'silvercoins', 10000),
        Q(51312, L, 'misc', 17, 28, null, 'silvercoins', 50000)],
    }) };
    if (cat === 73) return { success: true, data: misiones({ dailyEndAt: '2026-12-17T23:59:59.999Z',
      daily: [Q(48558, 'Compra completa en el mercado 1', 'market', 0, 1, null, 'coronas', 200),
        Q(48552, '1 Ventas en el Mercado en una semana', 'market', 0, 1, null, 'coronas', 200),
        Q(48546, '1 Intercambios en una semana', 'trade', 0, 1, null, 'coronas', 50),
        Q(48543, L, 'misc', 1, 1, '2026-12-16T20:05:57.919Z', 'coronas', 500)],
      weekly: [Q(51000, 'Abre 3 packs', 'pack', 2, 3, null, 'coronas', 500),
        Q(50999, 'Completa 10 Compras en el mercado', 'market', 0, 10, null, 'coronas', 750),
        Q(50998, '10 Ventas en el Mercado en una semana', 'market', 0, 10, null, 'coronas', 750),
        Q(50997, '15 Intercambios en una semana', 'trade', 0, 15, null, 'coronas', 300),
        Q(50996, L, 'misc', 4, 7, null, 'coronas', 5000)],
      monthly: [Q(51318, L, 'misc', 17, 30, null, 'coronas', 25000)],
    }) };
    return { success: true, data: misiones({ dailyEndAt: '2026-12-17T23:59:59.999Z',
      daily: [Q(48542, L, 'misc', 1, 1, '2026-12-16T20:06:54.128Z', 'silvercoins', 2000),
        Q(48557, 'Compra completa en el mercado 1', 'market', 0, 1, null, 'silvercoins', 1000),
        Q(48556, '1 Ventas en el Mercado en una semana', 'market', 0, 1, null, 'silvercoins', 1000),
        Q(48555, 'Abre 5 packs', 'pack', 0, 5, null, 'silvercoins', 5000),
        Q(48554, 'Abre tu Pack', 'pack', 0, 1, null, 'silvercoins', 1000),
        Q(48545, '1 Intercambios en una semana', 'trade', 0, 1, null, 'silvercoins', 1000)],
      weekly: [Q(50991, 'Completa 10 Compras en el mercado', 'market', 0, 10, null, 'silvercoins', 2500),
        Q(50990, '10 Ventas en el Mercado en una semana', 'market', 0, 10, null, 'silvercoins', 2500),
        Q(50989, 'Abre 30 packs', 'pack', 0, 30, null, 'silvercoins', 10000),
        Q(50988, 'Girar 100 veces', 'misc', 0, 100, null, 'silvercoins', 10000),
        Q(50987, '10 Intercambios en una semana', 'trade', 0, 10, null, 'silvercoins', 2500),
        Q(50986, L, 'misc', 4, 7, null, 'silvercoins', 10000)],
      monthly: [Q(51307, L, 'misc', 17, 28, null, 'silvercoins', 50000),
        Q(51308, '50 Intercambios en una semana', 'trade', 0, 50, null, 'silvercoins', 10000),
        Q(51311, 'Completa 50 Compras en el mercado', 'market', 0, 50, null, 'silvercoins', 10000),
        Q(51310, '50 Ventas en el Mercado en una semana', 'market', 0, 50, null, 'silvercoins', 10000),
        Q(51309, 'Abre 100 packs', 'pack', 0, 100, null, 'silvercoins', 50000)],
    }) };
  };
  // Lo que trajo Kolex a las 04:04–04:06 UTC del 17: el login nuevo de cada
  // categoría (48559, 48561 y 48560), por cobrar y sin `completed`, y en
  // Counter-Strike «Girar 10 veces» y «Girar 1 vez» a cero. Los ids de esas dos
  // no se anotaron (aquí 90001 y 90002), el resto de las diarias tampoco y se
  // dejan fuera, y las rachas se copian de las 03:29.
  const diaNuevoEs = (cat) => {
    const L = 'Inicio de sesión diario';
    const d = lecturaEs(cat);
    d.data.daily = cat === 1 ? [q(48559, 1, L, 'misc', 1, 1, true, null, rw('silvercoins', 2000)),
      q(90001, 1, 'Girar 10 veces', 'misc', 0, 10, false, null, rw('silvercoins', 5000)),
      q(90002, 1, 'Girar 1 vez', 'misc', 0, 1, false, null, rw('silvercoins', 1000))]
      : cat === 73 ? [q(48561, 73, L, 'misc', 1, 1, true, null, rw('coronas', 500))]
        : [q(48560, 205, L, 'misc', 1, 1, true, null, rw('silvercoins', 2000))];
    return d;
  };
  const montarEs = async (fuente) => {
    const m = mount({ t: Date.UTC(2026, 11, 17, 3, 29), fuente }); await tick();
    m.sitio(API + 'categories/extended', CATEGORIAS);
    [1, 73, 205].forEach((cat) => m.sitio(urlMis(cat), lecturaEs(cat)));
    return m;
  };

  console.log('Kolex en español: el título del login llega traducido');
  {
    const m = await montarEs();
    check('las tres categorías, con el nombre que da Kolex', m.$('.kx-w__big').textContent === 'Inicio de sesión diario 3/3 ✅', m.$('.kx-w__big').textContent);
    const cs = m.fila('Counter-Strike'), kl = m.fila('Kings League'), ewc = m.fila('Esports World Cup');
    check('Counter-Strike cobrado, con su premio', cs && cs.v === '2,000 Silver ✅' && cs.tono === 'done', cs && cs.v);
    check('Kings League cobrado, en coronas', kl && kl.v === '500 Coronas ✅', kl && kl.v);
    check('Esports World Cup cobrado', ewc && ewc.v === '2,000 Silver ✅', ewc && ewc.v);
    check('las rachas de Counter-Strike se reconocen en español', cs && /Racha semanal: 4\/7 días → 10,000 Silver\./.test(cs.tip) && /Racha mensual: 17\/28 días → 50,000 Silver\./.test(cs.tip), cs && cs.tip);
    check('y las de Kings League, que no tiene más misiones de «misc»', kl && /Racha semanal: 4\/7 días → 5,000 Coronas\./.test(kl.tip) && /Racha mensual: 17\/30 días → 25,000 Coronas\./.test(kl.tip), kl && kl.tip);
    check('«Girar 100 veces» sin «Girar» diario no confunde a Esports World Cup', ewc && /Racha semanal: 4\/7 días → 10,000 Silver\./.test(ewc.tip), ewc && ewc.tip);
    check('ninguna misión sale de más para cobrar', !m.filas().some((f) => /^↳/.test(f.k)), m.filas().map((f) => f.k).join(' | '));
    m.win.close();
  }

  console.log('El reinicio del 2026-12-17, con lo que dio Kolex en español');
  {
    // A las 03:29:50 UTC del 17 las tres seguían cobradas (la lectura de
    // arriba). A las 04:04:23 Counter-Strike ya traía diarias nuevas, con ids
    // nuevos, y a las 04:06 las tres: lo que se anotó está en diaNuevoEs().
    const m0 = await montarEs();
    check('a las 03:29 UTC, las tres cobradas', m0.$('.kx-w__big').textContent === 'Inicio de sesión diario 3/3 ✅', m0.$('.kx-w__big').textContent);
    m0.reloj.t = Date.UTC(2026, 11, 17, 4, 0, 1); m0.tic(); await tick();
    const cats = ['Counter-Strike', 'Kings League', 'Esports World Cup'];
    check('lo cobrado el 16 vuelve a pendiente', cats.every((c) => m0.fila(c) && m0.fila(c).v === 'Pendiente'), cats.map((c) => m0.fila(c) && m0.fila(c).v).join(' | '));
    check('y en ese mismo tic recarga', m0.estado.navegaciones.length === 1, m0.estado.navegaciones.length);
    check('apuntando los tres Daily Login del 16', JSON.stringify(marcaDe(m0) && marcaDe(m0).ids) === JSON.stringify({ 1: 48541, 73: 48543, 205: 48542 }), JSON.stringify(marcaDe(m0)));
    const m = await recargada(m0);
    m.reloj.t = utc17(4, 6);
    m.sitio(urlMis(1), diaNuevoEs(1)); await tick();
    check('con lo leído tras recargar salta el aviso', m.estado.alerts.length === 1, m.estado.alerts.length);
    check('el aviso usa el nombre que da Kolex', /«Inicio de sesión diario»/.test(m.estado.alerts[0] || ''), m.estado.alerts[0]);
    m.sitio(urlMis(73), diaNuevoEs(73));
    m.sitio(urlMis(205), diaNuevoEs(205));
    check('con la lectura de las 04:06, las tres por cobrar', cats.every((c) => m.fila(c) && m.fila(c).v === 'Reclámalo' && m.fila(c).tono === 'claim'), cats.map((c) => m.fila(c) && m.fila(c).v).join(' | '));
    check('el resumen, a cero', m.$('.kx-w__big').textContent === 'Inicio de sesión diario 0/3', m.$('.kx-w__big').textContent);
    check('los giros a cero no salen como algo que cobrar', !m.filas().some((f) => /^↳/.test(f.k)), m.filas().map((f) => f.k).join(' | '));
    check('y no vuelve a avisar', m.estado.alerts.length === 1, m.estado.alerts.length);
    m.win.close();
  }

  console.log('Control negativo: el login buscado solo por «Daily Login»');
  {
    const ancla = 'const titulo = tituloLogin(de);';
    check('el ancla del control existe en la fuente', FUENTE.indexOf(ancla) >= 0);
    const copia = FUENTE.replace(ancla, "const titulo = ((de('daily').find((q) => /daily\\s*login/i.test(String(q.title || ''))) || {}).title) || null;");
    check('la copia de verdad cambió', copia !== FUENTE);
    const m = await montarEs(copia);
    check('así, con Kolex en español, el panel se queda sin categorías', m.$('.kx-w__big').textContent === 'Daily Login 0/0', m.$('.kx-w__big').textContent);
    m.win.close();
  }

  // ---------------------------------------------------------------------------
  // Los doce idiomas
  // ---------------------------------------------------------------------------
  // El objeto de textos, sacado de la fuente y evaluado como datos.
  const I18N = (() => {
    const ini = FUENTE.indexOf('    const I18N = {');
    const fin = FUENTE.indexOf('\n    };\n', ini);
    return new Function('return ' + FUENTE.slice(FUENTE.indexOf('{', ini), fin + 6))();
  })();
  const IDIOMAS = ['es', 'en', 'de', 'fr', 'it', 'pt', 'ru', 'zh', 'ar', 'hi', 'id', 'th'];
  // Valores iguales al inglés por derecho: el resumen es solo marcadores, el
  // nombre del script y GitHub van tal cual, y las duraciones o palabras que
  // de verdad se escriben igual en ese idioma.
  const IGUALES = {
    '*': ['summary', 'infoTitle', 'infoGitHub'],
    es: ['durM', 'durH', 'durHM'],
    // «Privacy» es la palabra italiana de uso corriente, y «OK» el botón que
    // ya lleva el italiano de los otros scripts de la casa.
    it: ['durM', 'durH', 'durHM', 'infoPrivacy', 'accept'],
    pt: ['durM', 'durH', 'durHM'],
    // «in {r}», «Name:» y «Version:» se escriben igual en alemán, y «OK» es el
    // botón del alemán de bing-rewards-auto-search. «Description», igual en
    // francés.
    de: ['spinIn', 'infoName', 'infoVersion', 'accept'],
    fr: ['infoDescription'],
  };

  console.log('Los doce bloques de textos');
  {
    check('están los doce, y ninguno más', JSON.stringify(Object.keys(I18N).sort()) === JSON.stringify(IDIOMAS.slice().sort()), Object.keys(I18N).join(','));
    const claves = Object.keys(I18N.es);
    const ph = (x) => (String(x).match(/\{[a-zA-Z]+\}/g) || []).sort().join(' ');
    const LITERALES = ['Claim Reward', 'Quest complete', 'Quests → Daily', 'Quests', 'Counter-Strike', 'Kings League', 'Esports World Cup', 'UTC', '00:00', '↻'];
    IDIOMAS.forEach((L) => {
      const b = I18N[L] || {};
      const faltan = claves.filter((k) => !(k in b));
      const sobran = Object.keys(b).filter((k) => !(k in I18N.es));
      check(L + ': las ' + claves.length + ' claves', !faltan.length && !sobran.length, 'faltan ' + faltan.join(',') + ' · sobran ' + sobran.join(','));
      const vacias = claves.filter((k) => typeof b[k] !== 'string' || !b[k].trim());
      check(L + ': ninguna vacía', !vacias.length, vacias.join(','));
      const otros = claves.filter((k) => k in b && ph(b[k]) !== ph(I18N.es[k]));
      check(L + ': los mismos marcadores que el español', !otros.length, otros.join(','));
      const sinCita = [];
      claves.forEach((k) => LITERALES.forEach((lit) => {
        if (I18N.es[k].indexOf(lit) >= 0 && String(b[k]).indexOf(lit) < 0) sinCita.push(k + ': ' + lit);
      }));
      check(L + ': cita el sitio tal cual lo enseña', !sinCita.length, sinCita.join(' · '));
      if (L !== 'en') {
        const valen = IGUALES['*'].concat(IGUALES[L] || []);
        const copiadas = claves.filter((k) => b[k] === I18N.en[k] && valen.indexOf(k) < 0);
        check(L + ': nada de inglés copiado', !copiadas.length, copiadas.map((k) => k + '=' + JSON.stringify(b[k])).join(' · '));
      }
    });
  }

  console.log('Idioma: el que elegiste en Kolex y, si no, el del navegador');
  {
    const casos = [
      [{ i18nextLng: 'de-DE', idiomas: ['es-MX', 'es'] }, 'de', 'el de Kolex manda sobre el navegador'],
      [{ i18nextLng: 'es-ES', idiomas: ['en-US'] }, 'es', '«Español» (es-ES)'],
      [{ i18nextLng: 'es-MX', idiomas: ['en-US'] }, 'es', '«Mexicano» (es-MX) lee el español'],
      [{ i18nextLng: 'fr-FR', idiomas: ['en-US'] }, 'fr', 'el francés, aunque Kolex no lo tenga traducido'],
      [{ i18nextLng: 'ar-SA', idiomas: ['en-US'] }, 'ar', 'el árabe'],
      [{ i18nextLng: 'ja-JP', idiomas: ['pt-BR', 'en'] }, 'pt', 'uno que no es de los doce cae al navegador'],
      [{ idiomas: ['tr-TR', 'ru-RU'] }, 'ru', 'sin nada guardado, el primero del navegador que sea de los doce'],
      [{ idiomas: ['tr-TR'] }, 'en', 'y si ninguno lo es, inglés'],
    ];
    for (const [o, L, nombre] of casos) {
      const m = mount(Object.assign({ lang: 'en' }, o)); await tick();
      const titulo = m.$('.kx-w__title') && m.$('.kx-w__title').textContent;
      check(nombre + ' → ' + L, !!I18N[L] && titulo === I18N[L].title, titulo);
      m.win.close();
    }
  }

  console.log('Cada idioma pinta panel, tooltips, aviso y ficha sin marcadores sueltos');
  for (const L of IDIOMAS) {
    const m = mount({ lang: 'en', i18nextLng: L, t: Date.UTC(2026, 11, 17, 3, 50) }); await tick();
    m.sitio(API + 'categories/extended', CATEGORIAS);
    [1, 73, 205].forEach((cat) => m.sitio(urlMis(cat), lecturaEs(cat)));
    m.sitio(API + 'spinner/user', GIRO(Date.UTC(2026, 11, 17, 5, 15)));
    // A las 04:20 UTC quedan 23 h 40 min justos: así la cuenta atrás usa durHM.
    m.reloj.t = Date.UTC(2026, 11, 17, 4, 20); m.tic(); await tick();
    const panel = m.$('#kolex-checklist-panel');
    const tips = Array.from(panel.querySelectorAll('[title], [data-kx-tip]')).map((x) => x.getAttribute('title') || x.getAttribute('data-kx-tip'));
    m.$('.kx-w__btn--info').click(); await tick(200);
    const ficha = m.$('#kolex-checklist-modal');
    const textos = [panel.textContent, ficha ? ficha.textContent : ''].concat(tips, m.estado.alerts);
    const sueltos = textos.filter((x) => /\{[a-zA-Z]+\}/.test(x || ''));
    check(L + ': habla su idioma', m.$('.kx-w__title').textContent === I18N[L].title && !!ficha && ficha.textContent.indexOf(I18N[L].infoHow) >= 0, m.$('.kx-w__title').textContent);
    check(L + ': sin marcadores sueltos', !sueltos.length, sueltos[0]);
    // En árabe, el nombre va aislado entre FSI y PDI (U+2068, U+2069).
    const aislantes = new RegExp('[' + String.fromCharCode(0x2068, 0x2069) + ']', 'g');
    const resumen = m.$('.kx-w__big').textContent;
    check(L + ': el resumen lleva el nombre que da Kolex', resumen.replace(aislantes, '') === 'Inicio de sesión diario 0/3', resumen);
    check(L + (L === 'ar' ? ': el nombre va aislado para el bidi' : ': sin caracteres de aislamiento'),
      L === 'ar' ? resumen.indexOf(String.fromCharCode(0x2068) + 'Inicio de sesión diario' + String.fromCharCode(0x2069)) === 0 : !aislantes.test(resumen), JSON.stringify(resumen));
    const durHM = I18N[L] ? I18N[L].durHM.split('{h}').join('23').split('{m}').join('40') : '(sin bloque ' + L + ')';
    check(L + ': la cuenta atrás, con sus unidades', m.$('.kx-w__sub').textContent.indexOf(durHM) >= 0, m.$('.kx-w__sub').textContent);
    const rtl = L === 'ar';
    check(L + (rtl ? ': de derecha a izquierda, panel y ficha' : ': de izquierda a derecha'),
      rtl ? panel.dir === 'rtl' && !!ficha && ficha.dir === 'rtl' : !panel.dir && !!ficha && !ficha.dir, panel.dir + '/' + (ficha && ficha.dir));
    // A las 04:20 la hora de recargar ya pasó: recargó en el mismo tic, y el
    // aviso sale en la página nueva con lo que trae Kolex.
    check(L + ': recarga', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    const m2 = await recargada(m, { lang: 'en', i18nextLng: L });
    m2.sitio(urlMis(1), diaNuevoEs(1)); await tick();
    const aviso = m2.estado.alerts[0] || '';
    check(L + ': el aviso salta y lo cita', m2.estado.alerts.length === 1 && aviso.indexOf('Inicio de sesión diario') >= 0, aviso);
    check(L + ': el aviso, sin marcadores sueltos', !/\{[a-zA-Z]+\}/.test(aviso), aviso);
    m2.win.close();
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
  {
    // Lo visto el 2026-12-17: en la ruleta, con Counter-Strike activa, pulsar su
    // botón no hace nada y te quedabas en /wheel. Ahora va a la portada.
    const activa = (id) => (win, e) => e.cli.poner(['activeCategory'], id);
    const m = mount({ app: true, url: 'https://kolex.gg/wheel', antes: activa(1) }); await tick();
    m.fila('Counter-Strike').nodo.click(); await tick();
    check('en la ruleta, la fila de la categoría activa lleva a la portada', m.estado.clicks.join() === 'inicio', m.estado.clicks.join());
    m.fila('Kings League').nodo.click(); await tick();
    check('la de otra categoría pulsa su botón, como antes', m.estado.clicks.join() === 'inicio,Kings League', m.estado.clicks.join());
    m.win.close();
    const m2 = mount({ app: true, url: 'https://kolex.gg/market', antes: activa(1) }); await tick();
    m2.fila('Counter-Strike').nodo.click(); await tick();
    check('en el mercado, también a la portada', m2.estado.clicks.join() === 'inicio', m2.estado.clicks.join());
    m2.win.close();
    for (const ruta of ['/', '/quests']) {
      const m3 = mount({ app: true, url: 'https://kolex.gg' + ruta, antes: activa(1) }); await tick();
      m3.fila('Counter-Strike').nodo.click(); await tick();
      check('en ' + ruta + ' ya estás en ella: no se mueve', m3.estado.clicks.length === 0 && m3.estado.navegaciones.length === 0, m3.estado.clicks.join());
      m3.win.close();
    }
    const m4 = mount({ url: 'https://kolex.gg/wheel' }); await tick();
    m4.fila('Counter-Strike').nodo.click(); await tick();
    check('sin la memoria de la app, pulsa el botón como siempre', m4.estado.clicks.join() === 'Counter-Strike', m4.estado.clicks.join());
    m4.win.close();
  }
  {
    // Lo visto el 2026-12-17: con otra categoría activa no hay enlace a la
    // ruleta, y cargar /wheel devuelve a la portada de esa otra.
    const m = mount({ sinRuleta: true }); await tick();
    m.fila('Tirada gratis').nodo.click(); await tick(200);
    check('sin el enlace, primero Counter-Strike y luego la ruleta', m.estado.clicks.join() === 'Counter-Strike,wheel', m.estado.clicks.join());
    check('sin cargar ninguna página', m.estado.navegaciones.length === 0, m.estado.navegaciones);
    m.win.close();
  }
  {
    const m = mount({ sinRuleta: true, ruletaNunca: true }); await tick();
    m.fila('Tirada gratis').nodo.click(); await tick(100);
    check('mientras espera el enlace, no navega', m.estado.navegaciones.length === 0 && m.estado.clicks.join() === 'Counter-Strike', m.estado.clicks.join());
    m.reloj.t += 6000; await tick(300);
    check('si el enlace no aparece en 5 s, carga /wheel como antes', m.estado.navegaciones.length === 1 && m.win.sessionStorage.getItem('kolex-checklist-a-la-ruleta') === null, m.estado.navegaciones);
    m.win.close();
  }
  {
    const m = mount({ sinBarra: true }); await tick();
    m.fila('Tirada gratis').nodo.click(); await tick();
    check('sin barra lateral, carga la colección de Counter-Strike', m.estado.navegaciones.length === 1 && m.estado.clicks.length === 0, m.estado.navegaciones);
    check('y deja la marca para seguir a la ruleta', m.win.sessionStorage.getItem('kolex-checklist-a-la-ruleta') === String(m.reloj.t), m.win.sessionStorage.getItem('kolex-checklist-a-la-ruleta'));
    m.win.close();
  }
  {
    // La página que se carga con la marca: la colección de Counter-Strike.
    const marca = (dt) => (win) => win.sessionStorage.setItem('kolex-checklist-a-la-ruleta', String(T0 - dt));
    const m = mount({ url: 'https://kolex.gg/collection/cs/home', antes: marca(4000) }); await tick(200);
    check('con la marca, al cargar sigue a la ruleta', m.estado.clicks.join() === 'wheel', m.estado.clicks.join());
    check('y la borra', m.win.sessionStorage.getItem('kolex-checklist-a-la-ruleta') === null);
    m.win.close();
    const m2 = mount({ url: 'https://kolex.gg/collection/cs/home', antes: marca(60000) }); await tick(200);
    check('una marca de hace un minuto no se sigue', m2.estado.clicks.length === 0, m2.estado.clicks.join());
    check('pero se borra igual', m2.win.sessionStorage.getItem('kolex-checklist-a-la-ruleta') === null);
    m2.win.close();
    const m3 = mount({ url: 'https://kolex.gg/collection/cs/home', sinRuleta: true, antes: marca(2000) }); await tick();
    m3.win.document.querySelector('nav button[aria-label="Counter-Strike"]').click(); m3.estado.clicks.length = 0; await tick(300);
    check('si el enlace tarda en salir, lo espera', m3.estado.clicks.join() === 'wheel', m3.estado.clicks.join());
    m3.win.close();
    const m4 = mount(); await tick(200);
    check('sin marca, al cargar no va a ninguna parte', m4.estado.clicks.length === 0 && m4.estado.navegaciones.length === 0, m4.estado.clicks.join());
    m4.win.close();
  }

  console.log('La esquina del panel');
  {
    const m = mount(); await tick();
    const panel = m.$('#kolex-checklist-panel');
    check('sin esquina guardada, abajo a la derecha', panel.classList.contains('kx-w--br') && !panel.classList.contains('kx-w--tr'), panel.className);
    const mover = Array.from(m.win.document.querySelectorAll('#kolex-checklist-panel .kx-w__btn')).find((b) => b.textContent === '⤡');
    mover.click();
    check('⤡ la pasa a abajo a la izquierda', panel.classList.contains('kx-w--bl') && m.win.localStorage.getItem('kolex-checklist-pos') === 'bl', panel.className);
    m.win.close();
    const m2 = mount({ antes: (win) => win.localStorage.setItem('kolex-checklist-pos', 'tr') }); await tick();
    check('quien la eligió arriba a la derecha la conserva', m2.$('#kolex-checklist-panel').classList.contains('kx-w--tr'), m2.$('#kolex-checklist-panel').className);
    m2.win.close();
    const m3 = mount({ antes: (win) => win.localStorage.setItem('kolex-checklist-pos', 'centro') }); await tick();
    check('un valor que no es esquina cae a la de fábrica', m3.$('#kolex-checklist-panel').classList.contains('kx-w--br'), m3.$('#kolex-checklist-panel').className);
    m3.win.close();
    // Debajo de los menús y modales de Kolex (cabecera 50, cajones y Settings
    // 60, buscador 130) y encima de la página (0).
    const m4 = mount(); await tick();
    const z = m4.win.getComputedStyle(m4.$('#kolex-checklist-panel')).zIndex;
    check('el panel va en la capa 49, bajo la cabecera de Kolex y sus menús', z === '49', z);
    m4.win.close();
  }

  console.log('La ficha');
  {
    const m = mount(); await tick();
    m.$('.kx-w__btn--info').click(); await tick(200);
    const modal = m.$('#kolex-checklist-modal');
    check('el ℹ️ abre la ficha', !!modal);
    check('con cinco datos en la cabecera', modal && modal.querySelectorAll('.kx-modal__k').length === 5);
    check('con la hora del reinicio en «Cómo funciona»', modal && /las 10:00 p\.m\. en tu hora/.test(n(modal.textContent)));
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
    // La recarga del reinicio: un solo location.reload(), dentro de
    // recargarPagina(), que solo llama intentarRecarga().
    check('una sola recarga de página en el código, la del reinicio', (codigo.match(/location\.reload\(/g) || []).length === 1
      && (codigo.match(/\brecargarPagina\(/g) || []).length === 2 && /function recargarPagina\(\) \{ location\.reload\(\); \}/.test(codigo),
      (codigo.match(/location\.reload\(/g) || []).length + '/' + (codigo.match(/\brecargarPagina\(/g) || []).length);
  }

  console.log('Control negativo: la recarga sin mirar si trajo el día anterior');
  {
    const ancla = 'if (deAyer && r.n < RECARGA_MAX && alertsOn()) {';
    check('el ancla del control existe en la fuente', FUENTE.indexOf(ancla) >= 0);
    const copia = FUENTE.replace(ancla, 'if (false) {');
    check('la copia de verdad cambió', copia !== FUENTE);
    const m = mount({ fuente: copia }); await tick();
    m.sitio(urlMis(73), KL);
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    const m2 = await recargada(m, { fuente: copia });
    m2.sitio(urlMis(73), KL); await tick();
    m2.reloj.t += 60000; m2.tic(); await tick();
    check('así, con Kolex aún en el día anterior, avisa y NO vuelve a recargar', m2.estado.alerts.length === 1 && m2.estado.navegaciones.length === 0, m2.estado.alerts.length + '/' + m2.estado.navegaciones.length);
    m2.win.close();
  }

  console.log('Control negativo: la recarga sin esperar a que haya calma');
  {
    const ancla = 'if (!r || !hayCalma()) return;';
    check('el ancla del control existe en la fuente', FUENTE.indexOf(ancla) >= 0);
    const copia = FUENTE.replace(ancla, 'if (!r) return;');
    check('la copia de verdad cambió', copia !== FUENTE);
    const m = mount({ fuente: copia }); await tick();
    m.reloj.t = utc17(3, 59, 50);
    m.win.dispatchEvent(new m.win.Event('pointerdown'));
    m.reloj.t = utc17(4, 0, 1); m.tic(); await tick();
    check('así, con un clic hace 11 s, SÍ recarga', m.estado.navegaciones.length === 1, m.estado.navegaciones.length);
    m.win.close();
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

// Un error suelto deja ventanas de jsdom abiertas, con sus temporizadores, y
// el proceso no acabaría nunca: se sale a la fuerza.
main().catch((e) => { console.error(e); console.log('FALLOS'); process.exit(1); });
