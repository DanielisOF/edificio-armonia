# Edificio Armonía — publicarlo en internet

Esta carpeta es el sitio completo, listo para subir. No necesita servidor,
ni base de datos, ni dominio propio.

---

## Paso 1 — Publicarlo (2 minutos)

1. Entra a **https://app.netlify.com/drop**
2. Arrastra **esta carpeta completa** (`web`) a la zona que dice *Drag and drop
   your site output folder here*. No la comprimas: se arrastra la carpeta.
3. Espera a que suba (son 10 MB, depende de tu conexión).
4. Netlify te da una dirección tipo `https://nombre-raro-12345.netlify.app`.
   Esa ya funciona: cualquiera con ese enlace puede jugar.

**Para cambiarle el nombre**: crea una cuenta gratis en Netlify (si no la
tienes), entra al sitio → *Site configuration* → *Change site name*, y pon algo
como `edificio-armonia`. Queda `https://edificio-armonia.netlify.app`.

> Si no creas cuenta, el sitio queda publicado igual pero no lo puedes
> administrar ni actualizar después. Conviene crearla.

---

## Paso 2 — El contador de visitas (5 minutos)

Usa **Cloudflare Web Analytics**: es gratis sin límite de visitas, no usa
cookies, no guarda datos personales y no requiere mover el dominio a
Cloudflare. Por lo mismo no necesitas poner cartel de consentimiento.

1. Crea una cuenta gratis en **https://dash.cloudflare.com**
2. En el menú de la izquierda: **Analytics & Logs → Web Analytics**
3. **Add a site** y escribe el dominio que te dio Netlify, sin el `https://`.
   Por ejemplo: `edificio-armonia.netlify.app`
4. Cloudflare te muestra una línea de código. Cópiala completa. Se ve así:

   ```html
   <script defer src="https://static.cloudflareinsights.com/beacon.min.js"
           data-cf-beacon='{"token": "aqui_va_un_codigo_largo"}'></script>
   ```

5. Abre `index.html` con el Bloc de notas. Baja hasta el final, donde dice
   **CONTADOR DE VISITAS**, y pega la línea justo debajo de ese comentario,
   antes de `</body></html>`.
6. Vuelve a arrastrar la carpeta a Netlify (o, si creaste cuenta, al sitio →
   *Deploys* → arrastra la carpeta ahí) para que suba la versión corregida.

Las primeras visitas aparecen en el panel de Cloudflare a los pocos minutos.
Vas a ver cuántas personas entraron, de qué país, qué día y desde dónde
llegaron. Todo anónimo: no sabes quién es cada uno.

> El orden importa: primero publicas para tener la dirección, después das de
> alta esa dirección en Cloudflare, y recién ahí pegas el código.

### Si prefieres otro contador

**GoatCounter** (https://www.goatcounter.com) es más simple de leer y también
es gratis sin cookies, pero su servicio alojado es gratuito solo para uso **no
comercial**. Si vas a cobrar la capacitación a través de COPROSEG, lee sus
condiciones antes de usarlo; para ese caso Cloudflare es el que calza.

---

## Lo que ya viene incluido

**Se instala como aplicación.** Quien entre desde el teléfono puede usar
"Agregar a pantalla de inicio" y le queda un ícono igual que una app, que abre
a pantalla completa sin barra de navegador.

**Funciona sin conexión.** La primera vez descarga los 10 MB y los guarda en el
teléfono. Después abre al instante y sigue funcionando aunque no haya señal:
sirve para capacitar en una sala de máquinas o un subterráneo. Esto lo hace el
archivo `sw.js`.

**El avance es de cada persona** y se guarda en su propio teléfono. No viaja a
ningún servidor y tú no lo ves. Si alguien borra los datos del navegador,
empieza de nuevo.

---

## Cuando actualices el juego

1. Reemplaza los archivos que cambiaron.
2. **Importante**: abre `sw.js` y sube el número de la primera línea
   (`armonia-v1` → `armonia-v2`). Si no lo haces, quienes ya entraron van a
   seguir viendo la versión vieja guardada en su teléfono.
3. Vuelve a subir la carpeta a Netlify.

---

## Qué hay en la carpeta

| Archivo o carpeta | Qué es |
|---|---|
| `index.html` | El juego completo |
| `sprites/` | Los 10 personajes en sus 5 poses |
| `fondos/` | Los 13 escenarios |
| `icon/` | El ícono para la pantalla de inicio |
| `manifest.webmanifest` | Lo que hace que se instale como aplicación |
| `sw.js` | Lo que lo hace funcionar sin conexión |
| `_headers` | Le dice a Netlify qué guardar en caché |
