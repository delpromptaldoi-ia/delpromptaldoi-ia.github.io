/* ══ AprendIA · el curso «Del prompt al DOI» en micropíldoras con un tutor de IA socrático.
      Principios: la IA pregunta, el estudiante piensa; la corrección la hace el código; lo que la IA cita se comprueba contra la transcripción.
      El currículo (PILLS, MICRO) está en curriculum.js; los vídeos y enlaces en videos.js. ══ */
const STEPS = ['Inicio', 'Diagnóstico', 'Itinerario', 'Micropíldora', 'Retos', 'Entrega'];
const HUBS = ['Modo autor'];
const NAV = [['Empezar', 'Prueba el ejemplo: no necesita clave.'], ['Ir al itinerario', 'Responde y pulsa «Ver mi itinerario».'], ['Abrir la micropíldora', 'Elige una micropíldora o sigue donde lo dejaste.'], ['Ir a los retos', 'Predice, mira, comprueba y habla con el tutor.'], ['Ir a la entrega', 'Un reto por sesión, revisado por el tutor.'], ['Volver al inicio', 'Comprueba tu app y descarga tu expediente.']];
const RENDER = {0: pintaInicio, 1: pintaDiag, 2: pintaItin, 3: pintaMicro, 4: pintaRetos, 5: pintaEntrega, 6: pintaAutor};
const GLOS = [
  ['¿Qué es AprendIA?', 'El curso «Del prompt al DOI» convertido en micropíldoras de dos o tres minutos, con un tutor de IA socrático. Aprendes como aprenderán los estudiantes de tu asignatura cuando tenga su propia capa de IA.'],
  ['El ciclo de cada micropíldora', 'Predices la respuesta antes de ver el vídeo, ves el fragmento, compruebas lo que has entendido (lo corrige el código) y hablas con el tutor, que te pregunta en lugar de responder.'],
  ['Saltar lo que ya sabes', 'Si dominas un tema, responde su pregunta sin ver el vídeo. Si aciertas, la micropíldora cuenta como superada.'],
  ['Repaso espaciado', 'Las preguntas que aciertas vuelven a aparecer al cabo de 1, 3 y 7 días. Recordar con espacio entre repasos fija lo aprendido.'],
  ['El tutor socrático', 'Te hace una pregunta cada vez, te da pistas graduadas y se apoya solo en el fragmento del curso. Si cita el fragmento, el código comprueba que la cita existe; si no aparece, lo marca con ⚠.'],
  ['Preguntas revisadas y generadas', 'Las preguntas de la sesión 1 están escritas y revisadas por el profesor. Las de las demás sesiones las ha generado una IA a partir de la transcripción, con una cita literal comprobada por código, y se marcan como no revisadas hasta que el profesor las revise.'],
  ['Idioma', 'Los vídeos, las transcripciones y las preguntas del curso están en español. La interfaz y el tutor hablan tu idioma.'],
  ['Privacidad', 'Tu progreso se guarda solo en este navegador. Al tutor le llegan el fragmento del curso, tu asignatura y lo que escribes, con los datos personales enmascarados.'],
  ['Tu clave de IA', 'Funciona con OpenAI, Google Gemini o Anthropic Claude. Cada persona usa su clave y paga su uso: con un modelo económico, una micropíldora con tutor cuesta una fracción de céntimo.'],
  ['Base científica', 'Bastani et al. (2025) PNAS, doi:10.1073/pnas.2422633122 · Kestin et al. (2025) Scientific Reports, doi:10.1038/s41598-025-97652-6 · Kulik y Fletcher (2016) Review of Educational Research, doi:10.3102/0034654315581420. Sus resultados son de otros cursos y poblaciones: AprendIA no promete aprender el doble; aplica sus principios.']
];
const SES = {1: ['Fundamentos: proveedores, modelos y tu clave de IA', '#6B4FD8'], 2: ['Del programa a la calificación', '#1F6FB2'], 3: ['De la pregunta al envío', '#0E8C7A'], 4: ['Forja tu propia aplicación', '#E4572E']};
const DIAG = [
  {s: 1, p: '¿Qué se paga cuando una app usa tu clave de API?', o: ['Los tokens que se envían y los que se reciben', 'Una cuota mensual fija', 'Nada, si el modelo es pequeño'], c: 0},
  {s: 1, p: '¿Dónde se guarda tu clave en una app como las del curso?', o: ['En el servidor del profesor', 'En tu navegador', 'En GitHub'], c: 1},
  {s: 2, p: '¿Qué es el alineamiento constructivo?', o: ['Que el examen tenga tantas preguntas como temas', 'Que todas las asignaturas usen el mismo libro', 'Que resultados de aprendizaje, actividades y evaluación apunten a lo mismo'], c: 2},
  {s: 3, p: '¿Por qué un chatbot no sirve como buscador bibliográfico?', o: ['Porque puede dar referencias que no existen si no se comprueban', 'Porque no lee inglés', 'Porque solo busca en Wikipedia'], c: 0},
  {s: 4, p: '¿Qué aporta un DOI a tu app?', o: ['Que funcione sin internet', 'Que sea citable de forma permanente', 'Que sea gratuita'], c: 1},
  {s: 4, p: '¿Qué tres cosas dice un buen encargo de app?', o: ['Nombre, color e icono', 'Idioma, precio y autor', 'Qué recibe, qué devuelve y qué no hace nunca'], c: 2}
];
const RETOS = [
  {s: 1, t: 'Tu clave y tu coste', e: 'Crea tu clave de IA (o usa la capa gratuita de Gemini) y explica, para un estudiante de tu asignatura, qué es un token, qué paga con su clave y cómo evitar un gasto inesperado.', crit: 'explica qué es un token; distingue entrada y salida; dice qué paga el estudiante; propone una medida para no gastar de más (saldo de prepago, sin recarga automática, modelo económico); está escrito para un estudiante'},
  {s: 2, t: 'Una pieza alineada de tu asignatura', e: 'Escribe un resultado de aprendizaje observable de tu asignatura, la actividad que lo trabaja y una pregunta de examen que lo mide.', crit: 'el resultado usa un verbo observable; la actividad practica exactamente ese resultado; la pregunta de examen mide ese resultado y no otro; las tres piezas son coherentes entre sí'},
  {s: 3, t: 'Tu pregunta de investigación', e: 'Formula una pregunta de investigación tuya y di qué fuentes buscarías, qué datos analizarías y a qué tipo de revista la enviarías.', crit: 'la pregunta es concreta y contestable; nombra fuentes o bases de datos; dice qué datos y qué análisis; justifica el tipo de revista; prevé comprobar las referencias'},
  {s: 4, t: 'El encargo de tu app', e: 'Escribe el encargo de la app de tu asignatura en tres partes: qué recibe, qué devuelve y qué no hace nunca. La tercera parte es su capa socrática.', crit: 'dice qué recibe la app; dice con precisión qué devuelve; la tercera parte prohíbe dar la solución o hacer el trabajo del estudiante; nace de un resultado de aprendizaje de la asignatura'}
];
const REQS = ['Nace de la guía docente de tu asignatura', 'Tiene capa socrática: no da la solución ni hace el trabajo', 'La IA no califica; lo evaluable funciona sin IA', 'Lo calculable lo corrige el código', 'Usa la clave del estudiante, guardada solo en su navegador', 'Sin datos personales: el progreso queda en el navegador', 'Funciona en español, inglés y portugués', 'Publicada con licencia MIT, DOI de Zenodo y tu ORCID'];
const EJ_ID = 'S1_03_01';
const EJ_CHAT = {
  es: [['a', 'Antes de hablar de precios: si un estudiante de tu asignatura pega unos apuntes de diez páginas y recibe un resumen de una, ¿qué crees que le cobran?'], ['u', 'Le cobran lo que envía, los apuntes.'], ['a', 'Es la mitad. El fragmento dice que «pagas el input y pagas el output». ¿Qué crees que cuesta más por token, lo que envía o lo que recibe, y por qué podría ser?'], ['u', '¿Lo que recibe? Porque el modelo lo tiene que escribir.'], ['a', 'Vas bien: la salida se genera palabra a palabra y suele costar unas cinco veces más. ¿Cómo se lo explicarías a tus estudiantes en una frase, para que entiendan su factura?']],
  en: [['a', 'Before talking about prices: if a student in your course pastes ten pages of notes and gets a one-page summary, what do you think they are charged for?'], ['u', 'For what they send, the notes.'], ['a', 'That is half of it. The fragment says «pagas el input y pagas el output» (you pay the input and the output). Which do you think costs more per token, what they send or what they receive, and why might that be?'], ['u', 'What they receive? Because the model has to write it.'], ['a', 'You are on the right track: the output is generated word by word and usually costs about five times more. How would you explain this to your students in one sentence, so that they understand their bill?']],
  pt: [['a', 'Antes de falar de preços: se um estudante da sua unidade curricular colar dez páginas de apontamentos e receber um resumo de uma, o que acha que lhe cobram?'], ['u', 'Cobram o que envia, os apontamentos.'], ['a', 'É metade. O fragmento diz «pagas el input y pagas el output» (paga a entrada e a saída). O que acha que custa mais por token, o que envia ou o que recebe, e porquê?'], ['u', 'O que recebe? Porque o modelo tem de o escrever.'], ['a', 'Vai bem: a saída é gerada palavra a palavra e costuma custar cerca de cinco vezes mais. Como o explicaria aos seus estudantes numa frase, para que percebam a fatura?']]
};

let S = {perfil: {asig: '', grado: '', univ: ''}, diag: {ans: {}, hecho: false}, prog: {}, gen: {}, cur: null, retos: {}, ent: {nombre: '', orcid: '', url: '', doi: '', req: {}}, esEjemplo: false};
let ENVIO_OK = false;
const MI = Object.fromEntries(MICRO.map((m, i) => [m.id, i]));
const PI = Object.fromEntries(PILLS.map(p => [p.id, p]));
const microDe = id => MICRO[MI[id]];
const partesDe = m => MICRO.filter(x => x.p === m.p);
const contenido = m => m.c || (S.gen[m.id] && S.gen[m.id].ok ? S.gen[m.id] : null);
const pr = id => S.prog[id] || (S.prog[id] = {});
const hecha = m => { const p = S.prog[m.id]; return !!p && (p.ok === true || p.vista === true); };
const asig = () => S.perfil.asig.trim() || t('tu asignatura');

/* ── pantalla 0 ── */
function pintaInicio() {
  const n = MICRO.filter(hecha).length;
  $('inicioProj').innerHTML = n ? `${esc(t('Llevas {0} de {1} micropíldoras.', n, MICRO.length))} <button class="btn btn-ghost btn-sm" id="btnCont" type="button">${esc(t('Seguir'))}</button>` : '';
}
$('btnStart').onclick = () => go(S.diag.hecho ? 2 : 1);
$('btnEjemplo').onclick = () => { S.esEjemplo = true; S.cur = EJ_ID; guarda(); go(3); toast(t('Ejemplo de demostración: la conversación con el tutor está precalculada, sin usar la IA')); };
document.addEventListener('click', e => { if (e.target.id === 'btnCont') go(2); });
$('lnkAutor').onclick = e => { e.preventDefault(); go(6); };

/* ── pantalla 1: diagnóstico ── */
function pintaDiag() {
  $('pAsig').value = S.perfil.asig; $('pGrado').value = S.perfil.grado; $('pUniv').value = S.perfil.univ;
  $('diagQ').innerHTML = DIAG.map((q, i) => `<fieldset class="nu-q"><legend>${i + 1}. ${esc(t(q.p))}</legend>${q.o.map((o, j) => `<label class="nu-op"><input type="radio" name="dq${i}" value="${j}" ${S.diag.ans[i] === j ? 'checked' : ''}> <span>${esc(t(o))}</span></label>`).join('')}</fieldset>`).join('');
  pintaDiagRes();
}
['pAsig', 'pGrado', 'pUniv'].forEach(id => $(id).addEventListener('input', e => { S.perfil[{pAsig: 'asig', pGrado: 'grado', pUniv: 'univ'}[id]] = e.target.value; guarda(); }));
$('diagQ').addEventListener('change', e => { const m = e.target.name && e.target.name.match(/^dq(\d)$/); if (m) { S.diag.ans[+m[1]] = +e.target.value; guarda(); } });
const sesRapida = s => S.diag.hecho && DIAG.every((q, i) => q.s !== s || S.diag.ans[i] === q.c);
function pintaDiagRes() {
  if (!S.diag.hecho) { $('diagRes').innerHTML = ''; return; }
  $('diagRes').innerHTML = `<div class="okbox">${[1, 2, 3, 4].map(s => `<p>${sesRapida(s) ? '⚡' : '•'} <b>${esc(t('Sesión {0}', s))}</b>: ${esc(sesRapida(s) ? t('ya dominas lo básico: modo rápido, con la pregunta antes del vídeo.') : t('recorrido completo.'))}</p>`).join('')}</div>`;
}
$('btnDiag').onclick = () => {
  if (Object.keys(S.diag.ans).length < DIAG.length) return toast(t('Responde las seis preguntas'));
  S.diag.hecho = true; guarda(); pintaDiagRes(); go(2);
};

/* ── pantalla 2: itinerario ── */
const siguiente = () => MICRO.find(m => !hecha(m));
function pendientesRepaso() {
  const ahora = Date.now(), dias = [1, 3, 7, 21];
  return MICRO.filter(m => { const p = S.prog[m.id]; if (!p || p.ok !== true || !contenido(m)) return false; const rv = p.rv || 0; return ahora - (p.ts || 0) > dias[Math.min(rv, 3)] * 864e5 - 36e5; }).slice(0, 5);
}
let REP = null;   // repaso en curso: {lista, i}
function pintaItin() {
  const sig = siguiente();
  $('itinSigue').innerHTML = sig ? `<h3>${esc(t('Sigue donde lo dejaste'))}</h3><p><b>${esc(tituloDe(sig))}</b> · <span class="muted">${esc(t(SES[PI[sig.p].s][0]))}</span></p><div class="actions"><button class="btn btn-primary" data-abre="${sig.id}" type="button">${ico('play')}<span>${esc(t('Abrir la micropíldora'))}</span></button><button class="btn btn-ghost" id="btnRetos" type="button">${ico('flame')}<span>${esc(t('Ver los retos'))}</span></button></div>` : `<h3>${esc(t('Has completado todas las micropíldoras'))}</h3><div class="actions"><button class="btn btn-primary" id="btnRetos" type="button">${ico('flame')}<span>${esc(t('Ver los retos'))}</span></button></div>`;
  pintaRepaso();
  $('itinSes').innerHTML = [1, 2, 3, 4].map(s => {
    const ms = MICRO.filter(m => PI[m.p].s === s), h = ms.filter(hecha).length, pct = Math.round(100 * h / ms.length);
    const ok = ms.filter(m => S.prog[m.id] && S.prog[m.id].ok === true).length;
    return `<details class="card nu-ses" style="--c:${SES[s][1]}" ${sig && PI[sig.p].s === s ? 'open' : ''}><summary><span class="nu-sn">${s}</span><span class="nu-st"><b>${esc(t(SES[s][0]))}</b><small>${esc(t('{0} de {1} micropíldoras · {2} preguntas acertadas', h, ms.length, ok))}${sesRapida(s) ? ' · ⚡ ' + esc(t('modo rápido')) : ''}</small></span><span class="nu-bar"><i style="width:${pct}%"></i></span></summary>
      ${PILLS.filter(p => p.s === s).map(p => `<div class="nu-pill"><p class="nu-pt">${esc(p.t)}</p><div class="nu-mps">${MICRO.filter(m => m.p === p.id).map((m, j) => { const st = estado(m); return `<button type="button" class="nu-mp ${st}" data-abre="${m.id}" title="${esc(tituloDe(m))}" aria-label="${esc(tituloDe(m))} · ${esc(t(ESTADO_TXT[st]))}">${st === 'ok' ? '✓' : st === 'vista' ? '•' : st === 'fallo' ? '!' : j + 1}</button>`; }).join('')}</div></div>`).join('')}
      <div class="actions"><button class="btn btn-ghost btn-sm" data-reto="${s}" type="button">${ico('flame')}<span>${esc(t('Reto de la sesión {0}', s))}</span></button></div></details>`;
  }).join('');
}
const ESTADO_TXT = {ok: 'superada', vista: 'vista', fallo: 'pendiente de repasar', nueva: 'sin empezar'};
const estado = m => { const p = S.prog[m.id]; if (!p) return 'nueva'; if (p.ok === true) return 'ok'; if (p.ok === false) return 'fallo'; return p.vista ? 'vista' : 'nueva'; };
function tituloDe(m) { const c = contenido(m), ps = partesDe(m), k = ps.indexOf(m) + 1; return c ? c.t : `${PI[m.p].t} · ${t('parte {0} de {1}', k, ps.length)}`; }
function pintaRepaso() {
  const box = $('itinRepaso'), pend = pendientesRepaso();
  if (REP && REP.i < REP.lista.length) {
    const m = REP.lista[REP.i], c = contenido(m);
    box.innerHTML = `<h3>${esc(t('Repaso de hoy'))} <span class="fa-chip">${REP.i + 1}/${REP.lista.length}</span></h3><p class="muted">${esc(tituloDe(m))}</p><fieldset class="nu-q"><legend>${esc(c.p)}</legend>${c.o.map((o, j) => `<label class="nu-op"><input type="radio" name="rep" value="${j}"> <span>${esc(o)}</span></label>`).join('')}</fieldset><div class="actions"><button class="btn btn-primary btn-sm" id="btnRepOk" type="button">${esc(t('Comprobar'))}</button><button class="btn btn-ghost btn-sm" id="btnRepFin" type="button">${esc(t('Terminar el repaso'))}</button></div><div id="repFb" aria-live="polite"></div>`;
    return;
  }
  if (REP) { REP = null; toast(t('Repaso terminado')); }
  box.innerHTML = pend.length ? `<h3>${esc(t('Repaso de hoy'))}</h3><p>${esc(t('{0} preguntas que acertaste hace días vuelven para fijarlas.', pend.length))}</p><div class="actions"><button class="btn btn-ghost" id="btnRep" type="button">${ico('refresh')}<span>${esc(t('Repasar ahora'))}</span></button></div>` : `<h3>${esc(t('Repaso de hoy'))}</h3><p class="muted">${esc(t('Nada pendiente. Las preguntas que aciertes volverán al cabo de 1, 3 y 7 días.'))}</p>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-abre]'); if (b) { S.cur = b.dataset.abre; S.esEjemplo = false; guarda(); go(3); return; }
  const r = e.target.closest('[data-reto]'); if (r) { go(4); setTimeout(() => { const el = $('reto' + r.dataset.reto); if (el) el.scrollIntoView({behavior: 'smooth'}); }, 60); return; }
  if (e.target.closest('#btnRetos')) go(4);
  if (e.target.closest('#btnRep')) { REP = {lista: pendientesRepaso(), i: 0}; pintaRepaso(); }
  if (e.target.closest('#btnRepFin')) { REP = null; pintaRepaso(); }
  if (e.target.closest('#btnRepOk')) {
    const sel = document.querySelector('input[name=rep]:checked'); if (!sel) return toast(t('Elige una respuesta'));
    const m = REP.lista[REP.i], c = contenido(m), p = pr(m.id), bien = +sel.value === c.c;
    if (bien) { p.rv = (p.rv || 0) + 1; p.ts = Date.now(); } else { p.ok = false; p.rv = 0; }
    guarda(); $('repFb').innerHTML = `<div class="${bien ? 'okbox' : 'aviso'}">${bien ? '✓ ' + esc(t('Correcto. Volverá más adelante.')) : '✗ ' + esc(t('No era esa. La micropíldora vuelve a tu itinerario para repasarla.'))}<br><small>${esc(c.i)}</small></div>`;
    REP.i++; setTimeout(pintaRepaso, 1800);
  }
});

/* ── pantalla 3: micropíldora ── */
const conf = {s: 'Seguro', d: 'Dudo', a: 'Lo adivino'};
function videoHTML(m) {
  const p = PI[m.p], yt = YT[m.p], a = Math.floor(m.a), b = Math.ceil(m.b) + (p.s === 4 ? 5 : 0);   // sesión 4: sus tiempos no cuentan la portada del vídeo; el margen evita cortar la última frase
  if (yt) return `<div class="nu-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?start=${a}&end=${b}&rel=0&modestbranding=1" title="${esc(tituloDe(m))}" allow="encrypted-media; picture-in-picture; fullscreen" loading="lazy"></iframe></div>`;
  return `<div class="nu-video"><iframe src="https://drive.google.com/file/d/${encodeURIComponent(p.d)}/preview" title="${esc(tituloDe(m))}" allow="autoplay; fullscreen" loading="lazy"></iframe></div><p class="help">${esc(t('Es la píldora completa: ve del {0} al {1}.', mmss(m.a), mmss(m.b)))} <a href="https://drive.google.com/file/d/${encodeURIComponent(p.d)}/view" target="_blank" rel="noopener">${esc(t('Abrir en Drive'))}</a></p>`;
}
let VID = false;   // el vídeo se carga solo cuando se pide (ahorra datos y funciona en equipos modestos)
function pintaMicro() {
  if (!S.cur || !microDe(S.cur)) S.cur = (siguiente() || MICRO[0]).id;
  const m = microDe(S.cur), p = PI[m.p], ps = partesDe(m), k = ps.indexOf(m) + 1, c = contenido(m), g = pr(m.id), rapida = sesRapida(p.s);
  $('mpRuta').textContent = `${t('Sesión {0}', p.s)} · ${p.t} · ${t('parte {0} de {1}', k, ps.length)} · ${mmss(m.b - m.a)} min`;
  $('mpTit').textContent = tituloDe(m);
  $('mpSub').textContent = c ? '' : (m.k.length ? t('Palabras clave: {0}', m.k.join(', ')) : '');
  const ej = S.esEjemplo && m.id === EJ_ID;
  let h = ej ? `<div class="aviso">${esc(t('Ejemplo de demostración: la conversación con el tutor está precalculada, sin usar la IA. Para hablar de verdad con el tutor, pon tu clave.'))}</div>` : '';
  if (LANG !== 'es') h += `<p class="help">${esc(t('El vídeo, la transcripción y las preguntas están en español; el tutor te responde en tu idioma.'))}</p>`;
  if (c) {
    const fase = g.ok !== undefined ? 'fin' : (g.pred !== undefined || rapida || g.saltar) ? 'ver' : 'pred';
    if (fase === 'pred' || g.pred !== undefined) h += `<div class="card"><h3>${ico('bulb')} ${esc(t('1 · Antes de ver: ¿qué crees?'))}</h3>${preguntaHTML(c, 'pred', g.pred, g.ok !== undefined)}${fase === 'pred' ? `<div class="actions"><button class="btn btn-primary btn-sm" id="btnPred" type="button">${esc(t('Guardar mi predicción y ver'))}</button><button class="btn btn-ghost btn-sm" id="btnSaltar" type="button">${esc(t('Ya lo sé: responder sin ver'))}</button></div><p class="help">${esc(t('Intentar responder antes de ver ayuda a recordar después, aunque falles.'))}</p>` : ''}</div>`;
  }
  h += `<div class="card"><h3>${ico('play')} ${esc(c ? t('2 · Mira el fragmento') : t('Mira el fragmento'))} <span class="fa-chip">${mmss(m.a)}–${mmss(m.b)}</span></h3>${VID ? videoHTML(m) : `<button class="btn btn-ghost" id="btnVid" type="button">${ico('play')}<span>${esc(t('Cargar el vídeo'))}</span></button>`}<details class="nu-tr"><summary>${esc(t('Leer la transcripción'))}</summary><p>${esc(m.x)}</p><p class="help">${esc(t('Transcripción automática: puede contener errores.'))}</p></details></div>`;
  if (c) {
    h += `<div class="card"><h3>${ico('check')} ${esc(g.pred === undefined && g.ok === undefined && (rapida || g.saltar) ? t('¿Ya lo dominas? Responde directamente') : t('3 · Comprueba lo que has entendido'))}</h3>${preguntaHTML(c, 'resp', g.resp, g.ok === true)}<div class="nu-conf" role="group" aria-label="${esc(t('¿Cómo de seguro estás?'))}"><span>${esc(t('¿Cómo de seguro estás?'))}</span>${Object.entries(conf).map(([kk, v]) => `<button type="button" class="nu-cb" data-conf="${kk}" aria-pressed="${g.conf === kk}">${esc(t(v))}</button>`).join('')}</div><div class="actions"><button class="btn btn-primary btn-sm" id="btnResp" type="button" ${g.ok === true ? 'disabled' : ''}>${esc(t('Comprobar'))}</button></div><div id="respFb" aria-live="polite">${g.ok !== undefined ? feedbackHTML(m, c, g) : ''}</div>${c.r ? '' : `<p class="help">⚠ ${esc(t('Pregunta generada por IA a partir de la transcripción, con cita comprobada por el código; aún no la ha revisado el profesor.'))}</p>`}</div>`;
  } else {
    h += `<div class="card"><h3>${ico('check')} ${esc(t('Pregunta'))}</h3><p>${esc(t('Esta micropíldora aún no tiene una pregunta revisada.'))}</p><div class="actions"><button class="btn btn-ghost btn-sm" id="btnGenQ" type="button">${ico('sparkles')}<span>${esc(t('Generar la pregunta con IA'))}</span></button><button class="btn btn-ghost btn-sm" id="btnVista" type="button" ${g.vista ? 'disabled' : ''}>${ico('check')}<span>${esc(g.vista ? t('Marcada como vista') : t('Marcar como vista'))}</span></button></div><p class="help" id="genEstado">${S.gen[m.id] && !S.gen[m.id].ok ? '⚠ ' + esc(t('La IA no aportó una cita que aparezca en la transcripción: la pregunta se descartó. Puedes volver a intentarlo.')) : esc(t('La IA propone la pregunta con una cita literal de la transcripción; el código comprueba que la cita existe.'))}</p></div>`;
  }
  h += `<div class="card nu-tutor"><h3>${ico('chat')} ${esc(c ? t('4 · Piensa con el tutor') : t('Piensa con el tutor'))}</h3><p class="help">${esc(t('El tutor te pregunta en lugar de responder y conecta la idea con {0}.', asig()))}</p><div class="nu-chat" id="chat" aria-live="polite">${chatHTML(m, ej)}</div>
    <div class="nu-in"><textarea id="chatIn" rows="2" placeholder="Escribe tu respuesta al tutor…" data-i18n-attr="placeholder:Escribe tu respuesta al tutor…" aria-label="${esc(t('Tu respuesta al tutor'))}"></textarea><button class="btn btn-primary btn-sm" id="btnChat" type="button">${esc((g.chat || []).length || ej ? t('Enviar') : t('Empezar con el tutor'))}</button></div><p class="help" id="chatEstado"></p></div>`;
  h += `<div class="card"><h3>${ico('pencil')} ${esc(t('Explícalo con tus palabras'))}</h3><div class="field"><label for="expl">${esc(t('En dos o tres frases: la idea de este fragmento y cómo la usarías en {0}.', asig()))}</label><textarea id="expl" rows="3">${esc(g.expl || '')}</textarea></div><div class="actions"><button class="btn btn-ghost btn-sm" id="btnExplFb" type="button">${ico('chat')}<span>${esc(t('Que el tutor me pregunte sobre mi explicación'))}</span></button></div></div>`;
  const i = MI[m.id];
  h += `<div class="nu-nav"><button class="btn btn-ghost" data-abre="${(MICRO[i - 1] || m).id}" type="button" ${i ? '' : 'disabled'}>${ico('left')}<span>${esc(t('Anterior'))}</span></button><button class="btn btn-ghost" id="btnItin" type="button">${ico('grid')}<span>${esc(t('Itinerario'))}</span></button><button class="btn btn-primary" data-abre="${(MICRO[i + 1] || m).id}" type="button" ${i < MICRO.length - 1 ? '' : 'disabled'}><span>${esc(t('Siguiente'))}</span>${ico('right')}</button></div>`;
  $('mpCuerpo').innerHTML = h;
  applyI18n($('mpCuerpo'));
  const ch = $('chat'); if (ch) ch.scrollTop = ch.scrollHeight;
}
function preguntaHTML(c, nom, val, bloq) {
  return `<fieldset class="nu-q"><legend>${esc(c.p)}</legend>${c.o.map((o, j) => `<label class="nu-op"><input type="radio" name="${nom}" value="${j}" ${val === j ? 'checked' : ''} ${bloq ? 'disabled' : ''}> <span>${esc(o)}</span></label>`).join('')}</fieldset>`;
}
function feedbackHTML(m, c, g) {
  return `<div class="${g.ok ? 'okbox' : 'aviso'}">${g.ok ? '✓ ' + esc(t('Correcto.')) : '✗ ' + esc(t('No es esa. Vuelve a mirar el fragmento o la transcripción y prueba otra vez.'))}${g.ok ? `<p><b>${esc(t('Idea clave'))}:</b> ${esc(c.i)}</p>` : ''}${g.ok && c.cita ? `<p class="help">«${esc(c.cita)}»</p>` : ''}${g.ok && g.pred !== undefined ? `<p class="help">${esc(g.pred === c.c ? t('Tu predicción ya era correcta.') : t('Has corregido tu predicción después de ver el fragmento: así se aprende.'))}</p>` : ''}${g.ok && g.saltar && g.intentos === 1 ? `<p class="help">${esc(t('Superada sin ver el vídeo.'))}</p>` : ''}</div>`;
}
$('mpCuerpo').addEventListener('click', async e => {
  const m = microDe(S.cur), c = contenido(m), g = pr(m.id);
  const id = e.target.closest('button') && e.target.closest('button').id;
  const cb = e.target.closest('[data-conf]'); if (cb) { g.conf = cb.dataset.conf; guarda(); $$('.nu-cb').forEach(x => x.setAttribute('aria-pressed', x === cb)); return; }
  if (id === 'btnVid') { VID = true; pintaMicro(); }
  else if (id === 'btnItin') go(2);
  else if (id === 'btnPred') { const s = document.querySelector('input[name=pred]:checked'); if (!s) return toast(t('Elige una respuesta')); g.pred = +s.value; guarda(); VID = true; pintaMicro(); }
  else if (id === 'btnSaltar') { g.saltar = true; guarda(); pintaMicro(); setTimeout(() => { const el = document.querySelector('input[name=resp]'); if (el) el.focus(); }, 50); }
  else if (id === 'btnResp') {
    const s = document.querySelector('input[name=resp]:checked'); if (!s) return toast(t('Elige una respuesta'));
    if (!g.conf) return toast(t('Di cómo de seguro estás antes de comprobar'));
    g.intentos = (g.intentos || 0) + 1; g.resp = +s.value; if (g.resp1 === undefined) { g.resp1 = g.resp; g.conf1 = g.conf; g.ok1 = g.resp === c.c; }
    g.ok = g.resp === c.c; g.ts = Date.now(); if (g.ok) g.rv = 0; await guardaYa(); pintaMicro();
  }
  else if (id === 'btnVista') { g.vista = true; g.ts = Date.now(); guarda(); pintaMicro(); }
  else if (id === 'btnGenQ') { await generaPregunta(m, true); pintaMicro(); }
  else if (id === 'btnChat') await turnoTutor(m);
  else if (id === 'btnExplFb') { const tx = $('expl').value.trim(); if (wc(tx) < 8) return toast(t('Escribe al menos una o dos frases')); g.expl = tx; guarda(); await turnoTutor(m, t('Esta es mi explicación con mis palabras: «{0}». Hazme una sola pregunta que me ayude a comprobar si la he entendido bien, sin corregirla tú.', tx)); }
});
$('mpCuerpo').addEventListener('input', e => { if (e.target.id === 'expl') { pr(S.cur).expl = e.target.value; guarda(); } });

/* ── el tutor socrático ── */
function chatHTML(m, ej) {
  const g = S.prog[m.id] || {}, msgs = (g.chat && g.chat.length) ? g.chat.map(x => [x.r, x.x, x.nv]) : (ej ? (EJ_CHAT[LANG] || EJ_CHAT.es).map(([r, x]) => [r, x, verificaCitas(x, m.x)]) : []);
  if (!msgs.length) return `<p class="empty">${esc(t('Pulsa «Empezar con el tutor»: te hará la primera pregunta.'))}</p>`;
  return msgs.filter(([r]) => r !== 'h').map(([r, x, nv]) => `<div class="nu-msg ${r === 'u' ? 'yo' : 'tu'}"><b>${esc(r === 'u' ? t('Tú') : t('Tutor'))}</b><p>${esc(x)}</p>${nv && nv.length ? `<small class="nu-nv">⚠ ${esc(t('Esta cita no aparece en la transcripción: {0}', nv.map(q => '«' + q + '»').join(' ')))}</small>` : ''}</div>`).join('');
}
/* las citas «…» que haga la IA se comprueban por código contra la transcripción del fragmento */
const verificaCitas = (tx, mat) => [...String(tx).matchAll(/«([^»]{12,})»/g)].map(x => x[1]).filter(q => !esFiel(mat, q));
const SYS_TUTOR = m => `Eres el tutor socrático de AprendIA. Acompañas a un profesor universitario que estudia el curso «Del prompt al DOI» (Universidad Miguel Hernández) para aprender a usar la IA en su docencia e investigación. Imparte la asignatura «${S.perfil.asig || 'no indicada'}»${S.perfil.grado ? ' en ' + S.perfil.grado : ''}.
Tu objetivo es que piense y llegue él a las ideas. Reglas:
1. Haz UNA sola pregunta por mensaje. Mensajes breves: máximo 70 palabras.
2. No des la respuesta ni la idea clave de entrada. Si te la pide, da una pista graduada: primero general, después más concreta.
3. Apóyate SOLO en el fragmento del curso que aparece abajo. Si te pregunta algo que no está en él, dilo y vuelve al fragmento.
4. Conecta la idea con su asignatura y con sus estudiantes siempre que puedas.
5. Cuando demuestre que lo ha entendido, confírmalo en una frase y pídele que lo aplique a su asignatura.
6. Si citas el fragmento, copia las palabras exactas entre comillas «».
7. No escribas por él textos, encargos ni respuestas: pregunta.
${INSTR_IDIOMA()}

FRAGMENTO DEL CURSO (sesión ${PI[m.p].s}, «${PI[m.p].t}»; transcripción automática, puede tener errores):
${m.x}`;
async function turnoTutor(m, forzado) {
  const g = pr(m.id), box = $('chatIn'), suyo = forzado || (box ? box.value.trim() : '');
  if (S.esEjemplo && m.id === EJ_ID && !(g.chat || []).length && !getKey()) return toast(t('Ejemplo de demostración: pon tu clave para hablar con el tutor'));
  if (!pideClave()) return;
  const primero = !(g.chat || []).length;
  if (!primero && !suyo) return toast(t('Escribe tu respuesta al tutor'));
  const {t: limpio, n} = scrub(suyo || '');
  const user = primero && !suyo ? 'Empieza: hazme una primera pregunta que compruebe si he entendido la idea central del fragmento, relacionada con mi asignatura.' : limpio;
  if (!(await pideEnvio(SYS_TUTOR(m) + '\n\n' + user, n))) return;
  g.chat = g.chat || [];
  if (primero && !suyo) g.chat.push({r: 'h', x: user}); else g.chat.push({r: 'u', x: limpio});
  if (box) box.value = '';
  $('chat').innerHTML = chatHTML(m) + `<p class="help"><span class="spin"></span> ${esc(t('El tutor está pensando…'))}</p>`;
  $('btnChat').disabled = true;
  try {
    const msgs = [{role: 'system', content: SYS_TUTOR(m)}, ...g.chat.slice(-12).map(x => ({role: x.r === 'a' ? 'assistant' : 'user', content: x.x}))];
    let tx = String(await llm(msgs, {max: 600})).trim();
    const pal = tx.split(/\s+/); if (pal.length > 140) tx = pal.slice(0, 140).join(' ') + '…';
    g.chat.push({r: 'a', x: tx, nv: verificaCitas(tx, m.x)}); await guardaYa();
  } catch (err) { g.chat.pop(); toast(err.message, 8000); $('chatEstado').textContent = err.message; }
  pintaMicro();
}

/* ── preguntas generadas por la IA, con cita comprobada (también las usa el modo autor) ── */
const PROMPT_Q = m => `Eres profesor del curso «Del prompt al DOI». A partir SOLO del fragmento de la transcripción, escribe una pregunta de recuperación para comprobar que se ha entendido su idea central.
Devuelve SOLO este JSON:
{"t":"título de la micropíldora, máximo 8 palabras","i":"idea clave en una frase, máximo 30 palabras","p":"pregunta","o":["opción","opción","opción"],"c":0,"cita":"fragmento LITERAL de la transcripción, de 8 a 25 palabras, que justifica la respuesta correcta, copiado sin cambiar nada"}
Reglas: tres opciones, una sola correcta (c es su índice, 0, 1 o 2), distractores plausibles, nada que no esté en el fragmento. Escribe en español.

FRAGMENTO (sesión ${PI[m.p].s}, «${PI[m.p].t}»):
${m.x}`;
function validaQ(raw, m) {
  const o = Array.isArray(raw.o) ? raw.o.map(x => String(x).trim()).filter(Boolean) : [];
  const c = Number(raw.c);
  if (o.length !== 3 || !(c >= 0 && c <= 2) || !raw.p) return null;
  return {t: String(raw.t || '').trim().slice(0, 90) || PI[m.p].t, i: String(raw.i || '').trim(), p: String(raw.p).trim(), o, c, cita: String(raw.cita || '').trim(), ok: esFiel(m.x, raw.cita || ''), r: 0, fecha: new Date().toISOString().slice(0, 10), modelo: getMod()};
}
async function generaPregunta(m, conAviso) {
  if (!pideClave()) return false;
  if (conAviso && !(await pideEnvio(PROMPT_Q(m), 0))) return false;
  if ($('genEstado')) $('genEstado').innerHTML = `<span class="spin"></span> ${esc(t('Generando la pregunta…'))}`;
  try {
    let q = null;
    for (let k = 0; k < 2 && !(q && q.ok); k++) { q = validaQ(await llmJSON([{role: 'system', content: 'Respondes SOLO con JSON válido.'}, {role: 'user', content: PROMPT_Q(m)}], {max: 900}), m) || q; }
    if (!q) throw new Error(t('La respuesta de la IA no tenía el formato esperado.'));
    S.gen[m.id] = q; await guardaYa(); return q.ok;
  } catch (err) { toast(err.message, 8000); if ($('genEstado')) $('genEstado').textContent = err.message; return false; }
}

/* ── aviso previo al envío (una vez por sesión) ── */
let envioRes = null;
function pideEnvio(textoEnviado, masks) {
  if (ENVIO_OK) return Promise.resolve(true);
  $('envioInfo').innerHTML = `<p class="sub" style="margin-top:0">${esc(t('Se enviarán unos {0} caracteres a {1}: el fragmento del curso, tu asignatura y lo que escribes. Se han enmascarado {2} dato(s) personales.', nf(textoEnviado.length), PROV[getProv()].n, masks))}</p><p class="help">${esc(t('Muestra del envío:'))}</p>`;
  $('envioTxt').textContent = textoEnviado.slice(0, 3000) + (textoEnviado.length > 3000 ? '\n…' : '');
  $('envioOk').checked = false; $('envioSi').disabled = true; $('mEnvio').classList.add('on');
  return new Promise(r => { envioRes = r; });
}
function cierraEnvio(v) { $('mEnvio').classList.remove('on'); if (envioRes) { const r = envioRes; envioRes = null; if (v) ENVIO_OK = true; r(v); } }
_cierres.mEnvio = () => cierraEnvio(false);
$('envioOk').onchange = () => { $('envioSi').disabled = !$('envioOk').checked; };
$('envioSi').onclick = () => cierraEnvio(true); $('envioNo').onclick = () => cierraEnvio(false);

/* ── pantalla 4: retos ── */
function pintaRetos() {
  $('retosLista').innerHTML = RETOS.map(r => {
    const st = S.retos[r.s] || {}, sesH = MICRO.filter(m => PI[m.p].s === r.s), h = sesH.filter(hecha).length;
    return `<div class="card nu-reto" id="reto${r.s}" style="--c:${SES[r.s][1]}"><h3><span class="nu-sn">${r.s}</span> ${esc(t(r.t))} ${st.hecho ? `<span class="fa-chip ok">${esc(t('hecho'))}</span>` : ''}</h3><p>${esc(t(r.e))}</p><p class="help">${esc(t('Sesión {0}: {1} de {2} micropíldoras vistas.', r.s, h, sesH.length))}${r.s === 1 ? ' ' + esc(getKey() ? t('✓ Tienes una clave de IA configurada.') : t('Aún no tienes una clave configurada: pulsa «IA» arriba.')) : ''}</p>
      <div class="field"><label for="rt${r.s}">${esc(t('Tu borrador'))}</label><textarea id="rt${r.s}" rows="5" data-rt="${r.s}">${esc(st.txt || '')}</textarea></div>
      <div class="nu-chat">${(st.chat || []).map(x => `<div class="nu-msg ${x.r === 'u' ? 'yo' : 'tu'}"><b>${esc(x.r === 'u' ? t('Tú') : t('Tutor'))}</b><p>${esc(x.x)}</p></div>`).join('')}</div>
      <div class="actions"><button class="btn btn-ghost btn-sm" data-rtfb="${r.s}" type="button">${ico('chat')}<span>${esc(t('Que el tutor me pregunte'))}</span></button><button class="btn btn-primary btn-sm" data-rtok="${r.s}" type="button">${ico('check')}<span>${esc(st.hecho ? t('Actualizar') : t('Marcar el reto como hecho'))}</span></button></div><p class="help" id="rtEst${r.s}"></p></div>`;
  }).join('');
}
$('retosLista').addEventListener('input', e => { const s = e.target.dataset.rt; if (s) { (S.retos[s] = S.retos[s] || {}).txt = e.target.value; guarda(); } });
$('retosLista').addEventListener('click', async e => {
  const ok = e.target.closest('[data-rtok]'), fb = e.target.closest('[data-rtfb]');
  if (ok) { const s = ok.dataset.rtok, st = S.retos[s] = S.retos[s] || {}; if (wc(st.txt) < 40) return toast(t('Escribe al menos unas 40 palabras')); st.hecho = true; st.fecha = new Date().toISOString().slice(0, 10); await guardaYa(); pintaRetos(); toast(t('Reto guardado')); }
  if (fb) {
    const s = +fb.dataset.rtfb, r = RETOS.find(x => x.s === s), st = S.retos[s] = S.retos[s] || {};
    if (wc(st.txt) < 25) return toast(t('Escribe primero tu borrador (al menos unas 25 palabras)'));
    if (!pideClave()) return;
    const {t: limpio, n} = scrub(st.txt);
    const sys = `Eres el tutor socrático de AprendIA. Revisas el borrador de un profesor para el reto «${r.t}» del curso «Del prompt al DOI». Su asignatura: «${S.perfil.asig || 'no indicada'}». Enunciado del reto: ${r.e}
Criterios: ${r.crit}.
Reglas: NO reescribas el borrador ni propongas una versión completa. Di en una frase qué está bien y haz como máximo tres preguntas concretas que le ayuden a mejorar lo que falte según los criterios. Si cumple todos, díselo y pregúntale cómo lo llevará a sus estudiantes. Máximo 120 palabras.
${INSTR_IDIOMA()}`;
    if (!(await pideEnvio(sys + '\n\n' + limpio, n))) return;
    $('rtEst' + s).innerHTML = `<span class="spin"></span> ${esc(t('El tutor está leyendo tu borrador…'))}`;
    try { const tx = String(await llm([{role: 'system', content: sys}, {role: 'user', content: limpio}], {max: 700})).trim(); st.chat = [...(st.chat || []), {r: 'a', x: tx}].slice(-6); await guardaYa(); pintaRetos(); }
    catch (err) { $('rtEst' + s).textContent = err.message; toast(err.message, 8000); }
  }
});

/* ── pantalla 5: entrega ── */
function orcidOk(o) { const d = String(o).replace(/^https?:\/\/orcid\.org\//, '').replace(/-/g, '').toUpperCase(); if (!/^\d{15}[\dX]$/.test(d)) return false; let tot = 0; for (const ch of d.slice(0, 15)) tot = (tot + +ch) * 2; const r = (12 - tot % 11) % 11; return d[15] === (r === 10 ? 'X' : String(r)); }
const urlOk = u => /^https:\/\/[a-z0-9-]+\.github\.io\/[\w.-]+\/?$/i.test(String(u).trim());
const doiOk = d => /^(https?:\/\/doi\.org\/)?10\.5281\/zenodo\.\d+$/i.test(String(d).trim());
function pintaEntrega() {
  const e = S.ent; $('eNombre').value = e.nombre; $('eOrcid').value = e.orcid; $('eUrl').value = e.url; $('eDoi').value = e.doi;
  pintaComprobacion();
  $('entChecks').innerHTML = REQS.map((r, i) => `<label class="fa-chk nu-req"><input type="checkbox" data-req="${i}" ${e.req[i] ? 'checked' : ''}> <span>${esc(t(r))}</span></label>`).join('') + `<p class="help">${esc(t('Marca lo que cumple tu app. El profesorado del curso revisará la entrega.'))}</p>`;
  $('lnkGaleria').href = LINKS.galeria || LINKS.curso;
  if (LINKS.certificado) { $('lnkCert').href = LINKS.certificado; $('lnkCert').classList.remove('hidden'); $('certNota').textContent = ''; } else { $('lnkCert').classList.add('hidden'); $('certNota').textContent = t('El enlace de inscripción para el certificado se publicará en el portal del curso.'); }
}
function pintaComprobacion() {
  const e = S.ent, it = [[e.url, urlOk(e.url), 'La dirección es de GitHub Pages', 'La dirección debe ser del tipo https://usuario.github.io/miapp/'], [e.doi, doiOk(e.doi), 'El DOI tiene el formato de Zenodo', 'El DOI debe ser del tipo 10.5281/zenodo.1234567'], [e.orcid, orcidOk(e.orcid), 'El ORCID es válido (dígito de control correcto)', 'El ORCID no es válido: revisa los 16 dígitos']];
  $('entComp').innerHTML = `<ul class="fa-ul">${it.filter(x => x[0]).map(([, ok, si, no]) => `<li>${ok ? '✓' : '⚠'} ${esc(t(ok ? si : no))}</li>`).join('')}</ul>`;
}
[['eNombre', 'nombre'], ['eOrcid', 'orcid'], ['eUrl', 'url'], ['eDoi', 'doi']].forEach(([id, k]) => $(id).addEventListener('input', e => { S.ent[k] = e.target.value.trim(); guarda(); pintaComprobacion(); }));
$('entChecks').addEventListener('change', e => { const i = e.target.dataset.req; if (i !== undefined) { S.ent.req[i] = e.target.checked; guarda(); } });
function calibracion() { const v = Object.values(S.prog).filter(p => p.conf1 === 's'); return v.length ? [v.filter(p => p.ok1).length, v.length] : null; }
function expedienteMd() {
  const e = S.ent, L = [];
  L.push(`## ${t('Participante')}`, `- ${t('Nombre')}: ${e.nombre || '—'}`, `- ORCID: ${e.orcid || '—'}`, `- ${t('Asignatura')}: ${S.perfil.asig || '—'}`, `- ${t('Titulación')}: ${S.perfil.grado || '—'}`, `- ${t('Universidad')}: ${S.perfil.univ || '—'}`, '');
  L.push(`## ${t('Progreso')}`);
  for (const s of [1, 2, 3, 4]) { const ms = MICRO.filter(m => PI[m.p].s === s); L.push(`- ${t('Sesión {0}', s)} · ${t(SES[s][0])}: ${t('{0} de {1} micropíldoras · {2} preguntas acertadas', ms.filter(hecha).length, ms.length, ms.filter(m => S.prog[m.id] && S.prog[m.id].ok === true).length)}`); }
  const cal = calibracion(); if (cal) L.push(`- ${t('Cuando estabas seguro, acertaste {0} de {1} a la primera.', cal[0], cal[1])}`);
  L.push('', `## ${t('Retos')}`);
  for (const r of RETOS) { const st = S.retos[r.s] || {}; L.push(`### ${r.s}. ${t(r.t)} ${st.hecho ? '(' + t('hecho') + ')' : '(' + t('pendiente') + ')'}`, st.txt || '—', ''); }
  const ex = MICRO.filter(m => S.prog[m.id] && (S.prog[m.id].expl || '').trim());
  if (ex.length) { L.push(`## ${t('Mis explicaciones')}`); ex.forEach(m => L.push(`- **${tituloDe(m)}**: ${S.prog[m.id].expl.trim()}`)); L.push(''); }
  L.push(`## ${t('Entrega')}`, `- ${t('App')}: ${e.url || '—'} ${e.url ? (urlOk(e.url) ? '✓' : '⚠') : ''}`, `- DOI: ${e.doi || '—'} ${e.doi ? (doiOk(e.doi) ? '✓' : '⚠') : ''}`);
  REQS.forEach((r, i) => L.push(`- [${e.req[i] ? 'x' : ' '}] ${t(r)}`));
  return L.join('\n');
}
$('btnExped').onclick = async () => { try { dl('expediente_aprendia.docx', await wordDeMarkdown(expedienteMd(), {titulo: t('Expediente de aprendizaje · AprendIA'), subtitulo: `${S.ent.nombre || ''} · ${new Date().toLocaleDateString(locale())}`, pie: t('Generado con AprendIA. Las preguntas las corrige el código; el tutor de IA pregunta, no califica.')})); } catch (err) { toast(err.message, 7000); } };

/* ── pantalla 6: modo autor ── */
let AUT = {corre: false, stop: false};
function pintaAutor() {
  const rev = MICRO.filter(m => m.c && m.c.r).length, gen = MICRO.filter(m => !(m.c && m.c.r) && contenido(m)).length, mal = MICRO.filter(m => !m.c && S.gen[m.id] && !S.gen[m.id].ok).length, pend = MICRO.length - rev - gen;
  $('autorResumen').innerHTML = `<h3>${esc(t('Banco de preguntas'))}</h3><p>${esc(t('{0} revisadas por el profesor · {1} generadas con cita comprobada · {2} pendientes', rev, gen, pend))}${mal ? ' · ' + esc(t('{0} descartadas por cita no encontrada', mal)) : ''}</p>
    <p class="help">${esc(t('Cada pregunta es una llamada corta a la IA (unos 1.000 tokens de entrada). Con un modelo económico, el banco completo cuesta unos céntimos.'))}</p>
    <div class="actions">${[2, 3, 4].map(s => `<button class="btn btn-ghost btn-sm" data-gens="${s}" type="button" ${AUT.corre ? 'disabled' : ''}>${ico('sparkles')}<span>${esc(t('Generar las pendientes de la sesión {0}', s))}</span></button>`).join('')}${AUT.corre ? `<button class="btn btn-ghost btn-sm" id="btnAutStop" type="button">${esc(t('Detener'))}</button>` : ''}</div>
    <div class="actions"><button class="btn btn-primary btn-sm" id="btnAutExp" type="button">${ico('download')}<span>${esc(t('Exportar el banco (JSON)'))}</span></button><label class="btn btn-ghost btn-sm">${ico('upload')}<span>${esc(t('Importar un banco'))}</span><input type="file" id="autImp" accept=".json,application/json" hidden></label></div><p class="help" id="autEst"></p>`;
  const filas = MICRO.filter(m => m.c ? !m.c.r : S.gen[m.id]);
  $('autorLista').innerHTML = `<h3>${esc(t('Preguntas generadas'))}</h3>` + (filas.length ? `<div class="table-wrap"><table><thead><tr><th>${esc(t('Micropíldora'))}</th><th>${esc(t('Pregunta'))}</th><th>${esc(t('Cita'))}</th></tr></thead><tbody>${filas.map(m => { const q = m.c || S.gen[m.id]; return `<tr><td><b>${esc(m.id)}</b><br><small>${esc(q.t)}</small></td><td>${esc(q.p)}<br><small>${q.o.map((o, j) => (j === q.c ? '✓ ' : '· ') + esc(o)).join('<br>')}</small></td><td>${m.c || q.ok ? '✓' : '⚠'} <small>«${esc(q.cita)}»</small></td></tr>`; }).join('')}</tbody></table></div>` : `<p class="empty">${esc(t('Aún no hay preguntas generadas.'))}</p>`);
}
$('autorResumen').addEventListener('click', async e => {
  const b = e.target.closest('[data-gens]');
  if (e.target.closest('#btnAutStop')) { AUT.stop = true; return; }
  if (e.target.closest('#btnAutExp')) { const banco = {formato: 'aprendia-banco/1', fecha: new Date().toISOString(), preguntas: Object.fromEntries(Object.entries(S.gen).filter(([, q]) => q.ok))}; dl('banco_aprendia.json', JSON.stringify(banco, null, 1), 'application/json'); return; }
  if (!b) return;
  const s = +b.dataset.gens, cola = MICRO.filter(m => PI[m.p].s === s && !m.c && !(S.gen[m.id] && S.gen[m.id].ok));
  if (!cola.length) return toast(t('No quedan pendientes en esta sesión'));
  if (!pideClave() || !(await pideEnvio(PROMPT_Q(cola[0]), 0))) return;
  AUT = {corre: true, stop: false}; pintaAutor();
  let ok = 0;
  for (let i = 0; i < cola.length && !AUT.stop; i++) { $('autEst').innerHTML = `<span class="spin"></span> ${esc(t('Generando {0} de {1}…', i + 1, cola.length))}`; if (await generaPregunta(cola[i], false)) ok++; await sleep(150); }
  AUT.corre = false; pintaAutor(); $('autEst').textContent = t('{0} preguntas nuevas con cita comprobada.', ok);
});
$('autorResumen').addEventListener('change', async e => {
  if (e.target.id !== 'autImp' || !e.target.files[0]) return;
  try { const j = JSON.parse(await e.target.files[0].text()); if (j.formato !== 'aprendia-banco/1') throw new Error(t('El fichero no es un banco de AprendIA.'));
    let n = 0; for (const [id, q] of Object.entries(j.preguntas || {})) { const m = microDe(id); if (!m || m.c) continue; const v = validaQ(q, m); if (v) { v.r = q.r ? 1 : 0; S.gen[id] = v; n++; } }
    await guardaYa(); pintaAutor(); toast(t('{0} preguntas importadas', n)); } catch (err) { toast(err.message, 7000); }
});

/* ── arranque ── */
(async () => { const p = await cargaEstado(); if (p) S = {...S, ...p, perfil: {...S.perfil, ...(p.perfil || {})}, ent: {...S.ent, ...(p.ent || {}), req: {...((p.ent || {}).req || {})}}}; iniciaUI(); if (/[?&]autor\b/.test(location.search)) go(6); else go(0); })();
