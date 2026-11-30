/* =====================================================================
   MOTOR — Los números hasta el 100 (Ruta de recuperación 1.er grado)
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
function durazno() { return '<img class="dz" src="img/durazno.png" alt="">'; }
function bandeja(n) { var h = ''; for (var i = 0; i < 10; i++) h += '<span class="hueco">' + (i < n ? durazno() : '') + '</span>'; return '<div class="bandeja">' + h + '</div>'; }
function escenaBandejas(b, s) {
  var h = '<div class="bandejas">'; for (var i = 0; i < b; i++) h += bandeja(10); h += '</div>';
  h += '<div class="sueltos">'; for (var j = 0; j < s; j++) h += '<span class="suelto">' + durazno() + '</span>'; h += '</div>';
  return '<div class="escena-b">' + h + '</div>';
}
function cuadroHTML(ocultos) {
  var h = '<div class="cuadro">';
  for (var n = 0; n < 100; n++) h += '<div class="cel" data-n="' + n + '">' + (ocultos && ocultos[n] ? '' : n) + '</div>';
  h += '<div class="cel cien" data-n="100">' + (ocultos && ocultos[100] ? '' : 100) + '</div></div>';
  return h;
}

/* ---------------- Esqueleto de pantalla con ítems ---------------- */
function esqueleto(p, conLola) {
  pantalla.innerHTML =
    '<div class="pantalla act">' +
      '<div class="duo">' +
        '<div class="visual" id="vis"></div>' +
        '<div class="panel">' +
          '<div class="cons-fila">' + (conLola ? '<img class="lola" src="' + (p.imagen || 'img/lola.png') + '" alt="">' : '') +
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

/* ================= NARRACIÓN: CUADRO ================= */
R.narCuadro = function (p) {
  var miTok = ++token;
  pantalla.innerHTML = '<div class="pantalla nar"><h2 class="nar-tit">' + p.titulo + '</h2><div class="nar-vis">' + cuadroHTML() + '</div>' +
    '<div class="nar-texto" id="nTxt"></div><button class="btn-siguiente" id="bSig" disabled>Continuar ▶</button></div>';
  var cuadro = $('.cuadro');
  function limpiar() { $$('.cel', cuadro).forEach(function (c) { c.classList.remove('luz', 'paso'); }); senalar(null); }
  function paso(i) {
    if (miTok !== token) return;
    var s = p.pasos[i], a = s.accion; limpiar();
    var t = $('#nTxt'); t.textContent = s.texto; t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra');
    if (a.fila != null) { $$('.cel', cuadro).forEach(function (c) { var n = +c.getAttribute('data-n'); if (n < 100 && Math.floor(n / 10) === a.fila) c.classList.add('luz'); }); senalar($('.cel[data-n="' + (a.fila * 10) + '"]', cuadro)); }
    if (a.col != null) { $$('.cel', cuadro).forEach(function (c) { var n = +c.getAttribute('data-n'); if (n < 100 && n % 10 === a.col) c.classList.add('luz'); }); senalar($('.cel[data-n="' + a.col + '"]', cuadro)); }
    if (a.camino) { a.camino.forEach(function (n, k) { setTimeout(function () { if (miTok !== token) return; var c = $('.cel[data-n="' + n + '"]', cuadro); c.classList.add('paso'); senalar(c); sfxPop(); }, 1200 + k * 1600); }); }
    if (a.todo) { cuadro.classList.add('aparece'); }
    encolar(s.audio, function () { if (i < p.pasos.length - 1) setTimeout(function () { paso(i + 1); }, 350); else if (miTok === token) { $('#bSig').disabled = false; } });
  }
  $('#bSig').onclick = function () { senalar(null); irA(estado.indice + 1); };
  setTimeout(function () { paso(0); }, 250);
};

/* ================= NARRACIÓN: BANDEJAS ================= */
R.narBandejas = function (p) {
  var miTok = ++token;
  pantalla.innerHTML = '<div class="pantalla nar"><h2 class="nar-tit">' + p.titulo + '</h2><div class="nar-vis" id="nVis"></div>' +
    '<div class="nar-texto" id="nTxt"></div><button class="btn-siguiente" id="bSig" disabled>Continuar ▶</button></div>';
  function paso(i) {
    if (miTok !== token) return;
    var s = p.pasos[i]; $('#nVis').innerHTML = escenaBandejas(s.b, s.s);
    var t = $('#nTxt'); t.textContent = s.texto; t.classList.remove('entra'); void t.offsetWidth; t.classList.add('entra');
    var bs = $$('.bandeja'), ss = $$('.suelto');
    senalar(ss.length ? ss[ss.length - 1] : bs[bs.length - 1]);
    encolar(s.audio, function () { if (i < p.pasos.length - 1) setTimeout(function () { paso(i + 1); }, 350); else if (miTok === token) { senalar(null); $('#bSig').disabled = false; } });
  }
  $('#bSig').onclick = function () { senalar(null); irA(estado.indice + 1); };
  setTimeout(function () { paso(0); }, 250);
};

/* ================= CUADRO CON HUECO ================= */
R.cuadroHueco = function (p) {
  porItems(p, function (it, h) {
    var ocultos = {}; ocultos[it.n] = true;
    $('#vis').innerHTML = cuadroHTML(ocultos); $('#cons').textContent = p.consigna;
    var celda = $('.cel[data-n="' + it.n + '"]');
    h.alListo = function () { senalar(celda); };
    senalar(celda);
    botones($('#ops'), it.opciones, it.n, h, p.ind, function () {
      celda.textContent = it.n; celda.classList.add('ok-cel'); h.listo(it.audioOk);
    });
  }, { conLola: false });
};

/* ================= CIFRA QUE NO CAMBIA ================= */
R.cuadroCifra = function (p) {
  porItems(p, function (it, h) {
    $('#vis').innerHTML = cuadroHTML(); $('#cons').textContent = it.pregunta;
    var luz = $$('.cel').filter(function (c) { var n = +c.getAttribute('data-n'); return n < 100 && (it.fila != null ? Math.floor(n / 10) === it.fila : n % 10 === it.col); });
    luz.forEach(function (c) { c.classList.add('luz'); });
    var primera = luz[0]; senalar(primera); h.alListo = function () { senalar(primera); };
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () {
      luz.forEach(function (c) { var n = String(c.getAttribute('data-n')); if (n.length < 2) n = '0' + n; var pos = it.fila != null ? 0 : 1;
        c.innerHTML = (pos === 0 ? '<b class="cifra">' + n[0] + '</b>' + n[1] : n[0] + '<b class="cifra">' + n[1] + '</b>').replace(/^<b class="cifra">0<\/b>/, '<b class="cifra cero">0</b>'); });
      h.listo(it.audioOk);
    });
  }, { conLola: false });
};

/* ================= ELEGIR (leer el número) ================= */
R.elegir = function (p) {
  porItems(p, function (it, h) {
    $('#vis').innerHTML = '<img class="escena" src="' + (p.escena || 'img/portada.jpg') + '" alt="">';
    $('#cons').textContent = it.pregunta; $('#vis').classList.add('chico');
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () { h.listo(it.audioOk); });
  });
};

/* ================= ESCRIBIR (dictado con teclado numérico) ================= */
R.escribir = function (p) {
  porItems(p, function (it, h) {
    var largo = String(it.n).length, dig = [];
    $('#vis').innerHTML = '<div class="dictado"><div class="cajas" id="cajas">' + new Array(largo + 1).join('<span class="caja"></span>') + '</div></div>';
    $('#cons').textContent = it.pregunta;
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
      var ok = dig.join('') === String(it.n); evaluar(h.clave, ok, p.ind);
      if (ok) { hecho = true; sfxOk(); $$('.caja').forEach(function (c) { c.classList.add('ok'); c.classList.remove('activa'); }); $$('.tecla').forEach(function (b) { b.disabled = true; }); h.listo(it.audioOk); }
      else { sfxErr(); var cj = $('#cajas'); cj.classList.add('sacude'); encolar(it.audioErr, function () { cj.classList.remove('sacude'); dig = []; pintarCajas(); }); }
    };
    pintarCajas();
  });
};

/* ================= CONTAR BANDEJAS ================= */
R.contar = function (p) {
  porItems(p, function (it, h) {
    var b = Math.floor(it.n / 10), s = it.n % 10;
    $('#vis').innerHTML = escenaBandejas(b, s); $('#cons').textContent = it.pregunta;
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () {
      /* la manito cuenta de diez en diez y después los sueltos */
      var piezas = $$('.bandeja').concat($$('.suelto')), k = 0, cuenta = 0;
      h.listo(it.audioOk, function (fin) {
        (function prox() {
          if (!h.vivo()) return;
          if (k >= piezas.length) { senalar(null); fin(); return; }
          var x = piezas[k]; cuenta += x.classList.contains('bandeja') ? 10 : 1;
          var et = el('span', 'etiqueta', String(cuenta)); x.appendChild(et); senalar(x); k++;
          setTimeout(prox, x.classList.contains('bandeja') ? 650 : 420);
        })();
      });
    });
  });
};

/* ================= ARMAR EL NÚMERO ================= */
R.armar = function (p) {
  porItems(p, function (it, h) {
    var b = 0, s = 0, hecho = false;
    $('#cons').textContent = it.pregunta;
    function pintar() { $('#vis').innerHTML = (b + s === 0 ? '<div class="vacio">Tocá los botones para poner duraznos</div>' : '') + escenaBandejas(b, s); }
    var ops = $('#ops'); ops.className = 'opciones armar-ops';
    ops.innerHTML = '<button class="opcion mas" id="aB">➕ bandeja (10)</button><button class="opcion mas" id="aS">➕ durazno (1)</button>' +
      '<button class="opcion menos" id="aQ">↩ quitar</button><button class="opcion verif" id="aV">✓ Verificar</button>';
    var ultimo = [];
    $('#aB').onclick = function () { if (hecho || b >= 10) return; b++; ultimo.push('b'); sfxPop(); pintar(); };
    $('#aS').onclick = function () { if (hecho || s >= 9) { if (s >= 9 && !hecho) encolar('ar_diez'); return; } s++; ultimo.push('s'); sfxPop(); pintar(); };
    $('#aQ').onclick = function () { if (hecho || !ultimo.length) return; var u = ultimo.pop(); if (u === 'b') b--; else s--; pintar(); };
    $('#aV').onclick = function () {
      if (hecho) return; var ok = b * 10 + s === it.n; evaluar(h.clave, ok, p.ind);
      if (ok) { hecho = true; sfxOk(); $('#vis').classList.add('ok-borde'); $$('#ops .opcion').forEach(function (x) { if (x.id !== 'aV') x.classList.add('apagada'); }); $('#aV').classList.add('ok');
        $('#vis').insertAdjacentHTML('beforeend', '<div class="igual">' + it.n + ' = ' + (b * 10) + (s ? ' + ' + s : '') + '</div>'); h.listo(it.audioOk); }
      else { sfxErr(); $('#vis').classList.add('sacude'); encolar(it.audioErr, function () { $('#vis').classList.remove('sacude'); }); }
    };
    pintar();
  });
};

/* ================= DESCOMPONER ================= */
R.descomponer = function (p) {
  porItems(p, function (it, h) {
    var d = Math.floor(it.n / 10) * 10, u = it.n % 10;
    $('#vis').innerHTML = escenaBandejas(d / 10, u);
    var hueco = '<span class="hueco-num" id="hN">?</span>';
    $('#cons').innerHTML = '<span class="cuenta">' + it.n + ' = ' + (it.falta === 'd' ? hueco : d) + ' + ' + (it.falta === 'u' ? hueco : u) + '</span>';
    $('#hN').classList.add('titila'); /* sin manito: taparía las opciones */
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () { var x = $('#hN'); x.classList.remove('titila'); x.textContent = it.correcta; x.classList.add('ok-cel'); h.listo(it.audioOk); });
  });
};

/* ================= ANTERIOR Y SIGUIENTE ================= */
R.vecinos = function (p) {
  porItems(p, function (it, h) {
    var a = it.pos === 'sig' ? [it.n - 1, it.n, '?'] : ['?', it.n, it.n + 1];
    $('#vis').innerHTML = '<div class="cajones">' + a.map(function (x) { return '<div class="cajon' + (x === '?' ? ' hueco' : '') + '">' + (x === '?' ? '' : x) + '</div>'; }).join('') + '</div>';
    $('#cons').textContent = it.pregunta;
    var hu = $('.cajon.hueco'); senalar(hu); h.alListo = function () { senalar(hu); };
    botones($('#ops'), it.opciones, it.correcta, h, p.ind, function () { hu.textContent = it.correcta; hu.classList.add('ok-cel'); h.listo(it.audioOk); });
  });
};

/* ================= SERIES ================= */
R.serie = function (p) {
  porItems(p, function (it, h) {
    $('#vis').innerHTML = '<div class="carteles">' + it.serie.map(function (n, i) { return '<div class="cartel' + (it.huecos.indexOf(i) >= 0 ? ' hueco' : '') + '" data-i="' + i + '">' + (it.huecos.indexOf(i) >= 0 ? '' : n) + '</div>'; }).join('') + '</div>';
    $('#cons').textContent = it.pregunta;
    var k = 0;
    function hueco() {
      var i = it.huecos[k], c = $('.cartel[data-i="' + i + '"]'); senalar(c); h.alListo = function () { senalar(c); };
      var sub = { clave: h.clave + '_' + k, item: it };
      botones($('#ops'), it.opciones[k], it.serie[i], sub, p.ind, function () {
        c.textContent = it.serie[i]; c.classList.add('ok-cel'); k++;
        if (k < it.huecos.length) setTimeout(function () { if (h.vivo()) hueco(); }, 550);
        else h.listo(it.audioOk);
      });
    }
    hueco();
  }, { sinMezclar: true });
};

/* ================= COMPARAR ================= */
R.comparar = function (p) {
  porItems(p, function (it, h) {
    var lados = mezclar([it.a, it.b]);
    $('#vis').innerHTML = '<div class="puestos">' + lados.map(function (n) { return '<button class="puesto" data-v="' + n + '"><img src="img/cajon.png" alt=""><span class="cartelito">' + n + '</span></button>'; }).join('') + '</div>';
    $('#cons').textContent = it.pregunta; $('#ops').innerHTML = '';
    var hecho = false;
    $$('.puesto').forEach(function (b) {
      b.onclick = function () {
        if (hecho || b.classList.contains('err')) return;
        var ok = b.getAttribute('data-v') === it.correcta; evaluar(h.clave, ok, p.ind);
        if (ok) { hecho = true; sfxOk(); b.classList.add('ok'); $$('.puesto').forEach(function (x) { if (x !== b) x.classList.add('apagada'); }); h.listo(it.audioOk); }
        else { sfxErr(); b.classList.add('err'); encolar(it.audioErr); }
      };
    });
  });
};

/* ================= ORDENAR EN EL CAMIÓN ================= */
R.ordenarNum = function (p) {
  porItems(p, function (it, h) {
    var orden = it.numeros.slice().sort(function (a, b) { return a - b; }), pos = 0;
    $('#vis').innerHTML = '<div class="camion-box"><img class="camion" src="' + p.escena + '" alt=""><div class="carga">' +
      orden.map(function (_, i) { return '<div class="lugar" data-i="' + i + '"></div>'; }).join('') + '</div><div class="flecha-orden">más chico ➜ más grande</div></div>';
    $('#cons').textContent = p.consigna;
    var ops = $('#ops'); ops.className = 'opciones cortas';
    ops.innerHTML = mezclar(it.numeros).map(function (n) { return '<button class="opcion caja-num" data-v="' + n + '">' + n + '</button>'; }).join('');
    senalar($('.lugar[data-i="0"]'));
    $$('.caja-num').forEach(function (b) {
      b.onclick = function () {
        if (b.disabled || pos >= orden.length) return;
        var ok = +b.getAttribute('data-v') === orden[pos]; evaluar(h.clave + '_' + pos, ok, p.ind);
        if (ok) {
          sfxBip(); b.disabled = true; b.classList.add('usada');
          var l = $('.lugar[data-i="' + pos + '"]'); l.textContent = orden[pos]; l.classList.add('lleno'); pos++;
          if (pos < orden.length) senalar($('.lugar[data-i="' + pos + '"]')); else { sfxOk(); h.listo(it.audioOk); }
        } else { sfxErr(); b.classList.add('err'); setTimeout(function () { b.classList.remove('err'); }, 450); encolar('or_err'); }
      };
    });
  }, { sinMezclar: true });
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
