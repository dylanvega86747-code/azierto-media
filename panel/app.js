// Panel de publicación en TikTok de Azierto.
// Sigue las reglas de Direct Post de TikTok: muestra la cuenta (creator_info) al cargar, vista previa,
// texto editable, privacidad sin valor por defecto, interacciones apagadas por defecto (y bloqueadas si la
// cuenta las desactivó), divulgación de contenido comercial y la declaración de consentimiento.
const API = location.origin.startsWith('http://127.0.0.1') || location.origin.startsWith('http://localhost')
  ? location.origin : 'http://127.0.0.1:8787';
const LANG = (() => {   // el idioma se recuerda para que siga igual al volver del inicio de sesión de TikTok
  const q = new URLSearchParams(location.search).get('lang');
  try { if (q) localStorage.setItem('lang', q); return (q || localStorage.getItem('lang')) === 'en' ? 'en' : 'es'; }
  catch (e) { return q === 'en' ? 'en' : 'es'; }
})();

const T = {
  es: {
    titulo: 'Publicar en TikTok', conecta_t: 'Conecta tu cuenta de TikTok',
    conecta_p: 'Inicia sesión con TikTok para elegir y aprobar qué videos de Azierto se publican en tu perfil.',
    conectar: 'Continuar con TikTok', publicando_en: 'Publicarás en', cambiar: 'Cambiar de cuenta',
    cola_t: 'Próximos videos', cola_p: 'Revisa cada video, elige quién puede verlo y apruébalo. Los aprobados se publican solos a su hora; nada se publica sin tu aprobación.',
    texto: 'Texto del video', quien: '¿Quién puede ver este video?', elige: 'Elige una opción',
    permitir: 'Permitir a los usuarios', comentarios: 'Comentarios', duo: 'Dúo', stitch: 'Stitch',
    divulgar: 'Divulgar contenido comercial', divulgar_p: 'Actívalo si este video promociona una marca, un producto o un servicio.',
    tu_marca: 'Tu marca', tu_marca_p: 'Promocionas tu propio negocio. El video se etiquetará como «Contenido promocional».',
    de_marca: 'Contenido de marca', de_marca_p: 'Promocionas a otra marca o a un tercero. El video se etiquetará como «Colaboración pagada».',
    falta_tipo: 'Elige si es tu marca, contenido de marca o ambos.', publicar_ahora: 'Publicar ahora',
    aprobar: (h) => `Aprobar para publicar ${h}`, retirar: 'Retirar aprobación',
    aprobado: (h, p) => `Aprobado · se publica solo ${h} · ${p}`, publicando: 'Publicando en TikTok…',
    publicado: 'Publicado en TikTok. Puede tardar unos minutos en aparecer en tu perfil.', ver: 'Ver en TikTok',
    error: 'No se pudo: ', privado_marca: 'El contenido de marca no puede ser privado.',
    largo: (m) => `Este video dura más de lo que permite tu cuenta (${m} s).`,
    consent: 'Al publicar, aceptas la <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/es" target="_blank">Confirmación de uso de música</a> de TikTok.',
    consent_marca: 'Al publicar, aceptas la <a href="https://www.tiktok.com/legal/page/global/bc-policy/es" target="_blank">Política de contenido de marca</a> y la <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/es" target="_blank">Confirmación de uso de música</a> de TikTok.',
    priv: { PUBLIC_TO_EVERYONE: 'Todos', MUTUAL_FOLLOW_FRIENDS: 'Amigos', FOLLOWER_OF_CREATOR: 'Seguidores', SELF_ONLY: 'Solo yo' },
    tipos: {}, sin_servidor: 'No encuentro el servidor del panel en esta Mac. Ábrelo con: python azierto.py panel',
    vacio: 'No hay videos próximos.', terminos: 'Términos', privacidad: 'Privacidad', pie: 'Contenido original de Azierto',
    hoy: 'hoy', manana: 'mañana', a_las: 'a las', conectada: (u) => `Cuenta conectada: @${u}`,
    permiso: 'Si Chrome te pregunta si esta página puede acceder a dispositivos de tu red local, toca «Permitir»: así el panel se conecta con el sistema de Azierto en esta Mac.',
  },
  en: {
    titulo: 'Post to TikTok', conecta_t: 'Connect your TikTok account',
    conecta_p: 'Log in with TikTok to choose and approve which Azierto videos are posted to your profile.',
    conectar: 'Continue with TikTok', publicando_en: 'Posting to', cambiar: 'Switch account',
    cola_t: 'Upcoming videos', cola_p: 'Review each video, choose who can watch it and approve it. Approved videos are posted at their scheduled time; nothing is posted without your approval.',
    texto: 'Caption', quien: 'Who can view this video', elige: 'Select an option',
    permitir: 'Allow users to', comentarios: 'Comment', duo: 'Duet', stitch: 'Stitch',
    divulgar: 'Disclose video content', divulgar_p: 'Turn on to disclose that this video promotes goods or services in exchange for something of value.',
    tu_marca: 'Your brand', tu_marca_p: 'You are promoting yourself or your own business. This video will be classified as Brand Organic ("Promotional content").',
    de_marca: 'Branded content', de_marca_p: 'You are promoting another brand or a third party. This video will be classified as Branded Content ("Paid partnership").',
    falta_tipo: 'You need to indicate if your content promotes yourself, a third party, or both.', publicar_ahora: 'Post now',
    aprobar: (h) => `Approve to post ${h}`, retirar: 'Withdraw approval',
    aprobado: (h, p) => `Approved · will post ${h} · ${p}`, publicando: 'Posting to TikTok…',
    publicado: 'Posted to TikTok. It may take a few minutes to appear on your profile.', ver: 'View on TikTok',
    error: 'Could not post: ', privado_marca: 'Branded content visibility cannot be set to private.',
    largo: (m) => `This video is longer than your account allows (${m} s).`,
    consent: "By posting, you agree to TikTok's <a href=\"https://www.tiktok.com/legal/page/global/music-usage-confirmation/en\" target=\"_blank\">Music Usage Confirmation</a>.",
    consent_marca: "By posting, you agree to TikTok's <a href=\"https://www.tiktok.com/legal/page/global/bc-policy/en\" target=\"_blank\">Branded Content Policy</a> and <a href=\"https://www.tiktok.com/legal/page/global/music-usage-confirmation/en\" target=\"_blank\">Music Usage Confirmation</a>.",
    priv: { PUBLIC_TO_EVERYONE: 'Everyone', MUTUAL_FOLLOW_FRIENDS: 'Friends', FOLLOWER_OF_CREATOR: 'Followers', SELF_ONLY: 'Only me' },
    sin_servidor: 'The panel server is not running on this Mac. Start it with: python azierto.py panel',
    vacio: 'No upcoming videos.', terminos: 'Terms', privacidad: 'Privacy', pie: 'Original Azierto content',
    hoy: 'today', manana: 'tomorrow', a_las: 'at', conectada: (u) => `Connected account: @${u}`,
    permiso: 'If Chrome asks whether this page may access devices on your local network, click "Allow" so the panel can reach the Azierto publisher on this Mac.',
  },
}[LANG];

const $ = (s, el = document) => el.querySelector(s);
let CUENTA = null;

function traducir(raiz = document) {
  raiz.querySelectorAll('[data-t]').forEach((el) => { const v = T[el.dataset.t]; if (typeof v === 'string') el.textContent = v; });
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-l]').forEach((a) => a.classList.toggle('activo', a.dataset.l === LANG));
}

async function api(ruta, datos) {
  const r = await fetch(API + ruta, datos ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) } : {});
  const j = await r.json();
  if (!r.ok) throw new Error(j.error || r.status);
  return j;
}

function aviso(txt) { const a = $('#aviso'); a.hidden = !txt; a.textContent = txt || ''; }

function cuando(iso) {
  const d = new Date(iso), hoy = new Date();
  const dia = d.toDateString() === hoy.toDateString() ? T.hoy
    : new Date(hoy.getTime() + 864e5).toDateString() === d.toDateString() ? T.manana
    : d.toLocaleDateString(LANG === 'en' ? 'en-US' : 'es-MX', { weekday: 'long', day: 'numeric', month: 'short' });
  const hora = d.toLocaleTimeString(LANG === 'en' ? 'en-US' : 'es-MX', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Mexico_City' });
  return `${dia} ${T.a_las} ${hora}`;
}

async function conectar() {
  const { url } = await api('/api/autorizar');
  location.href = url;   // Login Kit: TikTok regresa a esta página con ?code y ?state
}

async function terminarConexion() {
  const q = new URLSearchParams(location.search);
  if (!q.get('code')) return;
  try {
    const r = await api('/api/conectar', { code: q.get('code'), state: q.get('state') });
    aviso(T.conectada(r.usuario));
  } catch (e) { aviso(T.error + e.message); }
  history.replaceState(null, '', location.pathname + (LANG === 'en' ? '?lang=en' : ''));
}

async function cargarCuenta() {
  CUENTA = await api('/api/cuenta');   // creator_info: se consulta cada vez que se abre el panel
  $('#sin-cuenta').hidden = CUENTA.conectado;
  $('#con-cuenta').hidden = !CUENTA.conectado;
  $('#cola-sec').hidden = !CUENTA.conectado;
  if (CUENTA.conectado) {
    $('#nombre').textContent = CUENTA.nombre || CUENTA.usuario;
    $('#usuario').textContent = '@' + CUENTA.usuario;
    if (CUENTA.avatar) $('#avatar').src = CUENTA.avatar;
  }
}

function tarjeta(v) {
  const el = $('#tpl').content.firstElementChild.cloneNode(true);
  traducir(el);
  const q = (c) => $('.' + c, el);
  el.querySelector('video').src = API + v.video;
  q('hora').textContent = cuando(v.programado_en);
  q('tipo').textContent = v.tipo;
  q('dur').textContent = v.duracion + ' s';
  const ap = v.aprobacion || {};
  q('texto').value = ap.texto || v.texto;

  const sel = q('privacidad');
  CUENTA.privacidad.forEach((p) => { const o = document.createElement('option'); o.value = p; o.textContent = T.priv[p] || p; sel.appendChild(o); });
  if (ap.privacidad) sel.value = ap.privacidad;
  for (const [cls, off] of [['comentarios', CUENTA.comentarios_off], ['duo', CUENTA.duo_off], ['stitch', CUENTA.stitch_off]]) {
    const c = q(cls); c.checked = !!ap[cls] && !off; c.disabled = off; c.parentElement.classList.toggle('apagado', off);
  }
  q('divulgar').checked = !!ap.divulgar;
  q('marca_propia').checked = !!ap.marca_propia;
  q('contenido_de_marca').checked = !!ap.contenido_de_marca;

  const largo = CUENTA.max_seg && v.duracion > CUENTA.max_seg;
  if (largo) { q('demasiado-largo').hidden = false; q('demasiado-largo').textContent = T.largo(CUENTA.max_seg); }

  const refrescar = () => {
    const divulga = q('divulgar').checked, deMarca = q('contenido_de_marca').checked;
    q('comercial').hidden = !divulga;
    const faltaTipo = divulga && !q('marca_propia').checked && !deMarca;
    q('falta-tipo').hidden = !faltaTipo;
    const privada = [...sel.options].find((o) => o.value === 'SELF_ONLY');
    if (privada) { privada.disabled = divulga && deMarca; privada.title = privada.disabled ? T.privado_marca : ''; }
    if (privada && privada.disabled && sel.value === 'SELF_ONLY') sel.value = '';
    q('consentimiento').innerHTML = divulga && deMarca ? T.consent_marca : T.consent;
    const listo = sel.value && !faltaTipo && !largo && q('texto').value.trim();
    q('aprobar').disabled = !listo;
    q('ahora').disabled = !listo;
    sel.classList.toggle('vacio', !sel.value);
  };
  el.addEventListener('change', refrescar);
  q('texto').addEventListener('input', refrescar);

  const datos = () => ({ id: v.id, texto: q('texto').value, privacidad: sel.value, comentarios: q('comentarios').checked,
    duo: q('duo').checked, stitch: q('stitch').checked, divulgar: q('divulgar').checked,
    marca_propia: q('divulgar').checked && q('marca_propia').checked,
    contenido_de_marca: q('divulgar').checked && q('contenido_de_marca').checked, consentimiento: true });

  const pintarEstado = (a, pub) => {
    const e = q('estado');
    q('ahora').hidden = !!(pub && (pub.estado === 'publicando' || pub.estado === 'publicado'));
    if (pub && pub.estado === 'publicando') e.innerHTML = `<span>${T.publicando}</span>`;
    else if (pub && pub.estado === 'publicado') e.innerHTML = `<span class="ok">${T.publicado}</span>` + (pub.url ? ` <a href="${pub.url}" target="_blank">${T.ver}</a>` : '');
    else if (pub && pub.estado === 'error') e.innerHTML = `<span class="err">${T.error}${pub.error}</span>`;
    else if (a && a.aprobado) e.innerHTML = `<span class="ok">${T.aprobado(cuando(v.programado_en), T.priv[a.privacidad])}</span> · <a href="#" class="retirar">${T.retirar}</a>`;
    else e.innerHTML = '';
    const r = $('.retirar', e);
    if (r) r.onclick = async (ev) => { ev.preventDefault(); await api('/api/retirar', { id: v.id }); pintarEstado(null, null); };
  };
  q('aprobar').textContent = T.aprobar(cuando(v.programado_en));
  q('aprobar').onclick = async () => {
    try { const r = await api('/api/aprobar', datos()); pintarEstado(r.aprobacion, null); } catch (e) { q('estado').innerHTML = `<span class="err">${T.error}${e.message}</span>`; }
  };
  q('ahora').onclick = async () => {
    try {
      await api('/api/aprobar', datos());
      pintarEstado(null, { estado: 'publicando' });
      await api('/api/publicar', { id: v.id });
      const vigilar = setInterval(async () => {
        const c = await api('/api/cola');
        const x = c.videos.find((y) => y.id === v.id);
        if (x && x.publicacion && x.publicacion.estado !== 'publicando') { clearInterval(vigilar); pintarEstado(null, x.publicacion); }
      }, 4000);
    } catch (e) { q('estado').innerHTML = `<span class="err">${T.error}${e.message}</span>`; }
  };
  pintarEstado(v.aprobacion, v.publicacion);
  refrescar();
  return el;
}

async function cargarCola() {
  const { videos } = await api('/api/cola');
  const c = $('#cola'); c.innerHTML = '';
  if (!videos.length) c.textContent = T.vacio;
  videos.forEach((v) => c.appendChild(tarjeta(v)));
}

async function inicio() {
  traducir();
  $('#btn-conectar').onclick = conectar;
  $('#btn-reconectar').onclick = conectar;
  const espera = API !== location.origin ? setTimeout(() => aviso(T.permiso), 3000) : null;
  try {
    await terminarConexion();
    await cargarCuenta();
    clearTimeout(espera); aviso('');
    if (CUENTA.conectado) await cargarCola();
  } catch (e) {
    clearTimeout(espera);
    aviso(e.message === 'Failed to fetch' ? T.sin_servidor : T.error + e.message);
  }
}
inicio();
