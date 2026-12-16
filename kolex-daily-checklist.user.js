// ==UserScript==
// @name         Kolex Daily Checklist
// @namespace    http://tampermonkey.net/
// @version      1.0.0
// @description  Daily checklist for Kolex. Every category with quests pays a Daily Login you must claim by hand, and missing a day also costs its weekly and monthly login streaks. This panel shows, on any Kolex page, which ones you still owe today, when the free spin is back and how long until the reset, and warns you when the new day starts. It only reads: it never claims or spins. More under «Learn more» in the panel and on GitHub.
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAHAElEQVRoge1ZbUybVRR+2rWlrIxeXui2CmMMHIwMmIgTdH6GISbGqdPNgVOcRvzh/PpTJn4k+kNjpjHDf84YMYtj/nCJi1vmNJkmWybMD0Rlgow50JG1Xd/S0pa2b48/Cq8t9337ASgu2ZM09J577j3n4d5z7rm3GsYEwmUM7UI7MFdcIbDQuEJgoaFLR1kPDR4SLaiFCZnzzN2PCE5iAl3MjhBST4xpedEg5uA2LJl35wEgE1rUYwkaxJy0xqXlybVYnNbks0G6NhS3UGXQhDW+TOihAQBEQOhiDmTF8D2FCXyb6Z2Dq/+g1p+FOpgAQLaxTcyDdsp+CIRfTD78qvclJ1DvZXg4nMspdsER1x7SBvBDxvwQyJvUoS5iipPdCXNc+64JMz4wOPDNYnecnNtCm8JsXpz6N9AYNHMybgXMWCR/P48gXJBmbbCqqhKhUBj9/f1pj+2FHwCQBx3yoQcA+W8sEqbRg5muWW0Tk2kxrFYr2ttfQDAYxKuvvoaxsTFMTPB7WA3vsL8AANWTWXjWv0xVjyMgATFrEI9givlZEAQcOvQZli9fDgBYv3497rijMSUCiWwo9XEx0GlwcEpyX5YjpQ01MjKKF9tfkts2WxtGRkaTjpOmbKjhfaOdk3Er8M1iN1YHjbgZWZzykM6PLq0TD0X4LDUTuXm5eO655wEAWm1qx02X1okhnV+x7xjG0W30cHLFGPiIXUSBaFCeKFtEiWhM6szeve8n1YnFKUzgWLao2Pc7JnGAKa+MRu1GlhvRw0ha/LlokuvLIC0KpAzV/1a6KAln4rwuoFgD5UsZ8GgljGvCimM5AlWVlQCAc3+cw/h4dMksFgusUwHZf6YfoVB0sqqqSpSWlkb1z/2B77//DpEIcXP9NvAbJieDyM5egqKVRYqO/NTXJ+tP+CYwNHSWm8cluvhYYkyg2M80mpqaiTGBbrzxJvJ4PERE1NPTQ4WFK+nqq1fT4cOHaSZOnDhBFRVVxJhAq1eXyvJbbr6VGBOoqamZG0NENDAwSIwJ1NnZSURE4XCYNmy4iRgTaMeOx2W9bduaaaa/CQls2bKVAoEAEREdP/41FRSsIKv1Kuru7pH1RFEkp9MZ50xR0aqkBAYGBuXP8eNfE2MCFRQU0pkzZ4iI6Pz5Edp09z0kSREiItqzp4NzPiGBAwc+oVAoRERERw4foaus+cSYQK1PPCnr7Nz5DOXlWYgxgR58sIkkSSIiIputLSkBJWcYE6i6uoZE0R23Qn19fZSfX6Cor5rftm7dAp1Oh97eXjy64zH4/NGAvab6GgDAqVPfYt++fQiHoyfD0aNH8eWXXwEAqqur1aaV4XI54XI5sX//x3Hy4eFh2Gw2ue12u/HIIy2qh2DSBL1u3Tq0tLQkdSgWGs3cLjzFxcXyd7PZjIqKClVdVUvvvbcXL7/8CgDgzTffQGtrKwDgxx9+BADU1dVi+/bt0OmihUdjYyM2bqwHAPT29iZ1MicnFzk5uWhqao6TNzQ0oK0tugIORzT3d3TsQVHRSuWJkmWh3bt3yzKbbRcXxKOjozQ4OJgwiAcGBumpp3ZSTc115PP5VIO4rKycLl68SERE3d09tGZNOdnt9in9AVqxYmV6WYgxgQQhlz78sDOORLpplIjI7w9Qbe0NcWkxluCyZVbq7u4mIiKn00llZeXEmECbN98v6+3f38URSOkgyzAYUFZWBgDweD0YHj4X1U3xIJvGhbEx2O12Tg4AZ4eHUbxqFQDgksuF0dF/Dqzy8nLoddGq56e+vrhxqqUEi+hgokWKpYQeGhSGjf9ZKeHWhuHVKNfBikGshwbPjluxNMzfgADgcXEZin0Zc3A5HsW+DDwqLlXsWxrW42n3cuimLvgzoUigWbRgFZSr0XoPk18QkmHjxnrU1Fybku4GZKHeo3wfL4MRD4jKJTxXTt/iM+N2LFFULglnollKfhewWCyorb0eu3a1gYjw+utv4PTp72C38xeSWDRLuTgbDmBYF+D67oQZvwcmcXrGnYBbgZZgnqqBFm+e6nUzFkSEtjYb1q5di4qKCrS3vwCi5NfRRQB2eC2q/a0Bvo8jkMhBg8o+nAmHw4GOPe/K7bfeels+lJIhkQ2lvoSvEvf5c3CrPxsREDrYhZQcmIYkSbj33s3QaACDQTmeEuEZ0QotNBCSrDlHwIuI/LxXCAMK0zYdxacHD85yZBRKb6RjCHEybgsdhZtT+r/gmG6ck3ErcIhdwoVACKWBxBf3kogRjkn+5WI2KInwtr5AvLP9mX7FRzbFGDht9HDpCohur2nUwYQ6f2rnQTqYtvExS5xyp5FW4f4r5qd0SISf07SRFoHPzS6chHcOz73qkACchBefs0tpjVMt5i4XXPa/Ul4hsNC4QmCh8Te1W0SVWcvFGAAAAABJRU5ErkJggg==
// @match        https://kolex.gg/*
// @author       g31w0fw0rld
// @license      MIT
// @downloadURL  https://github.com/g31w0fw0rld/kolex-daily-checklist/raw/main/kolex-daily-checklist.user.js
// @updateURL    https://github.com/g31w0fw0rld/kolex-daily-checklist/raw/main/kolex-daily-checklist.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const SCRIPT_VERSION = '1.0.0';

    // ------------------------------------------------------------------
    // Qué es esto, y qué NO es
    // ------------------------------------------------------------------
    // Un panel que solo lee. Los términos de Kolex (secciones 3 y 8, versión
    // del 2025-08-18) prohíben usar el sitio «a través de un bot, script o de
    // otro modo» automatizado y castigan el «cultivo» de recompensas con
    // perderlas todas y la suspensión de la cuenta. Así que aquí no se reclama,
    // no se gira la ruleta y no se pide nada al servidor por cuenta propia: el
    // script lee lo que la aplicación ya tiene en memoria y las respuestas que
    // descarga para pintarse, y con eso dice qué falta. Pulsar una fila del
    // panel solo te lleva a la categoría o a la ruleta; el «Claim Reward» lo
    // pulsa la persona. El ↻ le pide a la propia aplicación que repita sus
    // consultas, y solo cuando lo pulsas: no hay ningún temporizador que lo haga.
    //
    // Corre en `document-start` para escuchar también las respuestas: es la
    // segunda vía, por si la memoria de la aplicación no se encuentra.

    // ------------------------------------------------------------------
    // Idioma
    // ------------------------------------------------------------------
    // Español o inglés, por navigator.languages. No por el `lang` del
    // documento: refleja la interfaz del sitio (que va en inglés aunque la
    // cuenta esté en es-MX), no la preferencia de quien lo usa.
    function detectLang() {
        const langs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || 'en'];
        return langs.some((l) => /^es\b/i.test(String(l))) ? 'es' : 'en';
    }

    const LANG = detectLang();
    const LOCALE = LANG === 'es' ? 'es-MX' : 'en-US';

    const I18N = {
        es: {
            title: 'Kolex · hoy',
            summary: 'Daily Login {v}/{c}',
            resetAt: 'Reinicio a las {h} · en {r}',
            pending: 'Pendiente',
            claim: 'Reclámalo',
            spin: 'Tirada gratis',
            spinReady: '¡Lista!',
            spinIn: 'en {r}',
            noCats: 'Aún no he visto ninguna categoría con Daily Login. Entra en una categoría con misiones y el panel la apunta.',
            bandOne: 'Día nuevo en Kolex: te falta el Daily Login en 1 categoría.',
            bandMany: 'Día nuevo en Kolex: te falta el Daily Login en {n} categorías.',
            bandClose: 'Pulsa para darlo por visto.',
            dialog: 'Kolex: empezó el día nuevo ({h}). Te falta reclamar el Daily Login en: {lista}.',
            alertOn: 'Avisarme al reinicio ({h})',
            move: 'Mover el panel a otra esquina',
            info: 'Saber más',
            fold: 'Plegar o desplegar el panel',
            refresh: 'Volver a leer: le pide a Kolex que recargue tus misiones y la ruleta. En la portada o en Quests, además abre una tras otra las categorías que la app no tiene en memoria y te deja en la que estabas.',
            refreshDone: 'Leído ahora.',
            refreshMissing: 'Sin leer: {lista}. Ábrelas, o pulsa ↻ en la portada o en Quests.',
            refreshNoApp: 'No encuentro la memoria de la app de Kolex en esta página. Abre una categoría y el panel la lee al entrar.',
            tipSummary: 'Daily Login cobrados hoy, de las categorías que lo tienen. El día de Kolex va de 00:00 a 00:00 UTC: las {h} en tu hora.',
            tipAlert: 'A la hora del reinicio, si tienes Kolex abierto en alguna pestaña, el panel te avisa con un diálogo, una marca en el título de la pestaña y una banda aquí. Si la pestaña está en segundo plano, el diálogo espera a que vuelvas. Con varias pestañas abiertas, el diálogo sale una sola vez.',
            tipDone: 'Cobrado hoy a las {h}: {p}.',
            tipClaim: 'Listo para cobrar: {p}. Pulsa la fila para ir a la categoría; ahí el sitio te ofrece «Claim Reward».',
            tipTodo: 'Sin cobrar desde el último reinicio ({h}). Pulsa la fila para ir a la categoría: al entrar, el sitio te ofrece «Claim Reward».',
            tipTodoPrize: 'Sin cobrar desde el último reinicio ({h}): {p}. Pulsa la fila para ir a la categoría: al entrar, el sitio te ofrece «Claim Reward».',
            tipWeek: 'Racha semanal: {v}/{c} días → {p}.',
            tipWeekLost: 'Racha semanal: {v}/{c} días. Esta semana ya no llega a {c}.',
            tipMonth: 'Racha mensual: {v}/{c} días → {p}.',
            tipMonthLost: 'Racha mensual: {v}/{c} días. Este mes ya no llega a {c}.',
            tipSpinReady: 'Tienes una tirada gratis en la ruleta. Pulsa la fila para ir a ella.',
            tipSpinIn: 'La próxima tirada gratis llega a las {h} (vuelve 30 minutos después de la anterior).',
            tipSpinUnknown: 'El panel aún no sabe cuándo te toca: lo sabe en cuanto Kolex carga la ruleta, que es de la categoría Counter-Strike. Pulsa la fila para ir a ella.',
            tipExtra: 'Misión {periodo} completada y sin cobrar: {p}. Cóbrala en Quests de {cat} o en el aviso «Quest complete» del sitio. Pulsa la fila para ir a la categoría.',
            daily: 'diaria', weekly: 'semanal', monthly: 'mensual', achievements: 'de logros',
            pack1: '1 sobre', packN: '{n} sobres', card1: '1 carta', cardN: '{n} cartas',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nombre:', infoVersion: 'Versión:', infoAuthor: 'Autor:', infoGitHub: 'GitHub:',
            infoDescription: 'Descripción',
            infoDescriptionText: 'Kolex paga un Daily Login en cada categoría que tiene misiones —al escribir esto, Counter-Strike, Kings League y Esports World Cup—, cada una en su moneda, y hay que reclamarlo a mano entrando en ella. Además, cada día cobrado suma para la racha semanal y la mensual de esa categoría, que son las misiones que más pagan: saltarte un día puede dejarte sin ellas. Este panel te dice, en cualquier página de Kolex, cuáles te faltan hoy, cuándo vuelve la tirada gratis de la ruleta y cuánto queda para el reinicio, y te avisa cuando empieza el día nuevo.',
            infoHow: 'Cómo funciona',
            mDia: 'El día de Kolex empieza a las 00:00 UTC —las {h} en tu hora— en todas las categorías. A esa hora las misiones diarias vuelven a cero y el Daily Login se puede cobrar otra vez.',
            mLectura: 'El panel no pide nada por su cuenta: lee lo que la propia app de Kolex ya tiene en memoria para pintar sus páginas, y se entera en el acto de lo que cambia —un cobro, un giro de la ruleta, una misión que se completa—. Al abrir Kolex, la app solo carga la categoría en la que estás; de las demás, el panel se queda con lo último que leyó, y tras el reinicio las da por «Pendiente» hasta que las abres o pulsas ↻.',
            mRefresco: 'El botón ↻ le pide a la app que vuelva a pedir tus misiones y la ruleta, como haría al volver a entrar. Si alguna categoría no está en su memoria y estás en la portada o en Quests, la abre con su botón de la barra lateral, una tras otra, y al acabar te devuelve a la que tenías: verás el sitio cambiar de categoría un momento. En otras páginas no lo hace, porque cambiar de categoría puede sacarte de donde estás, y te dice cuáles quedaron sin leer. Solo funciona cuando lo pulsas: nada lo repite solo.',
            mCobro: 'Nunca reclama ni gira por ti. Pulsar una fila solo te lleva a la categoría o a la ruleta; el «Claim Reward» lo pulsas tú. Los términos de Kolex prohíben usar bots o scripts en el sitio y «cultivar» recompensas, y este panel se queda del lado de avisar.',
            mRacha: 'Al pasar el ratón por una categoría ves cómo va su racha: los días cobrados esta semana y este mes, el premio de cada racha y si todavía puedes completarla.',
            mRuleta: 'La tirada gratis de la ruleta vuelve 30 minutos después de la anterior. El panel lo sabe en cuanto lo sabe la app: al cargar la ruleta, que es de la categoría Counter-Strike, y justo después de cada giro.',
            mAviso: 'El aviso necesita una pestaña de Kolex abierta: un script del navegador no puede despertar a una página cerrada. Si la pestaña está en segundo plano, ves la marca en su título y el diálogo sale al volver.',
            infoPrivacy: 'Privacidad',
            infoPrivacyText: 'Tus ajustes —esquina del panel, el aviso— y lo último leído de cada categoría se guardan solo en tu navegador. El script no hace peticiones propias ni toca tu sesión: lee lo que Kolex ya descarga, y el ↻ solo le pide a la propia app que repita sus consultas. No hay terceros y no se envía nada al autor del script.',
            accept: 'Aceptar',
        },
        en: {
            title: 'Kolex · today',
            summary: 'Daily Login {v}/{c}',
            resetAt: 'Reset at {h} · in {r}',
            pending: 'Pending',
            claim: 'Claim it',
            spin: 'Free spin',
            spinReady: 'Ready!',
            spinIn: 'in {r}',
            noCats: 'No category with a Daily Login seen yet. Open a category with quests and the panel will note it.',
            bandOne: 'New day on Kolex: 1 category still owes you its Daily Login.',
            bandMany: 'New day on Kolex: {n} categories still owe you their Daily Login.',
            bandClose: 'Click to mark it as seen.',
            dialog: 'Kolex: the new day has started ({h}). Daily Login still to claim in: {lista}.',
            alertOn: 'Warn me at the reset ({h})',
            move: 'Move the panel to another corner',
            info: 'Learn more',
            fold: 'Fold or unfold the panel',
            refresh: 'Read again: asks Kolex to reload your quests and the wheel. On the home page or in Quests, it also opens, one after another, the categories the app does not have in memory, and leaves you in the one you were in.',
            refreshDone: 'Read just now.',
            refreshMissing: 'Not read: {lista}. Open them, or press ↻ on the home page or in Quests.',
            refreshNoApp: 'I cannot find the Kolex app’s memory on this page. Open a category and the panel reads it when you get there.',
            tipSummary: 'Daily Logins claimed today, out of the categories that have one. The Kolex day runs from 00:00 to 00:00 UTC: {h} your time.',
            tipAlert: 'At the reset, if Kolex is open in any tab, the panel warns you with a dialog, a mark on the tab title and a band here. If the tab is in the background, the dialog waits until you come back. With several tabs open, the dialog shows only once.',
            tipDone: 'Claimed today at {h}: {p}.',
            tipClaim: 'Ready to claim: {p}. Click the row to go to the category; the site offers you «Claim Reward» there.',
            tipTodo: 'Not claimed since the last reset ({h}). Click the row to go to the category: when you open it, the site offers you «Claim Reward».',
            tipTodoPrize: 'Not claimed since the last reset ({h}): {p}. Click the row to go to the category: when you open it, the site offers you «Claim Reward».',
            tipWeek: 'Weekly streak: {v}/{c} days → {p}.',
            tipWeekLost: 'Weekly streak: {v}/{c} days. It can no longer reach {c} this week.',
            tipMonth: 'Monthly streak: {v}/{c} days → {p}.',
            tipMonthLost: 'Monthly streak: {v}/{c} days. It can no longer reach {c} this month.',
            tipSpinReady: 'You have a free spin on the wheel. Click the row to go to it.',
            tipSpinIn: 'The next free spin arrives at {h} (it comes back 30 minutes after the previous one).',
            tipSpinUnknown: 'The panel does not know yet when it is your turn: it finds out as soon as Kolex loads the wheel, which belongs to the Counter-Strike category. Click the row to go to it.',
            tipExtra: 'Finished {periodo} quest, not claimed yet: {p}. Claim it in the Quests of {cat} or on the site’s «Quest complete» popup. Click the row to go to the category.',
            daily: 'daily', weekly: 'weekly', monthly: 'monthly', achievements: 'achievement',
            pack1: '1 pack', packN: '{n} packs', card1: '1 card', cardN: '{n} cards',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Name:', infoVersion: 'Version:', infoAuthor: 'Author:', infoGitHub: 'GitHub:',
            infoDescription: 'Description',
            infoDescriptionText: 'Kolex pays a Daily Login in every category that has quests —at the time of writing, Counter-Strike, Kings League and Esports World Cup—, each in its own currency, and you have to claim it by hand by opening that category. On top of that, every day you claim counts towards that category’s weekly and monthly streak, which are the best-paying quests: missing one day can cost you both. This panel tells you, on any Kolex page, which ones you still owe today, when the wheel’s free spin is back and how long until the reset, and warns you when the new day starts.',
            infoHow: 'How it works',
            mDia: 'The Kolex day starts at 00:00 UTC —{h} your time— in every category. At that time the daily quests go back to zero and the Daily Login can be claimed again.',
            mLectura: 'The panel asks for nothing on its own: it reads what the Kolex app already keeps in memory to draw its pages, and it learns right away about anything that changes —a claim, a wheel spin, a quest being completed—. When you open Kolex, the app only loads the category you are in; for the others, the panel keeps the last thing it read, and after the reset it marks them «Pending» until you open them or press ↻.',
            mRefresco: 'The ↻ button asks the app to request your quests and the wheel again, as it would if you came back in. If a category is not in its memory and you are on the home page or in Quests, it opens it with its sidebar button, one after another, and when done it takes you back to the one you had: you will see the site switch category for a moment. On other pages it does not, because switching category can take you away from where you are, and it tells you which ones were left unread. It only runs when you press it: nothing repeats it on its own.',
            mCobro: 'It never claims or spins for you. Clicking a row only takes you to the category or to the wheel; you press «Claim Reward» yourself. Kolex’s terms forbid using bots or scripts on the site and «farming» rewards, and this panel stays on the side of warning you.',
            mRacha: 'Hovering a category shows how its streak is going: the days claimed this week and this month, what each streak pays and whether you can still complete it.',
            mRuleta: 'The wheel’s free spin comes back 30 minutes after the previous one. The panel knows as soon as the app does: when the wheel loads, which belongs to the Counter-Strike category, and right after every spin.',
            mAviso: 'The warning needs a Kolex tab open: a browser script cannot wake up a closed page. If the tab is in the background, you see the mark on its title and the dialog shows when you come back.',
            infoPrivacy: 'Privacy',
            infoPrivacyText: 'Your settings —panel corner, the warning— and the last thing read from each category stay in your browser only. The script makes no requests of its own and does not touch your session: it reads what Kolex already downloads, and ↻ only asks the app itself to repeat its queries. No third parties, and nothing is sent to the script author.',
            accept: 'OK',
        },
    };

    function t(key, vars) {
        let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
        if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(String(vars[k])); });
        return s;
    }

    const nf = new Intl.NumberFormat(LOCALE);

    // ------------------------------------------------------------------
    // Almacén
    // ------------------------------------------------------------------
    // localStorage de kolex.gg, como los demás scripts con `@grant none`. Lo
    // comparten todas las pestañas: lo que lee una lo pinta la otra (ver el
    // listener de `storage` en boot).
    const STATE_KEY = 'kolex-checklist-estado';
    const POS_KEY = 'kolex-checklist-pos';
    const FOLD_KEY = 'kolex-checklist-plegado';
    const ALERT_KEY = 'kolex-checklist-aviso';      // '0' = apagado; sin valor = encendido
    const DAWN_KEY = 'kolex-checklist-amanecer';    // día (UTC) cuyo aviso ya saltó
    const SEEN_KEY = 'kolex-checklist-visto';       // día cuya banda ya se dio por vista
    const STATE_V = 1;

    function recall(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function store(key, value) {
        try {
            if (value === null || value === undefined) localStorage.removeItem(key);
            else localStorage.setItem(key, value);
        } catch (e) { /* sin almacén */ }
    }

    // Las categorías que tenían Daily Login el 2026-12-16, leídas de la API de
    // misiones una por una: de las once del selector solo estas tres traen
    // misiones; las otras ocho devuelven las cuatro listas vacías. Sirven para
    // que el panel no arranque en blanco la primera vez. Lo que se lea después
    // manda: si una deja de traer misiones se quita, y una nueva entra en
    // cuanto la abres. El slug de Esports World Cup no se vio.
    const SEMILLA = {
        1: { nombre: 'Counter-Strike', slug: 'cs', orden: 0 },
        73: { nombre: 'Kings League', slug: 'kingsleague', orden: 1 },
        205: { nombre: 'Esports World Cup', slug: null, orden: 2 },
    };

    function estadoVacio() {
        return { v: STATE_V, cats: {}, misiones: {}, giro: null };
    }

    function estado() {
        try {
            const s = JSON.parse(recall(STATE_KEY) || 'null');
            if (s && s.v === STATE_V && s.cats && s.misiones) return s;
        } catch (e) { /* estado roto: se empieza de cero */ }
        return estadoVacio();
    }

    function guardar(s) { store(STATE_KEY, JSON.stringify(s)); }

    // ------------------------------------------------------------------
    // El reloj del día
    // ------------------------------------------------------------------
    // Kolex corta a las 00:00 UTC: la API lo dice en `dailyEndAt`
    // («2026-12-16T23:59:59.999Z») y la cuenta atrás de Quests → Daily llega a
    // cero en ese mismo segundo. Se calcula con la medianoche UTC y, si alguna
    // lectura de hoy trae otro corte, manda el del sitio: así un cambio de
    // horario de Kolex no deja el panel mintiendo.
    const DAY_MS = 86400000;
    const MIN_MS = 60000;

    function medianocheUTC(ms) { return Math.floor(ms / DAY_MS) * DAY_MS; }

    function ventana(now, s) {
        let fin = medianocheUTC(now) + DAY_MS;
        const misiones = (s || estado()).misiones;
        Object.keys(misiones).forEach((id) => {
            const f = misiones[id] && misiones[id].finDia;
            if (f && f + 1 > now && f + 1 <= now + DAY_MS) fin = f + 1;
        });
        return { inicio: fin - DAY_MS, fin };
    }

    function sello(ms) { return new Date(ms).toISOString().slice(0, 10); }

    // La hora como la diga el idioma: en es-MX y en-US es de 12 horas («6:00
    // p.m.», «6:00 PM»), que es como se dice el reinicio en México. Sin el cero
    // delante: «06:00 p.m.» no lo escribe nadie.
    function hora(ms) {
        return new Date(ms).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
    }

    function duracion(ms) {
        const min = Math.max(0, Math.ceil(ms / MIN_MS));
        if (min < 60) return min + ' min';
        const h = Math.floor(min / 60);
        const m = min % 60;
        return m ? h + ' h ' + m + ' min' : h + ' h';
    }

    // ------------------------------------------------------------------
    // Lo que se lee de las respuestas del sitio
    // ------------------------------------------------------------------
    // Tres respuestas, vistas el 2026-12-16 en la cuenta del autor:
    //
    //   GET /api/v1/achievements/{usuario}/user?categoryIds=N
    //       { data: { dailyEndAt, weeklyEndAt, daily:[], weekly:[], monthly:[],
    //                 achievements:[] } }
    //       Cada misión: { id, categoryId, title, subGroup, completed,
    //       progress: { min, max, claimAvailable, rewards } }. `min` es el
    //       progreso (3 de 7 = min 3, max 7), `completed` la hora del cobro y
    //       `rewards` el premio por moneda (silvercoins, coronas…).
    //       El Daily Login es la diaria de `subGroup` «misc» y título «Daily
    //       Login»; la semanal y la mensual del mismo título son sus rachas.
    //   GET /api/v1/categories/extended   → [{ id, name, slug, … }]
    //   GET /api/v1/spinner/user          → { data: { lastSpin, nextSpin, totalLeft } }
    //
    // La aplicación pide las misiones de la categoría en la que estás al
    // cargar y otra vez al cambiar de categoría. No hay que provocarlo.
    const API_RE = /^https:\/\/api\.kolex\.gg\/api\/v1\//;

    function premio(rewards) {
        const r = rewards || {};
        const partes = [];
        Object.keys(r).forEach((k) => {
            if (typeof r[k] === 'number' && r[k] > 0) partes.push({ m: k, n: r[k] });
        });
        const packs = Array.isArray(r.pack_templates) ? r.pack_templates.length : 0;
        const cards = Array.isArray(r.card_templates) ? r.card_templates.length : 0;
        if (packs) partes.push({ m: 'packs', n: packs });
        if (cards) partes.push({ m: 'cards', n: cards });
        return partes;
    }

    const MONEDAS = { silvercoins: 'Silver', coronas: 'Coronas', craftingcoins: 'Crafting', coins: 'Coins' };

    function textoPremio(partes) {
        if (!partes || !partes.length) return '';
        return partes.map((p) => {
            if (p.m === 'packs') return p.n === 1 ? t('pack1') : t('packN', { n: p.n });
            if (p.m === 'cards') return p.n === 1 ? t('card1') : t('cardN', { n: p.n });
            return nf.format(p.n) + ' ' + (MONEDAS[p.m] || p.m);
        }).join(' + ');
    }

    function esLogin(q) {
        return !!q && /daily\s*login/i.test(String(q.title || '')) && (!q.subGroup || q.subGroup === 'misc');
    }

    function resumenRacha(q) {
        if (!q || !q.progress) return null;
        return {
            id: q.id,
            v: Number(q.progress.min) || 0,
            de: Number(q.progress.max) || 0,
            premio: premio(q.progress.rewards),
            listo: !!q.progress.claimAvailable,
        };
    }

    function idsDeUrl(url) {
        try {
            return (new URL(url).searchParams.get('categoryIds') || '')
                .split(',').map(Number).filter((n) => n > 0);
        } catch (e) { return []; /* URL rara: solo cuentan los categoryId de las misiones */ }
    }

    // `ids`: las categorías pedidas (una lista sin misiones también es un dato:
    // esa categoría no tiene). `at`: cuándo se descargó. Lo que llega más viejo
    // que lo ya guardado para esa categoría no lo pisa: puede venir de la
    // memoria de la app mientras otra pestaña ya leyó algo más nuevo.
    function leerMisiones(ids, d, at) {
        if (!d || typeof d !== 'object' || !Array.isArray(d.daily)) return false;
        const porCat = {};
        ids.forEach((id) => { porCat[id] = []; });
        ['daily', 'weekly', 'monthly', 'achievements'].forEach((periodo) => {
            (Array.isArray(d[periodo]) ? d[periodo] : []).forEach((q) => {
                const id = Number(q && q.categoryId);
                if (!id) return;
                (porCat[id] = porCat[id] || []).push({ periodo, q });
            });
        });
        const ids2 = Object.keys(porCat);
        if (!ids2.length) return false;

        const s = estado();
        const finDia = Date.parse(d.dailyEndAt) || null;
        const finSemana = Date.parse(d.weeklyEndAt) || null;
        let cambio = false;
        ids2.forEach((id) => {
            const previo = s.misiones[id];
            if (previo && previo.at > at) return;
            cambio = true;
            const lista = porCat[id];
            if (!lista.length) { s.misiones[id] = { at, vacia: true, finDia, finSemana }; return; }
            const de = (p) => lista.filter((x) => x.periodo === p).map((x) => x.q);
            const login = de('daily').find(esLogin) || null;
            const semana = de('weekly').find(esLogin) || null;
            const mes = de('monthly').find(esLogin) || null;
            const porCobrar = lista
                .filter((x) => x.q !== login && x.q.progress && x.q.progress.claimAvailable)
                .map((x) => ({ id: x.q.id, titulo: String(x.q.title || ''), periodo: x.periodo, premio: premio(x.q.progress.rewards) }));
            s.misiones[id] = {
                at,
                vacia: false,
                finDia,
                finSemana,
                login: login ? {
                    id: login.id,
                    premio: premio(login.progress && login.progress.rewards),
                    hecho: Date.parse(login.completed) || null,
                    listo: !!(login.progress && login.progress.claimAvailable),
                } : null,
                semana: resumenRacha(semana),
                mes: resumenRacha(mes),
                porCobrar,
            };
        });
        if (cambio) guardar(s);
        return cambio;
    }

    // El cobro. Leído en el código de la app el 2026-12-16: «Claim Reward» es
    // `POST /achievements/{id}/claim`, su respuesta trae en `data` la misión ya
    // actualizada (la app mira `data.progress.rewards` y `data.packs`) y, al
    // acabar, la app invalida todas las consultas de misiones, así que vuelve a
    // pedir las de la categoría en la que estás y la escucha las lee igual. Esto
    // es la segunda vía: no depender de que esa relectura llegue.
    function leerCobro(url, json, now) {
        const idUrl = Number((url.match(/achievements\/(\d+)\/claim/) || [])[1]) || 0;
        const q = json && json.data && typeof json.data === 'object' ? json.data : null;
        const id = Number(q && q.id) || idUrl;
        if (!id) return false;
        const s = estado();
        const hecho = (q && Date.parse(q.completed)) || now;
        const sigue = !!(q && q.progress && q.progress.claimAvailable);
        let cambio = false;
        Object.keys(s.misiones).forEach((cat) => {
            const m = s.misiones[cat];
            if (!m || m.vacia) return;
            if (m.login && m.login.id === id) {
                m.login.hecho = hecho;
                m.login.listo = sigue;
                cambio = true;
            }
            ['semana', 'mes'].forEach((k) => {
                if (m[k] && m[k].id === id) { m[k].listo = sigue; cambio = true; }
            });
            if (Array.isArray(m.porCobrar) && !sigue) {
                const antes = m.porCobrar.length;
                m.porCobrar = m.porCobrar.filter((x) => x.id !== id);
                if (m.porCobrar.length !== antes) cambio = true;
            }
        });
        if (cambio) guardar(s);
        return cambio;
    }

    function arrayDeCategorias(d) {
        if (Array.isArray(d)) return d;
        if (d && typeof d === 'object') {
            const k = Object.keys(d).find((x) => Array.isArray(d[x]) && d[x].length && d[x][0] && 'id' in d[x][0] && 'name' in d[x][0]);
            if (k) return d[k];
        }
        return null;
    }

    // La API da las categorías por id (Counter-Strike, Streamers, PUBG Mobile…,
    // Kings League, …, Esports World Cup), que no es el orden de la barra
    // lateral. `orden` es el de la API y solo sirve de reserva; el de la barra
    // va en `barra` (ver leerOrdenBarra) y no se pisa aquí.
    function leerCategorias(datos) {
        const arr = arrayDeCategorias(datos && !Array.isArray(datos) && 'data' in datos ? datos.data : datos);
        if (!arr) return false;
        const s = estado();
        const antes = JSON.stringify(s.cats);
        arr.forEach((c, i) => {
            const id = Number(c && c.id);
            if (!id || !c.name) return;
            const previa = s.cats[id];
            s.cats[id] = { nombre: String(c.name), slug: c.slug ? String(c.slug) : null, orden: i };
            if (previa && typeof previa.barra === 'number') s.cats[id].barra = previa.barra;
        });
        if (JSON.stringify(s.cats) === antes) return false;
        guardar(s);
        leerOrdenBarra();
        return true;
    }

    // Los botones de categoría de la barra lateral: su `aria-label` es el
    // nombre de la categoría. El orden de la barra el 2026-12-16: Counter-Strike,
    // Kings League, Esports World Cup, Streamers, DC, CS2 China… Hay otros
    // botones con `aria-label` en la página (más abajo, un carrusel repite
    // «Kings League»); como la barra va primero, cuenta la primera aparición.
    function botonesSitio() {
        return Array.from(document.querySelectorAll('button[aria-label]'))
            .filter((b) => !b.closest('#' + WIDGET_ID) && !b.closest('#' + MODAL_ID));
    }

    function botonCategoria(nombre) {
        return botonesSitio().find((b) => b.getAttribute('aria-label') === nombre) || null;
    }

    function leerOrdenBarra() {
        const s = estado();
        const porNombre = {};
        Object.keys(s.cats).forEach((id) => { porNombre[s.cats[id].nombre] = id; });
        if (!Object.keys(porNombre).length) return false;
        const vistas = {};
        let pos = 0;
        let cambio = false;
        botonesSitio().forEach((b) => {
            const id = porNombre[b.getAttribute('aria-label')];
            if (!id || vistas[id]) return;
            vistas[id] = true;
            if (s.cats[id].barra !== pos) { s.cats[id].barra = pos; cambio = true; }
            pos++;
        });
        if (cambio) guardar(s);
        return cambio;
    }

    // `d` es { lastSpin, nextSpin, totalLeft }. Cualquier respuesta con
    // `nextSpin` sirve, no solo la de spinner/user: al girar, la app recibe la
    // hora nueva en la respuesta del giro y la mete en su memoria.
    function leerGiro(d, at) {
        if (!d || typeof d !== 'object' || !('nextSpin' in d)) return false;
        const s = estado();
        if (s.giro && s.giro.at > at) return false;
        const giro = { at, proximo: Date.parse(d.nextSpin) || null, quedan: Number(d.totalLeft) || 0 };
        const igual = s.giro && s.giro.proximo === giro.proximo && s.giro.quedan === giro.quedan;
        s.giro = giro;
        guardar(s);
        return !igual;
    }

    let _alCambiar = null;   // lo pone boot(): repinta cuando llega algo nuevo

    function alResponder(url, status, texto) {
        try {
            if (!API_RE.test(url) || status < 200 || status >= 300 || !texto) return;
            let json;
            try { json = JSON.parse(texto); } catch (e) { return; }
            const ruta = url.replace(API_RE, '').split('?')[0];
            const now = Date.now();
            let cambio = false;
            if (/^achievements\/\d+\/user$/.test(ruta)) cambio = leerMisiones(idsDeUrl(url), json && json.data, now);
            else if (/^achievements\/\d+\/claim$/.test(ruta)) cambio = leerCobro(url, json, now);
            else if (ruta === 'categories/extended') cambio = leerCategorias(json);
            if (leerGiro(json && json.data, now)) cambio = true;
            if (cambio && _alCambiar) _alCambiar();
        } catch (e) {
            try { console.error('[Kolex Daily Checklist]', e); } catch (e2) { /* sin consola */ }
        }
    }

    // ------------------------------------------------------------------
    // La escucha
    // ------------------------------------------------------------------
    // Kolex pide su API con XMLHttpRequest (axios); fetch se escucha por si
    // cambia. Las dos envolturas solo LEEN la respuesta y siempre devuelven la
    // original: la aplicación recibe exactamente lo mismo que sin el script.
    function escuchar() {
        try {
            const XHR = window.XMLHttpRequest;
            if (XHR && XHR.prototype && !XHR.prototype.__kxEscucha) {
                const open = XHR.prototype.open;
                const send = XHR.prototype.send;
                XHR.prototype.open = function (method, url) {
                    try { this.__kxUrl = String(url); } catch (e) { /* nada */ }
                    return open.apply(this, arguments);
                };
                XHR.prototype.send = function () {
                    try {
                        if (this.__kxUrl && API_RE.test(this.__kxUrl)) {
                            const x = this;
                            x.addEventListener('load', () => {
                                let texto = '';
                                try {
                                    texto = (x.responseType === '' || x.responseType === 'text')
                                        ? x.responseText
                                        : (x.responseType === 'json' ? JSON.stringify(x.response) : '');
                                } catch (e) { texto = ''; }
                                alResponder(x.responseURL || x.__kxUrl, x.status, texto);
                            });
                        }
                    } catch (e) { /* nada */ }
                    return send.apply(this, arguments);
                };
                XHR.prototype.__kxEscucha = true;
            }
        } catch (e) { /* sin XHR */ }
        try {
            const f = window.fetch;
            if (typeof f === 'function' && !f.__kxEscucha) {
                const envuelto = function (input) {
                    const p = f.apply(this, arguments);
                    try {
                        const url = typeof input === 'string' ? input : (input && input.url) || String(input);
                        if (API_RE.test(url)) {
                            p.then((res) => {
                                try { res.clone().text().then((tx) => alResponder(res.url || url, res.status, tx), () => {}); } catch (e) { /* nada */ }
                            }, () => {});
                        }
                    } catch (e) { /* nada */ }
                    return p;
                };
                envuelto.__kxEscucha = true;
                window.fetch = envuelto;
            }
        } catch (e) { /* sin fetch */ }
    }

    escuchar();

    // ------------------------------------------------------------------
    // La memoria de la aplicación
    // ------------------------------------------------------------------
    // La escucha solo ve lo que se descarga después de que el script se
    // instala, y la aplicación no siempre vuelve a descargar: guarda lo que ya
    // pidió en la memoria de TanStack Query (10 min fresco, 15 min antes de
    // borrarlo) y, al girar la ruleta, mete la hora nueva directamente en ella.
    // Así que la vía principal es leer esa memoria y suscribirse a sus cambios.
    // Visto en la cuenta del autor el 2026-12-16:
    //
    //   ["quests","user",{categoryId,userId}] → { dailyEndAt, weeklyEndAt,
    //       daily, weekly, monthly, achievements }: la misma `data` de la API.
    //       Hay entradas sin datos con userId 0 o sin él (antes de iniciar
    //       sesión): esas no cuentan.
    //   ["spinner","userSpins"]               → { lastSpin, nextSpin, totalLeft }
    //   ["categories"]                        → [{ id, name, slug, … }], por id
    //   ["activeCategory"]                    → el id de la categoría abierta
    //
    // El cliente se llega por React: el contenedor de #app lleva una propiedad
    // `__reactContainer$…` con la raíz del árbol, y el proveedor de TanStack
    // Query tiene el cliente en `memoizedProps.client`. Todo es de lectura; la
    // única llamada que hace algo es refetchQueries, y solo desde el ↻.
    let _cliente = null;
    const _vistos = {};          // queryHash → { d, at } de lo ya leído
    let _lecturaPendiente = null;

    function buscarCliente() {
        const raiz = document.getElementById('app');
        if (!raiz) return null;
        const clave = Object.keys(raiz).find((k) => k.indexOf('__reactContainer') === 0);
        if (!clave) return null;
        const pila = [raiz[clave]];
        let n = 0;
        while (pila.length && n < 20000) {
            const f = pila.pop();
            n++;
            const p = f && f.memoizedProps;
            if (p && p.client && typeof p.client.getQueryCache === 'function') return p.client;
            if (f && f.sibling) pila.push(f.sibling);
            if (f && f.child) pila.push(f.child);
        }
        return null;
    }

    function esMisionDeUsuario(q) {
        const k = q && q.queryKey;
        return !!(Array.isArray(k) && k[0] === 'quests' && k[1] === 'user' && k[2]
            && Number(k[2].userId) > 0 && Number(k[2].categoryId) > 0);
    }

    function esConsultaNuestra(k) {
        return Array.isArray(k) && (k[0] === 'quests'
            || (k[0] === 'spinner' && k[1] === 'userSpins')
            || (k[0] === 'categories' && k.length === 1));
    }

    function leerConsulta(q) {
        const st = q && q.state;
        if (!st || st.data === undefined || st.data === null || !st.dataUpdatedAt) return false;
        const visto = _vistos[q.queryHash];
        if (visto && visto.d === st.data && visto.at === st.dataUpdatedAt) return false;
        _vistos[q.queryHash] = { d: st.data, at: st.dataUpdatedAt };
        const k = q.queryKey;
        if (esMisionDeUsuario(q)) return leerMisiones([Number(k[2].categoryId)], st.data, st.dataUpdatedAt);
        if (k[0] === 'spinner' && k[1] === 'userSpins' && k.length === 2) return leerGiro(st.data, st.dataUpdatedAt);
        if (k[0] === 'categories' && k.length === 1) return leerCategorias(st.data);
        return false;
    }

    function leerCache() {
        if (!_cliente) return false;
        let cambio = false;
        try {
            _cliente.getQueryCache().getAll().forEach((q) => {
                if (q && esConsultaNuestra(q.queryKey) && leerConsulta(q)) cambio = true;
            });
        } catch (e) {
            try { console.error('[Kolex Daily Checklist]', e); } catch (e2) { /* sin consola */ }
        }
        if (cambio && _alCambiar) _alCambiar();
        return cambio;
    }

    // La memoria avisa de cada cambio de cada consulta (cientos en la portada):
    // se filtran las nuestras y la lectura se junta en una sola, fuera del
    // despacho de la aplicación.
    function engancharApp() {
        if (_cliente) return true;
        const cli = buscarCliente();
        if (!cli) return false;
        _cliente = cli;
        try {
            cli.getQueryCache().subscribe((ev) => {
                const q = ev && ev.query;
                if (!q || (ev.type !== 'updated' && ev.type !== 'added') || !esConsultaNuestra(q.queryKey)) return;
                if (_lecturaPendiente) return;
                _lecturaPendiente = setTimeout(() => { _lecturaPendiente = null; leerCache(); }, 50);
            });
        } catch (e) { /* sin suscripción: queda la lectura de cada tic */ }
        leerCache();
        return true;
    }

    // ------------------------------------------------------------------
    // El ↻
    // ------------------------------------------------------------------
    // Pedirle a la app que repita sus consultas, no hacerlas: así no hace
    // falta tocar la sesión ni el token, y lo que se pide es exactamente lo que
    // la app pediría sola al volver a entrar. Dos pasos:
    //
    //   1. refetchQueries de las misiones que la app tiene en memoria (las de
    //      las categorías abiertas en los últimos 15 min) y de la ruleta. Sin
    //      tocar la pantalla. Solo las entradas con usuario: las de userId 0
    //      tienen una función que devuelve undefined, y la app lo daría por error.
    //   2. Las categorías que no tiene, abriéndolas con su botón de la barra
    //      lateral, una tras otra, y volviendo al final a la que estaba. Solo en
    //      la portada y en Quests: ahí cambiar de categoría no cambia de página
    //      (visto el 2026-12-16); desde la ruleta, por ejemplo, te manda a la
    //      portada, y en el resto de páginas no se ha comprobado.
    //
    // Cambiar de categoría con una ya fresca en memoria no la vuelve a pedir:
    // por eso el paso 1 va primero y cubre esas.
    const RUTAS_CICLO = /^\/(quests\/?)?$/;
    const ESPERA_CATEGORIA_MS = 8000;
    let _refrescando = false;

    function consultaDeMisiones(cli, id) {
        return cli.getQueryCache().getAll()
            .find((q) => esMisionDeUsuario(q) && Number(q.queryKey[2].categoryId) === Number(id)
                && q.state && q.state.dataUpdatedAt) || null;
    }

    function esperar(ms) { return new Promise((r) => setTimeout(r, ms)); }

    async function hastaQue(cond, ms) {
        const fin = Date.now() + ms;
        for (;;) {
            if (cond()) return true;
            if (Date.now() >= fin) return false;
            await esperar(150);
        }
    }

    // Devuelve { sinApp } o { faltan: [ids] }, para la nota del panel.
    async function refrescar() {
        if (_refrescando) return null;
        engancharApp();
        const cli = _cliente;
        if (!cli) return { sinApp: true };
        _refrescando = true;
        try {
            const t0 = Date.now();
            try {
                await Promise.all([
                    cli.refetchQueries({ predicate: esMisionDeUsuario, type: 'all' }),
                    cli.refetchQueries({ queryKey: ['spinner', 'userSpins'], exact: true, type: 'all' }),
                ]);
            } catch (e) { /* lo que no llegue se queda como estaba */ }
            leerCache();

            let s = estado();
            let faltan = categorias(s).filter((id) => !consultaDeMisiones(cli, id));
            if (faltan.length && RUTAS_CICLO.test(location.pathname)) {
                const ruta = location.pathname;
                const activa = cli.getQueryData(['activeCategory']);
                for (const id of faltan) {
                    const boton = botonCategoria(nombreDe(s, id));
                    if (!boton) continue;
                    boton.click();
                    await hastaQue(() => {
                        const q = consultaDeMisiones(cli, id);
                        return !!q && q.state.dataUpdatedAt >= t0;
                    }, ESPERA_CATEGORIA_MS);
                }
                if (activa && cli.getQueryData(['activeCategory']) !== activa) {
                    const vuelta = botonCategoria(nombreDe(estado(), activa));
                    if (vuelta) vuelta.click();
                }
                // Por si la app cambiara de página al cambiar de categoría.
                if (location.pathname !== ruta) {
                    const a = document.querySelector('a[href="' + ruta + '"]');
                    if (a) a.click();
                }
                leerCache();
                s = estado();
                faltan = categorias(s).filter((id) => !consultaDeMisiones(cli, id));
            }
            return { faltan };
        } finally {
            _refrescando = false;
        }
    }

    // ------------------------------------------------------------------
    // Qué falta hoy
    // ------------------------------------------------------------------
    function nombreDe(s, id) {
        return (s.cats[id] && s.cats[id].nombre) || (SEMILLA[id] && SEMILLA[id].nombre) || ('#' + id);
    }

    function slugDe(s, id) {
        return (s.cats[id] && s.cats[id].slug) || (SEMILLA[id] && SEMILLA[id].slug) || null;
    }

    // El de la barra lateral; si aún no se ha visto, el de la semilla (que es
    // el de la barra el 2026-12-16) y, detrás, el de la API.
    function ordenDe(s, id) {
        const c = s.cats[id];
        if (c && typeof c.barra === 'number') return c.barra;
        if (SEMILLA[id]) return SEMILLA[id].orden;
        if (c && typeof c.orden === 'number') return 100 + c.orden;
        return 1000 + Number(id);
    }

    // Las categorías que se listan: las que tienen Daily Login en su última
    // lectura, más las de la semilla que todavía no se han leído nunca.
    function categorias(s) {
        const ids = new Set();
        Object.keys(s.misiones).forEach((id) => {
            const m = s.misiones[id];
            if (m && !m.vacia && m.login) ids.add(id);
        });
        Object.keys(SEMILLA).forEach((id) => { if (!s.misiones[id]) ids.add(id); });
        return Array.from(ids).sort((a, b) => ordenDe(s, a) - ordenDe(s, b));
    }

    // 'hecho' (cobrado hoy), 'cobrar' (el sitio lo ofrece) o 'falta' (sin
    // cobrar, o sin leer desde el reinicio: para quien mira el panel es lo
    // mismo, hay que entrar en la categoría).
    //
    // «Cobrar» se mira ANTES que «hecho»: lo visto el 2026-12-16 es que tras el
    // cobro `completed` lleva la hora y `claimAvailable` pasa a false, pero si
    // `completed` resultara ser la hora en que se cumplió y no la del cobro, una
    // misión cumplida y sin cobrar saldría como hecha. Con `claimAvailable`
    // delante, lo que el sitio todavía ofrece nunca se da por cobrado.
    function estadoLogin(m, v) {
        if (!m || !m.login) return 'falta';
        if (m.at >= v.inicio && m.login.listo) return 'cobrar';
        if (m.login.hecho && m.login.hecho >= v.inicio) return 'hecho';
        return 'falta';
    }

    function pendientes(s, v) {
        return categorias(s).filter((id) => estadoLogin(s.misiones[id], v) !== 'hecho');
    }

    // ¿Puede la racha llegar todavía a su máximo? Días que quedan en el
    // periodo, contando hoy solo si hoy aún no se ha cobrado.
    function rachaPosible(r, finPeriodo, v, hechoHoy) {
        if (!r || !r.de || !finPeriodo) return true;
        const diasDespues = Math.max(0, Math.round((finPeriodo + 1 - v.fin) / DAY_MS));
        return r.v + (hechoHoy ? 0 : 1) + diasDespues >= r.de;
    }

    function finDeMes(v) {
        const d = new Date(v.inicio);
        return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1) - 1;
    }

    // ------------------------------------------------------------------
    // Utilidades de DOM
    // ------------------------------------------------------------------
    function el(tag, cls, text) {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined && text !== null) n.textContent = text;
        return n;
    }

    // Que el traductor del navegador no reescriba el panel por su cuenta.
    function noTraducir(node) {
        node.classList.add('notranslate');
        node.setAttribute('translate', 'no');
        return node;
    }

    const WIDGET_ID = 'kolex-checklist-panel';
    const TIP_ID = 'kolex-checklist-tip';
    const TIP_STASH = 'data-kx-tip';
    const MODAL_ID = 'kolex-checklist-modal';
    const POSITIONS = ['tr', 'br', 'bl', 'tl'];

    // ------------------------------------------------------------------
    // Tooltips
    // ------------------------------------------------------------------
    // El motor de la casa: delegado en document, lee el `title` YA PUESTO y lo
    // devuelve al cerrar. Solo dentro del panel y de su ficha; los `title` del
    // sitio siguen saliendo con la caja del navegador. 250 ms con el ratón,
    // instantáneo por teclado.
    const TIP_DELAY_MS = 250;
    const TIP_GAP = 10;
    const TIP_MARGIN = 8;
    const TIP_SCOPE = '#' + WIDGET_ID + ', #' + MODAL_ID;
    const TIP_SELECTOR = '[title], [' + TIP_STASH + ']';

    let _tipEl = null;
    let _tipAnchor = null;
    let _tipTimer = null;

    function _tipNode() {
        if (_tipEl && document.body.contains(_tipEl)) return _tipEl;
        _tipEl = noTraducir(el('div'));
        _tipEl.id = TIP_ID;
        _tipEl.setAttribute('role', 'tooltip');
        document.body.appendChild(_tipEl);
        return _tipEl;
    }

    // Peso 600 para los avisos que son un valor («2.000 Silver»), no para la prosa.
    function _tipIsValue(text) {
        return /\d/.test(text) && text.length <= 40;
    }

    function _positionTip(anchor) {
        const box = _tipNode().getBoundingClientRect();
        const a = anchor.getBoundingClientRect();
        const vw = document.documentElement.clientWidth;
        const vh = document.documentElement.clientHeight;
        const panel = anchor.closest('#' + WIDGET_ID);
        let left, top;
        if (panel) {
            const p = panel.getBoundingClientRect();
            left = p.left - box.width - TIP_GAP;
            if (left < TIP_MARGIN) left = p.right + TIP_GAP;
            top = a.top + a.height / 2 - box.height / 2;
        } else {
            left = a.left + a.width / 2 - box.width / 2;
            top = a.top - box.height - TIP_GAP;
            if (top < TIP_MARGIN) top = Math.min(a.bottom + TIP_GAP, vh - box.height - TIP_MARGIN);
        }
        left = Math.max(TIP_MARGIN, Math.min(left, vw - box.width - TIP_MARGIN));
        top = Math.max(TIP_MARGIN, Math.min(top, vh - box.height - TIP_MARGIN));
        _tipEl.style.left = Math.round(left) + 'px';
        _tipEl.style.top = Math.round(top) + 'px';
    }

    function showTip(anchor) {
        const text = anchor.getAttribute('title') || anchor.getAttribute(TIP_STASH);
        if (!text) return;
        if (anchor.hasAttribute('title')) {
            anchor.setAttribute(TIP_STASH, text);
            anchor.removeAttribute('title');
        }
        const node = _tipNode();
        node.textContent = text;
        node.style.fontWeight = _tipIsValue(text) ? '600' : '400';
        node.classList.add('kx-tip--on');
        _tipAnchor = anchor;
        _positionTip(anchor);
    }

    function hideTip() {
        clearTimeout(_tipTimer);
        if (_tipAnchor && _tipAnchor.hasAttribute(TIP_STASH)) {
            _tipAnchor.setAttribute('title', _tipAnchor.getAttribute(TIP_STASH));
            _tipAnchor.removeAttribute(TIP_STASH);
        }
        _tipAnchor = null;
        if (_tipEl) _tipEl.classList.remove('kx-tip--on');
    }

    function _tipTargetFrom(node) {
        if (!node || !node.closest) return null;
        const scope = node.closest(TIP_SCOPE);
        if (!scope) return null;
        const target = node.closest(TIP_SELECTOR);
        return target && scope.contains(target) ? target : null;
    }

    function bindTips() {
        _tipNode();
        document.addEventListener('mouseover', (e) => {
            const target = _tipTargetFrom(e.target);
            if (!target || target === _tipAnchor) return;
            hideTip();
            _tipTimer = setTimeout(() => showTip(target), TIP_DELAY_MS);
        });
        document.addEventListener('mouseout', (e) => {
            if (_tipTargetFrom(e.target)) hideTip();
        });
        document.addEventListener('focusin', (e) => {
            const target = _tipTargetFrom(e.target);
            if (target) { hideTip(); showTip(target); }
        });
        document.addEventListener('focusout', hideTip);
        window.addEventListener('scroll', hideTip, { passive: true });
    }

    function tip(node, text) {
        if (text) {
            node.setAttribute('title', text);
            if (!node.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(node.tagName)) {
                node.setAttribute('tabindex', '0');
            }
        } else node.removeAttribute('title');
        return node;
    }

    // ------------------------------------------------------------------
    // El aviso: título, banda y diálogo
    // ------------------------------------------------------------------
    // Tres canales, en este orden, como en los demás scripts: la marca en el
    // título (se ve desde otra pestaña), la banda del panel (se queda hasta que
    // la marcas) y `alert()`, que es lo único que alcanza a quien no está
    // mirando. Ni sonido ni notificación del sistema: el sonido no pasa la
    // política de autoplay en una pestaña con la que no has interactuado, y la
    // notificación del sistema no se quiere.
    //
    // El diálogo va en un timeout de cero porque `alert()` congela el hilo: lo
    // que no esté pintado antes no se ve hasta cerrarlo. Y en una pestaña de
    // fondo el navegador se lo come sin enseñarlo, así que se aplaza hasta que
    // vuelvas a ella.
    let _dialogoPendiente = null;

    function dialogo(texto) {
        if (!texto) return;
        if (document.hidden) { _dialogoPendiente = texto; return; }
        setTimeout(() => {
            try { alert(texto); } catch (e) { /* sin diálogos */ }
        }, 0);
    }

    function soltarDialogoPendiente() {
        if (document.hidden || !_dialogoPendiente) return;
        const texto = _dialogoPendiente;
        _dialogoPendiente = null;
        dialogo(texto);
    }

    const TITLE_MARK = '🎁';
    let tituloBase = null;

    function marcarTitulo() {
        if (tituloBase !== null) return;
        try {
            tituloBase = document.title;
            document.title = TITLE_MARK + ' ' + tituloBase;
        } catch (e) { tituloBase = null; }
    }

    function limpiarTitulo() {
        _dialogoPendiente = null;
        if (tituloBase === null) return;
        try {
            // El sitio cambia el título al navegar: se quita la marca de lo que
            // haya ahora, no se restaura el título de antes.
            const ahora = document.title;
            document.title = ahora.indexOf(TITLE_MARK + ' ') === 0 ? ahora.slice(TITLE_MARK.length + 1) : ahora;
        } catch (e) { /* sin título */ }
        tituloBase = null;
    }

    // Si el sitio reescribe el título (lo hace en cada página), la marca se
    // vuelve a poner encima del suyo.
    function vigilarTitulo() {
        if (tituloBase === null) return;
        if (document.title.indexOf(TITLE_MARK) === 0) return;
        tituloBase = document.title;
        try { document.title = TITLE_MARK + ' ' + tituloBase; } catch (e) { /* sin título */ }
    }

    function alertsOn() { return recall(ALERT_KEY) !== '0'; }

    // La banda sale el día en que el aviso del reinicio saltó (en esta pestaña
    // o en otra), mientras falte algo y no la hayas dado por vista.
    function bandaActiva(s, v) {
        const hoy = sello(v.inicio);
        return alertsOn() && recall(DAWN_KEY) === hoy && recall(SEEN_KEY) !== hoy && pendientes(s, v).length > 0;
    }

    // Empezó un día nuevo con esta pestaña abierta. El diálogo, una vez por día
    // entre todas las pestañas: la primera que llega apunta el día y las demás
    // ya lo ven apuntado.
    function alAmanecer(s, v) {
        if (!alertsOn()) return;
        const falta = pendientes(s, v);
        if (!falta.length) return;
        const hoy = sello(v.inicio);
        const yaAvisado = recall(DAWN_KEY) === hoy;
        store(DAWN_KEY, hoy);
        if (yaAvisado) return;
        dialogo(t('dialog', { h: hora(v.inicio), lista: falta.map((id) => nombreDe(s, id)).join(', ') }));
    }

    // ------------------------------------------------------------------
    // Ir a la categoría o a la ruleta
    // ------------------------------------------------------------------
    // Llevar no es cobrar. Se pulsa el propio botón de la categoría en la barra
    // lateral del sitio (su `aria-label` es el nombre), que es lo mismo que
    // haría la persona; si no está, se navega a la colección por su slug. La
    // ruleta, por su enlace del menú, que es navegación interna de la app.
    function irACategoria(s, id) {
        const boton = botonCategoria(nombreDe(s, id));
        if (boton) { boton.click(); return; }
        const slug = slugDe(s, id);
        if (slug) location.assign('/collection/' + encodeURIComponent(slug) + '/home');
    }

    function irARuleta() {
        const a = document.querySelector('a[href="/wheel"]');
        if (a) a.click();
        else location.assign('/wheel');
    }

    // ------------------------------------------------------------------
    // La ficha del script («Saber más»)
    // ------------------------------------------------------------------
    function openInfo() {
        if (document.getElementById(MODAL_ID)) return;
        const v = ventana(Date.now());

        const overlay = noTraducir(el('div'));
        overlay.id = MODAL_ID;
        overlay.className = 'kx-modal';
        const box = el('div', 'kx-modal__box');
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-modal', 'true');
        box.setAttribute('aria-label', t('infoTitle'));

        const head = el('div', 'kx-modal__head');
        head.appendChild(el('div', 'kx-modal__title', t('infoTitle')));
        const meta = el('div', 'kx-modal__meta');
        [
            [t('infoName'), 'Kolex Daily Checklist', null],
            [t('infoVersion'), SCRIPT_VERSION, null],
            [t('infoAuthor'), 'g31w0fw0rld', null],
            [t('infoGitHub'), 'github.com/g31w0fw0rld/kolex-daily-checklist', 'https://github.com/g31w0fw0rld/kolex-daily-checklist'],
            ['☕ Ko-fi:', 'ko-fi.com/g31w0fw0rld', 'https://ko-fi.com/g31w0fw0rld'],
        ].forEach(([label, value, href]) => {
            meta.appendChild(el('div', 'kx-modal__k', label));
            const cell = el('div', 'kx-modal__v');
            if (href) {
                const a = el('a', null, value);
                a.href = href;
                a.target = '_blank';
                a.rel = 'noopener noreferrer';
                cell.appendChild(a);
            } else cell.textContent = value;
            meta.appendChild(cell);
        });
        head.appendChild(meta);
        box.appendChild(head);
        box.appendChild(el('div', 'kx-modal__hr'));

        const body = el('div', 'kx-modal__body');
        const h = hora(v.fin);
        [
            [t('infoDescription'), [t('infoDescriptionText')]],
            [t('infoHow'), [t('mDia', { h }), t('mLectura'), t('mRefresco'), t('mCobro'), t('mRacha'), t('mRuleta'), t('mAviso')]],
            [t('infoPrivacy'), [t('infoPrivacyText')]],
        ].forEach(([titulo, parrafos], n) => {
            const hd = el('div', 'kx-modal__h', titulo);
            if (n) hd.classList.add('kx-modal__h--sep');
            body.appendChild(hd);
            parrafos.forEach((texto) => body.appendChild(el('p', null, texto)));
        });
        box.appendChild(body);
        box.appendChild(el('div', 'kx-modal__hr'));

        const foot = el('div', 'kx-modal__foot');
        const ok = el('button', 'kx-modal__btn', t('accept'));
        foot.appendChild(ok);
        box.appendChild(foot);
        overlay.appendChild(box);
        document.body.appendChild(overlay);

        const cerrar = () => {
            hideTip();
            document.removeEventListener('keydown', esc);
            overlay.classList.remove('kx-modal--on');
            setTimeout(() => overlay.remove(), 180);
        };
        function esc(e) { if (e.key === 'Escape') cerrar(); }
        ok.addEventListener('click', cerrar);
        overlay.addEventListener('click', (e) => { if (e.target === overlay) cerrar(); });
        document.addEventListener('keydown', esc);
        setTimeout(() => overlay.classList.add('kx-modal--on'), 10);
        setTimeout(() => ok.focus(), 140);
    }

    // ------------------------------------------------------------------
    // El panel
    // ------------------------------------------------------------------
    function readPos() {
        const v = recall(POS_KEY);
        return POSITIONS.indexOf(v) >= 0 ? v : 'tr';
    }

    function applyPos(box, pos) {
        POSITIONS.forEach((p) => box.classList.remove('kx-w--' + p));
        box.classList.add('kx-w--' + pos);
    }

    let _ui = null;

    function buildWidget(alCambiarAlerta) {
        const box = noTraducir(el('div'));
        box.id = WIDGET_ID;
        applyPos(box, readPos());

        const head = el('div', 'kx-w__head');
        head.appendChild(el('strong', 'kx-w__title', t('title')));
        const tools = el('div', 'kx-w__tools');

        // El glifo va en su propio span para girarlo sin girar el borde.
        const recargar = el('button', 'kx-w__btn kx-w__btn--reload');
        recargar.appendChild(el('span', null, '↻'));
        tip(recargar, t('refresh'));
        tools.appendChild(recargar);

        const mover = el('button', 'kx-w__btn', '⤡');
        tip(mover, t('move'));
        mover.addEventListener('click', () => {
            const next = POSITIONS[(POSITIONS.indexOf(readPos()) + 1) % POSITIONS.length];
            store(POS_KEY, next);
            applyPos(box, next);
            hideTip();
        });
        tools.appendChild(mover);

        const info = el('button', 'kx-w__btn kx-w__btn--info', 'ℹ️');
        tip(info, t('info'));
        info.addEventListener('click', openInfo);
        tools.appendChild(info);

        const fold = el('button', 'kx-w__btn', '–');
        tip(fold, t('fold'));
        fold.addEventListener('click', () => {
            const hidden = box.classList.toggle('kx-w--folded');
            fold.textContent = hidden ? '+' : '–';
            store(FOLD_KEY, hidden ? '1' : null);
        });
        tools.appendChild(fold);
        head.appendChild(tools);
        box.appendChild(head);

        const body = el('div', 'kx-w__body');
        box.appendChild(body);
        if (recall(FOLD_KEY) === '1') { box.classList.add('kx-w--folded'); fold.textContent = '+'; }

        const banda = el('div', 'kx-w__alert');
        banda.setAttribute('role', 'button');
        banda.hidden = true;
        body.appendChild(banda);

        const resumen = el('div', 'kx-w__acct');
        const cifra = el('span', 'kx-w__big');
        const sub = el('span', 'kx-w__sub');
        resumen.appendChild(cifra);
        resumen.appendChild(sub);
        body.appendChild(resumen);

        const list = el('div', 'kx-w__list');
        body.appendChild(list);

        const nota = el('div', 'kx-w__note');
        nota.setAttribute('role', 'status');
        nota.hidden = true;
        body.appendChild(nota);

        const foot = el('div', 'kx-w__foot');
        const alerta = el('label', 'kx-w__check');
        const casilla = el('input');
        casilla.type = 'checkbox';
        casilla.checked = alertsOn();
        const etiqueta = el('span');
        alerta.appendChild(casilla);
        alerta.appendChild(etiqueta);
        tip(alerta, t('tipAlert'));
        // Tocar la casilla olvida lo ya visto, como en los demás scripts: es la
        // forma de recuperar una banda que cerraste sin querer. Y al encenderla
        // avisa en el acto si falta algo —banda y título, sin diálogo—, que es la
        // respuesta a lo que acabas de pedir.
        casilla.addEventListener('change', () => {
            store(ALERT_KEY, casilla.checked ? null : '0');
            store(SEEN_KEY, null);
            if (casilla.checked) {
                const s = estado();
                const v = ventana(Date.now(), s);
                if (pendientes(s, v).length) store(DAWN_KEY, sello(v.inicio));
            }
            if (alCambiarAlerta) alCambiarAlerta();
        });
        foot.appendChild(alerta);
        body.appendChild(foot);

        return { box, banda, resumen, cifra, sub, list, nota, etiqueta, recargar };
    }

    // ↻: girando mientras dura, y una nota de lo que no se pudo leer. La nota
    // se va sola a los 12 s o al volver a pulsar.
    const NOTA_MS = 12000;
    let _timerNota = null;

    function ponerNota(texto) {
        if (!_ui) return;
        clearTimeout(_timerNota);
        _ui.nota.textContent = texto || '';
        _ui.nota.hidden = !texto;
        if (texto) _timerNota = setTimeout(() => { _ui.nota.hidden = true; }, NOTA_MS);
    }

    async function alPulsarRecargar() {
        if (!_ui || _refrescando) return;
        const boton = _ui.recargar;
        boton.disabled = true;
        boton.classList.add('kx-w__btn--busy');
        ponerNota('');
        hideTip();
        let r = null;
        try { r = await refrescar(); } catch (e) { r = null; }
        boton.disabled = false;
        boton.classList.remove('kx-w__btn--busy');
        if (!r) return;
        const s = estado();
        if (r.sinApp) ponerNota(t('refreshNoApp'));
        else if (r.faltan && r.faltan.length) ponerNota(t('refreshMissing', { lista: r.faltan.map((id) => nombreDe(s, id)).join(', ') }));
        else ponerNota(t('refreshDone'));
        pintar();
    }

    function fila(f) {
        const { label, value, tipText, tono, ir } = f;
        const row = el('div', 'kx-w__line' + (tono ? ' kx-w__line--' + tono : ''));
        const k = el('span', 'kx-w__k', label);
        if (ir) {
            k.appendChild(el('span', 'kx-w__go', ' ›'));
            row.classList.add('kx-w__line--go');
            row.setAttribute('role', 'link');
            row.addEventListener('click', () => { hideTip(); ir(); });
            row.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hideTip(); ir(); }
            });
        }
        row.appendChild(k);
        row.appendChild(el('span', 'kx-w__v', value));
        return tip(row, tipText);
    }

    function textoRachas(m, v, hechoHoy) {
        const partes = [];
        if (m.at < v.inicio) return '';
        if (m.semana && m.semana.de) {
            const ok = rachaPosible(m.semana, m.finSemana, v, hechoHoy);
            partes.push(ok
                ? t('tipWeek', { v: m.semana.v, c: m.semana.de, p: textoPremio(m.semana.premio) })
                : t('tipWeekLost', { v: m.semana.v, c: m.semana.de }));
        }
        if (m.mes && m.mes.de) {
            const ok = rachaPosible(m.mes, finDeMes(v), v, hechoHoy);
            partes.push(ok
                ? t('tipMonth', { v: m.mes.v, c: m.mes.de, p: textoPremio(m.mes.premio) })
                : t('tipMonthLost', { v: m.mes.v, c: m.mes.de }));
        }
        return partes.join(' ');
    }

    let _firmaLista = null;

    function pintar() {
        if (!_ui) return;
        const now = Date.now();
        const s = estado();
        const v = ventana(now, s);
        const ids = categorias(s);
        const hechas = ids.filter((id) => estadoLogin(s.misiones[id], v) === 'hecho').length;

        _ui.cifra.textContent = t('summary', { v: hechas, c: ids.length }) + (ids.length && hechas === ids.length ? ' ✅' : '');
        _ui.sub.textContent = t('resetAt', { h: hora(v.fin), r: duracion(v.fin - now) });
        tip(_ui.resumen, t('tipSummary', { h: hora(v.fin) }));
        _ui.etiqueta.textContent = t('alertOn', { h: hora(v.fin) });

        const filas = [];

        ids.forEach((id) => {
            const m = s.misiones[id];
            const est = estadoLogin(m, v);
            const nombre = nombreDe(s, id);
            const prem = m && m.login ? textoPremio(m.login.premio) : '';
            let valor, tono, texto;
            if (est === 'hecho') {
                valor = (prem ? prem + ' ' : '') + '✅';
                tono = 'done';
                texto = t('tipDone', { h: hora(m.login.hecho), p: prem });
            } else if (est === 'cobrar') {
                valor = t('claim');
                tono = 'claim';
                texto = t('tipClaim', { p: prem });
            } else {
                valor = t('pending');
                tono = 'todo';
                texto = prem ? t('tipTodoPrize', { h: hora(v.inicio), p: prem }) : t('tipTodo', { h: hora(v.inicio) });
            }
            const rachas = m ? textoRachas(m, v, est === 'hecho') : '';
            filas.push({ label: nombre, value: valor, tipText: rachas ? texto + ' ' + rachas : texto, tono, ir: () => irACategoria(s, id) });
        });

        // Misiones terminadas y sin cobrar, de lo leído hoy: las rachas al
        // llegar a su máximo, «Spin 10 times»… El sitio no las cobra solo. La
        // racha lleva su periodo en la etiqueta, porque se llama igual que la
        // diaria («Daily Login»).
        Object.keys(s.misiones).sort((a, b) => ordenDe(s, a) - ordenDe(s, b)).forEach((id) => {
            const m = s.misiones[id];
            if (!m || m.vacia || m.at < v.inicio || !Array.isArray(m.porCobrar)) return;
            m.porCobrar.forEach((q) => {
                const prem = textoPremio(q.premio);
                const periodo = q.periodo === 'daily' ? '' : ' (' + t(q.periodo) + ')';
                filas.push({
                    label: '↳ ' + nombreDe(s, id) + ': ' + q.titulo + periodo,
                    value: prem || t('claim'),
                    tipText: t('tipExtra', { periodo: t(q.periodo), p: prem || '—', cat: nombreDe(s, id) }),
                    tono: 'claim',
                    ir: () => irACategoria(s, id),
                });
            });
        });

        // La ruleta.
        const g = s.giro;
        if (!g || !g.proximo) {
            filas.push({ label: t('spin'), value: '—', tipText: t('tipSpinUnknown'), tono: 'off', ir: irARuleta });
        } else if (g.quedan > 0 || g.proximo <= now) {
            filas.push({ label: t('spin'), value: t('spinReady'), tipText: t('tipSpinReady'), tono: 'claim', ir: irARuleta });
        } else {
            filas.push({ label: t('spin'), value: t('spinIn', { r: duracion(g.proximo - now) }), tipText: t('tipSpinIn', { h: hora(g.proximo) }), tono: 'off', ir: irARuleta });
        }

        // Se rehace la lista solo si cambió algo: rehacerla en cada tic cerraría
        // el tooltip que estás leyendo, porque su ancla desaparece.
        const firma = JSON.stringify([ids.length].concat(filas.map((f) => [f.label, f.value, f.tipText, f.tono])));
        if (firma !== _firmaLista) {
            _firmaLista = firma;
            const list = _ui.list;
            if (_tipAnchor && list.contains(_tipAnchor)) hideTip();
            while (list.firstChild) list.removeChild(list.firstChild);
            if (!ids.length) list.appendChild(el('div', 'kx-w__empty', t('noCats')));
            filas.forEach((f) => list.appendChild(fila(f)));
        }

        // La banda y la marca del título van juntas.
        const banda = _ui.banda;
        if (bandaActiva(s, v)) {
            const n = pendientes(s, v).length;
            banda.textContent = n === 1 ? t('bandOne') : t('bandMany', { n });
            tip(banda, t('bandClose'));
            banda.hidden = false;
            marcarTitulo();
        } else {
            banda.hidden = true;
            limpiarTitulo();
        }
    }

    // ------------------------------------------------------------------
    // Estilos
    // ------------------------------------------------------------------
    // Los colores del panel de AWA, con el verde de Kolex para «hecho». Sin
    // comillas invertidas dentro: cerrarían la plantilla (ver la nota de
    // ggdeals-to-pcgamingwiki en la memoria de la casa).
    function injectCss() {
        if (document.getElementById('kolex-checklist-css')) return;
        const css = el('style');
        css.id = 'kolex-checklist-css';
        const W = '#' + WIDGET_ID;
        css.textContent = [
            W + '{position:fixed;z-index:99999;width:256px;',
            'font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ee;',
            'background:rgba(17,22,29,.96);border:1px solid #2b3644;border-radius:10px;',
            'box-shadow:0 6px 20px rgba(0,0,0,.45);overflow:hidden;text-align:left;}',
            // Arriba a la derecha, bajo la cabecera del sitio. Por la izquierda se
            // deja libre la barra de categorías.
            W + '.kx-w--tr{top:84px;right:14px;}',
            W + '.kx-w--br{bottom:24px;right:14px;}',
            W + '.kx-w--bl{bottom:24px;left:84px;}',
            W + '.kx-w--tl{top:84px;left:84px;}',
            W + ' .kx-w__head{display:flex;align-items:center;justify-content:space-between;',
            'padding:8px 10px;background:#1b2230;border-bottom:1px solid #2b3644;}',
            W + ' .kx-w__title{font-size:12px;letter-spacing:.03em;text-transform:uppercase;}',
            W + ' .kx-w__tools{display:flex;gap:5px;}',
            W + ' .kx-w__btn{font:inherit;line-height:1.2;cursor:pointer;background:transparent;',
            'border:1px solid #3a465a;border-radius:4px;color:#9aa4b2;padding:3px 8px;min-width:26px;}',
            W + ' .kx-w__btn:hover{color:#fff;border-color:#7d8899;}',
            W + ' .kx-w__btn--info{padding:1px 4px;}',
            W + ' .kx-w__btn--reload span{display:inline-block;}',
            W + ' .kx-w__btn--busy{cursor:progress;color:#21d07a;border-color:#21d07a;}',
            W + ' .kx-w__btn--busy span{animation:kx-gira .9s linear infinite;}',
            '@keyframes kx-gira{to{transform:rotate(360deg);}}',
            W + '.kx-w--folded .kx-w__body{display:none;}',
            W + ' .kx-w__body{padding:9px 10px 10px;}',
            W + ' .kx-w__acct{margin-bottom:8px;outline:none;}',
            W + ' .kx-w__acct:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .kx-w__big{display:block;font-size:16px;font-weight:600;color:#21d07a;}',
            W + ' .kx-w__sub{display:block;color:#9aa4b2;font-size:11px;}',
            W + ' .kx-w__line{display:flex;justify-content:space-between;gap:8px;padding:3px 0;outline:none;}',
            W + ' .kx-w__line:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .kx-w__k{color:#b8c1cd;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
            W + ' .kx-w__v{font-weight:600;white-space:nowrap;}',
            W + ' .kx-w__line--done .kx-w__v{color:#67d98b;}',
            W + ' .kx-w__line--todo .kx-w__v{color:#ffcf66;}',
            W + ' .kx-w__line--claim .kx-w__v{color:#21d07a;}',
            W + ' .kx-w__line--off .kx-w__v{color:#8b95a3;}',
            W + ' .kx-w__line--go{cursor:pointer;border-radius:4px;margin:0 -4px;padding:3px 4px;}',
            W + ' .kx-w__line--go:hover{background:rgba(33,208,122,.08);}',
            W + ' .kx-w__line--go:hover .kx-w__k{color:#21d07a;}',
            W + ' .kx-w__go{opacity:.65;}',
            W + ' .kx-w__alert{cursor:pointer;margin:0 0 8px;padding:6px 8px;border-radius:6px;line-height:1.3;',
            'font-weight:600;background:rgba(33,208,122,.10);border:1px solid rgba(33,208,122,.45);color:#21d07a;}',
            W + ' .kx-w__alert[hidden]{display:none;}',
            W + ' .kx-w__alert:hover{background:rgba(33,208,122,.18);}',
            W + ' .kx-w__alert:focus-visible{outline:1px solid #4b72d4;outline-offset:2px;}',
            W + ' .kx-w__empty{color:#9aa4b2;font-style:italic;}',
            W + ' .kx-w__note{margin-top:6px;color:#9aa4b2;font-size:11px;line-height:1.3;}',
            W + ' .kx-w__note[hidden]{display:none;}',
            W + ' .kx-w__foot{margin-top:9px;padding-top:8px;border-top:1px solid #2b3644;}',
            // El color va explícito: así ningún estilo de `label` del sitio lo
            // deja ilegible sobre el fondo oscuro.
            W + ' .kx-w__check{display:flex;align-items:center;gap:7px;color:#b8c1cd;cursor:pointer;',
            'user-select:none;line-height:1.25;}',
            W + ' .kx-w__check input{flex:0 0 auto;width:13px;height:13px;margin:0;cursor:pointer;accent-color:#21d07a;}',
            '#' + TIP_ID + '{position:fixed;left:0;top:0;z-index:999999;max-width:300px;',
            'padding:8px 10px;border-radius:6px;white-space:normal;text-align:left;',
            'font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ee;',
            'background:#141a22;border:1px solid #21d07a;box-shadow:0 4px 16px rgba(0,0,0,.55);',
            'opacity:0;pointer-events:none;transition:opacity 120ms ease;}',
            '#' + TIP_ID + '.kx-tip--on{opacity:1;}',
            W + ' [title],' + W + ' [' + TIP_STASH + ']{cursor:help;}',
            W + ' button[title],' + W + ' .kx-w__line--go[title],' + W + ' .kx-w__line--go[' + TIP_STASH + '],',
            W + ' .kx-w__alert[title],' + W + ' .kx-w__alert[' + TIP_STASH + '],' + W + ' label[title]{cursor:pointer;}',
            '.kx-modal{position:fixed;inset:0;z-index:100001;display:flex;align-items:center;',
            'justify-content:center;padding:24px;box-sizing:border-box;background:rgba(0,0,0,.6);',
            'opacity:0;transition:opacity 180ms ease;}',
            '.kx-modal.kx-modal--on{opacity:1;}',
            '.kx-modal__box{display:flex;flex-direction:column;min-width:min(340px,100%);',
            'max-width:560px;max-height:100%;overflow:hidden;box-sizing:border-box;text-align:left;',
            'padding:26px 30px;border-radius:14px;background:#141a22;color:#e6e9ee;',
            'border:1px solid #21d07a;box-shadow:0 8px 32px rgba(0,0,0,.5);',
            'font:13px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;',
            'transform:translateY(8px) scale(.98);opacity:0;',
            'transition:transform 180ms ease,opacity 180ms ease;}',
            '.kx-modal--on .kx-modal__box{transform:none;opacity:1;}',
            '.kx-modal__head{flex-shrink:0;}',
            '.kx-modal__title{font-weight:700;font-size:17px;margin-bottom:12px;color:#21d07a;}',
            '.kx-modal__meta{display:grid;grid-template-columns:auto minmax(0,1fr);',
            'column-gap:10px;row-gap:5px;font-size:13px;}',
            '.kx-modal__k{font-weight:600;color:#9aa4b2;white-space:nowrap;}',
            '.kx-modal__v{min-width:0;overflow-wrap:anywhere;}',
            '.kx-modal__v a{color:#21d07a;text-decoration:underline;}',
            '.kx-modal__hr{flex-shrink:0;height:1px;margin:14px 0;background:#2b3644;}',
            '.kx-modal__body{overflow-y:auto;min-height:0;padding-right:4px;}',
            '.kx-modal__h{font-weight:700;color:#21d07a;margin-bottom:6px;}',
            '.kx-modal__h--sep{margin-top:16px;}',
            '.kx-modal__body p{margin:0 0 8px;}',
            '.kx-modal__foot{flex-shrink:0;display:flex;align-items:center;justify-content:center;gap:10px;}',
            '.kx-modal__btn{font:inherit;cursor:pointer;padding:5px 18px;border-radius:6px;',
            'border:1px solid #21d07a;background:rgba(33,208,122,.12);color:#21d07a;}',
            '.kx-modal__btn:hover{background:rgba(33,208,122,.22);}',
        ].join('\n');
        (document.head || document.documentElement).appendChild(css);
    }

    // ------------------------------------------------------------------
    // Arranque
    // ------------------------------------------------------------------
    let _inicioTic = null;     // inicio del día que vio el último tic
    let _timerReinicio = null;

    function tic() {
        const now = Date.now();
        const s = estado();
        const v = ventana(now, s);
        if (_inicioTic !== null && v.inicio > _inicioTic) alAmanecer(s, v);
        _inicioTic = v.inicio;
        programarReinicio(v);
        // De respaldo, por si la suscripción se perdiera: releer la memoria es
        // barato y no pide nada.
        if (engancharApp()) leerCache();
        leerOrdenBarra();
        if (_ui && !document.body.contains(_ui.box)) document.body.appendChild(_ui.box);
        pintar();
        vigilarTitulo();
    }

    // Además del tic de cada 30 s, un temporizador al segundo exacto del
    // reinicio, para que el aviso no llegue hasta medio minuto tarde.
    function programarReinicio(v) {
        if (_timerReinicio && _timerReinicio.fin === v.fin) return;
        if (_timerReinicio) clearTimeout(_timerReinicio.id);
        const espera = v.fin - Date.now() + 500;
        if (espera <= 0 || espera > DAY_MS) { _timerReinicio = null; return; }
        _timerReinicio = { fin: v.fin, id: setTimeout(() => { _timerReinicio = null; tic(); }, espera) };
    }

    function boot() {
        if (!document.body || document.getElementById(WIDGET_ID)) return;
        injectCss();
        const ui = buildWidget(() => { tic(); });
        _ui = ui;
        document.body.appendChild(ui.box);
        ui.banda.addEventListener('click', () => {
            store(SEEN_KEY, sello(ventana(Date.now()).inicio));
            hideTip();
            pintar();
        });
        ui.banda.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ui.banda.click(); }
        });
        ui.banda.setAttribute('tabindex', '0');
        ui.recargar.addEventListener('click', alPulsarRecargar);

        _alCambiar = () => { pintar(); };
        // Lo que lea otra pestaña también se pinta aquí.
        window.addEventListener('storage', (e) => {
            if (!e.key || /^kolex-checklist-/.test(e.key)) pintar();
        });
        document.addEventListener('visibilitychange', () => {
            soltarDialogoPendiente();
            if (!document.hidden) tic();
        });
        bindTips();
        tic();
        setInterval(tic, 30000);
        // React monta la app después de DOMContentLoaded: se busca su memoria
        // cada segundo durante el primer minuto, y después en cada tic.
        let intentos = 0;
        const buscar = () => {
            if (engancharApp() || ++intentos >= 60) return;
            setTimeout(buscar, 1000);
        };
        buscar();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
