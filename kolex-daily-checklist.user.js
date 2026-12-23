// ==UserScript==
// @name         Kolex Daily Checklist
// @namespace    http://tampermonkey.net/
// @version      1.0.1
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

    const SCRIPT_VERSION = '1.0.1';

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
    // Lo único que el script hace solo es recargar la página al reinicio, como
    // un F5, si el aviso está puesto (ver «La recarga del reinicio»).
    //
    // Corre en `document-start` para escuchar también las respuestas: es la
    // segunda vía, por si la memoria de la aplicación no se encuentra.

    // ------------------------------------------------------------------
    // Idioma
    // ------------------------------------------------------------------
    // Los idiomas de Kolex, en Settings → General → Language (leídos de su
    // menú el 2026-12-17): en-US, de-DE, zh-CN, ar-SA, hi-IN, id-ID, pt-BR,
    // ru-RU, th-TH, es-ES, es-MX («Mexicano»), fr-FR e it-IT. Trece entradas y
    // doce bloques, porque es-ES y es-MX leen el mismo. Francés, italiano y
    // mexicano no tienen fichero de traducción en el CDN de Kolex y el sitio
    // les enseña su interfaz en inglés, pero quien los elige pidió ese idioma.
    //
    // Primero el idioma que elegiste en Kolex: la app lo guarda en
    // `localStorage.i18nextLng` (es-ES con «Español»). No el `lang` del
    // documento, que se queda en «en» elijas el que elijas. Si no hay nada
    // guardado o no es uno de los doce, el primero de tu navegador que lo sea.
    // Se lee al cargar: si cambias el idioma de Kolex, el panel lo sigue en
    // cuanto recargas la página.
    const IDIOMAS = ['es', 'en', 'de', 'fr', 'it', 'pt', 'ru', 'zh', 'ar', 'hi', 'id', 'th'];

    function idiomaDe(codigo) {
        const base = String(codigo || '').toLowerCase().split(/[-_]/)[0];
        return IDIOMAS.indexOf(base) >= 0 ? base : null;
    }

    function detectLang() {
        let delSitio = null;
        try { delSitio = idiomaDe(localStorage.getItem('i18nextLng')); } catch (e) { /* sin almacén */ }
        if (delSitio) return delSitio;
        const langs = navigator.languages && navigator.languages.length
            ? navigator.languages
            : [navigator.language || 'en'];
        for (let i = 0; i < langs.length; i++) {
            const x = idiomaDe(langs[i]);
            if (x) return x;
        }
        return 'en';
    }

    const LANG = detectLang();
    // Las cifras y las horas, al modo de cada idioma. El español va como en
    // México («10:00 p.m.»). El árabe, con las cifras 0-9 y no las
    // arábigo-índicas que Intl le da por defecto: así cuadran con las cifras
    // que no pasan por Intl (las de las duraciones). Kolex en árabe no se ha
    // visto.
    const LOCALES = {
        es: 'es-MX', en: 'en-US', de: 'de-DE', fr: 'fr-FR', it: 'it-IT', pt: 'pt-BR',
        ru: 'ru-RU', zh: 'zh-CN', ar: 'ar-u-nu-latn', hi: 'hi-IN', id: 'id-ID', th: 'th-TH',
    };
    const LOCALE = LOCALES[LANG] || 'en-US';
    const RTL = LANG === 'ar';

    // Los textos del sitio que se citan aquí —«Claim Reward», «Quest complete»,
    // Quests → Daily— van en inglés en los doce bloques, porque así los enseña
    // Kolex en sus 13 idiomas (visto el 2026-12-17 con «Español»). Sus
    // componentes los piden con claves que no existen en ningún fichero de
    // traducción (`label-claim_reward`, `label-quest_complete`; los diez
    // ficheros, en cdn.kolex.gg/translations/kolex/web/<código>.json, solo traen
    // claves con guion bajo), así que la app cae siempre al texto en inglés; y
    // «Quests» (`header_quests`) dice «Quests» en los diez. Si un día aparecen
    // traducidos en pantalla, se citan como salgan, no traducidos por nuestra
    // cuenta. Lo que sí llega traducido son los títulos de las misiones, que los
    // manda el servidor: por eso el nombre del Daily Login es `{login}`, el
    // título leído (ver nombreLogin() y tituloLogin()).
    //
    // Las claves son las mismas en los doce bloques, traducidas desde el
    // español, sin caer al inglés: lo comprueba docs/prueba-jsdom.js.
    const I18N = {
        es: {
            title: 'Kolex · hoy',
            summary: '{login} {v}/{c}',
            resetAt: 'Reinicio a las {h} · en {r}',
            durM: '{m} min', durH: '{h} h', durHM: '{h} h {m} min',
            pending: 'Pendiente',
            claim: 'Reclámalo',
            spin: 'Tirada gratis',
            spinReady: '¡Lista!',
            spinIn: 'en {r}',
            noCats: 'Aún no he visto ninguna categoría con «{login}». Entra en una categoría con misiones y el panel la apunta.',
            bandOne: 'Día nuevo en Kolex: te falta cobrar «{login}» en 1 categoría.',
            bandMany: 'Día nuevo en Kolex: te falta cobrar «{login}» en {n} categorías.',
            bandClose: 'Pulsa para darlo por visto.',
            dialog: 'Kolex: empezó el día nuevo ({h}). Te falta cobrar «{login}» en: {lista}.',
            alertOn: 'Avisarme y recargar al reinicio ({h})',
            move: 'Mover el panel a otra esquina',
            info: 'Saber más',
            fold: 'Plegar o desplegar el panel',
            refresh: 'Volver a leer: le pide a Kolex que recargue tus misiones y la ruleta. En la portada o en Quests, además abre una tras otra las categorías que la app no tiene en memoria y te deja en la que estabas.',
            refreshDone: 'Leído ahora.',
            refreshMissing: 'Sin leer: {lista}. Ábrelas, o pulsa ↻ en la portada o en Quests.',
            refreshNoApp: 'No encuentro la memoria de la app de Kolex en esta página. Abre una categoría y el panel la lee al entrar.',
            tipSummary: 'Categorías que ya cobraron hoy «{login}», de las que lo tienen. El día de Kolex va de {corte} a {corte} UTC: las {h} en tu hora.',
            tipAlert: 'A la hora del reinicio, si tienes Kolex abierto en alguna pestaña, el panel pone una marca en el título de la pestaña y una banda aquí, recarga la página para que Kolex traiga las misiones nuevas y te avisa con un diálogo. Si estás usando la página, la recarga espera a que la dejes quieta. Con la pestaña en segundo plano, el diálogo espera a que vuelvas; con varias pestañas abiertas, sale una sola vez.',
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
            tipExtra: 'Misión completada y sin cobrar ({periodo}): {p}. Cóbrala en Quests de {cat} o en el aviso «Quest complete» del sitio. Pulsa la fila para ir a la categoría.',
            daily: 'diaria', weekly: 'semanal', monthly: 'mensual', achievements: 'de logros',
            pack1: '1 sobre', packN: '{n} sobres', card1: '1 carta', cardN: '{n} cartas',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nombre:', infoVersion: 'Versión:', infoAuthor: 'Autor:', infoGitHub: 'GitHub:',
            infoDescription: 'Descripción',
            infoDescriptionText: 'Kolex paga una misión diaria por entrar —«{login}»— en cada categoría que tiene misiones (al escribir esto, Counter-Strike, Kings League y Esports World Cup), cada una en su moneda, y hay que reclamarla a mano entrando en ella. Además, cada día cobrado suma para la racha semanal y la mensual de esa categoría, que son las misiones que más pagan: saltarte un día puede dejarte sin ellas. Este panel te dice, en cualquier página de Kolex, cuáles te faltan hoy, cuándo vuelve la tirada gratis de la ruleta y cuánto queda para el reinicio, y te avisa cuando empieza el día nuevo.',
            infoHow: 'Cómo funciona',
            mDia: 'El día de Kolex empieza a las {corte} UTC —las {h} en tu hora—. A esa hora las misiones diarias vuelven a cero y «{login}» se puede cobrar otra vez. La cuenta atrás que enseña el sitio en Quests → Daily llega a cero antes, a las 00:00 UTC, pero hasta las {corte} las misiones siguen como las dejaste.',
            mLectura: 'El panel no pide nada por su cuenta: lee lo que la propia app de Kolex ya tiene en memoria para pintar sus páginas, y se entera en el acto de lo que cambia —un cobro, un giro de la ruleta, una misión que se completa—. Al abrir Kolex, la app solo carga la categoría en la que estás; de las demás, el panel se queda con lo último que leyó, y tras el reinicio las da por «Pendiente» hasta que las abres o pulsas ↻.',
            mRefresco: 'El botón ↻ le pide a la app que vuelva a pedir tus misiones y la ruleta, como haría al volver a entrar. Si alguna categoría no está en su memoria y estás en la portada o en Quests, la abre con su botón de la barra lateral, una tras otra, y al acabar te devuelve a la que tenías: verás el sitio cambiar de categoría un momento. En otras páginas no lo hace, porque cambiar de categoría puede sacarte de donde estás, y te dice cuáles quedaron sin leer. Solo funciona cuando lo pulsas: nada lo repite solo.',
            mCobro: 'Nunca reclama ni gira por ti. Pulsar una fila solo te lleva a la categoría o a la ruleta; el «Claim Reward» lo pulsas tú. Los términos de Kolex prohíben usar bots o scripts en el sitio y «cultivar» recompensas, y este panel se queda del lado de avisar.',
            mRacha: 'Al pasar el ratón por una categoría ves cómo va su racha: los días cobrados esta semana y este mes, el premio de cada racha y si todavía puedes completarla.',
            mRuleta: 'La tirada gratis de la ruleta vuelve 30 minutos después de la anterior. El panel lo sabe en cuanto lo sabe la app: al cargar la ruleta, que es de la categoría Counter-Strike, y justo después de cada giro. Pulsar su fila te lleva primero a Counter-Strike y después a la ruleta: Kolex solo la ofrece con esa categoría activa.',
            mAviso: 'El aviso necesita una pestaña de Kolex abierta: un script del navegador no puede despertar a una página cerrada. Si la pestaña está en segundo plano, ves la marca en su título y el diálogo sale al volver.',
            mRecarga: 'Al reinicio, el panel recarga la página, como harías tú con F5: sin eso, Kolex seguiría enseñando las misiones de ayer, que su app guarda en memoria. Si en ese momento no puede —porque estás usando la página o el equipo estaba en reposo—, recarga en cuanto puede cualquier pestaña de Kolex abierta desde antes del reinicio. Es lo único que el script hace sin que lo pulses, y va con la casilla del aviso. Para no cortarte lo que estés haciendo, con la pestaña a la vista espera a que lleves 20 segundos sin pulsar ni teclear, y nunca recarga con un diálogo abierto ni con texto escrito en un campo. Si tras recargar Kolex todavía trae el día anterior, vuelve a probar al minuto, hasta tres veces.',
            infoPrivacy: 'Privacidad',
            infoPrivacyText: 'Tus ajustes —esquina del panel, el aviso— y lo último leído de cada categoría se guardan solo en tu navegador. El script no hace peticiones propias ni toca tu sesión: lee lo que Kolex ya descarga, el ↻ solo le pide a la propia app que repita sus consultas, y al reinicio, con el aviso puesto, recarga la página como un F5. No hay terceros y no se envía nada al autor del script.',
            accept: 'Aceptar',
        },
        en: {
            title: 'Kolex · today',
            summary: '{login} {v}/{c}',
            resetAt: 'Reset at {h} · in {r}',
            durM: '{m} min', durH: '{h} h', durHM: '{h} h {m} min',
            pending: 'Pending',
            claim: 'Claim it',
            spin: 'Free spin',
            spinReady: 'Ready!',
            spinIn: 'in {r}',
            noCats: 'No category with «{login}» seen yet. Open a category with quests and the panel will note it.',
            bandOne: 'New day on Kolex: «{login}» still to claim in 1 category.',
            bandMany: 'New day on Kolex: «{login}» still to claim in {n} categories.',
            bandClose: 'Click to mark it as seen.',
            dialog: 'Kolex: the new day has started ({h}). «{login}» still to claim in: {lista}.',
            alertOn: 'Warn me and reload at the reset ({h})',
            move: 'Move the panel to another corner',
            info: 'Learn more',
            fold: 'Fold or unfold the panel',
            refresh: 'Read again: asks Kolex to reload your quests and the wheel. On the home page or in Quests, it also opens, one after another, the categories the app does not have in memory, and leaves you in the one you were in.',
            refreshDone: 'Read just now.',
            refreshMissing: 'Not read: {lista}. Open them, or press ↻ on the home page or in Quests.',
            refreshNoApp: 'I cannot find the Kolex app’s memory on this page. Open a category and the panel reads it when you get there.',
            tipSummary: 'Categories that have claimed «{login}» today, out of those that have it. The Kolex day runs from {corte} to {corte} UTC: {h} your time.',
            tipAlert: 'At the reset, if Kolex is open in any tab, the panel puts a mark on the tab title and a band here, reloads the page so that Kolex brings the new quests, and warns you with a dialog. If you are using the page, the reload waits until you leave it alone. With the tab in the background, the dialog waits until you come back; with several tabs open, it shows only once.',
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
            tipExtra: 'Quest finished and not claimed yet ({periodo}): {p}. Claim it in the Quests of {cat} or on the site’s «Quest complete» popup. Click the row to go to the category.',
            daily: 'daily', weekly: 'weekly', monthly: 'monthly', achievements: 'achievement',
            pack1: '1 pack', packN: '{n} packs', card1: '1 card', cardN: '{n} cards',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Name:', infoVersion: 'Version:', infoAuthor: 'Author:', infoGitHub: 'GitHub:',
            infoDescription: 'Description',
            infoDescriptionText: 'Kolex pays a daily quest for logging in —«{login}»— in every category that has quests (at the time of writing, Counter-Strike, Kings League and Esports World Cup), each in its own currency, and you have to claim it by hand by opening that category. On top of that, every day you claim counts towards that category’s weekly and monthly streak, which are the best-paying quests: missing one day can cost you both. This panel tells you, on any Kolex page, which ones you still owe today, when the wheel’s free spin is back and how long until the reset, and warns you when the new day starts.',
            infoHow: 'How it works',
            mDia: 'The Kolex day starts at {corte} UTC —{h} your time—. At that time the daily quests go back to zero and «{login}» can be claimed again. The countdown the site shows in Quests → Daily reaches zero earlier, at 00:00 UTC, but until {corte} the quests stay as you left them.',
            mLectura: 'The panel asks for nothing on its own: it reads what the Kolex app already keeps in memory to draw its pages, and it learns right away about anything that changes —a claim, a wheel spin, a quest being completed—. When you open Kolex, the app only loads the category you are in; for the others, the panel keeps the last thing it read, and after the reset it marks them «Pending» until you open them or press ↻.',
            mRefresco: 'The ↻ button asks the app to request your quests and the wheel again, as it would if you came back in. If a category is not in its memory and you are on the home page or in Quests, it opens it with its sidebar button, one after another, and when done it takes you back to the one you had: you will see the site switch category for a moment. On other pages it does not, because switching category can take you away from where you are, and it tells you which ones were left unread. It only runs when you press it: nothing repeats it on its own.',
            mCobro: 'It never claims or spins for you. Clicking a row only takes you to the category or to the wheel; you press «Claim Reward» yourself. Kolex’s terms forbid using bots or scripts on the site and «farming» rewards, and this panel stays on the side of warning you.',
            mRacha: 'Hovering a category shows how its streak is going: the days claimed this week and this month, what each streak pays and whether you can still complete it.',
            mRuleta: 'The wheel’s free spin comes back 30 minutes after the previous one. The panel knows as soon as the app does: when the wheel loads, which belongs to the Counter-Strike category, and right after every spin. Clicking its row first switches to Counter-Strike and then opens the wheel: Kolex only offers it with that category active.',
            mAviso: 'The warning needs a Kolex tab open: a browser script cannot wake up a closed page. If the tab is in the background, you see the mark on its title and the dialog shows when you come back.',
            mRecarga: 'At the reset, the panel reloads the page, just as you would with F5: without it, Kolex would keep showing the quests from yesterday, which its app keeps in memory. If it cannot at that moment —because you are using the page or the computer was asleep—, it reloads any Kolex tab opened before the reset as soon as it can. It is the only thing the script does without you pressing anything, and it goes with the warning checkbox. So as not to cut off what you are doing, with the tab in view it waits until you have gone 20 seconds without clicking or typing, and it never reloads with a dialog open or with text typed in a field. If after the reload Kolex still brings the previous day, it tries again a minute later, up to three times.',
            infoPrivacy: 'Privacy',
            infoPrivacyText: 'Your settings —panel corner, the warning— and the last thing read from each category stay in your browser only. The script makes no requests of its own and does not touch your session: it reads what Kolex already downloads, ↻ only asks the app itself to repeat its queries, and at the reset, with the warning on, it reloads the page like an F5. No third parties, and nothing is sent to the script author.',
            accept: 'OK',
        },
        de: {
            title: 'Kolex · heute',
            summary: '{login} {v}/{c}',
            resetAt: 'Reset um {h} · in {r}',
            durM: '{m} Min.',
            durH: '{h} Std.',
            durHM: '{h} Std. {m} Min.',
            pending: 'Offen',
            claim: 'Abholen',
            spin: 'Gratis-Drehung',
            spinReady: 'Bereit!',
            spinIn: 'in {r}',
            noCats: 'Ich habe noch keine Kategorie mit „{login}“ gesehen. Öffne eine Kategorie mit Missionen, und das Panel notiert sie.',
            bandOne: 'Neuer Tag auf Kolex: „{login}“ musst du noch in 1 Kategorie abholen.',
            bandMany: 'Neuer Tag auf Kolex: „{login}“ musst du noch in {n} Kategorien abholen.',
            bandClose: 'Klicke, um es als gesehen zu markieren.',
            dialog: 'Kolex: Der neue Tag hat begonnen ({h}). „{login}“ musst du noch abholen in: {lista}.',
            alertOn: 'Beim Reset warnen und neu laden ({h})',
            move: 'Panel in eine andere Ecke verschieben',
            info: 'Mehr erfahren',
            fold: 'Panel ein- oder ausklappen',
            refresh: 'Neu einlesen: bittet Kolex, deine Missionen und das Glücksrad neu zu laden. Auf der Startseite oder in Quests werden außerdem nacheinander die Kategorien geöffnet, die die App nicht im Speicher hat, und am Ende bist du wieder in der Kategorie, in der du warst.',
            refreshDone: 'Gerade eingelesen.',
            refreshMissing: 'Nicht eingelesen: {lista}. Öffne sie oder klicke auf der Startseite oder in Quests auf ↻.',
            refreshNoApp: 'Ich finde den Speicher der Kolex-App auf dieser Seite nicht. Öffne eine Kategorie, dann liest das Panel sie, sobald du dort bist.',
            tipSummary: 'Kategorien, in denen du „{login}“ heute schon abgeholt hast, von allen, die diese Mission haben. Der Kolex-Tag geht von {corte} bis {corte} UTC: bei dir {h} Uhr.',
            tipAlert: 'Wenn Kolex zur Reset-Zeit in irgendeinem Tab offen ist, setzt das Panel eine Markierung in den Tab-Titel und ein Band hier, lädt die Seite neu, damit Kolex die neuen Missionen holt, und warnt dich mit einem Dialog. Benutzt du die Seite gerade, wartet das Neuladen, bis du sie in Ruhe lässt. Ist der Tab im Hintergrund, wartet der Dialog, bis du zurückkommst; bei mehreren offenen Tabs erscheint er nur einmal.',
            tipDone: 'Heute um {h} Uhr abgeholt: {p}.',
            tipClaim: 'Bereit zum Abholen: {p}. Klicke auf die Zeile, um zur Kategorie zu gehen; dort bietet dir die Seite „Claim Reward“ an.',
            tipTodo: 'Seit dem letzten Reset ({h}) nicht abgeholt. Klicke auf die Zeile, um zur Kategorie zu gehen: Beim Öffnen bietet dir die Seite „Claim Reward“ an.',
            tipTodoPrize: 'Seit dem letzten Reset ({h}) nicht abgeholt: {p}. Klicke auf die Zeile, um zur Kategorie zu gehen: Beim Öffnen bietet dir die Seite „Claim Reward“ an.',
            tipWeek: 'Wochenserie: {v}/{c} Tage → {p}.',
            tipWeekLost: 'Wochenserie: {v}/{c} Tage. Diese Woche erreicht sie {c} nicht mehr.',
            tipMonth: 'Monatsserie: {v}/{c} Tage → {p}.',
            tipMonthLost: 'Monatsserie: {v}/{c} Tage. Diesen Monat erreicht sie {c} nicht mehr.',
            tipSpinReady: 'Du hast eine Gratis-Drehung am Glücksrad. Klicke auf die Zeile, um dorthin zu gehen.',
            tipSpinIn: 'Die nächste Gratis-Drehung gibt es um {h} Uhr (sie kommt 30 Minuten nach der vorherigen wieder).',
            tipSpinUnknown: 'Das Panel weiß noch nicht, wann du dran bist: Es erfährt es, sobald Kolex das Glücksrad lädt, das zur Kategorie Counter-Strike gehört. Klicke auf die Zeile, um dorthin zu gehen.',
            tipExtra: 'Mission abgeschlossen und nicht abgeholt ({periodo}): {p}. Hol sie unter Quests in {cat} oder in der Meldung „Quest complete“ der Seite ab. Klicke auf die Zeile, um zur Kategorie zu gehen.',
            daily: 'täglich',
            weekly: 'wöchentlich',
            monthly: 'monatlich',
            achievements: 'Erfolg',
            pack1: '1 Pack',
            packN: '{n} Packs',
            card1: '1 Karte',
            cardN: '{n} Karten',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Name:',
            infoVersion: 'Version:',
            infoAuthor: 'Autor:',
            infoGitHub: 'GitHub:',
            infoDescription: 'Beschreibung',
            infoDescriptionText: 'Kolex hat in jeder Kategorie mit Missionen (zum Zeitpunkt des Schreibens Counter-Strike, Kings League und Esports World Cup) eine tägliche Mission fürs Einloggen – „{login}“ –, die in der Währung der jeweiligen Kategorie auszahlt, und du musst sie von Hand abholen, indem du die Kategorie öffnest. Außerdem zählt jeder abgeholte Tag für die Wochen- und die Monatsserie dieser Kategorie, und das sind die Missionen, die am meisten auszahlen: Lässt du einen Tag aus, können dir beide entgehen. Dieses Panel zeigt dir auf jeder Kolex-Seite, welche dir heute noch fehlen, wann die Gratis-Drehung am Glücksrad wiederkommt und wie lange es noch bis zum Reset dauert, und warnt dich, wenn der neue Tag beginnt.',
            infoHow: 'So funktioniert es',
            mDia: 'Der Kolex-Tag beginnt um {corte} UTC – bei dir um {h} Uhr. Dann gehen die täglichen Missionen auf null zurück, und du kannst „{login}“ wieder abholen. Der Countdown, den die Seite unter Quests → Daily zeigt, erreicht null schon früher, um 00:00 UTC, aber bis {corte} bleiben die Missionen so, wie du sie gelassen hast.',
            mLectura: 'Das Panel fragt nichts von sich aus ab: Es liest, was die Kolex-App selbst schon im Speicher hat, um ihre Seiten darzustellen, und bekommt sofort mit, was sich ändert – eine Abholung, eine Drehung am Glücksrad, eine abgeschlossene Mission. Wenn du Kolex öffnest, lädt die App nur die Kategorie, in der du bist; von den anderen behält das Panel das zuletzt Gelesene und zeigt sie nach dem Reset als „Offen“, bis du sie öffnest oder auf ↻ klickst.',
            mRefresco: 'Der Knopf ↻ bittet die App, deine Missionen und das Glücksrad erneut abzufragen, so wie beim erneuten Aufrufen. Fehlt eine Kategorie im Speicher der App und bist du auf der Startseite oder in Quests, öffnet er die fehlenden eine nach der anderen über ihre Schaltfläche in der Seitenleiste und bringt dich am Ende zurück in die Kategorie, in der du warst: Du siehst die Seite kurz die Kategorie wechseln. Auf anderen Seiten tut er das nicht, weil ein Kategoriewechsel dich von dort wegholen kann, wo du gerade bist, sondern sagt dir, welche ungelesen geblieben sind. Er wirkt nur, wenn du ihn anklickst: Nichts wiederholt ihn von selbst.',
            mCobro: 'Das Panel holt nie etwas für dich ab und dreht nie für dich am Glücksrad. Ein Klick auf eine Zeile bringt dich nur zur Kategorie oder zum Glücksrad; „Claim Reward“ klickst du selbst. Die Nutzungsbedingungen von Kolex verbieten, Bots oder Skripte auf der Seite einzusetzen und Belohnungen zu „farmen“, und dieses Panel beschränkt sich aufs Warnen.',
            mRacha: 'Fährst du mit der Maus über eine Kategorie, siehst du, wie es um ihre Serie steht: die abgeholten Tage dieser Woche und dieses Monats, die Belohnung jeder Serie und ob du sie noch schaffen kannst.',
            mRuleta: 'Die Gratis-Drehung am Glücksrad kommt 30 Minuten nach der vorherigen wieder. Das Panel weiß es, sobald die App es weiß: wenn das Glücksrad geladen wird, das zur Kategorie Counter-Strike gehört, und direkt nach jeder Drehung. Ein Klick auf ihre Zeile wechselt zuerst zu Counter-Strike und öffnet dann das Glücksrad: Kolex bietet es nur an, wenn diese Kategorie aktiv ist.',
            mAviso: 'Die Warnung braucht einen offenen Kolex-Tab: Ein Browser-Skript kann keine geschlossene Seite aufwecken. Ist der Tab im Hintergrund, siehst du die Markierung in seinem Titel, und der Dialog erscheint, wenn du zurückkommst.',
            mRecarga: 'Zum Reset lädt das Panel die Seite neu, so wie du es mit F5 tun würdest: Ohne das würde Kolex weiter die Missionen von gestern zeigen, die seine App im Speicher hält. Geht es in dem Moment nicht – weil du die Seite gerade benutzt oder der Computer im Ruhezustand war –, lädt es jeden Kolex-Tab, der schon vor dem Reset offen war, neu, sobald es kann. Es ist das Einzige, was das Skript tut, ohne dass du etwas drückst, und es hängt am Kästchen der Warnung. Damit es dich nicht mitten in etwas unterbricht, wartet es bei sichtbarem Tab, bis du 20 Sekunden lang nichts geklickt oder getippt hast, und es lädt nie neu, solange ein Dialog offen ist oder in einem Feld Text steht. Bringt Kolex nach dem Neuladen noch den Vortag, versucht es es eine Minute später erneut, bis zu dreimal.',
            infoPrivacy: 'Datenschutz',
            infoPrivacyText: 'Deine Einstellungen – Panel-Ecke, die Warnung – und das zuletzt Gelesene jeder Kategorie werden nur in deinem Browser gespeichert. Das Skript stellt keine eigenen Anfragen und rührt deine Sitzung nicht an: Es liest, was Kolex ohnehin herunterlädt, ↻ bittet nur die App selbst, ihre Abfragen zu wiederholen, und zum Reset lädt es bei eingeschalteter Warnung die Seite neu wie ein F5. Es gibt keine Dritten, und an den Autor des Skripts wird nichts gesendet.',
            accept: 'OK',
        },
        fr: {
            title: 'Kolex · aujourd’hui',
            summary: '{login} {v}/{c}',
            resetAt: 'Réinitialisation à {h} · dans {r}',
            durM: '{m} min',
            durH: '{h} h',
            durHM: '{h} h {m} min',
            pending: 'À faire',
            claim: 'Réclame-le',
            spin: 'Tour gratuit',
            spinReady: 'Prêt !',
            spinIn: 'dans {r}',
            noCats: 'Je n’ai encore vu aucune catégorie avec « {login} ». Ouvre une catégorie avec des missions et le panneau la note.',
            bandOne: 'Nouveau jour sur Kolex : il te reste à récupérer « {login} » dans 1 catégorie.',
            bandMany: 'Nouveau jour sur Kolex : il te reste à récupérer « {login} » dans {n} catégories.',
            bandClose: 'Clique pour le marquer comme vu.',
            dialog: 'Kolex : le nouveau jour a commencé ({h}). Il te reste à récupérer « {login} » dans : {lista}.',
            alertOn: 'M’avertir et recharger à la réinitialisation ({h})',
            move: 'Déplacer le panneau dans un autre coin',
            info: 'En savoir plus',
            fold: 'Replier ou déplier le panneau',
            refresh: 'Relire : demande à Kolex de recharger tes missions et la roue. Sur la page d’accueil ou dans Quests, il ouvre aussi l’une après l’autre les catégories que l’appli n’a pas en mémoire, et te laisse dans celle où tu étais.',
            refreshDone: 'Lu à l’instant.',
            refreshMissing: 'Non lues : {lista}. Ouvre-les ou, sur la page d’accueil ou dans Quests, clique sur ↻.',
            refreshNoApp: 'Je ne trouve pas la mémoire de l’appli Kolex sur cette page. Ouvre une catégorie et le panneau la lit dès que tu y entres.',
            tipSummary: 'Catégories où tu as déjà récupéré « {login} » aujourd’hui, parmi celles qui ont cette mission. Le jour de Kolex va de {corte} à {corte} UTC : soit {h} chez toi.',
            tipAlert: 'À l’heure de la réinitialisation, si Kolex est ouvert dans un onglet, le panneau met une marque dans le titre de l’onglet et un bandeau ici, recharge la page pour que Kolex apporte les nouvelles missions, et t’avertit avec une boîte de dialogue. Si tu utilises la page, le rechargement attend que tu la laisses tranquille. Si l’onglet est en arrière-plan, la boîte de dialogue attend que tu reviennes ; avec plusieurs onglets ouverts, elle ne s’affiche qu’une fois.',
            tipDone: 'Récupéré aujourd’hui à {h} : {p}.',
            tipClaim: 'Prêt à récupérer : {p}. Clique sur la ligne pour aller à la catégorie ; là, le site te propose « Claim Reward ».',
            tipTodo: 'Non récupéré depuis la dernière réinitialisation ({h}). Clique sur la ligne pour aller à la catégorie : quand tu y entres, le site te propose « Claim Reward ».',
            tipTodoPrize: 'Non récupéré depuis la dernière réinitialisation ({h}) : {p}. Clique sur la ligne pour aller à la catégorie : quand tu y entres, le site te propose « Claim Reward ».',
            tipWeek: 'Série hebdomadaire : {v}/{c} jours → {p}.',
            tipWeekLost: 'Série hebdomadaire : {v}/{c} jours. Cette semaine, elle n’atteindra plus {c}.',
            tipMonth: 'Série mensuelle : {v}/{c} jours → {p}.',
            tipMonthLost: 'Série mensuelle : {v}/{c} jours. Ce mois-ci, elle n’atteindra plus {c}.',
            tipSpinReady: 'Tu as un tour gratuit à la roue. Clique sur la ligne pour y aller.',
            tipSpinIn: 'Le prochain tour gratuit arrive à {h} (il revient 30 minutes après le précédent).',
            tipSpinUnknown: 'Le panneau ne sait pas encore quand c’est ton tour : il le sait dès que Kolex charge la roue, qui appartient à la catégorie Counter-Strike. Clique sur la ligne pour y aller.',
            tipExtra: 'Mission terminée et non récupérée ({periodo}) : {p}. Récupère-la dans Quests de {cat} ou dans la notification « Quest complete » du site. Clique sur la ligne pour aller à la catégorie.',
            daily: 'quotidienne',
            weekly: 'hebdomadaire',
            monthly: 'mensuelle',
            achievements: 'succès',
            pack1: '1 paquet',
            packN: '{n} paquets',
            card1: '1 carte',
            cardN: '{n} cartes',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nom :',
            infoVersion: 'Version :',
            infoAuthor: 'Auteur :',
            infoGitHub: 'GitHub :',
            infoDescription: 'Description',
            infoDescriptionText: 'Dans chaque catégorie qui a des missions (au moment où j’écris ces lignes, Counter-Strike, Kings League et Esports World Cup), Kolex propose une mission quotidienne de connexion – « {login} » – qui paie dans la monnaie de la catégorie, et il faut la réclamer à la main en y entrant. En plus, chaque jour récupéré compte pour la série hebdomadaire et la série mensuelle de cette catégorie, qui sont les missions qui rapportent le plus : sauter un jour peut te les faire perdre. Ce panneau te dit, sur n’importe quelle page de Kolex, lesquelles il te reste à récupérer aujourd’hui, quand revient le tour gratuit de la roue et combien de temps il reste avant la réinitialisation, et il t’avertit quand le nouveau jour commence.',
            infoHow: 'Comment ça marche',
            mDia: 'Le jour de Kolex commence à {corte} UTC – soit {h} chez toi. À cette heure-là, les missions quotidiennes repartent de zéro et tu peux de nouveau récupérer « {login} ». Le compte à rebours que le site affiche dans Quests → Daily arrive à zéro plus tôt, à 00:00 UTC, mais jusqu’à {corte} les missions restent comme tu les as laissées.',
            mLectura: 'Le panneau ne demande rien de lui-même : il lit ce que l’appli Kolex elle-même a déjà en mémoire pour afficher ses pages, et apprend sur-le-champ ce qui change – une récompense récupérée, un tour de roue, une mission qui s’achève. À l’ouverture de Kolex, l’appli ne charge que la catégorie où tu es ; pour les autres, le panneau garde la dernière chose qu’il a lue, et après la réinitialisation il les marque « À faire » jusqu’à ce que tu les ouvres ou que tu cliques sur ↻.',
            mRefresco: 'Le bouton ↻ demande à l’appli de redemander tes missions et la roue, comme elle le ferait si tu revenais sur le site. Si des catégories manquent dans sa mémoire et que tu es sur la page d’accueil ou dans Quests, il les ouvre l’une après l’autre avec leur bouton de la barre latérale et, à la fin, te ramène à celle où tu étais : tu verras le site changer de catégorie un instant. Sur les autres pages, il ne le fait pas, car changer de catégorie peut t’éloigner de là où tu es, et il te dit lesquelles sont restées non lues. Il n’agit que quand tu cliques dessus : rien ne le relance tout seul.',
            mCobro: 'Le panneau ne réclame jamais rien et ne fait jamais tourner la roue à ta place. Cliquer sur une ligne ne fait que t’amener à la catégorie ou à la roue ; « Claim Reward », c’est toi qui cliques dessus. Les conditions d’utilisation de Kolex interdisent d’utiliser des bots ou des scripts sur le site et de « farmer » des récompenses, et ce panneau s’en tient à t’avertir.',
            mRacha: 'En survolant une catégorie avec la souris, tu vois où en est sa série : les jours récupérés cette semaine et ce mois-ci, la récompense de chaque série et si tu peux encore la compléter.',
            mRuleta: 'Le tour gratuit de la roue revient 30 minutes après le précédent. Le panneau le sait dès que l’appli le sait : au chargement de la roue, qui appartient à la catégorie Counter-Strike, et juste après chaque tour. Cliquer sur sa ligne passe d’abord à Counter-Strike, puis ouvre la roue : Kolex ne la propose qu’avec cette catégorie active.',
            mAviso: 'L’alerte a besoin d’un onglet Kolex ouvert : un script de navigateur ne peut pas réveiller une page fermée. Si l’onglet est en arrière-plan, tu vois la marque dans son titre et la boîte de dialogue s’affiche à ton retour.',
            mRecarga: 'À la réinitialisation, le panneau recharge la page, comme tu le ferais avec F5 : sans cela, Kolex continuerait d’afficher les missions d’hier, que son appli garde en mémoire. S’il ne peut pas à ce moment-là – parce que tu utilises la page ou que l’ordinateur était en veille –, il recharge dès qu’il peut tout onglet Kolex ouvert avant la réinitialisation. C’est la seule chose que le script fait sans que tu appuies sur quoi que ce soit, et elle va avec la case de l’alerte. Pour ne pas t’interrompre, quand l’onglet est visible il attend que tu sois resté 20 secondes sans cliquer ni taper, et il ne recharge jamais avec une boîte de dialogue ouverte ni avec du texte saisi dans un champ. Si après le rechargement Kolex affiche encore la veille, il réessaie une minute plus tard, jusqu’à trois fois.',
            infoPrivacy: 'Confidentialité',
            infoPrivacyText: 'Tes réglages – coin du panneau, l’alerte – et la dernière lecture de chaque catégorie restent uniquement dans ton navigateur. Le script ne fait aucune requête de son côté et ne touche pas à ta session : il lit ce que Kolex télécharge déjà, ↻ ne fait que demander à l’appli elle-même de refaire ses requêtes, et à la réinitialisation, avec l’alerte activée, il recharge la page comme un F5. Aucun tiers, et rien n’est envoyé à l’auteur du script.',
            accept: 'D’accord',
        },
        it: {
            title: 'Kolex · oggi',
            summary: '{login} {v}/{c}',
            resetAt: 'Reset alle {h} · tra {r}',
            durM: '{m} min',
            durH: '{h} h',
            durHM: '{h} h {m} min',
            pending: 'Da fare',
            claim: 'Riscuoti',
            spin: 'Giro gratis',
            spinReady: 'Pronto!',
            spinIn: 'tra {r}',
            noCats: 'Non ho ancora visto nessuna categoria con «{login}». Entra in una categoria con missioni e il pannello se la segna.',
            bandOne: 'Nuovo giorno su Kolex: devi ancora riscuotere «{login}» in 1 categoria.',
            bandMany: 'Nuovo giorno su Kolex: devi ancora riscuotere «{login}» in {n} categorie.',
            bandClose: 'Fai clic per segnarlo come visto.',
            dialog: 'Kolex: è iniziato il nuovo giorno ({h}). Devi ancora riscuotere «{login}» in: {lista}.',
            alertOn: 'Avvisami e ricarica al reset ({h})',
            move: 'Sposta il pannello in un altro angolo',
            info: 'Scopri di più',
            fold: 'Comprimi o espandi il pannello',
            refresh: 'Rileggi: chiede a Kolex di ricaricare le tue missioni e la ruota. Nella pagina iniziale o in Quests, inoltre, apre una dopo l’altra le categorie che l’app non ha in memoria e ti lascia in quella in cui eri.',
            refreshDone: 'Letto ora.',
            refreshMissing: 'Non lette: {lista}. Aprile, oppure premi ↻ nella pagina iniziale o in Quests.',
            refreshNoApp: 'Non trovo la memoria dell’app di Kolex in questa pagina. Apri una categoria e il pannello la legge quando entri.',
            tipSummary: 'Categorie in cui hai già riscosso oggi «{login}», su quelle che ce l’hanno. Il giorno di Kolex va dalle {corte} alle {corte} UTC: le {h} nel tuo fuso orario.',
            tipAlert: 'All’ora del reset, se hai Kolex aperto in qualche scheda, il pannello mette un segno nel titolo della scheda e una fascia qui, ricarica la pagina perché Kolex porti le nuove missioni e ti avvisa con una finestra di dialogo. Se stai usando la pagina, la ricarica aspetta che tu la lasci stare. Se la scheda è in secondo piano, la finestra aspetta che tu torni; con più schede aperte, compare una sola volta.',
            tipDone: 'Riscosso oggi alle {h}: {p}.',
            tipClaim: 'Pronto da riscuotere: {p}. Fai clic sulla riga per andare alla categoria; lì il sito ti offre «Claim Reward».',
            tipTodo: 'Non riscosso dall’ultimo reset ({h}). Fai clic sulla riga per andare alla categoria: quando entri, il sito ti offre «Claim Reward».',
            tipTodoPrize: 'Non riscosso dall’ultimo reset ({h}): {p}. Fai clic sulla riga per andare alla categoria: quando entri, il sito ti offre «Claim Reward».',
            tipWeek: 'Serie settimanale: {v}/{c} giorni → {p}.',
            tipWeekLost: 'Serie settimanale: {v}/{c} giorni. Questa settimana non arriva più a {c}.',
            tipMonth: 'Serie mensile: {v}/{c} giorni → {p}.',
            tipMonthLost: 'Serie mensile: {v}/{c} giorni. Questo mese non arriva più a {c}.',
            tipSpinReady: 'Hai un giro gratis sulla ruota. Fai clic sulla riga per andarci.',
            tipSpinIn: 'Il prossimo giro gratis arriva alle {h} (torna 30 minuti dopo il precedente).',
            tipSpinUnknown: 'Il pannello non sa ancora quando tocca a te: lo scopre appena Kolex carica la ruota, che è della categoria Counter-Strike. Fai clic sulla riga per andarci.',
            tipExtra: 'Missione completata e non riscossa ({periodo}): {p}. Riscuotila in Quests di {cat} o nell’avviso «Quest complete» del sito. Fai clic sulla riga per andare alla categoria.',
            daily: 'giornaliera',
            weekly: 'settimanale',
            monthly: 'mensile',
            achievements: 'obiettivo',
            pack1: '1 bustina',
            packN: '{n} bustine',
            card1: '1 carta',
            cardN: '{n} carte',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nome:',
            infoVersion: 'Versione:',
            infoAuthor: 'Autore:',
            infoGitHub: 'GitHub:',
            infoDescription: 'Descrizione',
            infoDescriptionText: 'Kolex paga una missione giornaliera per l’accesso — «{login}» — in ogni categoria che ha missioni (mentre scrivo, Counter-Strike, Kings League ed Esports World Cup), ciascuna nella sua valuta, e va riscossa a mano entrando nella categoria. Inoltre, ogni giorno riscosso conta per la serie settimanale e per quella mensile di quella categoria, che sono le missioni che pagano di più: saltare un giorno può fartele perdere. Questo pannello ti dice, in qualsiasi pagina di Kolex, quali ti mancano oggi, quando torna il giro gratis della ruota e quanto manca al reset, e ti avvisa quando inizia il nuovo giorno.',
            infoHow: 'Come funziona',
            mDia: 'Il giorno di Kolex inizia alle {corte} UTC — le {h} nel tuo fuso orario. A quell’ora le missioni giornaliere tornano a zero e «{login}» si può riscuotere di nuovo. Il conto alla rovescia che il sito mostra in Quests → Daily arriva a zero prima, alle 00:00 UTC, ma fino alle {corte} le missioni restano come le hai lasciate.',
            mLectura: 'Il pannello non chiede nulla per conto suo: legge ciò che l’app di Kolex ha già in memoria per mostrare le sue pagine, e si accorge subito di ciò che cambia — una riscossione, un giro della ruota, una missione che si completa. Quando apri Kolex, l’app carica solo la categoria in cui sei; per le altre, il pannello tiene l’ultima cosa che ha letto, e dopo il reset le segna come «Da fare» finché non le apri o premi ↻.',
            mRefresco: 'Il pulsante ↻ chiede all’app di richiedere di nuovo le tue missioni e la ruota, come farebbe se rientrassi. Se una categoria non è nella sua memoria e sei nella pagina iniziale o in Quests, la apre con il suo pulsante della barra laterale, una dopo l’altra, e alla fine ti riporta a quella in cui eri: vedrai il sito cambiare categoria per un momento. Nelle altre pagine non lo fa, perché cambiare categoria può portarti via da dove sei, e ti dice quali sono rimaste da leggere. Funziona solo quando lo premi: niente lo ripete da solo.',
            mCobro: 'Non riscuote né gira mai al posto tuo. Fare clic su una riga ti porta solo alla categoria o alla ruota; il «Claim Reward» lo premi tu. I termini di Kolex vietano di usare bot o script sul sito e di «coltivare» ricompense, e questo pannello si limita ad avvisare.',
            mRacha: 'Passando il mouse su una categoria vedi come va la sua serie: i giorni riscossi questa settimana e questo mese, il premio di ogni serie e se puoi ancora completarla.',
            mRuleta: 'Il giro gratis della ruota torna 30 minuti dopo il precedente. Il pannello lo sa appena lo sa l’app: quando carica la ruota, che è della categoria Counter-Strike, e subito dopo ogni giro. Fare clic sulla sua riga passa prima a Counter-Strike e poi apre la ruota: Kolex la offre solo con quella categoria attiva.',
            mAviso: 'L’avviso ha bisogno di una scheda di Kolex aperta: uno script del browser non può risvegliare una pagina chiusa. Se la scheda è in secondo piano, vedi il segno nel suo titolo e la finestra di dialogo compare quando torni.',
            mRecarga: 'Al reset, il pannello ricarica la pagina, come faresti tu con F5: senza, Kolex continuerebbe a mostrare le missioni di ieri, che la sua app tiene in memoria. Se in quel momento non può — perché stai usando la pagina o il computer era in standby —, ricarica appena può ogni scheda di Kolex aperta da prima del reset. È l’unica cosa che lo script fa senza che tu prema nulla, e va con la casella dell’avviso. Per non interromperti, con la scheda in vista aspetta che tu sia rimasto 20 secondi senza cliccare né scrivere, e non ricarica mai con una finestra di dialogo aperta o con del testo scritto in un campo. Se dopo la ricarica Kolex porta ancora il giorno prima, riprova un minuto dopo, fino a tre volte.',
            infoPrivacy: 'Privacy',
            infoPrivacyText: 'Le tue impostazioni — l’angolo del pannello, l’avviso — e l’ultima cosa letta da ogni categoria restano salvate solo nel tuo browser. Lo script non fa richieste proprie né tocca la tua sessione: legge ciò che Kolex scarica già, ↻ chiede solo all’app stessa di ripetere le sue richieste, e al reset, con l’avviso attivo, ricarica la pagina come un F5. Non ci sono terze parti e non viene inviato nulla all’autore dello script.',
            accept: 'OK',
        },
        pt: {
            title: 'Kolex · hoje',
            summary: '{login} {v}/{c}',
            resetAt: 'Reinício às {h} · em {r}',
            durM: '{m} min',
            durH: '{h} h',
            durHM: '{h} h {m} min',
            pending: 'Pendente',
            claim: 'Resgate',
            spin: 'Giro grátis',
            spinReady: 'Pronto!',
            spinIn: 'em {r}',
            noCats: 'Ainda não vi nenhuma categoria com “{login}”. Entre em uma categoria com missões e o painel toma nota.',
            bandOne: 'Novo dia no Kolex: você ainda precisa resgatar “{login}” em 1 categoria.',
            bandMany: 'Novo dia no Kolex: você ainda precisa resgatar “{login}” em {n} categorias.',
            bandClose: 'Clique para marcar como visto.',
            dialog: 'Kolex: o novo dia começou ({h}). Você ainda precisa resgatar “{login}” em: {lista}.',
            alertOn: 'Me avisar e recarregar no reinício ({h})',
            move: 'Mover o painel para outro canto',
            info: 'Saiba mais',
            fold: 'Recolher ou expandir o painel',
            refresh: 'Ler de novo: pede ao Kolex que recarregue suas missões e a roleta. Na página inicial ou em Quests, também abre, uma após a outra, as categorias que o app não tem na memória e deixa você na que estava.',
            refreshDone: 'Lido agora.',
            refreshMissing: 'Não lidas: {lista}. Abra essas categorias ou clique em ↻ na página inicial ou em Quests.',
            refreshNoApp: 'Não encontro a memória do app do Kolex nesta página. Abra uma categoria e o painel a lê quando você entrar.',
            tipSummary: 'Categorias em que você já resgatou “{login}” hoje, entre as que têm essa missão. O dia do Kolex vai das {corte} às {corte} UTC: às {h} no seu horário.',
            tipAlert: 'Na hora do reinício, se você tiver o Kolex aberto em alguma aba, o painel põe uma marca no título da aba e uma faixa aqui, recarrega a página para o Kolex trazer as missões novas e avisa com uma caixa de diálogo. Se você estiver usando a página, a recarga espera você deixá-la parada. Com a aba em segundo plano, o diálogo espera você voltar; com várias abas abertas, aparece uma vez só.',
            tipDone: 'Resgatado hoje às {h}: {p}.',
            tipClaim: 'Pronto para resgatar: {p}. Clique na linha para ir à categoria; lá o site oferece “Claim Reward”.',
            tipTodo: 'Não resgatado desde o último reinício ({h}). Clique na linha para ir à categoria: ao entrar, o site oferece “Claim Reward”.',
            tipTodoPrize: 'Não resgatado desde o último reinício ({h}): {p}. Clique na linha para ir à categoria: ao entrar, o site oferece “Claim Reward”.',
            tipWeek: 'Sequência semanal: {v}/{c} dias → {p}.',
            tipWeekLost: 'Sequência semanal: {v}/{c} dias. Nesta semana já não dá para chegar a {c}.',
            tipMonth: 'Sequência mensal: {v}/{c} dias → {p}.',
            tipMonthLost: 'Sequência mensal: {v}/{c} dias. Neste mês já não dá para chegar a {c}.',
            tipSpinReady: 'Você tem um giro grátis na roleta. Clique na linha para ir até ela.',
            tipSpinIn: 'O próximo giro grátis chega às {h} (volta 30 minutos depois do anterior).',
            tipSpinUnknown: 'O painel ainda não sabe quando é a sua vez: descobre assim que o Kolex carrega a roleta, que é da categoria Counter-Strike. Clique na linha para ir até ela.',
            tipExtra: 'Missão concluída e não resgatada ({periodo}): {p}. Resgate-a em Quests de {cat} ou no aviso “Quest complete” do site. Clique na linha para ir à categoria.',
            daily: 'diária',
            weekly: 'semanal',
            monthly: 'mensal',
            achievements: 'de conquistas',
            pack1: '1 pacote',
            packN: '{n} pacotes',
            card1: '1 carta',
            cardN: '{n} cartas',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nome:',
            infoVersion: 'Versão:',
            infoAuthor: 'Autor:',
            infoGitHub: 'GitHub:',
            infoDescription: 'Descrição',
            infoDescriptionText: 'O Kolex paga uma missão diária por entrar — “{login}” — em cada categoria que tem missões (no momento em que escrevo, Counter-Strike, Kings League e Esports World Cup), cada uma na sua moeda, e é preciso resgatá-la à mão entrando na categoria. Além disso, cada dia resgatado conta para a sequência semanal e a mensal daquela categoria, que são as missões que mais pagam: pular um dia pode deixar você sem elas. Este painel mostra, em qualquer página do Kolex, quais ainda faltam hoje, quando volta o giro grátis da roleta e quanto falta para o reinício, e avisa você quando o novo dia começa.',
            infoHow: 'Como funciona',
            mDia: 'O dia do Kolex começa às {corte} UTC — às {h} no seu horário. Nesse horário, as missões diárias voltam a zero e dá para resgatar “{login}” de novo. A contagem regressiva que o site mostra em Quests → Daily chega a zero antes, às 00:00 UTC, mas até as {corte} as missões continuam como você as deixou.',
            mLectura: 'O painel não pede nada por conta própria: lê o que o próprio app do Kolex já tem na memória para desenhar suas páginas, e fica sabendo na hora do que muda — um resgate, um giro da roleta, uma missão que se completa. Ao abrir o Kolex, o app só carrega a categoria em que você está; das outras, o painel fica com a última coisa que leu, e depois do reinício as marca como “Pendente” até você abri-las ou clicar em ↻.',
            mRefresco: 'O botão ↻ pede ao app que solicite de novo suas missões e a roleta, como faria se você entrasse de novo. Se alguma categoria não estiver na memória dele e você estiver na página inicial ou em Quests, ele a abre pelo botão dela na barra lateral, uma após a outra, e no fim leva você de volta àquela em que estava: você vai ver o site trocar de categoria por um momento. Em outras páginas ele não faz isso, porque trocar de categoria pode tirar você de onde está, e diz quais ficaram sem ler. Só funciona quando você clica nele: nada o repete sozinho.',
            mCobro: 'Nunca resgata nem gira por você. Clicar em uma linha só leva você à categoria ou à roleta; o “Claim Reward” quem clica é você. Os termos do Kolex proíbem usar bots ou scripts no site e “cultivar” recompensas, e este painel se limita a avisar.',
            mRacha: 'Ao passar o mouse sobre uma categoria, você vê como vai a sequência dela: os dias resgatados nesta semana e neste mês, o prêmio de cada sequência e se ainda dá para completá-la.',
            mRuleta: 'O giro grátis da roleta volta 30 minutos depois do anterior. O painel fica sabendo assim que o app fica: ao carregar a roleta, que é da categoria Counter-Strike, e logo depois de cada giro. Clicar na linha dele leva você primeiro para Counter-Strike e depois para a roleta: o Kolex só a oferece com essa categoria ativa.',
            mAviso: 'O aviso precisa de uma aba do Kolex aberta: um script do navegador não consegue acordar uma página fechada. Se a aba estiver em segundo plano, você vê a marca no título dela e o diálogo aparece quando você voltar.',
            mRecarga: 'No reinício, o painel recarrega a página, como você faria com F5: sem isso, o Kolex continuaria mostrando as missões de ontem, que o app dele guarda na memória. Se não puder naquele momento — porque você está usando a página ou o computador estava em repouso —, recarrega assim que puder qualquer aba do Kolex aberta desde antes do reinício. É a única coisa que o script faz sem você apertar nada, e vai junto com a caixa de seleção do aviso. Para não cortar o que você estiver fazendo, com a aba à vista ele espera você ficar 20 segundos sem clicar nem digitar, e nunca recarrega com uma caixa de diálogo aberta nem com texto digitado num campo. Se depois de recarregar o Kolex ainda trouxer o dia anterior, tenta de novo um minuto depois, até três vezes.',
            infoPrivacy: 'Privacidade',
            infoPrivacyText: 'Suas configurações — o canto do painel, o aviso — e a última leitura de cada categoria ficam salvas só no seu navegador. O script não faz requisições próprias nem mexe na sua sessão: lê o que o Kolex já baixa, o ↻ só pede ao próprio app que repita as consultas dele, e no reinício, com o aviso ligado, recarrega a página como um F5. Não há terceiros e nada é enviado ao autor do script.',
            accept: 'Aceitar',
        },
        ru: {
            title: 'Kolex · сегодня',
            summary: '{login} {v}/{c}',
            resetAt: 'Сброс в {h} · через {r}',
            durM: '{m} мин',
            durH: '{h} ч',
            durHM: '{h} ч {m} мин',
            pending: 'Не забрано',
            claim: 'Забери',
            spin: 'Бесплатный спин',
            spinReady: 'Доступен!',
            spinIn: 'через {r}',
            noCats: 'Пока не вижу ни одной категории с заданием «{login}». Зайди в категорию с заданиями, и панель её запомнит.',
            bandOne: 'Новый день в Kolex: осталось забрать награду за задание «{login}» в 1 категории.',
            bandMany: 'Новый день в Kolex: осталось забрать награду за задание «{login}» в {n} категориях.',
            bandClose: 'Нажми, чтобы отметить как просмотренное.',
            dialog: 'Kolex: начался новый день ({h}). Категории, где осталось забрать награду за задание «{login}»: {lista}.',
            alertOn: 'Оповещать и обновлять при сбросе ({h})',
            move: 'Переместить панель в другой угол',
            info: 'Подробнее',
            fold: 'Свернуть или развернуть панель',
            refresh: 'Перечитать: просит Kolex заново загрузить твои задания и рулетку. На главной странице или в Quests ещё и открывает по очереди категории, которых нет в памяти приложения, и оставляет тебя в той, что была открыта.',
            refreshDone: 'Прочитано только что.',
            refreshMissing: 'Не прочитано: {lista}. Открой их или нажми ↻ на главной странице или в Quests.',
            refreshNoApp: 'Не нахожу память приложения Kolex на этой странице. Открой категорию, и панель прочитает её, как только ты зайдёшь.',
            tipSummary: 'Категории, где награда за задание «{login}» сегодня уже забрана, из тех, где это задание есть. День в Kolex идёт с {corte} до {corte} UTC: по твоему времени это {h}.',
            tipAlert: 'В момент сброса, если Kolex открыт в какой-нибудь вкладке, панель ставит отметку в заголовке вкладки и баннер здесь, перезагружает страницу, чтобы Kolex подгрузил новые задания, и оповещает тебя диалогом. Если ты пользуешься страницей, перезагрузка подождёт, пока ты её не оставишь. Если вкладка в фоне, диалог подождёт, пока ты вернёшься; если открыто несколько вкладок, он появится только один раз.',
            tipDone: 'Забрано сегодня в {h}: {p}.',
            tipClaim: 'Можно забрать: {p}. Нажми на строку, чтобы перейти в категорию; там сайт предложит тебе «Claim Reward».',
            tipTodo: 'Не забрано с последнего сброса ({h}). Нажми на строку, чтобы перейти в категорию: когда зайдёшь, сайт предложит тебе «Claim Reward».',
            tipTodoPrize: 'Не забрано с последнего сброса ({h}): {p}. Нажми на строку, чтобы перейти в категорию: когда зайдёшь, сайт предложит тебе «Claim Reward».',
            tipWeek: 'Еженедельная серия: {v}/{c} дн. → {p}.',
            tipWeekLost: 'Еженедельная серия: {v}/{c} дн. На этой неделе она уже не дойдёт до {c}.',
            tipMonth: 'Ежемесячная серия: {v}/{c} дн. → {p}.',
            tipMonthLost: 'Ежемесячная серия: {v}/{c} дн. В этом месяце она уже не дойдёт до {c}.',
            tipSpinReady: 'У тебя есть бесплатный спин рулетки. Нажми на строку, чтобы перейти к ней.',
            tipSpinIn: 'Следующий бесплатный спин будет в {h} (он возвращается через 30 минут после предыдущего).',
            tipSpinUnknown: 'Панель пока не знает, когда будет твой спин: узнает, как только Kolex загрузит рулетку, а она относится к категории Counter-Strike. Нажми на строку, чтобы перейти к ней.',
            tipExtra: 'Задание ({periodo}) выполнено, а награда не забрана: {p}. Забери её в Quests категории {cat} или в уведомлении «Quest complete» на сайте. Нажми на строку, чтобы перейти в категорию.',
            daily: 'ежедневное',
            weekly: 'еженедельное',
            monthly: 'ежемесячное',
            achievements: 'достижение',
            pack1: '1 пак',
            packN: 'пак ×{n}',
            card1: '1 карта',
            cardN: 'карта ×{n}',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Название:',
            infoVersion: 'Версия:',
            infoAuthor: 'Автор:',
            infoGitHub: 'GitHub:',
            infoDescription: 'Описание',
            infoDescriptionText: 'Kolex платит за вход: в каждой категории, где есть задания (на момент написания это Counter-Strike, Kings League и Esports World Cup), есть ежедневное задание «{login}» с наградой в валюте этой категории, и забирать её нужно вручную, зайдя в категорию. Кроме того, каждый день с забранной наградой идёт в зачёт еженедельной и ежемесячной серий этой категории, а это самые щедрые задания: пропустишь день — и можешь остаться без них. Эта панель на любой странице Kolex показывает, в каких категориях тебе осталось забрать награду сегодня, когда вернётся бесплатный спин рулетки и сколько времени до сброса, и оповещает тебя, когда начинается новый день.',
            infoHow: 'Как это работает',
            mDia: 'День в Kolex начинается в {corte} UTC — в {h} по твоему времени. В этот момент ежедневные задания обнуляются, и награду за задание «{login}» снова можно забрать. Обратный отсчёт, который сайт показывает в Quests → Daily, доходит до нуля раньше, в 00:00 UTC, но до {corte} задания остаются такими, какими были.',
            mLectura: 'Панель сама ничего не запрашивает: она читает то, что приложение Kolex уже держит в памяти, чтобы отрисовывать свои страницы, и сразу узнаёт обо всём, что меняется, — о забранной награде, о спине рулетки, о выполненном задании. Когда ты открываешь Kolex, приложение загружает только категорию, в которой ты находишься; по остальным панель хранит последнее прочитанное, а после сброса помечает их как «Не забрано», пока ты их не откроешь или не нажмёшь ↻.',
            mRefresco: 'Кнопка ↻ просит приложение заново запросить твои задания и рулетку, как при повторном входе. Если какой-то категории нет в его памяти, а ты на главной странице или в Quests, кнопка открывает такие категории по очереди, каждую — своей кнопкой в боковом меню, а в конце возвращает тебя в ту, что была открыта: ты увидишь, как сайт ненадолго переключает категории. На других страницах она этого не делает, потому что смена категории может увести тебя оттуда, где ты сейчас, и сообщает, какие категории остались непрочитанными. Срабатывает только тогда, когда ты её нажимаешь: ничто не повторяет это само по себе.',
            mCobro: 'Панель никогда не забирает награды и не крутит рулетку за тебя. Нажатие на строку только переносит тебя в категорию или к рулетке; «Claim Reward» нажимаешь ты. Условия Kolex запрещают использовать на сайте ботов или скрипты и «фармить» награды, и эта панель ограничивается предупреждениями.',
            mRacha: 'Когда наводишь курсор на категорию, ты видишь, как идёт её серия: дни с забранной наградой на этой неделе и в этом месяце, награду за каждую серию и то, можешь ли ты ещё её завершить.',
            mRuleta: 'Бесплатный спин рулетки возвращается через 30 минут после предыдущего. Панель узнаёт об этом, как только узнаёт приложение: при загрузке рулетки, которая относится к категории Counter-Strike, и сразу после каждого спина. Если нажать на его строку, панель сначала переключит категорию на Counter-Strike, а потом откроет рулетку: Kolex показывает её, только когда выбрана эта категория.',
            mAviso: 'Для оповещения нужна открытая вкладка Kolex: скрипт в браузере не может разбудить закрытую страницу. Если вкладка в фоне, ты увидишь отметку в её заголовке, а диалог появится, когда ты вернёшься.',
            mRecarga: 'В момент сброса панель перезагружает страницу — так же, как ты сделал бы это клавишей F5: без этого Kolex продолжал бы показывать вчерашние задания, которые его приложение держит в памяти. Если в этот момент не получается — ты пользуешься страницей или компьютер был в спящем режиме, — он перезагружает любую вкладку Kolex, открытую ещё до сброса, как только сможет. Это единственное, что скрипт делает без твоего нажатия, и оно привязано к флажку оповещения. Чтобы не прерывать тебя на полпути, при видимой вкладке он ждёт, пока ты 20 секунд ничего не нажимаешь и не печатаешь, и никогда не перезагружает страницу, если открыт диалог или в поле набран текст. Если после перезагрузки Kolex всё ещё показывает предыдущий день, он пробует снова через минуту, до трёх раз.',
            infoPrivacy: 'Конфиденциальность',
            infoPrivacyText: 'Твои настройки — угол панели, оповещение — и последнее прочитанное по каждой категории хранятся только в твоём браузере. Скрипт не делает собственных запросов и не трогает твою сессию: он читает то, что Kolex и так загружает, ↻ лишь просит само приложение повторить свои запросы, а при сбросе, если оповещение включено, он перезагружает страницу, как F5. Никаких третьих лиц, и автору скрипта ничего не отправляется.',
            accept: 'Принять',
        },
        zh: {
            title: 'Kolex · 今日',
            summary: '{login} {v}/{c}',
            resetAt: '{h} 重置 · 还有 {r}',
            durM: '{m} 分钟',
            durH: '{h} 小时',
            durHM: '{h} 小时 {m} 分钟',
            pending: '未领取',
            claim: '去领取',
            spin: '免费抽奖',
            spinReady: '可以抽了！',
            spinIn: '{r}后',
            noCats: '还没见过带有「{login}」的分类。进入一个有任务的分类，面板就会记下它。',
            bandOne: 'Kolex 新的一天：你还有 1 个分类的「{login}」没领取。',
            bandMany: 'Kolex 新的一天：你还有 {n} 个分类的「{login}」没领取。',
            bandClose: '点击即标为已看过。',
            dialog: 'Kolex：新的一天开始了（{h}）。你还没领取「{login}」的分类：{lista}。',
            alertOn: '重置时提醒我并刷新（{h}）',
            move: '把面板移到另一个角落',
            info: '了解更多',
            fold: '折叠或展开面板',
            refresh: '重新读取：让 Kolex 重新加载你的任务和转盘。在首页或 Quests 中，还会逐个打开应用内存里没有的分类，并让你停留在原来所在的分类。',
            refreshDone: '刚刚已读取。',
            refreshMissing: '未读取：{lista}。打开它们，或在首页或 Quests 中点击 ↻。',
            refreshNoApp: '在这个页面上找不到 Kolex 应用的内存。打开一个分类，进入时面板就会读取。',
            tipSummary: '在有「{login}」的分类中，今天已领取的数量。Kolex 的一天是 {corte} 到 {corte} UTC：即你当地时间的 {h}。',
            tipAlert: '到了重置时间，如果你在任意标签页中开着 Kolex，面板会在标签页标题上加一个标记，在这里显示一条横幅，并刷新页面让 Kolex 载入新的任务，然后用一个对话框提醒你。如果你正在使用页面，刷新会等你停下来再进行。如果标签页在后台，对话框会等你回来；打开多个标签页时，它只会出现一次。',
            tipDone: '今天 {h} 已领取：{p}。',
            tipClaim: '可以领取：{p}。点击此行前往该分类；站点会在那里为你提供「Claim Reward」。',
            tipTodo: '自上次重置（{h}）以来未领取。点击此行前往该分类：进入后，站点会为你提供「Claim Reward」。',
            tipTodoPrize: '自上次重置（{h}）以来未领取：{p}。点击此行前往该分类：进入后，站点会为你提供「Claim Reward」。',
            tipWeek: '每周连续登录：{v}/{c} 天 → {p}。',
            tipWeekLost: '每周连续登录：{v}/{c} 天。本周已无法达到 {c}。',
            tipMonth: '每月连续登录：{v}/{c} 天 → {p}。',
            tipMonthLost: '每月连续登录：{v}/{c} 天。本月已无法达到 {c}。',
            tipSpinReady: '你有一次转盘免费抽奖。点击此行前往转盘。',
            tipSpinIn: '下一次免费抽奖在 {h} 到来（上一次之后 30 分钟恢复）。',
            tipSpinUnknown: '面板还不知道什么时候轮到你：Kolex 一加载转盘它就会知道，转盘属于 Counter-Strike 分类。点击此行前往转盘。',
            tipExtra: '任务已完成但未领取（{periodo}）：{p}。可在 {cat} 的 Quests 中或站点的「Quest complete」提示中领取。点击此行前往该分类。',
            daily: '每日',
            weekly: '每周',
            monthly: '每月',
            achievements: '成就',
            pack1: '1 个卡包',
            packN: '{n} 个卡包',
            card1: '1 张卡牌',
            cardN: '{n} 张卡牌',
            infoTitle: 'Kolex Daily Checklist',
            infoName: '名称：',
            infoVersion: '版本：',
            infoAuthor: '作者：',
            infoGitHub: 'GitHub：',
            infoDescription: '说明',
            infoDescriptionText: 'Kolex 为每天登录发奖：每个有任务的分类（撰写本文时是 Counter-Strike、Kings League 和 Esports World Cup）都有一个每日登录任务——「{login}」——各用自己的货币发奖，而且必须进入该分类手动领取。此外，每个领取过的日子都会计入该分类的每周和每月连续登录，这两项是奖励最高的任务：漏掉一天就可能拿不到它们。这个面板会在 Kolex 的任意页面上告诉你今天还有哪些没领、转盘的免费抽奖什么时候恢复、离重置还有多久，并在新的一天开始时提醒你。',
            infoHow: '工作原理',
            mDia: 'Kolex 的一天从 {corte} UTC 开始——即你当地时间的 {h}。此时每日任务归零，「{login}」又可以领取了。站点在 Quests → Daily 中显示的倒计时会提前归零，也就是 00:00 UTC，但在 {corte} 之前，任务都会保持你离开时的样子。',
            mLectura: '面板不会自己去请求任何东西：它读取 Kolex 应用为显示页面而本就保存在内存中的数据，并立即得知任何变化——一次领取、一次转盘抽奖、一个任务完成。打开 Kolex 时，应用只加载你所在的分类；对于其他分类，面板保留上次读取的内容，重置后会把它们标为「未领取」，直到你打开它们或点击 ↻。',
            mRefresco: '↻ 按钮会让应用重新请求你的任务和转盘，就像你重新进入时那样。如果有分类不在它的内存里，而你在首页或 Quests 中，它会用侧边栏中各分类的按钮逐个打开它们，完成后把你带回原来的分类：你会看到站点短暂地切换分类。在其他页面上，它不会这样做，因为切换分类可能会把你从当前位置带走；它会告诉你哪些分类没有读取到。它只在你点击时运行：不会有任何东西自动重复它。',
            mCobro: '它从不替你领取或抽奖。点击某一行只会带你前往该分类或转盘；「Claim Reward」由你自己点。Kolex 的条款禁止在站点上使用机器人或脚本，也禁止「刷」奖励，而这个面板只做提醒。',
            mRacha: '鼠标悬停在某个分类上，就能看到它的连续登录进度：本周和本月已领取的天数、每项连续登录的奖励，以及你是否还能完成。',
            mRuleta: '转盘的免费抽奖在上一次之后 30 分钟恢复。应用一知道，面板就知道：在转盘加载时（转盘属于 Counter-Strike 分类），以及每次抽奖刚结束时。点击这一行时，面板会先切换到 Counter-Strike，再打开转盘：只有在这个分类下，Kolex 才提供转盘。',
            mAviso: '提醒需要一个打开着的 Kolex 标签页：浏览器脚本无法唤醒已关闭的页面。如果标签页在后台，你会在它的标题上看到标记，对话框会在你回来时弹出。',
            mRecarga: '到了重置时间，面板会刷新页面，就像你按 F5 一样：不刷新的话，Kolex 会继续显示昨天的任务，因为它的应用把这些任务留在内存里。如果当时刷新不了——因为你正在使用页面，或者电脑处于睡眠状态——它会在能刷新时，刷新所有在重置之前就打开的 Kolex 标签页。这是脚本唯一一件不用你点击就会做的事，并且跟提醒的复选框绑定。为了不打断你正在做的事，标签页可见时，它会等你 20 秒没有点击或打字再刷新；有对话框打开或输入框里有文字时，它绝不会刷新。如果刷新后 Kolex 仍显示前一天的内容，它会在一分钟后再试，最多三次。',
            infoPrivacy: '隐私',
            infoPrivacyText: '你的设置——面板所在的角落、提醒——以及每个分类最后读取的内容，都只保存在你的浏览器里。脚本不会自己发出请求，也不会碰你的会话：它读取的是 Kolex 本来就会下载的内容，↻ 只是让应用本身重复它的查询，而在重置时，如果开启了提醒，它会像按 F5 一样刷新页面。不涉及任何第三方，也不会向脚本作者发送任何内容。',
            accept: '确定',
        },
        ar: {
            title: 'Kolex · اليوم',
            summary: '{login} {v}/{c}',
            resetAt: 'إعادة التعيين الساعة {h} · بعد {r}',
            durM: '{m} د',
            durH: '{h} س',
            durHM: '{h} س {m} د',
            pending: 'معلّق',
            claim: 'استلمها',
            spin: 'لفّة مجانية',
            spinReady: 'جاهزة!',
            spinIn: 'بعد {r}',
            noCats: 'لم أرَ بعدُ أي فئة فيها «{login}». ادخل فئة فيها مهام وستسجّلها اللوحة.',
            bandOne: 'يوم جديد في Kolex: بقي عليك استلام «{login}» في فئة واحدة.',
            bandMany: 'يوم جديد في Kolex: بقي عليك استلام «{login}» في فئات عددها {n}.',
            bandClose: 'اضغط لتأكيد أنك رأيته.',
            dialog: 'بدأ اليوم الجديد في Kolex ({h}). بقي عليك استلام «{login}» في: {lista}.',
            alertOn: 'نبّهني وأعد التحميل عند إعادة التعيين ({h})',
            move: 'نقل اللوحة إلى زاوية أخرى',
            info: 'معرفة المزيد',
            fold: 'طيّ اللوحة أو توسيعها',
            refresh: 'إعادة القراءة: يطلب من Kolex أن يعيد تحميل مهامك وعجلة الحظ. وفي الصفحة الرئيسية أو في Quests، يفتح أيضًا واحدةً تلو الأخرى الفئاتِ التي ليست في ذاكرة التطبيق، ثم يتركك في الفئة التي كنت فيها.',
            refreshDone: 'تمت القراءة للتو.',
            refreshMissing: 'لم تُقرأ: {lista}. افتحها، أو اضغط ↻ في الصفحة الرئيسية أو في Quests.',
            refreshNoApp: 'لا أجد ذاكرة تطبيق Kolex في هذه الصفحة. افتح فئة وستقرؤها اللوحة عند دخولك.',
            tipSummary: 'الفئات التي تم فيها استلام «{login}» اليوم، من بين الفئات التي توجد فيها هذه المهمة. يمتد يوم Kolex من {corte} إلى {corte} UTC: أي الساعة {h} بتوقيتك.',
            tipAlert: 'عند موعد إعادة التعيين، إذا كان Kolex مفتوحًا في أي علامة تبويب، تضع اللوحة إشارة في عنوان علامة التبويب وشريطًا هنا، وتعيد تحميل الصفحة ليجلب Kolex المهام الجديدة، ثم تنبّهك بنافذة حوار. وإذا كنت تستخدم الصفحة، تنتظر إعادة التحميل حتى تتركها. وإذا كانت علامة التبويب في الخلفية، تنتظر نافذة الحوار حتى تعود؛ ومع وجود عدة علامات تبويب مفتوحة، لا تظهر إلا مرة واحدة.',
            tipDone: 'تم الاستلام اليوم الساعة {h}: {p}.',
            tipClaim: 'جاهز للاستلام: {p}. اضغط على الصف للانتقال إلى الفئة؛ وهناك يعرض عليك الموقع «Claim Reward».',
            tipTodo: 'لم يتم الاستلام منذ آخر إعادة تعيين ({h}). اضغط على الصف للانتقال إلى الفئة: عند دخولك يعرض عليك الموقع «Claim Reward».',
            tipTodoPrize: 'لم يتم الاستلام منذ آخر إعادة تعيين ({h}): {p}. اضغط على الصف للانتقال إلى الفئة: عند دخولك يعرض عليك الموقع «Claim Reward».',
            tipWeek: 'أيام السلسلة الأسبوعية: {v}/{c} ← {p}.',
            tipWeekLost: 'أيام السلسلة الأسبوعية: {v}/{c}. لم يعد بإمكانها بلوغ {c} هذا الأسبوع.',
            tipMonth: 'أيام السلسلة الشهرية: {v}/{c} ← {p}.',
            tipMonthLost: 'أيام السلسلة الشهرية: {v}/{c}. لم يعد بإمكانها بلوغ {c} هذا الشهر.',
            tipSpinReady: 'لديك لفّة مجانية في عجلة الحظ. اضغط على الصف للانتقال إليها.',
            tipSpinIn: 'تصل اللفّة المجانية التالية الساعة {h} (تعود بعد 30 دقيقة من السابقة).',
            tipSpinUnknown: 'لا تعرف اللوحة بعدُ متى يحين دورك: تعرف ذلك بمجرد أن يحمّل Kolex عجلة الحظ، وهي تابعة لفئة Counter-Strike. اضغط على الصف للانتقال إليها.',
            tipExtra: 'مهمة مكتملة لم تُستلم بعد ({periodo}): {p}. استلمها في Quests لفئة {cat} أو من إشعار «Quest complete» في الموقع. اضغط على الصف للانتقال إلى الفئة.',
            daily: 'يومية',
            weekly: 'أسبوعية',
            monthly: 'شهرية',
            achievements: 'إنجاز',
            pack1: 'حزمة واحدة',
            packN: 'حزمة ×{n}',
            card1: 'بطاقة واحدة',
            cardN: 'بطاقة ×{n}',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'الاسم:',
            infoVersion: 'الإصدار:',
            infoAuthor: 'المؤلف:',
            infoGitHub: 'GitHub:',
            infoDescription: 'الوصف',
            infoDescriptionText: 'يمنح Kolex مكافأةً على مهمة يومية للدخول —«{login}»— في كل فئة فيها مهام (عند كتابة هذا: Counter-Strike وKings League وEsports World Cup)، كلٌّ بعملتها، ويجب استلامها يدويًا بالدخول إلى تلك الفئة. وفوق ذلك، كل يوم تستلمه يُحتسب في سلسلتَي تلك الفئة الأسبوعية والشهرية، وهما أعلى المهام مكافأةً: تفويت يوم واحد قد يحرمك منهما. تخبرك هذه اللوحة، في أي صفحة من Kolex، بالفئات التي بقي عليك استلامها اليوم، ومتى تعود اللفّة المجانية في عجلة الحظ، وكم بقي حتى إعادة التعيين، وتنبّهك عند بدء اليوم الجديد.',
            infoHow: 'كيف تعمل',
            mDia: 'يبدأ يوم Kolex الساعة {corte} UTC —أي الساعة {h} بتوقيتك—. في تلك الساعة تعود المهام اليومية إلى الصفر ويمكن استلام «{login}» من جديد. أما العدّ التنازلي الذي يعرضه الموقع في Quests → Daily فيصل إلى الصفر قبل ذلك، الساعة 00:00 UTC، لكن المهام تبقى حتى {corte} كما تركتها.',
            mLectura: 'لا تطلب اللوحة شيئًا من تلقاء نفسها: تقرأ ما يحتفظ به تطبيق Kolex نفسه في ذاكرته لعرض صفحاته، وتعلم فورًا بما يتغيّر —استلام، أو لفّة في عجلة الحظ، أو مهمة تكتمل—. عند فتح Kolex، لا يحمّل التطبيق إلا الفئة التي أنت فيها؛ أما الفئات الأخرى فتحتفظ اللوحة بآخر ما قرأته عنها، وبعد إعادة التعيين تعرضها بحالة «معلّق» حتى تفتحها أو تضغط ↻.',
            mRefresco: 'يطلب الزر ↻ من التطبيق أن يعيد طلب مهامك وعجلة الحظ، كما يفعل عندما تدخل من جديد. وإذا لم تكن إحدى الفئات في ذاكرته وكنت في الصفحة الرئيسية أو في Quests، يفتحها بزرّها في الشريط الجانبي، واحدةً تلو الأخرى، وعند الانتهاء يعيدك إلى الفئة التي كنت فيها: سترى الموقع يبدّل الفئة لحظةً. أما في الصفحات الأخرى فلا يفعل ذلك، لأن تبديل الفئة قد يُخرجك من مكانك، ويخبرك بالفئات التي بقيت دون قراءة. لا يعمل إلا حين تضغطه: لا شيء يكرّره من تلقاء نفسه.',
            mCobro: 'لا تستلم اللوحة ولا تدير عجلة الحظ نيابةً عنك أبدًا. الضغط على صف لا يفعل سوى نقلك إلى الفئة أو إلى عجلة الحظ؛ أما «Claim Reward» فتضغطه أنت. تحظر شروط Kolex أن تستخدم البوتات أو السكربتات في الموقع وأن «تزرع» المكافآت، وهذه اللوحة تكتفي بالتنبيه.',
            mRacha: 'عند تمرير الفأرة فوق فئة ترى حال سلسلتها: الأيام التي استلمتها هذا الأسبوع وهذا الشهر، وجائزة كل سلسلة، وهل لا يزال بإمكانك إكمالها.',
            mRuleta: 'تعود اللفّة المجانية في عجلة الحظ بعد 30 دقيقة من السابقة. وتعرف اللوحة ذلك بمجرد أن يعرفه التطبيق: عند تحميل عجلة الحظ، وهي تابعة لفئة Counter-Strike، وبعد كل لفّة مباشرةً. وعند الضغط على صفّها، تنتقل اللوحة أولًا إلى Counter-Strike ثم تفتح عجلة الحظ، لأن Kolex لا يعرضها إلا حين تكون هذه الفئة نشطة.',
            mAviso: 'يحتاج التنبيه إلى علامة تبويب مفتوحة على Kolex: لا يستطيع سكربت في المتصفح إيقاظ صفحة مغلقة. وإذا كانت علامة التبويب في الخلفية، فسترى الإشارة في عنوانها وتظهر نافذة الحوار عند عودتك.',
            mRecarga: 'عند إعادة التعيين، تعيد اللوحة تحميل الصفحة، كما تفعل أنت بالمفتاح F5: فمن دون ذلك سيظل Kolex يعرض مهام الأمس التي يحتفظ بها تطبيقه في الذاكرة. وإن لم تستطع في تلك اللحظة —لأنك تستخدم الصفحة أو لأن الحاسوب كان في وضع السكون—، تعيد تحميل أي علامة تبويب لـ Kolex مفتوحة منذ ما قبل إعادة التعيين بمجرد أن تستطيع. وهذا هو الشيء الوحيد الذي يفعله السكربت دون أن تضغط شيئًا، وهو مرتبط بخانة التنبيه. وحتى لا يقاطعك في منتصف ما تفعله، ينتظر حين تكون علامة التبويب ظاهرة حتى تمضي 20 ثانية دون أن تنقر أو تكتب، ولا يعيد التحميل أبدًا ما دامت نافذة حوار مفتوحة أو في حقلٍ نص مكتوب. وإذا ظل Kolex بعد إعادة التحميل يعرض اليوم السابق، يحاول مجددًا بعد دقيقة، حتى ثلاث مرات.',
            infoPrivacy: 'الخصوصية',
            infoPrivacyText: 'تُحفظ إعداداتك —زاوية اللوحة، والتنبيه— وآخر ما قُرئ من كل فئة في متصفحك فقط. لا يرسل السكربت طلبات خاصة به ولا يمسّ جلستك: يقرأ ما ينزّله Kolex أصلًا، والزر ↻ لا يفعل سوى أن يطلب من التطبيق نفسه تكرار استعلاماته، وعند إعادة التعيين، إذا كان التنبيه مفعّلًا، يعيد تحميل الصفحة كما يفعل F5. لا توجد أطراف ثالثة، ولا يُرسَل أي شيء إلى مؤلف السكربت.',
            accept: 'موافق',
        },
        hi: {
            title: 'Kolex · आज',
            summary: '{login} {v}/{c}',
            resetAt: 'रीसेट {h} पर · {r} में',
            durM: '{m} मि',
            durH: '{h} घं',
            durHM: '{h} घं {m} मि',
            pending: 'बाकी',
            claim: 'क्लेम करें',
            spin: 'फ़्री स्पिन',
            spinReady: 'तैयार!',
            spinIn: '{r} में',
            noCats: 'मुझे अभी तक “{login}” वाली कोई श्रेणी नहीं दिखी। मिशन वाली किसी श्रेणी में जाएँ, पैनल उसे नोट कर लेगा।',
            bandOne: 'Kolex पर नया दिन: आपको अभी 1 श्रेणी में “{login}” क्लेम करना है।',
            bandMany: 'Kolex पर नया दिन: आपको अभी {n} श्रेणियों में “{login}” क्लेम करना है।',
            bandClose: 'देखा हुआ मार्क करने के लिए दबाएँ।',
            dialog: 'Kolex: नया दिन शुरू हो गया ({h})। इनमें अभी “{login}” क्लेम करना बाकी है: {lista}।',
            alertOn: 'रीसेट पर मुझे सूचना दें और रीलोड करें ({h})',
            move: 'पैनल को दूसरे कोने में ले जाएँ',
            info: 'और जानें',
            fold: 'पैनल को समेटें या फैलाएँ',
            refresh: 'फिर से पढ़ें: Kolex से आपके मिशन और व्हील दोबारा लोड करने को कहता है। होम पेज पर या Quests में, यह उन श्रेणियों को भी एक-एक करके खोलता है जो ऐप की मेमोरी में नहीं हैं, और आपको उसी श्रेणी में छोड़ देता है जिसमें आप थे।',
            refreshDone: 'अभी पढ़ा गया।',
            refreshMissing: 'नहीं पढ़ी गईं: {lista}। इन्हें खोलें, या होम पेज पर या Quests में ↻ दबाएँ।',
            refreshNoApp: 'इस पेज पर मुझे Kolex ऐप की मेमोरी नहीं मिल रही। कोई श्रेणी खोलें, आपके उसमें जाते ही पैनल उसे पढ़ लेगा।',
            tipSummary: 'आज कितनी श्रेणियों में “{login}” का क्लेम हो चुका है, उन श्रेणियों में से जिनमें यह मिशन है। Kolex का दिन {corte} से {corte} UTC तक चलता है: आपके समय के अनुसार {h}।',
            tipAlert: 'रीसेट के समय, अगर Kolex किसी टैब में खुला है, तो पैनल टैब के शीर्षक पर एक निशान और यहाँ एक बैनर लगाता है, पेज रीलोड करता है ताकि Kolex नए मिशन लाए, और फिर एक डायलॉग से आपको सूचना देता है। अगर आप पेज इस्तेमाल कर रहे हैं, तो रीलोड तब तक रुका रहता है जब तक आप उसे छोड़ न दें। अगर टैब बैकग्राउंड में है, तो डायलॉग आपके लौटने तक इंतज़ार करता है; कई टैब खुले हों, तब भी वह सिर्फ़ एक बार दिखता है।',
            tipDone: 'आज {h} पर क्लेम किया गया: {p}।',
            tipClaim: 'क्लेम के लिए तैयार: {p}। श्रेणी पर जाने के लिए पंक्ति दबाएँ; वहाँ साइट आपको “Claim Reward” का विकल्प देती है।',
            tipTodo: 'पिछले रीसेट ({h}) के बाद से क्लेम नहीं किया गया। श्रेणी पर जाने के लिए पंक्ति दबाएँ: वहाँ पहुँचते ही साइट आपको “Claim Reward” का विकल्प देती है।',
            tipTodoPrize: 'पिछले रीसेट ({h}) के बाद से क्लेम नहीं किया गया: {p}। श्रेणी पर जाने के लिए पंक्ति दबाएँ: वहाँ पहुँचते ही साइट आपको “Claim Reward” का विकल्प देती है।',
            tipWeek: 'साप्ताहिक स्ट्रीक: {v}/{c} दिन → {p}।',
            tipWeekLost: 'साप्ताहिक स्ट्रीक: {v}/{c} दिन। इस हफ़्ते यह अब {c} तक नहीं पहुँच सकती।',
            tipMonth: 'मासिक स्ट्रीक: {v}/{c} दिन → {p}।',
            tipMonthLost: 'मासिक स्ट्रीक: {v}/{c} दिन। इस महीने यह अब {c} तक नहीं पहुँच सकती।',
            tipSpinReady: 'व्हील पर आपके पास एक फ़्री स्पिन है। वहाँ जाने के लिए पंक्ति दबाएँ।',
            tipSpinIn: 'अगला फ़्री स्पिन {h} पर मिलेगा (यह पिछले स्पिन के 30 मिनट बाद लौटता है)।',
            tipSpinUnknown: 'पैनल को अभी पता नहीं कि आपकी बारी कब आएगी: Kolex जैसे ही व्हील लोड करता है, जो Counter-Strike श्रेणी का है, उसे पता चल जाता है। वहाँ जाने के लिए पंक्ति दबाएँ।',
            tipExtra: 'मिशन पूरा हुआ, पर अभी क्लेम नहीं किया गया ({periodo}): {p}। इसे {cat} के Quests में या साइट की “Quest complete” सूचना में क्लेम करें। श्रेणी पर जाने के लिए पंक्ति दबाएँ।',
            daily: 'दैनिक',
            weekly: 'साप्ताहिक',
            monthly: 'मासिक',
            achievements: 'उपलब्धि',
            pack1: '1 पैक',
            packN: '{n} पैक',
            card1: '1 कार्ड',
            cardN: '{n} कार्ड',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'नाम:',
            infoVersion: 'संस्करण:',
            infoAuthor: 'लेखक:',
            infoGitHub: 'GitHub:',
            infoDescription: 'विवरण',
            infoDescriptionText: 'मिशन वाली हर श्रेणी में Kolex लॉग इन करने का एक दैनिक मिशन देता है —“{login}”— (यह लिखते समय: Counter-Strike, Kings League और Esports World Cup), जिसका इनाम हर श्रेणी की अपनी मुद्रा में मिलता है, और उसे उस श्रेणी में जाकर ख़ुद क्लेम करना पड़ता है। इसके अलावा, क्लेम किया गया हर दिन उस श्रेणी की साप्ताहिक और मासिक स्ट्रीक में जुड़ता है, जो सबसे ज़्यादा इनाम वाले मिशन हैं: एक दिन छूट जाए तो दोनों हाथ से निकल सकती हैं। यह पैनल Kolex के किसी भी पेज पर बताता है कि आज किन श्रेणियों में क्लेम बाकी है, व्हील का फ़्री स्पिन कब लौटेगा और रीसेट में कितना समय बचा है, और नया दिन शुरू होने पर आपको सूचना देता है।',
            infoHow: 'यह कैसे काम करता है',
            mDia: 'Kolex का दिन {corte} UTC पर शुरू होता है —आपके समय के अनुसार {h}—। उस समय दैनिक मिशन फिर से शून्य हो जाते हैं और “{login}” को फिर से क्लेम किया जा सकता है। साइट Quests → Daily में जो उलटी गिनती दिखाती है, वह पहले ही, 00:00 UTC पर, शून्य हो जाती है, लेकिन {corte} तक मिशन वैसे ही रहते हैं जैसे आपने छोड़े थे।',
            mLectura: 'पैनल अपनी तरफ़ से कुछ नहीं माँगता: वह वही पढ़ता है जो Kolex का अपना ऐप अपने पेज दिखाने के लिए पहले से मेमोरी में रखता है, और जो भी बदलता है —कोई क्लेम, व्हील का कोई स्पिन, कोई मिशन पूरा होना— उसकी ख़बर उसे तुरंत मिल जाती है। Kolex खोलने पर ऐप सिर्फ़ उसी श्रेणी को लोड करता है जिसमें आप हैं; दूसरी श्रेणियों के लिए पैनल वही रखता है जो उसने आख़िरी बार पढ़ा था, और रीसेट के बाद उन्हें तब तक “बाकी” दिखाता है जब तक आप उन्हें खोल न लें या ↻ न दबा दें।',
            mRefresco: '↻ बटन ऐप से कहता है कि वह आपके मिशन और व्हील दोबारा मँगाए, जैसा वह दोबारा आने पर करता। अगर कोई श्रेणी उसकी मेमोरी में नहीं है और आप होम पेज पर या Quests में हैं, तो वह उसे साइडबार के उसके बटन से खोलता है, एक-एक करके, और ख़त्म होने पर आपको उसी श्रेणी में लौटा देता है जिसमें आप थे: आपको एक पल के लिए साइट की श्रेणी बदलती दिखेगी। दूसरे पेजों पर वह ऐसा नहीं करता, क्योंकि श्रेणी बदलने से आप अपनी जगह से हट सकते हैं, और वह बताता है कि कौन-सी श्रेणियाँ बिना पढ़े रह गईं। यह सिर्फ़ तभी काम करता है जब आप इसे दबाते हैं: कोई भी चीज़ इसे अपने-आप नहीं दोहराती।',
            mCobro: 'पैनल कभी आपकी जगह क्लेम या स्पिन नहीं करता। किसी पंक्ति को दबाने से आप बस श्रेणी या व्हील तक पहुँचते हैं; “Claim Reward” आप ख़ुद दबाते हैं। Kolex की शर्तें साइट पर बॉट या स्क्रिप्ट इस्तेमाल करने और इनाम “फ़ार्म करने” से मना करती हैं, और यह पैनल सिर्फ़ सूचना देने तक सीमित रहता है।',
            mRacha: 'किसी श्रेणी पर माउस ले जाने पर आपको उसकी स्ट्रीक का हाल दिखता है: इस हफ़्ते और इस महीने क्लेम किए गए दिन, हर स्ट्रीक का इनाम, और क्या आप उसे अब भी पूरा कर सकते हैं।',
            mRuleta: 'व्हील का फ़्री स्पिन पिछले स्पिन के 30 मिनट बाद लौटता है। ऐप को पता चलते ही पैनल को भी पता चल जाता है: व्हील लोड होने पर, जो Counter-Strike श्रेणी का है, और हर स्पिन के ठीक बाद। उसकी पंक्ति दबाने पर पैनल पहले Counter-Strike पर जाता है और फिर व्हील खोलता है: Kolex व्हील सिर्फ़ तभी दिखाता है जब यही श्रेणी चुनी हो।',
            mAviso: 'सूचना के लिए Kolex का एक टैब खुला होना चाहिए: ब्राउज़र की कोई स्क्रिप्ट बंद पेज को जगा नहीं सकती। अगर टैब बैकग्राउंड में है, तो आपको उसके शीर्षक पर निशान दिखेगा और लौटने पर डायलॉग दिखेगा।',
            mRecarga: 'रीसेट होते ही पैनल पेज रीलोड करता है, ठीक वैसे ही जैसे आप F5 से करते: इसके बिना Kolex कल के मिशन ही दिखाता रहता, जिन्हें उसका ऐप मेमोरी में रखता है। अगर उस समय यह न हो सके —क्योंकि आप पेज इस्तेमाल कर रहे हैं या कंप्यूटर स्लीप में था—, तो रीसेट से पहले से खुले Kolex के किसी भी टैब को वह मौक़ा मिलते ही रीलोड कर देती है। यही एक काम है जो स्क्रिप्ट आपके कुछ दबाए बिना करती है, और यह सूचना वाले चेकबॉक्स से जुड़ा है। आपका काम बीच में न टूटे, इसलिए टैब दिखाई दे रहा हो तो वह तब तक रुकती है जब तक आप 20 सेकंड तक न क्लिक करें न टाइप करें, और कोई डायलॉग खुला हो या किसी फ़ील्ड में टेक्स्ट लिखा हो तो कभी रीलोड नहीं करती। अगर रीलोड के बाद भी Kolex पिछला दिन दिखाए, तो वह एक मिनट बाद फिर कोशिश करती है, तीन बार तक।',
            infoPrivacy: 'गोपनीयता',
            infoPrivacyText: 'आपकी सेटिंग —पैनल का कोना, सूचना— और हर श्रेणी से आख़िरी बार पढ़ी गई जानकारी सिर्फ़ आपके ब्राउज़र में सेव होती है। स्क्रिप्ट अपनी ओर से कोई अनुरोध नहीं भेजती और आपके सेशन को नहीं छूती: वह वही पढ़ती है जो Kolex पहले से डाउनलोड करता है, ↻ बस ऐप से ही कहता है कि वह अपनी क्वेरी दोहराए, और रीसेट पर, सूचना चालू हो तो, वह F5 की तरह पेज रीलोड करती है। कोई तीसरा पक्ष नहीं है, और स्क्रिप्ट के लेखक को कुछ भी नहीं भेजा जाता।',
            accept: 'ठीक है',
        },
        id: {
            title: 'Kolex · hari ini',
            summary: '{login} {v}/{c}',
            resetAt: 'Reset pukul {h} · {r} lagi',
            durM: '{m} mnt',
            durH: '{h} j',
            durHM: '{h} j {m} mnt',
            pending: 'Belum',
            claim: 'Klaim',
            spin: 'Putaran gratis',
            spinReady: 'Siap!',
            spinIn: '{r} lagi',
            noCats: 'Aku belum melihat kategori mana pun dengan “{login}”. Buka kategori yang punya misi, dan panel akan mencatatnya.',
            bandOne: 'Hari baru di Kolex: kamu masih harus mengklaim “{login}” di 1 kategori.',
            bandMany: 'Hari baru di Kolex: kamu masih harus mengklaim “{login}” di {n} kategori.',
            bandClose: 'Klik untuk menandainya sudah dilihat.',
            dialog: 'Kolex: hari baru sudah dimulai ({h}). Kamu masih harus mengklaim “{login}” di: {lista}.',
            alertOn: 'Ingatkan aku dan muat ulang saat reset ({h})',
            move: 'Pindahkan panel ke sudut lain',
            info: 'Selengkapnya',
            fold: 'Ciutkan atau luaskan panel',
            refresh: 'Baca ulang: meminta Kolex memuat ulang misi dan roda keberuntunganmu. Di beranda atau di Quests, panel juga membuka satu per satu kategori yang belum ada di memori aplikasi, lalu mengembalikanmu ke kategori tempatmu tadi.',
            refreshDone: 'Baru saja dibaca.',
            refreshMissing: 'Belum terbaca: {lista}. Buka kategorinya, atau klik ↻ di beranda atau di Quests.',
            refreshNoApp: 'Aku tidak menemukan memori aplikasi Kolex di halaman ini. Buka sebuah kategori, dan panel akan membacanya saat kamu masuk.',
            tipSummary: 'Kategori tempat “{login}” sudah diklaim hari ini, dari semua kategori yang memilikinya. Hari Kolex berlangsung dari {corte} sampai {corte} UTC: pukul {h} di zona waktumu.',
            tipAlert: 'Saat reset, jika Kolex terbuka di salah satu tab, panel memberi tanda di judul tab dan banner di sini, memuat ulang halaman supaya Kolex mengambil misi yang baru, lalu memberitahumu dengan dialog. Jika kamu sedang memakai halaman, muat ulang menunggu sampai kamu berhenti. Jika tab-nya ada di latar belakang, dialog menunggu sampai kamu kembali; jika beberapa tab terbuka, dialog hanya muncul sekali.',
            tipDone: 'Diklaim hari ini pukul {h}: {p}.',
            tipClaim: 'Siap diklaim: {p}. Klik barisnya untuk ke kategori itu; di sana situs menawarkan “Claim Reward”.',
            tipTodo: 'Belum diklaim sejak reset terakhir ({h}). Klik barisnya untuk ke kategori itu: begitu kamu masuk, situs menawarkan “Claim Reward”.',
            tipTodoPrize: 'Belum diklaim sejak reset terakhir ({h}): {p}. Klik barisnya untuk ke kategori itu: begitu kamu masuk, situs menawarkan “Claim Reward”.',
            tipWeek: 'Streak mingguan: {v}/{c} hari → {p}.',
            tipWeekLost: 'Streak mingguan: {v}/{c} hari. Minggu ini sudah tidak bisa mencapai {c}.',
            tipMonth: 'Streak bulanan: {v}/{c} hari → {p}.',
            tipMonthLost: 'Streak bulanan: {v}/{c} hari. Bulan ini sudah tidak bisa mencapai {c}.',
            tipSpinReady: 'Kamu punya satu putaran gratis di roda keberuntungan. Klik barisnya untuk ke sana.',
            tipSpinIn: 'Putaran gratis berikutnya tersedia pukul {h} (kembali 30 menit setelah putaran sebelumnya).',
            tipSpinUnknown: 'Panel belum tahu kapan giliranmu: panel akan tahu begitu Kolex memuat roda keberuntungan, yang ada di kategori Counter-Strike. Klik barisnya untuk ke sana.',
            tipExtra: 'Misi selesai dan belum diklaim ({periodo}): {p}. Klaim di Quests {cat} atau di pemberitahuan “Quest complete” dari situs. Klik barisnya untuk ke kategori itu.',
            daily: 'harian',
            weekly: 'mingguan',
            monthly: 'bulanan',
            achievements: 'pencapaian',
            pack1: '1 pak',
            packN: '{n} pak',
            card1: '1 kartu',
            cardN: '{n} kartu',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'Nama:',
            infoVersion: 'Versi:',
            infoAuthor: 'Pembuat:',
            infoGitHub: 'GitHub:',
            infoDescription: 'Deskripsi',
            infoDescriptionText: 'Kolex memberi hadiah lewat misi harian untuk masuk —“{login}”— di setiap kategori yang punya misi (saat tulisan ini dibuat: Counter-Strike, Kings League, dan Esports World Cup), masing-masing dalam mata uangnya sendiri, dan hadiahnya harus diklaim manual dengan membuka kategori itu. Selain itu, setiap hari yang diklaim ikut dihitung untuk streak mingguan dan bulanan kategori tersebut, yaitu misi dengan hadiah terbesar: melewatkan satu hari bisa membuatmu kehilangan keduanya. Panel ini memberitahumu, di halaman Kolex mana pun, kategori mana yang belum kamu klaim hari ini, kapan putaran gratis roda keberuntungan kembali, dan berapa lama lagi sampai reset, serta mengingatkanmu saat hari baru dimulai.',
            infoHow: 'Cara kerjanya',
            mDia: 'Hari Kolex dimulai pukul {corte} UTC —pukul {h} di zona waktumu—. Pada jam itu misi harian kembali ke nol dan “{login}” bisa diklaim lagi. Hitung mundur yang ditampilkan situs di Quests → Daily mencapai nol lebih awal, pukul 00:00 UTC, tetapi sampai pukul {corte} misi-misinya tetap seperti saat kamu meninggalkannya.',
            mLectura: 'Panel tidak meminta apa pun sendiri: ia membaca apa yang sudah ada di memori aplikasi Kolex untuk menampilkan halamannya, dan langsung tahu setiap ada perubahan —klaim, putaran roda keberuntungan, misi yang selesai—. Saat kamu membuka Kolex, aplikasi hanya memuat kategori tempatmu berada; untuk kategori lain, panel memakai data terakhir yang dibacanya, dan setelah reset menandainya “Belum” sampai kamu membukanya atau mengklik ↻.',
            mRefresco: 'Tombol ↻ meminta aplikasi mengambil ulang misi dan roda keberuntunganmu, seperti saat kamu masuk lagi. Jika ada kategori yang belum ada di memorinya dan kamu sedang di beranda atau di Quests, panel membukanya satu per satu lewat tombolnya di bilah samping, lalu setelah selesai mengembalikanmu ke kategori semula: kamu akan melihat situs berganti kategori sebentar. Di halaman lain hal ini tidak dilakukan, karena berganti kategori bisa membawamu keluar dari tempatmu sekarang, dan panel memberitahumu kategori mana yang belum terbaca. Tombol ini hanya bekerja saat kamu mengkliknya: tidak ada yang mengulanginya secara otomatis.',
            mCobro: 'Panel ini tidak pernah mengklaim atau memutar roda untukmu. Mengklik baris hanya membawamu ke kategori atau ke roda keberuntungan; “Claim Reward” kamu sendiri yang mengkliknya. Ketentuan Kolex melarang penggunaan bot atau skrip di situs dan “memanen” hadiah, dan panel ini tetap di sisi memberi peringatan.',
            mRacha: 'Saat kursor diarahkan ke sebuah kategori, kamu bisa melihat perkembangan streak-nya: hari yang sudah diklaim minggu ini dan bulan ini, hadiah tiap streak, dan apakah kamu masih bisa menyelesaikannya.',
            mRuleta: 'Putaran gratis roda keberuntungan kembali 30 menit setelah putaran sebelumnya. Panel tahu begitu aplikasi tahu: saat roda keberuntungan dimuat, yang ada di kategori Counter-Strike, dan tepat setelah setiap putaran. Saat barisnya diklik, panel lebih dulu pindah ke Counter-Strike, lalu membuka roda keberuntungan: Kolex hanya menyediakannya saat kategori itu aktif.',
            mAviso: 'Pengingat ini butuh tab Kolex yang terbuka: skrip browser tidak bisa membangunkan halaman yang sudah ditutup. Jika tab-nya ada di latar belakang, kamu akan melihat tanda di judulnya dan dialog muncul saat kamu kembali.',
            mRecarga: 'Saat reset, panel memuat ulang halaman, sama seperti yang kamu lakukan dengan F5: tanpa itu, Kolex akan terus menampilkan misi kemarin yang disimpan aplikasinya di memori. Jika saat itu tidak bisa —karena kamu sedang memakai halaman atau komputer sedang tidur—, ia memuat ulang setiap tab Kolex yang sudah terbuka sejak sebelum reset begitu bisa. Ini satu-satunya hal yang dilakukan skrip tanpa kamu menekan apa pun, dan ikut kotak centang pengingat. Supaya tidak memotong apa yang sedang kamu lakukan, saat tab terlihat ia menunggu sampai kamu 20 detik tidak mengeklik atau mengetik, dan tidak pernah memuat ulang saat ada dialog terbuka atau ada teks yang diketik di kolom. Jika setelah dimuat ulang Kolex masih menampilkan hari sebelumnya, ia mencoba lagi semenit kemudian, sampai tiga kali.',
            infoPrivacy: 'Privasi',
            infoPrivacyText: 'Pengaturanmu —sudut panel, pengingat— dan data terakhir yang dibaca dari tiap kategori hanya disimpan di browsermu. Skrip ini tidak membuat permintaan sendiri dan tidak menyentuh sesimu: ia membaca apa yang sudah diunduh Kolex, ↻ hanya meminta aplikasi itu sendiri mengulang permintaannya, dan saat reset, jika pengingat aktif, ia memuat ulang halaman seperti F5. Tidak ada pihak ketiga, dan tidak ada yang dikirim ke pembuat skrip.',
            accept: 'Oke',
        },
        th: {
            title: 'Kolex · วันนี้',
            summary: '{login} {v}/{c}',
            resetAt: 'รีเซ็ตเวลา {h} · อีก {r}',
            durM: '{m} นาที',
            durH: '{h} ชม.',
            durHM: '{h} ชม. {m} นาที',
            pending: 'ยังไม่รับ',
            claim: 'รับเลย',
            spin: 'หมุนฟรี',
            spinReady: 'พร้อมแล้ว!',
            spinIn: 'อีก {r}',
            noCats: 'ยังไม่เห็นหมวดหมู่ใดที่มี “{login}” เลย เข้าไปในหมวดหมู่ที่มีภารกิจ แล้วแผงจะบันทึกไว้',
            bandOne: 'วันใหม่ของ Kolex: ยังเหลือ “{login}” ที่ต้องรับใน 1 หมวดหมู่',
            bandMany: 'วันใหม่ของ Kolex: ยังเหลือ “{login}” ที่ต้องรับใน {n} หมวดหมู่',
            bandClose: 'กดเพื่อรับทราบ',
            dialog: 'Kolex: วันใหม่เริ่มแล้ว ({h}) ยังเหลือ “{login}” ที่ต้องรับใน: {lista}',
            alertOn: 'แจ้งเตือนและรีโหลดเมื่อรีเซ็ต ({h})',
            move: 'ย้ายแผงไปมุมอื่น',
            info: 'ดูเพิ่มเติม',
            fold: 'ย่อหรือขยายแผง',
            refresh: 'อ่านใหม่: ขอให้ Kolex โหลดภารกิจและวงล้อใหม่ ถ้าอยู่ที่หน้าแรกหรือใน Quests จะเปิดหมวดหมู่ที่แอปยังไม่มีในหน่วยความจำทีละหมวด แล้วพากลับมาที่หมวดหมู่เดิม',
            refreshDone: 'เพิ่งอ่านเมื่อครู่',
            refreshMissing: 'ยังไม่ได้อ่าน: {lista} เปิดหมวดหมู่เหล่านั้น หรือกด ↻ ที่หน้าแรกหรือใน Quests',
            refreshNoApp: 'ไม่พบหน่วยความจำของแอป Kolex ในหน้านี้ เปิดหมวดหมู่ใดหมวดหมู่หนึ่ง แล้วแผงจะอ่านเมื่อเข้าไป',
            tipSummary: 'หมวดหมู่ที่รับ “{login}” แล้ววันนี้ จากหมวดหมู่ทั้งหมดที่มีภารกิจนี้ วันของ Kolex นับจาก {corte} ถึง {corte} UTC: คือ {h} ตามเวลาท้องถิ่น',
            tipAlert: 'เมื่อถึงเวลารีเซ็ต ถ้าเปิด Kolex ไว้ในแท็บใดแท็บหนึ่ง แผงจะใส่เครื่องหมายบนชื่อแท็บและแถบแจ้งเตือนตรงนี้ รีโหลดหน้าเพื่อให้ Kolex โหลดภารกิจใหม่ แล้วแจ้งเตือนด้วยกล่องโต้ตอบ ถ้ากำลังใช้งานหน้าอยู่ การรีโหลดจะรอจนกว่าจะหยุดใช้ ถ้าแท็บอยู่เบื้องหลัง กล่องโต้ตอบจะรอจนกว่าจะกลับมา ถ้าเปิดไว้หลายแท็บ จะขึ้นแค่ครั้งเดียว',
            tipDone: 'รับแล้ววันนี้เวลา {h}: {p}',
            tipClaim: 'พร้อมรับ: {p} กดที่แถวเพื่อไปยังหมวดหมู่ ที่นั่นเว็บจะแสดง “Claim Reward” ให้',
            tipTodo: 'ยังไม่ได้รับตั้งแต่รีเซ็ตครั้งล่าสุด ({h}) กดที่แถวเพื่อไปยังหมวดหมู่: พอเข้าไป เว็บจะแสดง “Claim Reward” ให้',
            tipTodoPrize: 'ยังไม่ได้รับตั้งแต่รีเซ็ตครั้งล่าสุด ({h}): {p} กดที่แถวเพื่อไปยังหมวดหมู่: พอเข้าไป เว็บจะแสดง “Claim Reward” ให้',
            tipWeek: 'สตรีครายสัปดาห์: {v}/{c} วัน → {p}',
            tipWeekLost: 'สตรีครายสัปดาห์: {v}/{c} วัน สัปดาห์นี้ไปไม่ถึง {c} แล้ว',
            tipMonth: 'สตรีครายเดือน: {v}/{c} วัน → {p}',
            tipMonthLost: 'สตรีครายเดือน: {v}/{c} วัน เดือนนี้ไปไม่ถึง {c} แล้ว',
            tipSpinReady: 'มีสิทธิ์หมุนวงล้อฟรี 1 ครั้ง กดที่แถวเพื่อไปที่วงล้อ',
            tipSpinIn: 'หมุนฟรีครั้งถัดไปได้เวลา {h} (กลับมาใหม่ 30 นาทีหลังครั้งก่อน)',
            tipSpinUnknown: 'แผงยังไม่รู้ว่าจะถึงตาเมื่อไร: จะรู้ทันทีที่ Kolex โหลดวงล้อ ซึ่งอยู่ในหมวดหมู่ Counter-Strike กดที่แถวเพื่อไปที่วงล้อ',
            tipExtra: 'ภารกิจสำเร็จแล้วแต่ยังไม่ได้รับ ({periodo}): {p} รับได้ที่ Quests ของ {cat} หรือที่การแจ้งเตือน “Quest complete” ของเว็บ กดที่แถวเพื่อไปยังหมวดหมู่',
            daily: 'รายวัน',
            weekly: 'รายสัปดาห์',
            monthly: 'รายเดือน',
            achievements: 'ความสำเร็จ',
            pack1: '1 แพ็ก',
            packN: '{n} แพ็ก',
            card1: 'การ์ด 1 ใบ',
            cardN: 'การ์ด {n} ใบ',
            infoTitle: 'Kolex Daily Checklist',
            infoName: 'ชื่อ:',
            infoVersion: 'เวอร์ชัน:',
            infoAuthor: 'ผู้สร้าง:',
            infoGitHub: 'GitHub:',
            infoDescription: 'คำอธิบาย',
            infoDescriptionText: 'Kolex มีภารกิจรายวันที่ให้รางวัลเมื่อเข้าสู่ระบบ —“{login}”— ในทุกหมวดหมู่ที่มีภารกิจ (ขณะที่เขียนนี้ ได้แก่ Counter-Strike, Kings League และ Esports World Cup) แต่ละหมวดหมู่จ่ายเป็นสกุลเงินของตัวเอง และต้องเข้าไปกดรับเองในหมวดหมู่นั้น นอกจากนี้ ทุกวันที่รับจะนับรวมในสตรีครายสัปดาห์และรายเดือนของหมวดหมู่นั้น ซึ่งเป็นภารกิจที่ให้รางวัลมากที่สุด: พลาดไปวันเดียวอาจทำให้ไม่ได้ทั้งสองอย่าง แผงนี้บอกได้จากทุกหน้าของ Kolex ว่าวันนี้ยังเหลือหมวดหมู่ไหนที่ต้องรับ หมุนวงล้อฟรีได้อีกเมื่อไร และเหลือเวลาอีกเท่าไรก่อนรีเซ็ต แล้วจะแจ้งเตือนเมื่อวันใหม่เริ่มต้น',
            infoHow: 'วิธีการทำงาน',
            mDia: 'วันของ Kolex เริ่มเวลา {corte} UTC —คือ {h} ตามเวลาท้องถิ่น— เวลานั้นภารกิจรายวันจะกลับเป็นศูนย์ และรับ “{login}” ได้อีกครั้ง ตัวนับถอยหลังที่เว็บแสดงใน Quests → Daily จะถึงศูนย์เร็วกว่านั้น คือเวลา 00:00 UTC แต่จนถึง {corte} ภารกิจยังคงอยู่อย่างที่ทิ้งไว้',
            mLectura: 'แผงไม่ได้ร้องขออะไรเอง: อ่านจากสิ่งที่แอป Kolex เก็บไว้ในหน่วยความจำอยู่แล้วเพื่อแสดงหน้าเว็บ และรู้ทันทีเมื่อมีอะไรเปลี่ยน —การรับรางวัล การหมุนวงล้อ ภารกิจที่สำเร็จ— เมื่อเปิด Kolex แอปจะโหลดเฉพาะหมวดหมู่ที่อยู่ตอนนั้น ส่วนหมวดหมู่อื่น แผงจะใช้ข้อมูลล่าสุดที่อ่านไว้ และหลังรีเซ็ตจะถือว่าเป็น “ยังไม่รับ” จนกว่าจะเปิดหมวดหมู่นั้นหรือกด ↻',
            mRefresco: 'ปุ่ม ↻ ขอให้แอปดึงภารกิจและวงล้อใหม่ เหมือนตอนเข้ามาใหม่ ถ้ามีหมวดหมู่ที่ยังไม่อยู่ในหน่วยความจำ และกำลังอยู่ที่หน้าแรกหรือใน Quests แผงจะเปิดหมวดหมู่นั้นด้วยปุ่มในแถบด้านข้างทีละหมวด แล้วพากลับมาที่หมวดหมู่เดิมเมื่อเสร็จ: จะเห็นเว็บสลับหมวดหมู่ครู่หนึ่ง ในหน้าอื่นจะไม่ทำแบบนี้ เพราะการสลับหมวดหมู่อาจพาออกจากหน้าที่อยู่ และจะบอกว่าหมวดหมู่ไหนยังไม่ได้อ่าน ปุ่มนี้ทำงานเฉพาะตอนที่กดเท่านั้น: ไม่มีอะไรทำซ้ำให้เองอัตโนมัติ',
            mCobro: 'แผงนี้ไม่เคยกดรับรางวัลหรือหมุนวงล้อแทน การกดที่แถวแค่พาไปยังหมวดหมู่หรือวงล้อ ส่วน “Claim Reward” ต้องกดเอง ข้อกำหนดของ Kolex ห้ามใช้บอตหรือสคริปต์บนเว็บ และห้าม “ฟาร์ม” รางวัล แผงนี้จึงอยู่ฝั่งของการแจ้งเตือน',
            mRacha: 'เมื่อชี้เมาส์ที่หมวดหมู่ จะเห็นความคืบหน้าของสตรีค: จำนวนวันที่รับแล้วในสัปดาห์นี้และเดือนนี้ รางวัลของแต่ละสตรีค และยังทำให้ครบได้อีกหรือไม่',
            mRuleta: 'สิทธิ์หมุนวงล้อฟรีจะกลับมาอีกครั้ง 30 นาทีหลังจากครั้งก่อน แผงรู้ทันทีที่แอปรู้: ตอนที่วงล้อโหลด ซึ่งอยู่ในหมวดหมู่ Counter-Strike และทันทีหลังหมุนแต่ละครั้ง เมื่อกดที่แถวนี้ แผงจะสลับไปที่ Counter-Strike ก่อน แล้วจึงเปิดวงล้อ เพราะ Kolex มีวงล้อให้เฉพาะตอนที่เลือกหมวดหมู่นี้อยู่',
            mAviso: 'การแจ้งเตือนต้องมีแท็บ Kolex เปิดอยู่: สคริปต์ของเบราว์เซอร์ปลุกหน้าที่ปิดไปแล้วไม่ได้ ถ้าแท็บอยู่เบื้องหลัง จะเห็นเครื่องหมายที่ชื่อแท็บ และกล่องโต้ตอบจะขึ้นเมื่อกลับมา',
            mRecarga: 'เมื่อถึงเวลารีเซ็ต แผงจะรีโหลดหน้า เหมือนกับที่กด F5 เอง ถ้าไม่ทำแบบนี้ Kolex จะยังแสดงภารกิจของเมื่อวานที่แอปเก็บไว้ในหน่วยความจำ ถ้าตอนนั้นทำไม่ได้ เพราะกำลังใช้งานหน้าอยู่หรือคอมพิวเตอร์อยู่ในโหมดพัก จะรีโหลดแท็บ Kolex ที่เปิดไว้ตั้งแต่ก่อนรีเซ็ตทันทีที่ทำได้ นี่เป็นสิ่งเดียวที่สคริปต์ทำโดยไม่ต้องกดอะไร และผูกอยู่กับช่องทำเครื่องหมายการแจ้งเตือน เพื่อไม่ให้ขัดจังหวะสิ่งที่กำลังทำ ถ้าแท็บแสดงอยู่ จะรอจนกว่าจะไม่มีการคลิกหรือพิมพ์ 20 วินาที และจะไม่รีโหลดเลยถ้ามีกล่องโต้ตอบเปิดอยู่หรือมีข้อความพิมพ์ค้างในช่อง ถ้ารีโหลดแล้ว Kolex ยังแสดงวันก่อนหน้า จะลองใหม่อีกครั้งในหนึ่งนาที สูงสุดสามครั้ง',
            infoPrivacy: 'ความเป็นส่วนตัว',
            infoPrivacyText: 'การตั้งค่า —มุมของแผง การแจ้งเตือน— และข้อมูลล่าสุดที่อ่านจากแต่ละหมวดหมู่ จะเก็บไว้ในเบราว์เซอร์นี้เท่านั้น สคริปต์ไม่ส่งคำขอของตัวเองและไม่แตะต้องเซสชันการเข้าสู่ระบบ: อ่านสิ่งที่ Kolex ดาวน์โหลดมาอยู่แล้ว ↻ แค่ขอให้ตัวแอปเองส่งคำขอของมันซ้ำ และเมื่อรีเซ็ต ถ้าเปิดการแจ้งเตือนไว้ จะรีโหลดหน้าเหมือนกด F5 ไม่มีบุคคลที่สาม และไม่มีอะไรถูกส่งไปยังผู้สร้างสคริปต์',
            accept: 'ตกลง',
        },
    };

    // `{login}` es el nombre del Daily Login como lo enseña Kolex: si no se
    // pasa, lo pone nombreLogin(). `{corte}`, la hora del corte en UTC.
    //
    // En árabe, cada texto que se mete en la frase —el nombre de la misión, las
    // categorías, el premio, una hora— va aislado entre FSI y PDI (U+2068 y
    // U+2069, invisibles): sin ellos, el algoritmo bidi del navegador lo
    // mezcla con la puntuación de alrededor y unas comillas o un paréntesis
    // pueden caer del lado que no es. Las cifras sueltas no lo necesitan.
    const FSI = String.fromCharCode(0x2068);
    const PDI = String.fromCharCode(0x2069);
    function aislar(x) { return RTL && typeof x !== 'number' ? FSI + x + PDI : String(x); }

    function t(key, vars) {
        let s = (I18N[LANG] && I18N[LANG][key]) || I18N.en[key] || key;
        if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(aislar(vars[k])); });
        if (s.indexOf('{login}') >= 0) s = s.split('{login}').join(aislar(nombreLogin()));
        if (s.indexOf('{corte}') >= 0) s = s.split('{corte}').join(CORTE_TEXTO);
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
    const DAWN_KEY = 'kolex-checklist-amanecer';    // día de Kolex cuyo aviso ya saltó (su sello)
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
    // Las misiones diarias de Kolex se reinician hacia las 04:00 UTC (las 10
    // p.m. en México): ni a las 00:00 UTC que dicen la API y el sitio, ni a las
    // 08:00 UTC que se supuso primero. Visto el 2026-12-17 en las tres
    // categorías a la vez: a las 03:29:50 UTC, recién releídas, las diarias
    // seguían siendo las del día 16 (el Daily Login de Counter-Strike, 48541,
    // cobrado a las 18:36 UTC); a las 04:04:23 UTC eran misiones NUEVAS, con
    // ids nuevos (48559–48576), a cero y con los tres Daily Login cobrables.
    // Las 04:00 UTC son la hora en punto de ese tramo. Confirmado el 18: con
    // este corte el aviso saltó a las 04:00 UTC, y a las 04:01:23 ya se cobraba
    // el Daily Login nuevo (ids desde 48577). El segundo exacto no se ha visto.
    // `dailyEndAt` vale «…T23:59:59.999Z» y la cuenta atrás de Quests → Daily
    // llega a cero a las 00:00 UTC, pero a la 01:22 UTC de ese mismo día las
    // diarias seguían cobradas: ninguno de los dos marca el reinicio, y
    // `dailyEndAt` no mueve el corte. Las rachas cuadran: la semanal iba 4/7 el
    // jueves y la mensual 17/28 el día 16. Si el corte siguiera el horario de
    // verano de alguna zona, se movería una hora en marzo: mirarlo entonces.
    const DAY_MS = 86400000;
    const MIN_MS = 60000;
    const CORTE_UTC_MS = 4 * 3600000;
    // «04:00», para los textos que dicen la hora del corte en UTC ({corte}).
    const CORTE_TEXTO = new Date(CORTE_UTC_MS).toISOString().slice(11, 16);

    function ventana(now) {
        const inicio = Math.floor((now - CORTE_UTC_MS) / DAY_MS) * DAY_MS + CORTE_UTC_MS;
        return { inicio, fin: inicio + DAY_MS };
    }

    // Lleva la hora para que un día de Kolex no se confunda con el sello de una
    // versión anterior, que cortaba a las 00:00 UTC y guardaba solo la fecha:
    // con la fecha sola, el día de Kolex que empieza el 17 se daría por ya
    // avisado con lo que guardó el corte de las 00:00 UTC de ese mismo 17.
    function sello(ms) { return new Date(ms).toISOString().slice(0, 13); }

    // La hora como la diga el idioma: en es-MX y en-US es de 12 horas («10:00
    // p.m.», «10:00 PM»), que es como se dice el reinicio en México. Sin el cero
    // delante: «02:00 a.m.» no lo escribe nadie.
    function hora(ms) {
        return new Date(ms).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' });
    }

    function duracion(ms) {
        const min = Math.max(0, Math.ceil(ms / MIN_MS));
        if (min < 60) return t('durM', { m: min });
        const h = Math.floor(min / 60);
        const m = min % 60;
        return m ? t('durHM', { h, m }) : t('durH', { h });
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
    //       El Daily Login es la diaria de `subGroup` «misc» cuyo título repiten
    //       la semanal y la mensual, que son sus rachas. El título viene en el
    //       idioma de Kolex («Daily Login», «Inicio de sesión diario»…): ver
    //       tituloLogin().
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

    // El Daily Login se reconoce por su título: la misión no trae ningún campo
    // de tipo (id, categoryId, title, description, subGroup, singleTier,
    // progress, rewardResources, completed, y nada más). Pero el título llega
    // TRADUCIDO por el servidor al idioma que tengas puesto en Kolex: con
    // «Español» es «Inicio de sesión diario» (visto el 2026-12-17), y buscar
    // «Daily Login» perdía las tres categorías en 12 de los 13 idiomas del
    // sitio. Lo que no cambia con el idioma: la diaria, la semanal y la mensual
    // de login comparten título, y ninguna otra misión de «misc» repite el suyo
    // entre periodos, porque llevan la cifra dentro («Girar 1 vez», «Girar 100
    // veces», «Girar 500 veces»). El inglés queda de respaldo, para una lectura
    // que solo traiga la diaria.
    function esMisc(q) {
        return !!q && (!q.subGroup || q.subGroup === 'misc');
    }

    function tituloLogin(de) {
        const titulos = (p) => de(p).filter(esMisc).map((q) => String(q.title || '')).filter(Boolean);
        const sem = new Set(titulos('weekly'));
        const mes = new Set(titulos('monthly'));
        const diarias = Array.from(new Set(titulos('daily')));
        const enLasDos = diarias.filter((x) => sem.has(x) && mes.has(x));
        if (enLasDos.length === 1) return enLasDos[0];
        const enAlguna = diarias.filter((x) => sem.has(x) || mes.has(x));
        if (enAlguna.length === 1) return enAlguna[0];
        return diarias.find((x) => /daily\s*login/i.test(x)) || null;
    }

    // El nombre del Daily Login tal como lo enseña Kolex: el título de la
    // lectura más reciente, que llega en el idioma del sitio («Inicio de sesión
    // diario» con «Español»). Así lo que cita el panel es lo que ves en
    // Quests → Daily, sin una lista de traducciones que mantener. Antes de la
    // primera lectura, el inglés.
    function nombreLogin() {
        const s = estado();
        let at = -1;
        let nombre = 'Daily Login';
        Object.keys(s.misiones).forEach((id) => {
            const m = s.misiones[id];
            if (m && m.login && m.login.titulo && m.at > at) { at = m.at; nombre = m.login.titulo; }
        });
        return nombre;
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
        const finSemana = Date.parse(d.weeklyEndAt) || null;
        let cambio = false;
        ids2.forEach((id) => {
            const previo = s.misiones[id];
            if (previo && previo.at > at) return;
            cambio = true;
            const lista = porCat[id];
            if (!lista.length) { s.misiones[id] = { at, vacia: true, finSemana }; return; }
            const de = (p) => lista.filter((x) => x.periodo === p).map((x) => x.q);
            const titulo = tituloLogin(de);
            const esLogin = (q) => !!titulo && esMisc(q) && String(q.title || '') === titulo;
            const login = de('daily').find(esLogin) || null;
            const semana = de('weekly').find(esLogin) || null;
            const mes = de('monthly').find(esLogin) || null;
            const porCobrar = lista
                .filter((x) => x.q !== login && x.q.progress && x.q.progress.claimAvailable)
                .map((x) => ({ id: x.q.id, titulo: String(x.q.title || ''), periodo: x.periodo, premio: premio(x.q.progress.rewards) }));
            s.misiones[id] = {
                at,
                vacia: false,
                finSemana,
                login: login ? {
                    id: login.id,
                    titulo: String(login.title || ''),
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

    // El mes del que cuenta un cobro es el de su hora en UTC: con días que
    // cortan a las 04:00 UTC, el que empieza el último día del mes acaba ya en
    // el mes siguiente.
    function finDeMes(ms) {
        const d = new Date(ms);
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

    // Que el traductor del navegador no reescriba el panel por su cuenta. Va en
    // las tres raíces —el panel, su ficha y el tooltip—, así que de paso les da
    // la dirección del árabe: con `dir` el flex y el texto se ordenan solos, y
    // la «›» de las filas se refleja sola, porque Unicode la marca como
    // espejable.
    function noTraducir(node) {
        node.classList.add('notranslate');
        node.setAttribute('translate', 'no');
        if (RTL) node.dir = 'rtl';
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

    // Empezó un día nuevo con esta pestaña abierta. La banda y la marca del
    // título salen en el acto (las pinta pintar() en cuanto el día queda
    // apuntado); el diálogo, después de recargar, con lo leído de nuevo (ver
    // «La recarga del reinicio»). Una vez por día entre todas las pestañas: la
    // primera que llega apunta el día y las demás ya lo ven apuntado.
    function alAmanecer(s, v) {
        if (!alertsOn()) return;
        if (!pendientes(s, v).length) return;
        const hoy = sello(v.inicio);
        const yaAvisado = recall(DAWN_KEY) === hoy;
        store(DAWN_KEY, hoy);
        if (!yaAvisado) _dialogoDebido = hoy;
    }

    function avisarDiaNuevo() {
        const s = estado();
        const v = ventana(Date.now());
        const falta = pendientes(s, v);
        if (!alertsOn() || !falta.length) return;
        dialogo(t('dialog', { h: hora(v.inicio), lista: falta.map((id) => nombreDe(s, id)).join(', ') }));
    }

    // ------------------------------------------------------------------
    // La recarga del reinicio
    // ------------------------------------------------------------------
    // Pedida por el usuario el 2026-12-22: al empezar el día nuevo, recargar
    // la página para que Kolex traiga las misiones nuevas. Sin recargar, la
    // app sigue enseñando las de ayer: no vuelve a pedir lo que tiene fresco
    // en memoria (10 min), así que una categoría abierta poco antes del corte
    // sale con su Daily Login ya cobrado. La recarga vacía esa memoria: la app
    // pide de nuevo la categoría en la que estás, y cada una que abras después.
    //
    // Va con la casilla del aviso: quien lo apagó no quiere que la pestaña haga
    // nada a esa hora. Y es lo único que el script hace sin que lo pulses: una
    // recarga por pestaña y día (tres como mucho, ver abajo), la misma que
    // harías tú con F5. No reclama ni pide nada por su cuenta.
    //
    //   - Cuándo: mientras esta página sea de antes del último reinicio —se
    //     cargó antes de las 04:00 UTC de hoy—, el aviso esté puesto y falte
    //     algo por cobrar. Es un estado, no un instante (idea del usuario):
    //     recarga en el segundo del corte si puede, y si no pudo —estabas
    //     usando la página, el equipo dormía, el navegador congeló la
    //     pestaña—, en cuanto pueda, sin plazo. Mientras espera ya están la
    //     banda y la marca del título.
    //   - Sin margen tras el corte. Su segundo exacto no se ha visto (a las
    //     04:01:23 ya se cobraba) y tu reloj puede ir unos segundos por delante
    //     del de Kolex, pero eso lo cubre la comprobación siguiente; un margen
    //     solo retrasaría los datos cuando el servidor ya cambió.
    //   - Si llega antes que el servidor: la página nueva mira lo que trae la
    //     app y, si es el Daily Login de ayer —el mismo id que había antes del
    //     corte, o cobrado antes del corte y sin ofrecerse—, recarga otra vez
    //     al minuto, hasta tres recargas.
    //   - Sin quitarte lo que estás haciendo: con la pestaña a la vista espera a
    //     que lleves 20 s sin pulsar ni teclear, y nunca recarga con un diálogo
    //     abierto (los de Kolex o la ficha del panel) ni con texto escrito en
    //     un campo.
    //   - La marca en sessionStorage, que es de esta pestaña y sobrevive a la
    //     recarga, le dice a la página nueva que la recarga fue nuestra, de qué
    //     día, cuántas van, qué Daily Login había antes y si debe el diálogo.
    const RECARGA_KEY = 'kolex-checklist-recarga';   // sessionStorage
    const RECARGA_REINTENTO_MS = MIN_MS;
    const RECARGA_MAX = 3;
    const QUIETO_MS = 20000;
    const ESPERA_LECTURA_MS = 20000;
    // Cuándo se cargó esta página: el script corre en document-start.
    const CARGA_MS = Date.now();
    let _ultimaActividad = 0;
    let _dialogoDebido = null;   // el día (su sello) cuyo diálogo debe esta pestaña
    let _reintento = null;       // { dia, n, desde, ids, debeDialogo }: si la recarga trajo el día de ayer
    let _sinMarca = false;       // sessionStorage no funciona: no se recarga
    let _recargando = false;     // ya se pidió: lo que quede de esta página no cuenta
    let _recargaHecha = null;    // la marca que dejó la página anterior

    // `ids`: los Daily Login de antes del corte que apuntó la recarga
    // anterior. En la segunda, lo guardado ya es lo que trajo la primera
    // (leído después del corte) y no se volvería a apuntar.
    function programarReintento(dia, n, ids, debeDialogo) {
        _reintento = { dia, n, desde: Date.now() + RECARGA_REINTENTO_MS, ids: ids || {}, debeDialogo };
        setTimeout(intentarRecarga, RECARGA_REINTENTO_MS + 50);
    }

    // La recarga que toca ahora, si toca alguna: el reintento programado o,
    // en una página de antes del reinicio, la primera.
    function recargaDebida(now) {
        if (_recargando || _sinMarca || !alertsOn()) return null;
        const v = ventana(now);
        const dia = sello(v.inicio);
        if (_reintento && _reintento.dia !== dia) _reintento = null;
        if (_reintento) return now >= _reintento.desde ? _reintento : null;
        if (CARGA_MS >= v.inicio || !pendientes(estado(), v).length) return null;
        return { dia, n: 1, ids: {}, debeDialogo: _dialogoDebido === dia };
    }

    function hayCalma() {
        if (_refrescando) return false;
        if (!document.hidden && Date.now() - _ultimaActividad < QUIETO_MS) return false;
        const a = document.activeElement;
        if (a && a !== document.body && !(_ui && _ui.box.contains(a))) {
            const campo = a.isContentEditable || a.tagName === 'TEXTAREA'
                || (a.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset|range|color|file|image|hidden)$/i.test(a.type || ''));
            const texto = a.isContentEditable ? a.textContent : a.value;
            if (campo && String(texto || '').trim()) return false;
        }
        return !Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"], [aria-modal="true"]'))
            .some((d) => d.getClientRects().length > 0);
    }

    function intentarRecarga() {
        const now = Date.now();
        const r = recargaDebida(now);
        if (!r || !hayCalma()) return;
        // El Daily Login de cada categoría leído antes del corte: si la página
        // nueva trae el mismo, el servidor aún no había cambiado de día. Lo
        // leído después del corte no cuenta, porque puede ser ya el de hoy.
        const s = estado();
        const inicio = ventana(now).inicio;
        const ids = Object.assign({}, r.ids);
        Object.keys(s.misiones).forEach((id) => {
            const m = s.misiones[id];
            if (m && m.login && m.at < inicio) ids[id] = m.login.id;
        });
        _reintento = null;
        try {
            sessionStorage.setItem(RECARGA_KEY, JSON.stringify({ dia: r.dia, n: r.n, at: now, ids, debeDialogo: r.debeDialogo }));
        } catch (e) {
            // Sin la marca, la página nueva no sabría que debe el diálogo ni
            // cuántas van: no se recarga, y se avisa aquí.
            _sinMarca = true;
            if (r.debeDialogo) avisarDiaNuevo();
            return;
        }
        _recargando = true;
        recargarPagina();
    }

    function recargarPagina() { location.reload(); }

    // Al arrancar: si la página anterior recargó por el reinicio de hoy, se
    // comprueba lo que trae la app en cuanto llega, o a los 20 s si no llega.
    function leerMarcaRecarga() {
        let r = null;
        try {
            r = JSON.parse(sessionStorage.getItem(RECARGA_KEY) || 'null');
            sessionStorage.removeItem(RECARGA_KEY);
        } catch (e) { r = null; }
        if (!r || r.dia !== sello(ventana(Date.now()).inicio)) return;
        _recargaHecha = r;
        setTimeout(comprobarRecarga, ESPERA_LECTURA_MS + 50);
    }

    function comprobarRecarga() {
        const r = _recargaHecha;
        if (!r) return;
        const now = Date.now();
        const v = ventana(now);
        if (sello(v.inicio) !== r.dia) { _recargaHecha = null; return; }
        const s = estado();
        const leidas = Object.keys(s.misiones).filter((id) => s.misiones[id] && s.misiones[id].at >= r.at);
        if (!leidas.length && now - r.at < ESPERA_LECTURA_MS) return;
        _recargaHecha = null;
        const deAyer = leidas.some((id) => {
            const L = s.misiones[id].login;
            return !!L && ((r.ids && r.ids[id] === L.id) || (!L.listo && !!L.hecho && L.hecho < v.inicio));
        });
        if (deAyer && r.n < RECARGA_MAX && alertsOn()) {
            programarReintento(r.dia, r.n + 1, r.ids, r.debeDialogo);
            return;
        }
        if (r.debeDialogo) avisarDiaNuevo();
    }

    // ------------------------------------------------------------------
    // Ir a la categoría o a la ruleta
    // ------------------------------------------------------------------
    // Llevar no es cobrar. Se pulsa el propio botón de la categoría en la barra
    // lateral del sitio (su `aria-label` es el nombre), que es lo mismo que
    // haría la persona; si no está, se navega a la colección por su slug.
    // Si ya es la categoría activa, su botón no hace nada: Kolex no reacciona a
    // la que ya está abierta, y en la ruleta o en el mercado te quedabas donde
    // estabas (visto el 2026-12-17). Entonces se va a la portada, que es adonde
    // Kolex lleva al cambiar de categoría desde la ruleta; en la portada o en
    // Quests ya estás en ella y no se mueve. Sin la memoria de la app no se
    // sabe cuál es la activa, y se pulsa el botón como siempre.
    function irACategoria(s, id) {
        engancharApp();
        const activa = _cliente ? _cliente.getQueryData(['activeCategory']) : undefined;
        if (activa !== undefined && activa !== null && String(activa) === String(id)) {
            if (!RUTAS_CICLO.test(location.pathname)) irAPortada();
            return;
        }
        const boton = botonCategoria(nombreDe(s, id));
        if (boton) { boton.click(); return; }
        const slug = slugDe(s, id);
        if (slug) location.assign('/collection/' + encodeURIComponent(slug) + '/home');
    }

    // Por el enlace del menú, que es navegación interna de la app.
    function irAPortada() {
        const a = document.querySelector('a[href="/"]');
        if (a) a.click();
        else location.assign('/');
    }

    // La ruleta es de Counter-Strike: el enlace del menú (`a[href="/wheel"]`)
    // solo existe con esa categoría activa, y cargar /wheel con otra activa
    // devuelve a la portada de esa otra. Visto el 2026-12-17 con Kings League
    // activa desde /, /market, /quests, /packs y /leaderboard: pulsar
    // Counter-Strike en la barra lateral no cambia de página, el enlace aparece
    // en medio segundo y lleva a /wheel. Con la barra plegada el botón sigue
    // ahí. Sin botón, se carga la colección de Counter-Strike, que la deja
    // activa, con una marca en sessionStorage para seguir a la ruleta al
    // cargar (`seguirARuleta`). Si tras pulsar el botón el enlace no aparece,
    // queda cargar /wheel, como antes.
    const CAT_RULETA = 1;
    const RULETA_KEY = 'kolex-checklist-a-la-ruleta';   // sessionStorage: hora de la marca
    const ESPERA_RULETA_MS = 5000;
    const MARCA_RULETA_MS = 30000;

    function enlaceRuleta() { return document.querySelector('a[href="/wheel"]'); }

    async function irARuleta() {
        if (!enlaceRuleta()) {
            const s = estado();
            const boton = botonCategoria(nombreDe(s, CAT_RULETA));
            if (boton) {
                boton.click();
                await hastaQue(() => !!enlaceRuleta(), ESPERA_RULETA_MS);
            } else {
                const slug = slugDe(s, CAT_RULETA);
                if (slug) {
                    try { sessionStorage.setItem(RULETA_KEY, String(Date.now())); } catch (e) { /* sin marca */ }
                    location.assign('/collection/' + encodeURIComponent(slug) + '/home');
                    return;
                }
            }
        }
        const a = enlaceRuleta();
        if (a) a.click();
        else location.assign('/wheel');
    }

    // Al cargar la página: si se llegó aquí de camino a la ruleta, seguir. La
    // marca se borra al leerla, así que solo sirve una vez, y caduca para que
    // una pestaña restaurada horas después no salte a la ruleta sola.
    async function seguirARuleta() {
        let marca = null;
        try {
            marca = sessionStorage.getItem(RULETA_KEY);
            sessionStorage.removeItem(RULETA_KEY);
        } catch (e) { return; }
        const t = Number(marca);
        if (!marca || !(Date.now() - t >= 0 && Date.now() - t <= MARCA_RULETA_MS)) return;
        if (await hastaQue(() => !!enlaceRuleta(), ESPERA_RULETA_MS * 3)) enlaceRuleta().click();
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
            [t('infoHow'), [t('mDia', { h }), t('mLectura'), t('mRefresco'), t('mCobro'), t('mRacha'), t('mRuleta'), t('mAviso'), t('mRecarga')]],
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
    // Sin esquina guardada, abajo a la derecha. Arriba a la derecha tapaba en
    // la ruleta el «Next free spin» y el principio de «Your spins» (visto el
    // 2026-12-17 con la ventana a 1304×860); abajo solo cubre el final de esa
    // lista. Quien ya eligió esquina con ⤡ la conserva.
    const POS_INICIAL = 'br';

    function readPos() {
        const v = recall(POS_KEY);
        return POSITIONS.indexOf(v) >= 0 ? v : POS_INICIAL;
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
                const v = ventana(Date.now());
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

    function textoRachas(m, v, hechoHoy, now) {
        const partes = [];
        if (m.at < v.inicio) return '';
        if (m.semana && m.semana.de) {
            const ok = rachaPosible(m.semana, m.finSemana, v, hechoHoy);
            partes.push(ok
                ? t('tipWeek', { v: m.semana.v, c: m.semana.de, p: textoPremio(m.semana.premio) })
                : t('tipWeekLost', { v: m.semana.v, c: m.semana.de }));
        }
        if (m.mes && m.mes.de) {
            const ok = rachaPosible(m.mes, finDeMes(now), v, hechoHoy);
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
        const v = ventana(now);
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
            const rachas = m ? textoRachas(m, v, est === 'hecho', now) : '';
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
        // La capa del panel, por debajo de todo lo que Kolex abre encima de la
        // página. Medido el 2026-12-17 en /wheel: el contenido va en la capa 0;
        // la cabecera, en la 50, y dentro de ella sus menús (el de la cuenta, los
        // de Collect, Packs…), así que por encima de la página no pasan de 50; la
        // barra de categorías, 51 y 52; Settings, Alerts y Calendar
        // (`fixed inset-0 z-[60]`, role=dialog), 60; el buscador, 130. Con 49
        // queda bajo todos ellos y sobre la página. La ficha y el tooltip del
        // panel siguen arriba del todo: se abren desde él.
        const CAPA_PANEL = 49;
        css.textContent = [
            W + '{position:fixed;z-index:' + CAPA_PANEL + ';width:256px;',
            'font:12px/1.35 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#e6e9ee;',
            'background:rgba(17,22,29,.96);border:1px solid #2b3644;border-radius:10px;',
            'box-shadow:0 6px 20px rgba(0,0,0,.45);overflow:hidden;text-align:start;}',
            // Las de arriba, bajo la cabecera del sitio. Por la izquierda se deja
            // libre la barra de categorías.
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
            'padding:8px 10px;border-radius:6px;white-space:normal;text-align:start;',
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
            'max-width:560px;max-height:100%;overflow:hidden;box-sizing:border-box;text-align:start;',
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
            '.kx-modal__body{overflow-y:auto;min-height:0;padding-inline-end:4px;}',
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
        const v = ventana(now);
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
        // La recarga del reinicio: lo que trajo la anterior y, si toca, la
        // siguiente, que espera aquí a que haya calma.
        comprobarRecarga();
        intentarRecarga();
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

        _alCambiar = () => { pintar(); comprobarRecarga(); };
        // Lo que lea otra pestaña también se pinta aquí.
        window.addEventListener('storage', (e) => {
            if (!e.key || /^kolex-checklist-/.test(e.key)) pintar();
        });
        document.addEventListener('visibilitychange', () => {
            soltarDialogoPendiente();
            if (!document.hidden) tic();
            // Al irte de la pestaña es el mejor momento para la recarga pendiente.
            else intentarRecarga();
        });
        // Lo que cuenta como estar usando la página, para que la recarga del
        // reinicio no te pille a medias. Mover el ratón no cuenta: leyendo
        // también se mueve.
        ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((tipo) => {
            window.addEventListener(tipo, () => { _ultimaActividad = Date.now(); }, { capture: true, passive: true });
        });
        leerMarcaRecarga();
        bindTips();
        tic();
        setInterval(tic, 30000);
        seguirARuleta();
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
