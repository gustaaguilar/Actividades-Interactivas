/* =====================================================================
   MOTOR — Los números hasta el 99.999 (Intensificación 5.° grado)
   QueSepanTodos.com · © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0
   Escrito en JavaScript ES5 para las tablets y netbooks más antiguas.
   ===================================================================== */
(function () {
'use strict';
var D = window.DATOS, META = D.meta, AUD = D.audios, PANT = D.pantallas;
var pantalla = document.getElementById('pantalla');
var estado = { indice: 0, aciertos: 0, errores: 0, puntos: 0, evaluado: {}, ind: {} };
var R = {}, token = 0, ARRANCO = false;

function $(s, c) { return (c || document).querySelector(s); }
function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function mezclar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

/* ---------------- Efectos de sonido (sintetizados) ---------------- */
var _ctx = null;
function ctx() {
  if (!_ctx) { try { _ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (_ctx && _ctx.state === 'suspended') { try { _ctx.resume(); } catch (e) {} }
  return _ctx;
}
function tono(fs, tipo, vol, dur, paso) {
  var c = ctx(); if (!c) return; var t = c.currentTime;
  fs.forEach(function (f, i) {
    var o = c.createOscillator(), g = c.createGain(), t0 = t + i * (paso || 0.08);
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.05);
  });
}
function sfxOk() { tono([660, 880], 'sine', 0.15, 0.16); }
function sfxBip() { tono([988], 'sine', 0.12, 0.12); }
function sfxErr() { tono([190], 'square', 0.1, 0.26); }
function sfxPop() { tono([520, 700], 'triangle', 0.1, 0.1, 0.05); }

/* ---------------- Voz: un solo reproductor + cola ---------------- */
var voz = null; try { voz = new Audio(); } catch (e) {}
var cola = [], sonando = false, gen = 0, vigia = null;
function encolar(clave, alTerminar) {
  if (!clave) { if (alTerminar) setTimeout(alTerminar, 0); return; }
  cola.push({ k: clave, fin: alTerminar }); if (!sonando) siguiente();
}
function hablarTodo(claves, alTerminar) {
  claves = claves.filter(Boolean); if (!claves.length) { setTimeout(alTerminar, 120); return; }
  var n = claves.length; claves.forEach(function (k) { encolar(k, function () { n--; if (n === 0 && alTerminar) alTerminar(); }); });
}
function siguiente() {
  clearTimeout(vigia);
  if (!cola.length) { sonando = false; return; }
  sonando = true; var it = cola.shift(), miGen = gen, texto = AUD[it.k] || '', listo = false;
  function terminar() { if (listo || miGen !== gen) return; listo = true; clearTimeout(vigia); if (it.fin) it.fin(); siguiente(); }
  function respaldo() {
    if (miGen !== gen || listo) return;
    if ('speechSynthesis' in window) {
      try { var u = new SpeechSynthesisUtterance(texto); u.lang = 'es-AR'; u.onend = terminar; u.onerror = terminar; window.speechSynthesis.speak(u); } catch (e) {}
    }
    vigia = setTimeout(terminar, 900 + texto.length * 75);
  }
  if (!voz) { respaldo(); return; }
  voz.onended = terminar; voz.onerror = respaldo;
  try { voz.src = 'audio/' + it.k + '.mp3'; var p = voz.play(); if (p && p.catch) p.catch(respaldo); } catch (e) { respaldo(); return; }
  vigia = setTimeout(terminar, 4000 + texto.length * 110); /* por si el audio nunca avisa */
}
function callar() {
  gen++; cola = []; sonando = false; clearTimeout(vigia);
  if (voz) { try { voz.onended = null; voz.onerror = null; voz.pause(); } catch (e) {} }
  if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
}

/* ---------------- Puntaje (primer intento) ---------------- */
function stats() { $('#sA').textContent = estado.aciertos; $('#sE').textContent = estado.errores; $('#sP').textContent = estado.puntos; }
function evaluar(clave, ok, ind) {
  if (estado.evaluado[clave]) return; estado.evaluado[clave] = true;
  if (ind) { var r = estado.ind[ind] || (estado.ind[ind] = { a: 0, e: 0 }); if (ok) r.a++; else r.e++; }
  if (ok) { estado.aciertos++; estado.puntos += META.puntosPorAcierto; } else estado.errores++;
  stats();
}

/* ---------------- Manito que señala ---------------- */
var mano = el('div', 'mano', '👆'); mano.hidden = true; document.body.appendChild(mano);
var manoObj = null;
function senalar(obj) {
  $$('.titila').forEach(function (x) { x.classList.remove('titila'); });
  manoObj = obj || null; if (!obj) { mano.hidden = true; return; }
  obj.classList.add('titila'); ubicarMano();
}
function ubicarMano() {
  if (!manoObj || !document.body.contains(manoObj)) { mano.hidden = true; return; }
  var r = manoObj.getBoundingClientRect(); mano.hidden = false;
  mano.style.left = (r.left + r.width / 2 - 18) + 'px'; mano.style.top = (r.bottom - 6) + 'px';
}
window.addEventListener('resize', function () { setTimeout(ubicarMano, 60); });

/* ---------------- Piezas visuales ---------------- */
var LUG = ['DM', 'UM', 'C', 'D', 'U'], LUGN = ['decenas de mil', 'unidades de mil', 'centenas', 'decenas', 'unidades'];
function fmt(s) { s = String(s).replace(/\./g, ''); return s.length > 3 ? s.slice(0, -3) + '.' + s.slice(-3) : s; }
function val(s) { return +String(s).replace(/\./g, ''); }
function tablaPos(num, luz) {
  num = String(num).replace(/\./g, ''); luz = luz || [];
  var h = '<div class="tpos"><div class="tp-fila tp-cab">';
  LUG.forEach(function (l, i) { h += '<div class="tp-c tp-h' + (i < 2 ? ' miles' : '') + '" title="' + LUGN[i] + '">' + l + '</div>'; });
  h += '</div><div class="tp-fila">';
  num.split('').forEach(function (d, i) { h += '<div class="tp-c tp-d' + (i < 2 ? ' miles' : '') + (luz.indexOf(i) >= 0 ? ' luz' : '') + '" data-i="' + i + '">' + d + (i === 1 ? '<span class="tp-punto">.</span>' : '') + '</div>'; });
  return h + '</div></div>';
}
function casaSVG(i) {
  var col = ['#f97316', '#0ea5e9', '#a855f7', '#16a34a'][i % 4], tech = ['#9a3412', '#075985', '#6b21a8', '#14532d'][i % 4];
  return '<svg viewBox="0 0 120 100" class="ico-svg"><rect x="18" y="42" width="84" height="54" rx="4" fill="' + col + '"/>' +
    '<polygon points="8,46 60,8 112,46" fill="' + tech + '"/><rect x="50" y="62" width="20" height="34" rx="3" fill="#7c4a1e"/>' +
    '<rect x="26" y="54" width="18" height="16" rx="2" fill="#e0f2fe" stroke="#fff" stroke-width="2"/><rect x="76" y="54" width="18" height="16" rx="2" fill="#e0f2fe" stroke="#fff" stroke-width="2"/>' +
    '<rect x="84" y="14" width="10" height="20" fill="' + tech + '"/></svg>';
}
function libroSVG(i) {
  var col = ['#dc2626', '#2563eb', '#16a34a', '#d97706'][i % 4];
  return '<svg viewBox="0 0 120 100" class="ico-svg"><path d="M60 22 Q36 10 10 16 V88 Q36 82 60 92 Z" fill="#fff" stroke="' + col + '" stroke-width="5"/>' +
    '<path d="M60 22 Q84 10 110 16 V88 Q84 82 60 92 Z" fill="#fff" stroke="' + col + '" stroke-width="5"/>' +
    '<g stroke="#cbd5e1" stroke-width="3"><line x1="20" y1="32" x2="50" y2="36"/><line x1="20" y1="44" x2="50" y2="48"/><line x1="20" y1="56" x2="50" y2="60"/><line x1="70" y1="36" x2="100" y2="32"/><line x1="70" y1="48" x2="100" y2="44"/><line x1="70" y1="60" x2="100" y2="56"/></g></svg>';
}

/* ---------------- Esqueleto de pantalla con ítems ---------------- */
function esqueleto(p, conLola) {
  pantalla.innerHTML =
    '<div class="pantalla act">' +
      '<div class="duo">' +
        '<div class="visual" id="vis"></div>' +
        '<div class="panel">' +
          '<div class="cons-fila">' + (conLola ? '<img class="lola" src="' + (p.imagen || 'img/tino.png') + '" alt="">' : '') +
            '<div class="consigna" id="cons"></div><button class="btn-oir" id="bOir" title="Escuchar otra vez">🔊</button></div>' +
          '<div class="opciones" id="ops"></div>' +
          '<div class="progreso" id="prog"></div>' +
          '<button class="btn-siguiente" id="bSig" disabled>Siguiente ▶</button>' +
        '</div>' +
      '</div>' +
    '</div>';
}
/* Recorre los ítems de una pantalla. pintar(it, h) arma el ítem; h.listo(audio) cierra el ítem. */
function porItems(p, pintar, opciones) {
  opciones = opciones || {};
  var items = opciones.sinMezclar ? p.items.slice() : mezclar(p.items), idx = 0;
  function uno() {
    var miTok = ++token; senalar(null); callar();
    esqueleto(p, opciones.conLola !== false && !!p.imagen);
    var it = items[idx], bSig = $('#bSig');
    bSig.textContent = idx < items.length - 1 ? 'Siguiente ▶' : 'Continuar ▶';
    $('#prog').innerHTML = items.map(function (_, i) { return '<span class="pt' + (i < idx ? ' hecho' : i === idx ? ' actual' : '') + '"></span>'; }).join('');
    var h = {
      clave: 'p' + estado.indice + '_' + idx, item: it,
      bloquear: function () { pantalla.classList.add('bloqueado'); },
      desbloquear: function () { pantalla.classList.remove('bloqueado'); },
      vivo: function () { return miTok === token; },
      listo: function (audioOk, extra) {
        senalar(null); var faltan = extra ? 2 : 1;
        function fin() { faltan--; if (faltan === 0 && miTok === token) bSig.disabled = false; }
        encolar(audioOk, fin); if (extra) extra(fin);
      }
    };
    pintar(it, h);
    var aOir = [idx === 0 ? p.audioInstr : null, it.audioQ];
    h.bloquear();
    hablarTodo(aOir, function () { if (miTok === token) { h.desbloquear(); if (h.alListo) h.alListo(); } });
    $('#bOir').onclick = function () { if (!pantalla.classList.contains('bloqueado')) encolar(it.audioQ || p.audioInstr); };
    bSig.onclick = function () { senalar(null); if (idx < items.length - 1) { idx++; uno(); } else irA(estado.indice + 1); };
  }
  uno();
}
/* Botones de opción: la correcta queda verde, las demás se apagan. */
function botones(cont, opciones, correcta, h, ind, alAcertar) {
  var ops = mezclar(opciones), cortas = ops.every(function (o) { return String(o).length <= 10; });
  cont.className = 'opciones ' + (cortas ? 'cortas' : 'largas');
  cont.innerHTML = ops.map(function (o) { return '<button class="opcion" data-v="' + o + '">' + o + '</button>'; }).join('');
  var hecho = false;
  $$('.opcion', cont).forEach(function (b) {
    b.onclick = function () {
      if (hecho || b.classList.contains('err')) return;
      var ok = b.getAttribute('data-v') === String(correcta);
      evaluar(h.clave, ok, ind);
      if (ok) {
        hecho = true; sfxOk(); b.classList.add('ok');
        $$('.opcion', cont).forEach(function (x) { if (x !== b) x.classList.add('apagada'); });
        alAcertar(b);
      } else { sfxErr(); b.classList.add('err'); encolar(h.item.audioErr); }
    };
  });
}

/* ================= PORTADA ================= */
R.portada = function () {
  pantalla.innerHTML =
    '<div class="pantalla portada">' +
      '<img class="portada-img" src="img/portada.jpg" alt="" onclick="QST.lightbox(\'img/portada.jpg\')">' +
      '<div class="portada-txt"><h1>' + META.titulo + '</h1><div class="sub">' + META.area + '</div><div class="sub2">' + META.subtitulo + '</div></div>' +
      '<div class="portada-pie">' +
        '<div class="foto-firma"><img src="profe_mini.jpg" class="foto-mini" alt="Profe" onclick="QST.lightbox(\'profe.jpg\', true)">' +
        '<div class="firma"><div>💻 Informática Educativa · Profe Gustavo Aguilar</div><div>✉️ ' + META.mail + '</div></div></div>' +
        '<button class="btn-principal" id="bComenzar">▶ Comenzar</button>' +
        '<button class="btn-oir grande" id="bOirP">🔊</button>' +
      '</div>' +
    '</div>';
  $('#bComenzar').onclick = function () { irA(1); };
  $('#bOirP').onclick = function () { callar(); encolar('portada'); };
  if (ARRANCO) { encolar('portada'); return; }
  if ($('#bArranque')) return;
  var arr = el('button', 'arranque', '<span class="arr-ico">🔊</span><span>Tocá para empezar</span>'); arr.id = 'bArranque';
  arr.onclick = function () { ARRANCO = true; ctx(); arr.parentNode.removeChild(arr); encolar('portada'); };
  document.body.appendChild(arr);
};

/* ================= NARRACIÓN CON CUADRO DE VALORES ================= */
R.narPos = function (p) {
  var miTok = ++token;
  pantalla.innerHTML = '<div class="pantalla nar"><h2 class="nar-tit">' + p.titulo + '</h2><div class="nar-vis"><div class="nar-col"><div id="nTab"></div><div class="expr" id="nExpr"></div></div></div>' +
    '<div class="nar-pie"><img class="tino-mini" src="img/tino.png" alt=""><div class="nar-texto" id="nTxt"></div></div><button class="btn-siguiente" id="bSig" disabled>Continuar ▶</button></div>';
  $('#nTab').innerHTML = tablaPos(p.pasos[0].num, []);
  function paso(i) {
    if (miTok !== token) return;
    var s = p.pasos[i]; $('#nTab').innerHTML = tablaPos(s.num, s.luz);
    var ex = $('#nExpr'); ex.innerHTML = s.expr || ''; ex.style.visibility = s.expr ? 'visible' : 'hidden';
    var t = $('#nTxt'); t.textContent = s.texto; t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra');
    var luces = $$('.tp-d.luz'); senalar(luces.length ? luces[0] : null);
    if (luces.length > 1) luces.forEach(function (x) { x.classList.add('titila'); });
    if (luces.length) sfxPop();
    encolar(s.audio, function () { if (i < p.pasos.length - 1) setTimeout(function () { paso(i + 1); }, 400); else if (miTok === token) { senalar(null); $('#bSig').disabled = false; } });
  }
  $('#bSig').onclick = function () { senalar(null); irA(estado.indice + 1); };
  setTimeout(function () { paso(0); }, 250);
};

/* ================= TOCAR LA CASA / EL LIBRO ================= */
R.tocar = function (p) {
  porItems(p, function (it, h) {
    var tj = p.sinMezclar ? p.tarjetas.slice() : mezclar(p.tarjetas);
    $('#vis').innerHTML = '<div class="tarjetas ' + p.icono + '">' + tj.map(function (t, i) {
      var idx = p.tarjetas.indexOf(t);
      return '<button class="tarjeta" data-v="' + t.valor + '">' + (p.icono === 'casa' ? casaSVG(idx) : libroSVG(idx)) +
        '<span class="tj-txt">' + (p.icono === 'casa' ? '<small>' + t.etiqueta + '</small> ' + t.valor : '<small>' + t.etiqueta + '</small> ' + t.valor) + '</span></button>';
    }).join('') + '</div>';
    $('#cons').textContent = it.pregunta; $('#ops').innerHTML = '';
    var hecho = false;
    $$('.tarjeta').forEach(function (b) {
      b.onclick = function () {
        if (hecho || b.classList.contains('err')) return;
        var ok = b.getAttribute('data-v') === it.correcta; evaluar(h.clave, ok, p.ind);
        if (ok) { hecho = true; sfxOk(); b.classList.add('ok'); $$('.tarjeta').forEach(function (x) { if (x !== b) x.classList.add('apagada'); }); h.listo(it.audioOk); }
        else { sfxErr(); b.classList.add('err'); encolar(it.audioErr); }
      };
    });
  }, { conLola: false, sinMezclar: p.sinMezclar });
};

/* ================= ELEGIR (dictado / cómo se lee) ================= */
R.elegir = function (p) {
  porItems(p, function (it, h) {
    $('#vis').innerHTML = '<div class="sobre-box"><img class="tino" src="img/tino.png" alt=""><div class="sobre' + (p.grande ? ' grande' : '') + '"><div class="sobre-rot">' + p.rotulo + '</div><div class="sobre-txt">' + it.muestra + '</div></div></div>';
    $('#cons').textContent = it.pregunta;
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () { h.listo(it.audioOk); });
  }, { conLola: false });
};

/* ================= ESCRIBIR CON TECLADO ================= */
R.escribir = function (p) {
  porItems(p, function (it, h) {
    var n = String(it.n), largo = n.length, dig = [];
    var cajas = ''; for (var i = 0; i < largo; i++) { cajas += '<span class="caja"></span>'; if (largo > 3 && i === largo - 4) cajas += '<span class="punto-mil">.</span>'; }
    $('#vis').innerHTML = '<div class="dictado"><div class="sobre-box"><img class="tino-mini" src="img/tino.png" alt=""><div class="sobre chico"><div class="sobre-rot">✍️ Escribí en números</div><div class="sobre-txt">' + it.pregunta + '</div></div></div><div class="cajas" id="cajas">' + cajas + '</div></div>';
    $('#cons').textContent = 'Escribilo con el teclado y tocá ✓';
    var tec = '<div class="teclado">';
    [1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(function (d) { tec += '<button class="tecla" data-d="' + d + '">' + d + '</button>'; });
    tec += '<button class="tecla borrar" id="tB">⌫</button><button class="tecla" data-d="0">0</button><button class="tecla verificar" id="tV" disabled>✓</button></div>';
    var ops = $('#ops'); ops.className = 'opciones teclado-cont'; ops.innerHTML = tec;
    var hecho = false;
    function pintarCajas() { $$('.caja').forEach(function (c, i) { c.textContent = dig[i] != null ? dig[i] : ''; c.classList.toggle('activa', i === dig.length); }); $('#tV').disabled = dig.length !== largo; }
    $$('.tecla[data-d]').forEach(function (b) { b.onclick = function () { if (hecho || dig.length >= largo) return; sfxBip(); dig.push(b.getAttribute('data-d')); pintarCajas(); }; });
    $('#tB').onclick = function () { if (hecho) return; dig.pop(); pintarCajas(); };
    $('#tV').onclick = function () {
      if (hecho || dig.length !== largo) return;
      var ok = dig.join('') === n; evaluar(h.clave, ok, p.ind);
      if (ok) { hecho = true; sfxOk(); $$('.caja').forEach(function (c) { c.classList.add('ok'); c.classList.remove('activa'); }); $$('.tecla').forEach(function (b) { b.disabled = true; }); h.listo(it.audioOk); }
      else { sfxErr(); var cj = $('#cajas'); cj.classList.add('sacude'); encolar(it.audioErr, function () { cj.classList.remove('sacude'); dig = []; pintarCajas(); }); }
    };
    pintarCajas();
  }, { conLola: false });
};

/* ================= ORDENAR EN EL BOLSO ================= */
R.ordenarNum = function (p) {
  porItems(p, function (it, h) {
    var orden = it.numeros.slice().sort(function (a, b) { return val(a) - val(b); }), pos = 0;
    $('#vis').innerHTML = '<div class="bolso-box"><div class="bolso-rot">' + it.rotulo + '</div><div class="bolso-fila"><img class="tino-mini" src="img/tino.png" alt=""><div class="bolso"><div class="bolso-tapa">📮 Bolso de Tino</div><div class="carga">' +
      orden.map(function (_, i) { return '<div class="lugar" data-i="' + i + '"></div>'; }).join('') + '</div></div></div><div class="flecha-orden">menor ➜ mayor</div></div>';
    $('#cons').textContent = p.consigna;
    var ops = $('#ops'); ops.className = 'opciones cortas';
    ops.innerHTML = mezclar(it.numeros).map(function (n) { return '<button class="opcion caja-num" data-v="' + n + '">' + n + '</button>'; }).join('');
    var l0 = $('.lugar[data-i="0"]'); l0.classList.add('titila'); h.alListo = function () { var l = $('.lugar[data-i="' + pos + '"]'); if (l) l.classList.add('titila'); };
    $$('.caja-num').forEach(function (b) {
      b.onclick = function () {
        if (b.disabled || pos >= orden.length) return;
        var ok = b.getAttribute('data-v') === orden[pos]; evaluar(h.clave + '_' + pos, ok, p.ind);
        if (ok) {
          sfxBip(); b.disabled = true; b.classList.add('usada');
          var l = $('.lugar[data-i="' + pos + '"]'); l.classList.remove('titila'); l.textContent = orden[pos]; l.classList.add('lleno'); pos++;
          if (pos < orden.length) $('.lugar[data-i="' + pos + '"]').classList.add('titila'); else { sfxOk(); h.listo(it.audioOk); }
        } else { sfxErr(); b.classList.add('err'); setTimeout(function () { b.classList.remove('err'); }, 450); encolar('or_err'); }
      };
    });
  }, { conLola: false, sinMezclar: true });
};

/* ================= DESCOMPOSICIÓN ADITIVA / MULTIPLICATIVA ================= */
var POT = [10000, 1000, 100, 10, 1];
R.descomp = function (p) {
  var mult = p.modo === 'm';
  porItems(p, function (it, h) {
    var n = String(it.n), terms = [];
    n.split('').forEach(function (d, i) { if (d !== '0') terms.push({ d: +d, i: i, k: 5 - n.length + i }); });
    $('#vis').innerHTML = tablaPos(n, []);
    $('#cons').innerHTML = 'Abrí en forma ' + (mult ? 'multiplicativa' : 'aditiva') + ' el <b>' + fmt(n) + '</b>';
    var ops = $('#ops');
    function exprHTML(hasta) {
      return '<div class="expr ejer">' + fmt(n) + ' = ' + terms.map(function (t, j) {
        var lleno = j < hasta, txt = mult ? (lleno ? t.d + ' × ' + fmt(POT[t.k]) : t.d + ' × <span class="hueco-num' + (j === hasta ? ' titila' : '') + '">?</span>')
          : (lleno ? fmt(t.d * POT[t.k]) : '<span class="hueco-num' + (j === hasta ? ' titila' : '') + '">?</span>');
        return '<span class="term' + (lleno ? ' ok-term' : '') + '">' + txt + '</span>';
      }).join(' + ') + '</div>';
    }
    var k = 0;
    function hueco() {
      var t = terms[k];
      $$('.tp-d').forEach(function (c) { c.classList.remove('luz', 'titila'); });
      var cel = $('.tp-d[data-i="' + t.i + '"]'); cel.classList.add('luz'); senalar(cel); h.alListo = function () { senalar(cel); };
      var exBox = $('#exBox'); if (!exBox) { ops.insertAdjacentHTML('beforebegin', '<div id="exBox"></div>'); exBox = $('#exBox'); }
      exBox.innerHTML = exprHTML(k);
      var correcta = mult ? fmt(POT[t.k]) : fmt(t.d * POT[t.k]);
      var todas = mult ? POT.map(fmt) : POT.map(function (q) { return fmt(t.d * q); });
      var otras = mezclar(todas.filter(function (x) { return x !== correcta; })).slice(0, 3);
      var sub = { clave: h.clave + '_' + k, item: it };
      botones(ops, otras.concat([correcta]), correcta, sub, p.ind, function () {
        k++;
        if (k < terms.length) setTimeout(function () { if (h.vivo()) hueco(); }, 600);
        else { $('#exBox').innerHTML = exprHTML(k); $$('.tp-d').forEach(function (c) { c.classList.remove('luz'); if (c.textContent.charAt(0) !== '0') c.classList.add('ok-cel'); }); h.listo(it.audioOk); }
      });
    }
    hueco();
  }, { conLola: false });
};

/* ================= CIERRE ================= */
R.cierre = function () {
  var tot = estado.aciertos + estado.errores, pct = tot ? Math.round(estado.aciertos / tot * 100) : 0;
  var inds = Object.keys(META.indicadores).filter(function (k) { return estado.ind[k]; }).map(function (k) {
    var r = estado.ind[k], t = r.a + r.e, q = t ? Math.round(r.a / t * 100) : 0;
    return '<div class="ind-fila"><span>' + META.indicadores[k] + '</span><b class="' + (q >= 70 ? 'bien' : q >= 50 ? 'medio' : 'repasar') + '">' + q + '%</b></div>';
  }).join('');
  pantalla.innerHTML =
    '<div class="pantalla cierre">' +
      '<img class="cierre-img" src="img/cierre.jpg" alt="">' +
      '<div class="cierre-der"><h2>¡Terminaste!</h2>' +
        '<div class="resultados"><div>✅ Aciertos: <b>' + estado.aciertos + '</b></div><div>❌ Errores: <b>' + estado.errores + '</b></div>' +
        '<div>📊 Total: <b>' + pct + '%</b></div><div>⭐ Puntos: <b>' + estado.puntos + '</b></div></div>' +
        (inds ? '<div class="indicadores"><div class="ind-tit">Para la seño: cómo te fue en cada saber</div>' + inds + '</div>' : '') +
        '<div class="cierre-botones" id="cBot"><button class="btn-sec" id="bRe">🔁 Volver a jugar</button></div>' +
        '<div class="foto-firma chica"><img src="profe_mini.jpg" class="foto-mini" alt="Profe" onclick="QST.lightbox(\'profe.jpg\', true)"><div class="firma"><div>💻 Informática Educativa · Profe Gustavo Aguilar</div><div>✉️ ' + META.mail + '</div></div></div>' +
      '</div>' +
    '</div>';
  if (window.QSTEnvio) $('#cBot').insertBefore(QSTEnvio.boton({ titulo: META.titulo, parte: META.subtitulo, grado: META.area, aciertos: estado.aciertos, errores: estado.errores, puntos: estado.puntos }), $('#bRe'));
  $('#bRe').onclick = function () { estado.aciertos = 0; estado.errores = 0; estado.puntos = 0; estado.evaluado = {}; estado.ind = {}; stats(); irA(0); };
  encolar('cierre');
};

/* ================= Lightbox ================= */
function lightbox(src, frase) {
  var lb = $('#lightbox'), img = $('#lbImg'); img.src = src; img.classList.remove('zoom'); img.style.transformOrigin = 'center'; lb.hidden = false;
  $('#lbFrase').style.display = frase ? 'block' : 'none';
  $('#lbClose').onclick = function () { lb.hidden = true; img.classList.remove('zoom'); };
  img.onclick = function (e) {
    if (img.classList.contains('zoom')) { img.classList.remove('zoom'); img.style.transformOrigin = 'center'; return; }
    var r = img.getBoundingClientRect(); img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + '% ' + ((e.clientY - r.top) / r.height * 100) + '%'; img.classList.add('zoom');
  };
}

/* ================= Navegación ================= */
function irA(i) {
  token++; callar(); senalar(null); pantalla.classList.remove('bloqueado');
  estado.indice = Math.max(0, Math.min(PANT.length - 1, i));
  var p = PANT[estado.indice], f = R[p.tipo];
  if (f) f(p); else pantalla.innerHTML = '<div class="pantalla">Tipo ' + p.tipo + ' no soportado</div>';
  nav();
}
function nav() {
  var n = $('#navRev'); if (!META.revision) { n.innerHTML = ''; return; }
  n.innerHTML = '<button id="nA">◀</button><span>' + (estado.indice + 1) + ' / ' + PANT.length + '</span><button id="nS">▶</button>';
  $('#nA').onclick = function () { irA(estado.indice - 1); }; $('#nS').onclick = function () { irA(estado.indice + 1); };
}

window.QST = { lightbox: lightbox, irA: irA, estado: estado };
stats(); irA(0);
})();
