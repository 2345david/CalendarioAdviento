# 24 vales para ti: cómo subirlo y activar los avisos

## 0. Tu número de WhatsApp

Ya está puesto (34 679 219 416). Cuando ella canjee un vale, el mensaje te llegará directamente a ti.

## 1. Subirlo a GitHub Pages (gratis)

1. Entra en https://github.com y crea una cuenta, si no tienes.
2. Arriba a la derecha pulsa **+**, luego **New repository**.
   - Nombre: por ejemplo `vales`
   - Márcalo como **Public**, que GitHub Pages gratis lo necesita.
   - Pulsa **Create repository**.
3. En la página del repositorio pulsa **uploading an existing file**.
4. Arrastra **todo el contenido** de la carpeta descomprimida, incluida la carpeta `.github`.
   - En Windows, la carpeta `.github` a veces no se ve. Si no aparece, sigue el paso 4b.
5. Pulsa **Commit changes**.
6. Ve a **Settings**, luego **Pages**. En *Branch* elige **main** y **/ (root)** y pulsa **Save**.
7. En uno o dos minutos tu app estará en:
   `https://TU-USUARIO.github.io/vales/`

**4b. Si la carpeta `.github` no se ha subido:** en el repositorio pulsa **Add file**, luego **Create new file**. Como nombre escribe exactamente `.github/workflows/aviso-diario.yml` y pega dentro el contenido de ese archivo. Pulsa **Commit changes**.

## 2. Activar los avisos de cada mañana

Los avisos los envía GitHub cada día a las 8:00 (hora de España), del 1 al 24 de diciembre.

**a) Guarda la clave secreta** (te la he pasado en el chat, no está en este zip):
Ve a **Settings**, luego **Secrets and variables**, luego **Actions**, y pulsa **New repository secret**.
- Name: `VAPID_PRIVATE`
- Secret: la clave que te pasé

**b) Que ella instale la app y active los avisos:**
1. Pásale el enlace de tu app.
2. **iPhone:** ábrelo en Safari, pulsa *Compartir* y luego **Añadir a pantalla de inicio**. Los avisos solo funcionan si abre la app desde ese icono (iOS 16.4 o posterior).
   **Android:** ábrelo en Chrome, pulsa los *tres puntos* y luego **Instalar aplicación** o **Añadir a pantalla de inicio**.
3. Abre la app desde el icono y pulsa **«Avísame de cada vale nuevo»**. Acepta el permiso.
4. Se abre WhatsApp con un código largo. Ella te lo envía.

**c) Guarda su código:** crea otro secreto en **Settings**, luego **Secrets and variables**, luego **Actions**, y pulsa **New repository secret**.
- Name: `PUSH_SUBSCRIPTION`
- Secret: pega el código completo que te mandó, empieza por `{"endpoint":`

**d) Pruébalo:** pestaña **Actions**, luego **Aviso diario del vale**, luego **Run workflow** y otra vez **Run workflow**.
En un minuto le debería llegar «Prueba de avisos». A partir de ahí, le llegará uno cada mañana.

> Si activa los avisos en dos móviles, pega los dos códigos en `PUSH_SUBSCRIPTION`, uno por línea.

## Cambiar algo más adelante

Todo lo que se puede cambiar está al principio del código de `index.html`, en la sección **AJUSTES**:
- `PARA`: lo que aparece arriba («Para mi bebé»)
- `DE`: tu firma («Tu niño»)
- `DIAS`: los 24 vales. Cada uno lleva el icono, el título, las condiciones y el mensaje.

Edita el archivo en GitHub (el icono del lápiz) y en un minuto se actualiza en su móvil.
