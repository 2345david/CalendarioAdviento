// Envía el aviso del día a su móvil. Lo ejecuta GitHub cada mañana (ver .github/workflows/aviso-diario.yml).
import webpush from 'web-push';

const PUBLICA = 'BJjIgHGMgQ-ljF2M2_ifc9XuE-_m0Cv9azaa76-khY1UAPrSP5Yvmu8rc_ng9CZ7ucgjkC2fGuJnnrv87Znsyjw';
const PRIVADA = process.env.VAPID_PRIVATE;
const CODIGOS = process.env.PUSH_SUBSCRIPTION || '';
const PRUEBA = process.env.PRUEBA === 'true';

if (!PRIVADA || !CODIGOS.trim()) {
  console.log('Faltan los secretos VAPID_PRIVATE o PUSH_SUBSCRIPTION. No se envía nada.');
  process.exit(0);
}

// Fecha de hoy en España
const partes = Object.fromEntries(
  new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', day: 'numeric', month: 'numeric' })
    .formatToParts(new Date()).map(p => [p.type, p.value])
);
const dia = +partes.day, mes = +partes.month;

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

let aviso;
if (PRUEBA) {
  aviso = { title: 'Prueba de avisos', body: 'Si ves esto, los avisos funcionan.' };
} else if (mes === 12 && dia >= 1 && dia <= 24) {
  aviso = { title: '¡Tienes un vale nuevo!', body: FRASES[dia - 1], day: dia };
} else {
  console.log(`Hoy (${dia}/${mes}) no toca aviso.`);
  process.exit(0);
}

webpush.setVapidDetails('mailto:avisos@example.com', PUBLICA, PRIVADA);

// Admite uno o varios códigos (uno por línea, o una lista JSON)
let subs = [];
try {
  const j = JSON.parse(CODIGOS);
  subs = Array.isArray(j) ? j : [j];
} catch {
  subs = CODIGOS.split('\n').map(l => l.trim()).filter(Boolean).map(l => JSON.parse(l));
}

let ok = 0;
for (const s of subs) {
  try {
    await webpush.sendNotification(s, JSON.stringify(aviso), { TTL: 60 * 60 * 20 });
    ok++;
  } catch (e) {
    console.log('No se pudo enviar a un dispositivo:', e.statusCode || '', e.body || e.message);
  }
}
console.log(`Aviso enviado a ${ok} de ${subs.length} dispositivo(s): ${aviso.body}`);
if (ok === 0) process.exit(1);
