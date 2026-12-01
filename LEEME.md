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

## 2. Avisos de cada mañana

1. Guarda la clave en **Settings**, **Secrets and variables**, **Actions**, con el nombre `VAPID_PRIVATE` (esto ya lo tienes hecho).
2. Ella instala la app en la pantalla de inicio, la abre desde el icono y pulsa **«Avísame de cada vale nuevo»**. **Nada más.**
3. En menos de una hora le llegará un aviso de «Todo listo». Desde entonces, cada mañana (entre las 8 y las 9) le llegará el aviso del vale del día.

Cómo funciona por dentro: su móvil deja su «dirección» de avisos en un buzón privado (ntfy.sh). Cada hora, GitHub mira ese buzón, la guarda en `avisos/suscripciones.json` y envía los avisos que toque.

**Para probarlo:** pestaña **Actions**, luego **Aviso diario del vale**, luego **Run workflow** y otra vez **Run workflow**.

## Cambiar algo más adelante

Todo lo que se puede cambiar está al principio del código de `index.html`, en la sección **AJUSTES**:
- `PARA`: lo que aparece arriba («Para mi bebé»)
- `DE`: tu firma («Tu niño»)
- `DIAS`: los 24 vales. Cada uno lleva el icono, el título, las condiciones y el mensaje.

Edita el archivo en GitHub (el icono del lápiz) y en un minuto se actualiza en su móvil.
