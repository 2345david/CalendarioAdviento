// Lo ejecuta GitHub cada hora en diciembre (ver .github/workflows/aviso-diario.yml):
// 1) recoge del buzón los móviles que han activado los avisos,
// 2) les da la bienvenida,
// 3) por la mañana envía el aviso del vale del día (una sola vez al día).
import webpush from 'web-push';
import fs from 'node:fs';

const PUBLICA = 'BJjIgHGMgQ-ljF2M2_ifc9XuE-_m0Cv9azaa76-khY1UAPrSP5Yvmu8rc_ng9CZ7ucgjkC2fGuJnnrv87Znsyjw';
const BUZON = 'https://ntfy.sh/vales-6q60yhrso0w6bhttdz8ysa';
const PRIVADA = process.env.VAPID_PRIVATE;
const PRUEBA = process.env.PRUEBA === 'true';
const ESTADO = 'avisos/suscripciones.json';

if (!PRIVADA) { console.log('Falta el secreto VAPID_PRIVATE.'); process.exit(1); }
webpush.setVapidDetails('mailto:avisos@example.com', PUBLICA, PRIVADA);

// ---------- estado guardado en el repositorio ----------
let estado = { moviles: [], ultimoAviso: '' };
try { estado = { ...estado, ...JSON.parse(fs.readFileSync(ESTADO, 'utf8')) }; } catch {}
const valido = s => s && typeof s.endpoint === 'string' && s.endpoint.startsWith('https://') && s.keys && s.keys.p256dh && s.keys.auth;

// También acepta códigos pegados a mano en el secreto PUSH_SUBSCRIPTION (opcional)
for (const l of (process.env.PUSH_SUBSCRIPTION || '').split('\n').map(x => x.trim()).filter(Boolean)) {
  try { const s = JSON.parse(l); if (valido(s) && !estado.moviles.some(m => m.endpoint === s.endpoint)) estado.moviles.push({ ...s, nuevo: true }); } catch {}
}

// ---------- 1) recoger del buzón ----------
try {
  const r = await fetch(`${BUZON}/json?poll=1&since=all`);
  const texto = await r.text();
  for (const linea of texto.split('\n').filter(Boolean)) {
    try {
      const ev = JSON.parse(linea);
      if (ev.event !== 'message' || !ev.message) continue;
      const s = JSON.parse(ev.message);
      if (!valido(s)) continue;
      const i = estado.moviles.findIndex(m => m.endpoint === s.endpoint);
      if (i === -1) estado.moviles.push({ endpoint: s.endpoint, keys: s.keys, nuevo: true });
    } catch {}
  }
} catch (e) { console.log('No se pudo leer el buzón:', e.message); }

// ---------- envío ----------
async function enviar(aviso, lista) {
  let ok = 0;
  for (const m of lista) {
    try {
      await webpush.sendNotification({ endpoint: m.endpoint, keys: m.keys }, JSON.stringify(aviso), { TTL: 60 * 60 * 20 });
      ok++;
    } catch (e) {
      console.log('Fallo en un móvil:', e.statusCode || '', (e.body || e.message || '').toString().slice(0, 120));
      if (e.statusCode === 404 || e.statusCode === 410) m.borrar = true; // ya no existe
    }
  }
  return ok;
}

// 2) bienvenida a los nuevos
const nuevos = estado.moviles.filter(m => m.nuevo);
if (nuevos.length) {
  const n = await enviar({ title: 'Todo listo', body: 'A partir de ahora te avisaré cada mañana de tu vale nuevo.' }, nuevos);
  console.log(`Bienvenida enviada a ${n} móvil(es) nuevo(s).`);
}
estado.moviles.forEach(m => delete m.nuevo);

// 3) aviso del día
const p = Object.fromEntries(new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid', year: 'numeric', day: 'numeric', month: 'numeric', hour: 'numeric', hourCycle: 'h23'
}).formatToParts(new Date()).map(x => [x.type, x.value]));
const dia = +p.day, mes = +p.month, hora = +p.hour, hoy = `${p.year}-${mes}-${dia}`;

const FRASES = [
  'Empieza la cuenta atrás. Tu primer vale ya está esperándote.',
  'Hoy hay algo bonito para ti detrás de la casilla 2.',
  'Buenos días, bebé. Ya puedes abrir la casilla 3.',
  'La casilla 4 lleva toda la noche esperándote.',
  'Hoy toca la casilla 5. Ábrela con una sonrisa.',
  'Ya puedes abrir tu vale del día 6.',
  'Una semana de vales. La casilla 7 ya está abierta para ti.',
  'Hoy hay un vale nuevo con tu nombre.',
  'La casilla 9 ya se puede abrir. Corre.',
  'Diez días, diez motivos. Abre el de hoy.',
  'Buenos días. Tu vale del día 11 ya está listo.',
  'Hoy tienes algo nuevo esperándote en la casilla 12.',
  'Ya puedes abrir la casilla 13.',
  'Mitad de camino. Tu vale de hoy ya está disponible.',
  'La casilla 15 ya se ha abierto para ti.',
  'Hoy hay un vale nuevo. Y viene con muchos besos.',
  'Buenos días, bebé. Abre la casilla 17.',
  'Tu vale del día 18 ya te está esperando.',
  'Hoy hay sorpresa en la casilla 19.',
  'Ya puedes abrir la casilla 20.',
  'Buenos días. Tu vale del día 21 ya está listo.',
  'Quedan muy pocas. Abre la casilla 22.',
  'Mañana es Nochebuena. Hoy ya puedes abrir la 23.',
  'Feliz Nochebuena. La última casilla ya es tuya.'
];

if (PRUEBA) {
  const n = await enviar({ title: 'Prueba de avisos', body: 'Si ves esto, los avisos funcionan.' }, estado.moviles);
  console.log(`Prueba enviada a ${n} de ${estado.moviles.length} móvil(es).`);
} else if (mes === 12 && dia <= 24 && hora >= 8 && hora < 13 && estado.ultimoAviso !== hoy) {
  const n = await enviar({ title: '¡Tienes un vale nuevo!', body: FRASES[dia - 1] }, estado.moviles);
  if (n > 0) estado.ultimoAviso = hoy;
  console.log(`Aviso del día ${dia} enviado a ${n} de ${estado.moviles.length} móvil(es).`);
} else {
  console.log(`Ahora (${dia}/${mes}, ${hora}h) no toca aviso diario. Móviles apuntados: ${estado.moviles.length}.`);
}

estado.moviles = estado.moviles.filter(m => !m.borrar);
fs.writeFileSync(ESTADO, JSON.stringify(estado, null, 2) + '\n');
