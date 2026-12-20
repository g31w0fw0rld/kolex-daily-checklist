# Kolex Daily Checklist

Userscript that tells you, on any Kolex page, which Daily Logins you still owe today and warns you when the new day starts. / Userscript que te dice, en cualquier página de Kolex, qué Daily Login te faltan hoy y te avisa cuando empieza el día nuevo.

**⚡ Quick install / Instalación rápida:** **[Install / Instalar](https://github.com/g31w0fw0rld/kolex-daily-checklist/raw/main/kolex-daily-checklist.user.js)** — also on / también en [GreasyFork](https://greasyfork.org/scripts/611504) · [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Kolex_Daily_Checklist).

> You need a userscript manager first: [Violentmonkey](https://violentmonkey.github.io/) (open source) or [Tampermonkey](https://www.tampermonkey.net/). On Chrome and Edge, also turn on **Allow user scripts** on the extension's own page in `chrome://extensions` — without it nothing runs. Step-by-step under [English](#english).
>
> Necesitas antes un gestor de userscripts: [Violentmonkey](https://violentmonkey.github.io/) (código abierto) o [Tampermonkey](https://www.tampermonkey.net/). En Chrome y Edge, activa además **Allow user scripts** en la página de la propia extensión en `chrome://extensions`; sin eso no se ejecuta nada. Pasos detallados en [Español](#español).

![The Kolex · Today panel reading Daily Login 3/3 with a check: Counter-Strike 2,000 Silver, Kings League 500 Coronas and Esports World Cup 2,000 Silver, each with a check; Reset at 10:00 PM, in 20 h 30 min; Free spin in 19 min; and the Warn me at the reset checkbox ticked](docs/screenshot-panel.png)

*The panel on a day already done: the three Daily Logins claimed, each with its prize in its own currency, under the summary with its own ✅; the next reset in your own time and how long until it; the free spin counting down; and, at the bottom, the checkbox for the warning at the reset. Hover a category for its streaks, click it to go there. / El panel en un día ya cumplido: los tres Daily Login cobrados, cada uno con su premio en su moneda, bajo el resumen con su propio ✅; el siguiente reinicio en tu hora y cuánto falta; la cuenta atrás de la tirada gratis; y, abajo, la casilla del aviso al reinicio. Pasa el ratón por una categoría para ver sus rachas y púlsala para ir a ella.*

## English

### What it does

Kolex pays a Daily Login in every category that has quests —at the time of writing Counter-Strike, Kings League and Esports World Cup, each in its own currency— and you have to claim each one by hand, inside its category. Every day you claim also counts towards that category's weekly and monthly login streaks, which are the quests that pay the most, so one missed day can cost you both. The site never tells you in one place which ones you still owe. This script does, in a small panel on every Kolex page:

- **The Daily Login of each category** — *Pending*, *Claim it* when the site is already offering it, or its prize with a ✅ once claimed, under a `Daily Login 2/3` summary —with the quest's name as Kolex shows it in your language— that gets its own ✅ when you have them all. Click a row and it takes you to that category, where the site offers you *Claim Reward*: pressing it is up to you.
- **Streaks on hover** — hovering a category shows the days claimed this week and this month, what each streak pays and whether it can still be completed.
- **Finished quests left unclaimed** — a streak that reached its goal, *Spin 10 times* and the like: the site does not claim them for you, so each one gets its own row until you do.
- **The free spin** — the wheel's free spin comes back 30 minutes after the previous one. The panel counts it down and says *Ready!* when it is; click it to go to the wheel. Since Kolex only offers the wheel with the Counter-Strike category active, the panel switches to Counter-Strike first.
- **The reset** — what time the next one is, in your own time, and how long until it.
- **A warning when the new day starts** — at the reset, if a Kolex tab is open and you still owe a Daily Login, you get a dialog, a 🎁 on the tab title and a band in the panel saying how many categories are left; click the band to mark it as seen. If the tab is in the background, the dialog waits until you come back, and with several tabs open it shows only once. A checkbox in the panel turns it off.
- **↻ Read again** — asks the Kolex app to request your quests and the wheel again, as it would if you came back in. On the home page or in Quests it also opens, one after another, the categories the app no longer has in memory, using their sidebar buttons, and then takes you back to the one you were in: you will see the site switch category for a moment. On other pages it does not, because switching category can take you away from where you are, and it tells you which ones were left unread.

Details worth knowing:

- **It only reads, on purpose.** Kolex's terms of use (sections 3 and 8) forbid accessing the site through a bot or script and punish "farming" rewards by taking all of them away and suspending the account. So this script never claims, never spins and never sends a request of its own; the ↻ asks the app itself to repeat its own requests, and only when you press it — nothing repeats it on a timer.
- **It reads the app's own memory.** The Kolex web app keeps what it loaded in memory to draw its pages and does not ask for it again while it is fresh, and when you spin it writes the new time straight into that memory. The panel reads it there and hears about every change on the spot —a claim, a spin, a quest completed—, so it is right without you switching sections. It also reads the responses the app downloads, as a fallback.
- **When you open Kolex, the app loads only the category you are in.** For the others the panel keeps the last thing it read, and after the reset it shows them as *Pending* until you open them or press ↻.
- **The wheel belongs to the Counter-Strike category**, and the app only loads it there. Until it has, the free spin row shows `—`.
- **The warning needs a Kolex tab open**: a browser script cannot wake up a page that is closed.
- The panel moves between the four corners with ⤡, folds to its header, and ℹ️ opens *Learn more*, with all of this inside.

**Language:** the panel speaks the language you chose on Kolex (*Settings → General → Language*): English, Spanish, German, French, Italian, Portuguese, Russian, Chinese, Arabic, Hindi, Indonesian or Thai. If Kolex has none saved, it takes the first of your browser's languages that is on that list, and English otherwise. It works with Kolex set to any of its languages: the site translates the quest titles, and the panel calls the daily login quest by the name Kolex shows you. The site buttons it mentions, such as *Claim Reward*, show in English in every Kolex language, so that is how they are quoted.

**Install:**
1. Install a userscript manager: [Violentmonkey](https://violentmonkey.github.io/) (open source, Chrome/Edge/Firefox) or [Tampermonkey](https://www.tampermonkey.net/). On Chrome and Edge, also turn on **Allow user scripts** on the extension's own page in `chrome://extensions` — without it nothing runs.
2. Open the installer: [kolex-daily-checklist.user.js](https://github.com/g31w0fw0rld/kolex-daily-checklist/raw/main/kolex-daily-checklist.user.js) (also on [GreasyFork](https://greasyfork.org/scripts/611504) and [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Kolex_Daily_Checklist)).

**Sites:** `kolex.gg/*`

## Español

### Qué hace

Kolex paga un Daily Login en cada categoría que tiene misiones —al escribir esto, Counter-Strike, Kings League y Esports World Cup, cada una en su moneda— y hay que reclamarlo a mano, entrando en cada categoría. Además, cada día cobrado suma para la racha semanal y la mensual de inicio de sesión de esa categoría, que son las misiones que más pagan: saltarte un día puede dejarte sin las dos. El sitio nunca te dice en un solo lugar cuáles te faltan. Este script sí, en un panel pequeño en todas las páginas de Kolex:

- **El Daily Login de cada categoría** — *Pendiente*, *Reclámalo* cuando el sitio ya te lo ofrece, o su premio con un ✅ cuando ya lo cobraste, bajo un resumen `Daily Login 2/3` —con el nombre de la misión tal como te lo enseña Kolex en tu idioma— que lleva su propio ✅ cuando los tienes todos. Pulsa una fila y te lleva a esa categoría, donde el sitio te ofrece *Claim Reward*: pulsarlo es cosa tuya.
- **Las rachas, al pasar el ratón** — al pasar por una categoría ves los días cobrados esta semana y este mes, qué paga cada racha y si todavía puedes completarla.
- **Misiones terminadas y sin cobrar** — una racha que llegó a su meta, *Spin 10 times* y similares: el sitio no las cobra solo, así que cada una tiene su fila hasta que la cobras.
- **La tirada gratis** — la tirada gratis de la ruleta vuelve 30 minutos después de la anterior. El panel lleva la cuenta atrás y dice *¡Lista!* cuando toca; pulsa la fila para ir a la ruleta. Como Kolex solo la ofrece con la categoría Counter-Strike activa, el panel pasa antes por Counter-Strike.
- **El reinicio** — a qué hora es el siguiente, en tu hora, y cuánto falta.
- **Un aviso cuando empieza el día nuevo** — al reinicio, si tienes una pestaña de Kolex abierta y te falta algún Daily Login, sale un diálogo, un 🎁 en el título de la pestaña y una banda en el panel que dice cuántas categorías faltan; pulsa la banda para darlo por visto. Si la pestaña está en segundo plano, el diálogo espera a que vuelvas, y con varias pestañas abiertas sale una sola vez. Una casilla del panel lo apaga.
- **↻ Volver a leer** — le pide a la app de Kolex que vuelva a pedir tus misiones y la ruleta, como haría al volver a entrar. En la portada o en Quests, además abre una tras otra las categorías que la app ya no tiene en memoria, con sus botones de la barra lateral, y al acabar te devuelve a la que tenías: verás el sitio cambiar de categoría un momento. En otras páginas no lo hace, porque cambiar de categoría puede sacarte de donde estás, y te dice cuáles quedaron sin leer.

Detalles que conviene saber:

- **Solo lee, a propósito.** Los términos de uso de Kolex (secciones 3 y 8) prohíben acceder al sitio con un bot o un script y castigan el «cultivo» de recompensas quitándotelas todas y suspendiendo la cuenta. Así que este script nunca reclama, nunca gira y nunca manda una petición propia; el ↻ le pide a la propia app que repita sus propias peticiones, y solo cuando lo pulsas: nada lo repite con un temporizador.
- **Lee la memoria de la propia app.** La app web de Kolex guarda en memoria lo que cargó para pintar sus páginas y no lo vuelve a pedir mientras está fresco, y al girar la ruleta escribe la hora nueva directamente en esa memoria. El panel la lee ahí y se entera en el acto de cada cambio —un cobro, un giro, una misión completada—, así que acierta sin que tengas que cambiar de sección. Como respaldo, lee también las respuestas que descarga la app.
- **Al abrir Kolex, la app solo carga la categoría en la que estás.** De las demás, el panel se queda con lo último que leyó, y tras el reinicio las marca *Pendiente* hasta que las abres o pulsas ↻.
- **La ruleta es de la categoría Counter-Strike**, y la app solo la carga ahí. Hasta entonces, la fila de la tirada gratis dice `—`.
- **El aviso necesita una pestaña de Kolex abierta**: un script del navegador no puede despertar a una página cerrada.
- El panel cambia de esquina con ⤡, se pliega a su cabecera, y ℹ️ abre *Saber más*, con todo esto dentro.

**Idioma:** el panel habla el idioma que elegiste en Kolex (*Settings → General → Language*): español, inglés, alemán, francés, italiano, portugués, ruso, chino, árabe, hindi, indonesio o tailandés. Si Kolex no tiene ninguno guardado, usa el primero de los idiomas de tu navegador que esté en esa lista, y si no, inglés. Funciona con Kolex en cualquiera de sus idiomas: el sitio traduce los títulos de las misiones, y el panel llama a la misión de entrada diaria por el nombre que te enseña Kolex. Los botones del sitio que menciona, como *Claim Reward*, salen en inglés en todos los idiomas de Kolex, así que se citan así.

**Instalación:**
1. Instala un gestor de userscripts: [Violentmonkey](https://violentmonkey.github.io/) (código abierto, Chrome/Edge/Firefox) o [Tampermonkey](https://www.tampermonkey.net/). En Chrome y Edge, activa además **Allow user scripts** en la página de la propia extensión en `chrome://extensions`; sin eso no se ejecuta nada.
2. Abre el instalador: [kolex-daily-checklist.user.js](https://github.com/g31w0fw0rld/kolex-daily-checklist/raw/main/kolex-daily-checklist.user.js) (también en [GreasyFork](https://greasyfork.org/scripts/611504) y [OpenUserJS](https://openuserjs.org/scripts/g31w0fw0rldgmail.com/Kolex_Daily_Checklist)).

**Sitios:** `kolex.gg/*`

## Privacy / Privacidad

**EN:** the script sends nothing to third parties or to the author, and makes no requests of its own: it never touches your session or its token. Everything it shows comes from what the Kolex app already keeps in memory and from the responses the app downloads from Kolex's own API to draw its pages; to pick its language it also reads the one you chose on Kolex, which the app keeps in `localStorage` as `i18nextLng`, and never changes it. The ↻ button, only when you press it, asks the app to repeat those same requests —the ones it makes when you open a page— and, on the home page or in Quests, clicks the sidebar buttons of the categories missing from its memory and then the one you were in. It declares `@grant none`, so it has no access to the userscript manager's privileged APIs. What it stores, in the `localStorage` of kolex.gg on your own machine: which corner the panel sits in and whether it is folded, whether the warning is on, the day the last warning fired and the day you marked its band as seen, the names of the categories and their order in the sidebar, the last reading of each category —its Daily Login, its streaks and their prizes, and the finished quests left unclaimed— and when the next free spin is due and how many spins you have waiting. Not your user id and not your balance.

**ES:** el script no envía nada a terceros ni al autor, y no hace peticiones propias: nunca toca tu sesión ni su token. Todo lo que muestra sale de lo que la app de Kolex ya tiene en memoria y de las respuestas que la app descarga de la propia API de Kolex para pintar sus páginas; para elegir su idioma lee además el que elegiste en Kolex, que la app guarda en `localStorage` como `i18nextLng`, y nunca lo cambia. El botón ↻, solo cuando lo pulsas, le pide a la app que repita esas mismas peticiones —las que hace al abrir una página— y, en la portada o en Quests, pulsa los botones de la barra lateral de las categorías que faltan en su memoria y después el de la que tenías. Declara `@grant none`, así que no tiene acceso a las APIs privilegiadas del gestor de userscripts. Lo que guarda, en el `localStorage` de kolex.gg de tu propia máquina: en qué esquina está el panel y si está plegado, si el aviso está puesto, el día en que saltó el último aviso y el día en que diste su banda por vista, los nombres de las categorías y su orden en la barra lateral, lo último leído de cada categoría —su Daily Login, sus rachas y sus premios, y las misiones terminadas sin cobrar— y cuándo toca la siguiente tirada gratis y cuántas tiradas tienes esperando. Ni tu id de usuario ni tu saldo.

## Support / Apoyar

This is part of something I'm building to grow. If it helps you and you'd like to support it, you can tip me on **[Ko-fi](https://ko-fi.com/g31w0fw0rld)** —only if you want—; and if a cause needs it more than I do, help that one instead.

Esto es parte de algo que estoy construyendo para crecer. Si te sirve y quieres apoyar, puedes invitarme un café en **[Ko-fi](https://ko-fi.com/g31w0fw0rld)** —solo si quieres—; y si hay una causa que lo necesite más que yo, ayúdala a ella.

---
Author / Autor: **g31w0fw0rld** · License / Licencia: **MIT**
