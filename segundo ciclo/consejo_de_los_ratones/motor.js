/* Motor QueSepanTodos — © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0
   El consejo de los ratones (Lengua 5.° grado). ES5 para tablets viejas. */
(function () {
  "use strict";
  var D = window.DATOS, P = D.pantallas.filter(function (s) { return !(s.soloConVideo && !D.meta.video); });
  var st = { i: 0, aciertos: 0, errores: 0, puntos: 0 };
  var cur = {};
  var stage, btnSig, barra, pie, lblTit, lblPts, lblProg;
  var PAR = ["#ff8787", "#4dabf7", "#69db7c", "#ffd43b", "#da77f2", "#ffa94d", "#38d9a9"];
  var TEST = !!window.__QST_TEST;

  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function vivo(tok) { return tok === cur; }
  function addC(e, c) { e.classList.add(c); }
  function remC(e, c) { e.classList.remove(c); }

  /* ================= AUDIO: cola global ================= */
  var Q = [], sonando = null, gen = 0, auAct = null, AC = null, espera = [], faltan = {};
  function est(a) { return TEST ? 3 : Math.max(1300, a.t.length * 75); }
  function say(a, cb) { if (!a || !a.a) { if (cb) cb(); return; } Q.push({ a: a, cb: cb }); if (!sonando) sig(); }
  function sonido(ok) { Q.push({ b: ok ? 1 : 2 }); if (!sonando) sig(); }
  function idle() { return !sonando && !Q.length; }
  function cuandoTermine(f) { if (idle()) f(); else espera.push(f); }
  /* Si falta el mp3 (versión de prueba), lee el texto con la voz del dispositivo */
  var voz = null;
  function elegirVoz() {
    try {
      var vs = window.speechSynthesis.getVoices(), m = null;
      for (var i = 0; i < vs.length; i++) { if (/^es[-_]AR/i.test(vs[i].lang)) { m = vs[i]; break; } }
      if (!m) for (i = 0; i < vs.length; i++) { if (/^es/i.test(vs[i].lang)) { m = vs[i]; break; } }
      voz = m;
    } catch (e) {}
  }
  function hablar(a, fin) {
    if (TEST || !window.speechSynthesis || !window.SpeechSynthesisUtterance) { setTimeout(fin, est(a)); return; }
    try {
      if (!voz) elegirVoz();
      var u = new SpeechSynthesisUtterance(a.t.replace(/[🖤✨🔊]/g, ""));
      u.lang = "es-AR"; if (voz) u.voice = voz; u.rate = 0.95;
      u.onend = fin; u.onerror = fin;
      window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) { setTimeout(fin, est(a)); }
  }
  function sig() {
    if (!Q.length) {
      sonando = null; auAct = null;
      var c = espera; espera = []; c.forEach(function (f) { f(); });
      actSig(); return;
    }
    var it = Q.shift(), my = ++gen, done = false, au = null, to;
    sonando = it;
    function fin() {
      if (done || my !== gen) return; done = true; clearTimeout(to);
      try { if (au) au.pause(); } catch (e) {}
      var g = gen; if (it.cb) it.cb(); if (g === gen) sig();
    }
    if (it.b) { beep(it.b === 1); to = setTimeout(fin, TEST ? 2 : 380); return; }
    if (TEST) { (window.__SAY = window.__SAY || []).push(it.a.a); to = setTimeout(fin, est(it.a)); return; }
    if (it.a.efecto && !it.a.t && faltan[it.a.ruta]) { to = setTimeout(fin, 10); return; }
    /* un solo reproductor reutilizado: ya quedó habilitado con el primer toque, así las
       narraciones encadenadas (que no vienen de un toque) también suenan en tablets y celulares */
    try { au = reproductor(); au.onended = au.onerror = null; au.src = it.a.ruta || ("audio/" + it.a.a + ".mp3"); } catch (e) { au = null; }
    auAct = au;
    /* si falta el sonido real, se lee el texto de respaldo con la voz del dispositivo */
    function plan() {
      clearTimeout(to);
      if (it.a.efecto) { faltan[it.a.ruta] = 1; if (!it.a.t) { to = setTimeout(fin, 10); return; } }
      to = setTimeout(fin, est(it.a) * 3 + 4000); hablar(it.a, fin);
    }
    if (!au) { plan(); return; }
    to = setTimeout(fin, est(it.a) * 3 + 3000); /* seguro anti-cuelgue */
    au.onended = fin;
    au.onerror = function () { if (my === gen && !done) plan(); };
    var p; try { p = au.play(); } catch (e) { plan(); return; }
    if (p && p.catch) p.catch(function (err) {
      if (err && err.name === "NotAllowedError") { clearTimeout(to); to = setTimeout(fin, est(it.a)); }
    });
  }
  var AU = null;
  function reproductor() { if (!AU) { AU = new Audio(); AU.preload = "auto"; } return AU; }
  /* habilita el reproductor en el primer toque del chico */
  function habilitar() {
    try {
      var r = reproductor();
      if (!sonando && !r.src) { r.muted = true; var p = r.play(); if (p && p.catch) p.catch(function () {}); r.pause(); r.muted = false; }
    } catch (e) {}
    document.removeEventListener("touchend", habilitar, true); document.removeEventListener("click", habilitar, true);
  }
  document.addEventListener("touchend", habilitar, true); document.addEventListener("click", habilitar, true);
  function callar() {
    gen++; Q = []; espera = [];
    try { if (auAct) auAct.pause(); } catch (e) {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    auAct = null; sonando = null;
  }
  var ARRANCO = false;
  function beep(ok) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var t = AC.currentTime, notas = ok ? [660, 880, 1175] : [240, 180];
      notas.forEach(function (f, k) {
        var o = AC.createOscillator(), g = AC.createGain(), t0 = t + k * 0.09;
        o.type = ok ? "sine" : "triangle"; o.frequency.setValueAtTime(f, t0);
        g.gain.setValueAtTime(0.0001, t); g.gain.setValueAtTime(0.2, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.25);
        o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + 0.27);
      });
    } catch (e) {}
  }
  function bloquear() { addC(stage, "bloq"); var tok = cur; cuandoTermine(function () { if (vivo(tok)) remC(stage, "bloq"); }); }
  function actSig() {
    if (!btnSig) return;
    var ok = cur.completa && (cur.ignorarAudio || idle());
    btnSig.disabled = !ok;
    btnSig.classList.toggle("listo", !!ok);
  }
  function completar() { cur.completa = true; actSig(); }
  function acierto(it) { if (!it._eval) { it._eval = true; st.aciertos++; st.puntos += 10; } pts(); }
  function error(it) { if (!it._eval) { it._eval = true; st.errores++; } pts(); }
  function pts() { lblPts.textContent = "⭐ " + st.puntos; }

  /* ================= UTILIDADES UI ================= */
  function imagen(src, emoji, cls) {
    var w = el("div", "imgbox " + (cls || "")), i = new Image();
    i.alt = ""; i.draggable = false;
    i.onerror = function () { w.innerHTML = '<span class="emo">' + (emoji || "🖼️") + "</span>"; };
    i.src = src; w.appendChild(i); return w;
  }
  function firma() {
    var f = el("div", "firma"), ph = el("div", "foto");
    ph.appendChild(imagen(D.meta.fotoMini || D.meta.foto, "👨‍🏫")); ph.onclick = lightbox;
    f.appendChild(ph);
    f.appendChild(el("div", "firmatxt", "<b>" + D.meta.autor + "</b><span>" + D.meta.mail + "</span>"));
    return f;
  }
  function lightbox() {
    var ov = el("div", "lb"), cont = el("div", "lbimg"), img = new Image(), z = false;
    img.src = D.meta.foto; img.onerror = function () { cont.innerHTML = '<span class="emo">👨‍🏫</span>'; };
    img.onclick = function (e) {
      var r = img.getBoundingClientRect();
      if (!z) { img.style.transformOrigin = ((e.clientX - r.left) / r.width * 100) + "% " + ((e.clientY - r.top) / r.height * 100) + "%"; img.style.transform = "scale(2.5)"; }
      else img.style.transform = "";
      z = !z;
    };
    cont.appendChild(img);
    var x = el("button", "lbx", "✕"); x.onclick = function () { document.body.removeChild(ov); };
    ov.appendChild(cont);
    ov.appendChild(el("div", "lbfrase", "Menos prisa, más vida 🧉🫂<small>" + D.meta.autor + "<br>" + D.meta.mail + "</small>"));
    ov.appendChild(x); document.body.appendChild(ov);
  }
  /* Título con 🔊 para volver a escuchar la consigna, y 📖 para volver a leer el texto */
  function titulo(s) {
    var fila = el("div", "titfila"), h = el("h2", "titulo", s.titulo);
    if (s.intro) {
      var parl = el("button", "parlante chico titparl", "🔊");
      parl.setAttribute("aria-label", "Volver a escuchar la consigna");
      parl.onclick = function () {
        if (!idle()) return;
        addC(parl, "suena"); say(s.intro, function () { remC(parl, "suena"); }); bloquear();
      };
      fila.appendChild(parl);
    }
    fila.appendChild(h);
    if (s.leer) {
      var lb = el("button", "btnLibro", '<span class="libro">📖</span><span class="flechaLibro">⬅</span><span class="libtxt">Tocá para leer el texto</span>');
      lb.onclick = abrirTexto;
      fila.appendChild(lb);
    }
    stage.appendChild(fila);
    if (s.consigna) stage.appendChild(el("div", "consigna", s.consigna));
  }
  /* Ventana con el texto completo */
  function abrirTexto() {
    var T = D.texto, ov = el("div", "lb txtov"), caja = el("div", "txtcaja");
    var h = "<h3>" + T.titulo + "</h3>";
    T.lineas.forEach(function (l) { h += "<p>" + l + "</p>"; });
    if (T.autor) h += '<p class="autor">' + T.autor + "</p>";
    caja.innerHTML = h;
    var x = el("button", "lbx", "✕"); x.onclick = function () { document.body.removeChild(ov); };
    ov.appendChild(caja); ov.appendChild(x); document.body.appendChild(ov);
  }
  function imgTop(s, cls) { var i = imagen(s.img, s.emoji, "topimg " + (cls || "")); stage.appendChild(i); return i; }
  function siguienteItem(k, n, tok, mostrar) {
    if (k + 1 < n) setTimeout(function () { if (vivo(tok)) mostrar(k + 1); }, TEST ? 0 : 450); else completar();
  }
  /* Botones de opción de texto: cortas en 2 columnas, largas en una */
  function gridOpciones(opciones) {
    var largo = opciones.some(function (o) { return o.t.length > 12; });
    return el("div", "opciones txt " + (largo ? "c1" : "c2") + " interact");
  }

  /* ================= PANTALLAS ================= */
  var R = {};
  var SQA = {}; /* id → "se" | "quiero" (se borra al volver a jugar) */
  R.portada = function (s) {
    var w = el("div", "portada");
    w.appendChild(el("h1", "", D.meta.titulo));
    w.appendChild(el("h3", "", D.meta.subtitulo));
    w.appendChild(el("div", "badge", D.meta.nivel));
    w.appendChild(imagen(s.img, s.emoji, "pimg"));
    var fila = el("div", "pfila"), b = el("button", "btnGrande", "▶ Comenzar");
    b.onclick = function () { beep(true); ir(1); };
    fila.appendChild(b); fila.appendChild(firma()); w.appendChild(fila);
    w.appendChild(el("div", "lic", D.meta.licencia));
    stage.appendChild(w);
    completar();
    if (ARRANCO) { say(s.audio); return; }
    /* Pantalla "🔊 Tocá para empezar": el primer toque destraba el sonido del celular */
    var arr = el("button", "arranque"); arr.id = "bArranque";
    arr.innerHTML = '<span class="arr-ico">🔊</span><span>Tocá para empezar</span>';
    arr.onclick = function () {
      ARRANCO = true;
      try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.resume) AC.resume(); } catch (e) {}
      if (arr.parentNode) arr.parentNode.removeChild(arr);
      say(s.audio);
    };
    document.body.appendChild(arr);
  };

  /* Video incrustado en la pantalla (botón rojo de YouTube) */
  var ytCargando = false, ytCola = [], vidAjuste = null;

  /* Explorar: tocar cada imagen y escuchar */
  R.explorar = function (s) {
    titulo(s);
    var tok = cur, grid = el("div", "explora interact"), oidos = 0;
    s.items.forEach(function (a) {
      var b = el("button", "tarj");
      b.appendChild(imagen(a.img, a.emoji, "timg foto3"));
      if (a.lab) b.appendChild(el("div", "lab", a.lab));
      b.appendChild(el("span", "tilde", "✔"));
      b.onclick = function () {
        if (!idle()) return;
        addC(b, "suena"); say(a.dice, function () { remC(b, "suena"); }); bloquear();
        if (!a._oido) {
          a._oido = true; oidos++; addC(b, "oido");
          if (oidos === s.items.length) cuandoTermine(function () { if (vivo(tok)) completar(); });
        }
      };
      grid.appendChild(b);
    });
    stage.appendChild(grid);
    say(s.intro); bloquear();
  };

  /* Tablero SQA (Lo que sé / Lo que quiero saber / Lo que aprendí) */
  function tablero(cols) {
    var t = el("div", "sqa"), c = {};
    [["se", "🧠 Lo que sé"], ["quiero", "❓ Lo que quiero saber"], ["aprendi", "💡 Lo que aprendí"]].forEach(function (x) {
      var col = el("div", "sqacol " + x[0]); col.appendChild(el("div", "sqah", x[1]));
      var cuerpo = el("div", "sqab"); col.appendChild(cuerpo); c[x[0]] = cuerpo; t.appendChild(col);
    });
    return { el: t, col: c };
  }
  function ficha(txt, cls) { return el("div", "sqaf " + (cls || ""), txt); }
  R.sqaIni = function (s) {
    titulo(s);
    var tok = cur, items = D.sqa, n = items.length;
    var tb = tablero(), zona = el("div", "sqazona"), preg = el("div", "sqapreg"), btns = el("div", "sqabtns interact");
    var bSe = el("button", "op sqabtn se", "🧠 Ya lo sé"), bQ = el("button", "op sqabtn quiero", "❓ Quiero saberlo");
    btns.appendChild(bSe); btns.appendChild(bQ);
    zona.appendChild(imagen(s.img, s.emoji, "sqaimg")); zona.appendChild(preg); zona.appendChild(btns);
    stage.appendChild(zona); stage.appendChild(tb.el);
    var k = 0;
    function mostrar() {
      var it = items[k];
      preg.innerHTML = it.pregunta.t + ' <span class="cnt">' + (k + 1) + "/" + n + "</span>";
      addC(preg, "titila"); say(it.pregunta); bloquear();
    }
    function elegir(tipo) {
      if (!idle() || k >= n) return;
      var it = items[k]; SQA[it.id] = tipo;
      remC(preg, "titila");
      tb.col[tipo].appendChild(ficha(it.pregunta.t, "nueva"));
      sonido(true); say(tipo === "se" ? s.se : s.quiero); bloquear();
      k++;
      cuandoTermine(function () {
        if (!vivo(tok)) return;
        if (k < n) mostrar();
        else { preg.innerHTML = "¡Listo! ✔"; btns.style.visibility = "hidden"; say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
      });
    }
    bSe.onclick = function () { elegir("se"); };
    bQ.onclick = function () { elegir("quiero"); };
    say(s.intro); mostrar();
  };
  R.sqaFin = function (s) {
    titulo(s);
    var tok = cur, items = D.sqa, hechos = 0;
    var tb = tablero(), lista = el("div", "sqalista interact");
    stage.appendChild(lista); stage.appendChild(tb.el);
    items.forEach(function (it) {
      var tipo = SQA[it.id] || "quiero";
      tb.col[tipo].appendChild(ficha(it.pregunta.t));
      var b = el("button", "sqaq " + tipo, (tipo === "se" ? "🧠 " : "❓ ") + it.pregunta.t);
      b.onclick = function () {
        if (b._hecho || !idle()) return;
        b._hecho = true; addC(b, "hecho"); b.innerHTML = "✅ " + it.respuesta.t;
        tb.col.aprendi.appendChild(ficha(it.respuesta.t, "nueva"));
        sonido(true); say(it.pregunta); say(it.respuesta); bloquear();
        hechos++;
        if (hechos === items.length) { say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
      };
      lista.appendChild(b);
    });
    say(s.intro); bloquear();
  };

  /* Organizador de vocabulario: palabra, imagen, definición, palabra parecida, oración */
  R.vocab = function (s) {
    titulo(s);
    var tok = cur, org = el("div", "vocab"), cajas = {};
    var pal = el("div", "vbox vpal", '<small>Palabra</small><b>' + s.palabra + "</b>");
    var im = el("div", "vbox vimg"); im.appendChild(imagen(s.img, s.emoji, "timg"));
    var def = el("div", "vbox vdef", "<small>¿Qué significa?</small><span></span>");
    var sin = el("div", "vbox vsin", "<small>Palabra parecida</small><span></span>");
    var ora = el("div", "vbox vora", "<small>Oración</small><span></span>");
    cajas = { pal: pal, img: im, def: def, sin: sin, ora: ora };
    [pal, im, def, sin, ora].forEach(function (c) { addC(c, "oculto"); org.appendChild(c); });
    var mano = el("div", "mano", "👆"); org.appendChild(mano);
    stage.appendChild(org);
    var ant = null;
    function paso(k) {
      if (!vivo(tok)) return;
      if (ant) remC(ant, "titila");
      if (k >= s.pasos.length) { mano.style.opacity = 0; completar(); return; }
      var p = s.pasos[k], c = cajas[p.campo];
      if (p.texto) c.querySelector("span").textContent = p.texto;
      remC(c, "oculto"); addC(c, "titila"); ant = c;
      requestAnimationFrame(function () {
        var r = c.getBoundingClientRect(), w = org.getBoundingClientRect();
        mano.style.left = Math.max(0, r.left - w.left + r.width / 2 - 18) + "px";
        mano.style.top = Math.max(0, Math.min(r.top - w.top + r.height / 2, w.height - 44)) + "px"; mano.style.opacity = 1;
      });
      say(p.audio, function () { paso(k + 1); });
    }
    paso(0);
  };

  /* Unir palabra con su imagen (línea de color) */
  R.unir = function (s) {
    titulo(s);
    var tok = cur, wrap = el("div", "unir interact"), izq = el("div", "ucol"), der = el("div", "ucol der");
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "lineas");
    wrap.appendChild(izq); wrap.appendChild(svg); wrap.appendChild(der);
    wrap.style.setProperty("--filas", s.pares.length);
    stage.appendChild(wrap);
    var sel = null, hechos = [], nPar = 0, total = s.pares.length;
    function dibujar() {
      var w = wrap.getBoundingClientRect(), h = "";
      svg.setAttribute("width", w.width); svg.setAttribute("height", w.height);
      hechos.forEach(function (x) {
        var a = x.i.getBoundingClientRect(), b = x.d.getBoundingClientRect();
        var x1 = a.right - w.left, y1 = a.top + a.height / 2 - w.top, x2 = b.left - w.left, y2 = b.top + b.height / 2 - w.top;
        h += '<circle cx="' + x1 + '" cy="' + y1 + '" r="6" fill="' + x.c + '"/><circle cx="' + x2 + '" cy="' + y2 + '" r="6" fill="' + x.c + '"/>' +
          '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + x.c + '" stroke-width="6" stroke-linecap="round" class="traza"/>';
      });
      svg.innerHTML = h;
    }
    cur.redibujar = dibujar;
    shuffle(s.pares).forEach(function (p) {
      var b = el("button", "utar izq palabra", p.txt); b._p = p;
      b.onclick = function () {
        if (b._hecho || !idle()) return;
        if (sel) remC(sel, "sel");
        sel = b; addC(b, "sel"); say(p.nombre);
      };
      izq.appendChild(b);
    });
    shuffle(s.pares).forEach(function (p) {
      var b = el("button", "utar der"); b.appendChild(imagen(p.img, p.emoji, "timg"));
      b.onclick = function () {
        if (b._hecho || !idle()) return;
        if (!sel) { addC(b, "toque"); setTimeout(function () { remC(b, "toque"); }, 500); return; }
        var a = sel, par = a._p;
        if (par.id === p.id) {
          acierto(par); a._hecho = b._hecho = true;
          var c = PAR[nPar++ % PAR.length];
          [a, b].forEach(function (x) { remC(x, "sel"); addC(x, "hecho"); x.style.borderColor = c; x.style.background = c + "33"; });
          hechos.push({ i: a, d: b, c: c }); dibujar(); sel = null;
          sonido(true); say(par.conf); bloquear();
          if (hechos.length === total) cuandoTermine(function () { if (vivo(tok)) completar(); });
        } else {
          error(par);
          [a, b].forEach(function (x) { addC(x, "mal"); });
          setTimeout(function () { remC(a, "mal"); remC(a, "sel"); remC(b, "mal"); }, 900);
          sel = null; sonido(false); say(D.comunes.error); bloquear();
        }
      };
      der.appendChild(b);
    });
    requestAnimationFrame(dibujar);
    say(s.intro); bloquear();
  };

  /* ¿Qué veo? — palabras alrededor de la imagen */
  R.campo = function (s) {
    titulo(s);
    var tok = cur, total = s.palabras.filter(function (p) { return p.ok; }).length, hechos = 0;
    var w = el("div", "campo"), centro = imagen(s.img, s.emoji, "campoimg"), grid = el("div", "campogrid interact");
    w.appendChild(centro); w.appendChild(grid); stage.appendChild(w);
    shuffle(s.palabras).forEach(function (p) {
      var b = el("button", "chip", p.t);
      b.onclick = function () {
        if (b._hecho || !idle()) return;
        if (p.ok) {
          b._hecho = true; acierto(p); addC(b, "ok"); hechos++;
          sonido(true); say(p.dice); bloquear();
          if (hechos === total) { say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
        } else {
          error(p); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); addC(b, "tachada"); }, 900);
          b._hecho = true; sonido(false); say(p.dice); bloquear();
        }
      };
      grid.appendChild(b);
    });
    say(s.intro); bloquear();
  };

  /* Lectura en voz alta renglón por renglón, con pausas para pensar */
  R.lectura = function (s) {
    titulo(s);
    var tok = cur, T = D.texto;
    var w = el("div", "lectura"), arriba = el("div", "lecarriba"), caja = el("div", "leccaja"), pausa = el("div", "pausa");
    w.appendChild(arriba); w.appendChild(caja); stage.appendChild(w);
    var tit = el("div", "lectit", T.titulo);
    var renglones = [];
    function marcar(txt, palabras) {
      var h = txt;
      (palabras || []).forEach(function (p) { h = h.replace(new RegExp("(" + p + ")", "i"), '<mark>$1</mark>'); });
      return h;
    }
    function parte(k) {
      if (!vivo(tok)) return;
      if (k >= s.partes.length) { terminar(); return; }
      var P0 = s.partes[k];
      remC(arriba, "conpausa"); arriba.innerHTML = ""; arriba.appendChild(imagen(P0.img, P0.emoji, "lecimg"));
      caja.innerHTML = ""; renglones = [];
      caja.appendChild(tit); remC(tit, "lee");
      for (var i = P0.desde; i <= P0.hasta; i++) {
        var r = el("div", "renglon", T.lineas[i - 1]); r._i = i; r._a = { a: "lin_" + (i < 10 ? "0" : "") + i, t: T.lineas[i - 1] };
        caja.appendChild(r); renglones.push(r);
      }
      var cola = (k === 0 ? [tit] : []).concat(renglones);
      if (k === 0) { say(s.intro, function () { leer(0); }); bloquear(); return; }
      function leer(j) {
        if (!vivo(tok)) return;
        cola.forEach(function (x) { remC(x, "lee"); });
        if (j >= cola.length) {
          renglones.forEach(function (r) { r.innerHTML = marcar(r.textContent, P0.marca); });
          preguntas(P0, 0, function () { parte(k + 1); });
          return;
        }
        addC(cola[j], "lee");
        say(cola[j] === tit ? s.tituloAudio : cola[j]._a, function () { leer(j + 1); });
      }
      leer(0);
      return;
    }
    function preguntas(P0, q, fin) {
      if (!vivo(tok)) return;
      if (!P0.pausa || q >= P0.pausa.length) { if (pausa.parentNode) pausa.parentNode.removeChild(pausa); fin(); return; }
      var it = P0.pausa[q], botones = [], res = false;
      pausa.innerHTML = '<div class="stop">🛑 ¡Pausa!</div><div class="ppreg">' + it.texto + "</div>";
      var g = gridOpciones(it.opciones); pausa.appendChild(g);
      arriba.innerHTML = ""; arriba.appendChild(pausa); addC(arriba, "conpausa");
      shuffle(it.opciones).forEach(function (o) {
        var b = el("button", "op t", o.t);
        b.onclick = function () {
          if (res || !idle()) return;
          if (responder(b, botones, it, o.ok, tok, function () { preguntas(P0, q + 1, fin); })) res = true;
        };
        botones.push(b); g.appendChild(b);
      });
      say(it.pregunta); bloquear();
    }
    function terminar() {
      /* el texto completo queda en la ventana 📖; acá se puede tocar un renglón para volver a oírlo */
      remC(arriba, "conpausa"); arriba.innerHTML = ""; arriba.appendChild(imagen(s.partes[s.partes.length - 1].img, s.partes[s.partes.length - 1].emoji, "lecimg"));
      caja.innerHTML = ""; caja.appendChild(tit); addC(caja, "completo");
      T.lineas.forEach(function (l, i) {
        var r = el("button", "renglon toca", l), a = { a: "lin_" + (i + 1 < 10 ? "0" : "") + (i + 1), t: l };
        r.onclick = function () { if (!idle()) return; addC(r, "lee"); say(a, function () { remC(r, "lee"); }); };
        caja.appendChild(r);
      });
      say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); });
    }
    parte(0);
  };

  /* Avanzar tras acierto o marcar error (opción única) */
  function responder(b, botones, it, ok, tok, sigF) {
    if (ok) {
      acierto(it); addC(b, "ok");
      botones.forEach(function (o) { if (o !== b) addC(o, "dim"); });
      sonido(true); say(it.conf); addC(stage, "bloq");
      cuandoTermine(function () { if (!vivo(tok)) return; remC(stage, "bloq"); sigF(); });
      return true;
    }
    error(it); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); }, 900);
    sonido(false); say(D.comunes.error); bloquear();
    return false;
  }

  /* Opción múltiple con texto (una pregunta por vez, mismo espacio) */
  R.opcion = function (s) {
    titulo(s);
    var tok = cur, n = s.items.length;
    imgTop(s);
    var cont = el("div", "cont"), fila = el("div", "sonfila"), parl = el("button", "parlante chico interact", "🔊"), preg = el("div", "preg");
    fila.appendChild(parl); fila.appendChild(preg); cont.appendChild(fila); stage.appendChild(cont);
    var it = null, grid = null;
    parl.onclick = function () { if (it && idle()) { say(it.pregunta); bloquear(); } };
    function mostrar(k) {
      it = s.items[k]; var res = false, botones = [];
      preg.innerHTML = it.texto.replace("____", '<span class="hueco">____</span>') + (n > 1 ? ' <span class="cnt">' + (k + 1) + "/" + n + "</span>" : "");
      if (grid) cont.removeChild(grid);
      grid = gridOpciones(it.opciones); cont.appendChild(grid);
      shuffle(it.opciones).forEach(function (o) {
        var b = el("button", "op t", o.t);
        b.onclick = function () {
          if (res) return;
          if (responder(b, botones, it, o.ok, tok, function () { siguienteItem(k, n, tok, mostrar); })) {
            res = true;
            var h = preg.querySelector(".hueco"); if (h) { h.textContent = o.t; addC(h, "lleno"); }
          }
        };
        botones.push(b); grid.appendChild(b);
      });
      if (k === 0) say(s.intro);
      say(it.pregunta); bloquear();
    }
    mostrar(0);
  };

  /* Verdadero o falso: una afirmación por vez */
  R.vf = function (s) {
    titulo(s);
    var tok = cur, n = s.items.length;
    imgTop(s);
    var cont = el("div", "cont"), afi = el("div", "afirma titila"), cnt = el("div", "cnt centro"), g = el("div", "opciones c2 vfbtns interact");
    var bV = el("button", "op t vfv", "✅ Verdadero"), bF = el("button", "op t vff", "❌ Falso");
    g.appendChild(bV); g.appendChild(bF);
    cont.appendChild(cnt); cont.appendChild(afi); cont.appendChild(g); stage.appendChild(cont);
    var k = 0, res = false;
    function mostrar() {
      var it = s.items[k]; res = false;
      [bV, bF].forEach(function (b) { remC(b, "ok"); remC(b, "dim"); });
      cnt.textContent = (k + 1) + " de " + n;
      afi.textContent = it.t.t; remC(afi, "aparece"); void afi.offsetWidth; addC(afi, "aparece");
      afi.onclick = function () { if (idle()) say(it.t); };
      say(it.t); bloquear();
    }
    function elegir(b, valor) {
      if (res) return;
      var it = s.items[k];
      if (responder(b, [bV, bF], it, it.v === valor, tok, function () {
        k++; if (k < n) setTimeout(function () { if (vivo(tok)) mostrar(); }, TEST ? 0 : 400); else completar();
      })) res = true;
    }
    bV.onclick = function () { elegir(bV, true); };
    bF.onclick = function () { elegir(bF, false); };
    say(s.intro); mostrar();
  };

  /* Organizador secuencial: tocar los pasos en orden; van a los hexágonos */
  R.secuencia = function (s) {
    titulo(s);
    var tok = cur, n = s.pasos.length, k = 0;
    var tira = el("div", "hexes"), bandeja = el("div", "secban interact"), huecos = [];
    s.pasos.forEach(function (p, i) {
      var h = el("div", "hex", '<span class="hexn">' + (i + 1) + "</span>");
      if (i < n - 1) h.appendChild(el("span", "hexfl", "➜"));
      huecos.push(h); tira.appendChild(h);
    });
    stage.appendChild(tira); stage.appendChild(bandeja);
    addC(huecos[0], "titila");
    shuffle(s.pasos).forEach(function (p) {
      var b = el("button", "op secop"); b.appendChild(imagen(p.img, p.emoji, "timg")); b.appendChild(el("div", "lab", p.txt));
      b.onclick = function () {
        if (b._hecho || !idle() || k >= n) return;
        var esperado = s.pasos[k];
        if (p.id === esperado.id) {
          acierto(esperado); b._hecho = true; addC(b, "ido");
          var h = huecos[k]; remC(h, "titila"); addC(h, "lleno");
          h.innerHTML = ""; h.appendChild(imagen(p.img, p.emoji, "heximg")); h.appendChild(el("div", "hexlab", p.txt));
          if (k < n - 1) h.appendChild(el("span", "hexfl", "➜"));
          k++; if (k < n) addC(huecos[k], "titila");
          sonido(true); say(p.audio); bloquear();
          if (k === n) { say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
        } else {
          error(esperado); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); }, 900);
          sonido(false); say(D.comunes.error); bloquear();
        }
      };
      bandeja.appendChild(b);
    });
    say(s.intro); bloquear();
  };

  /* Armar oración: tocar las palabras en orden */
  R.ordenar = function (s) {
    titulo(s);
    var tok = cur, n = s.oraciones.length;
    imgTop(s, "chica");
    var cont = el("div", "cont"), cnt = el("div", "cnt centro"), linea = el("div", "ordlinea"), banco = el("div", "ordbanco interact");
    cont.appendChild(cnt); cont.appendChild(linea); cont.appendChild(banco); stage.appendChild(cont);
    function mostrar(k) {
      var O = s.oraciones[k], pal = O.texto.split(" "), pos = 0;
      cnt.textContent = (k + 1) + " de " + n;
      linea.innerHTML = ""; banco.innerHTML = "";
      pal.forEach(function () { linea.appendChild(el("span", "ordhueco", "&nbsp;")); });
      addC(linea.children[0], "titila");
      shuffle(pal.map(function (p, i) { return { p: p, i: i }; })).forEach(function (x) {
        var b = el("button", "chip", x.p);
        b.onclick = function () {
          if (b._hecho || pos >= pal.length) return;
          if (x.p === pal[pos]) {
            b._hecho = true; addC(b, "ido");
            var h = linea.children[pos]; remC(h, "titila"); h.textContent = x.p; addC(h, "lleno");
            pos++; beep(true);
            if (pos < pal.length) addC(linea.children[pos], "titila");
            else {
              if (!O._eval) acierto(O);
              addC(linea, "completa"); say(O.audio); addC(stage, "bloq");
              cuandoTermine(function () { if (!vivo(tok)) return; remC(stage, "bloq"); siguienteItem(k, n, tok, mostrar); });
            }
          } else {
            error(O); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); }, 800);
            sonido(false);
          }
        };
        banco.appendChild(b);
      });
    }
    say(s.intro); bloquear(); mostrar(0);
  };


  /* Momentos de la narración: cada parte se pinta de su color */
  R.momentos = function (s) {
    titulo(s);
    var tok = cur, n = s.partes.length, k = 0;
    var lista = el("div", "momlista"), btns = el("div", "mombtns interact"), filas = [];
    s.partes.forEach(function (p) { var f = el("div", "momfila", p.txt); filas.push(f); lista.appendChild(f); });
    [["inicio", "🟡 Inicio"], ["nudo", "🟠 Nudo"], ["desenlace", "🟢 Desenlace"]].forEach(function (x) {
      var b = el("button", "op t mombtn m-" + x[0], x[1]);
      b.onclick = function () {
        if (k >= n || !idle()) return;
        var p = s.partes[k], f = filas[k];
        if (p.m === x[0]) {
          acierto(p); remC(f, "titila"); addC(f, "m-" + p.m); addC(f, "hecha");
          sonido(true); say(p.audio); bloquear(); k++;
          if (k < n) { addC(filas[k], "titila"); filas[k].scrollIntoView && filas[k].scrollIntoView({ block: "nearest" }); }
          else { say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
        } else {
          error(p); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); }, 900);
          sonido(false); say(D.comunes.errorMom); bloquear();
        }
      };
      btns.appendChild(b);
    });
    stage.appendChild(lista); stage.appendChild(btns);
    addC(filas[0], "titila");
    say(s.intro); bloquear();
  };

  /* Clasificar palabras del texto: sustantivo propio / común / adjetivo / verbo */
  R.clasificar = function (s) {
    titulo(s);
    var tok = cur, pals = s.palabras, n = pals.length, k = 0;
    var cont = el("div", "clacont"), cnt = el("div", "cnt centro"), ora = el("div", "claora titila");
    var g = el("div", "opciones c2 clabtns interact"), cajas = el("div", "clacajas"), col = {}, botones = [];
    s.clases.forEach(function (c) {
      var b = el("button", "op t clabtn cl-" + c.id, "<b>" + c.t + "</b><small>" + c.ayuda + "</small>");
      b.onclick = function () { elegir(b, c.id); };
      botones.push(b); g.appendChild(b);
      var cj = el("div", "clacaja cl-" + c.id, "<small>" + c.t + "</small>"); col[c.id] = el("div", "clalista"); cj.appendChild(col[c.id]); cajas.appendChild(cj);
    });
    cont.appendChild(cnt); cont.appendChild(ora); cont.appendChild(g); cont.appendChild(cajas); stage.appendChild(cont);
    function mostrar() {
      var p = pals[k];
      cnt.textContent = (k + 1) + " de " + n;
      ora.innerHTML = p.o.replace(p.p, '<mark>' + p.p + '</mark>');
      remC(ora, "aparece"); void ora.offsetWidth; addC(ora, "aparece");
      botones.forEach(function (b) { remC(b, "ok"); remC(b, "dim"); });
    }
    function elegir(b, id) {
      if (k >= n || !idle() || cur._espera) return;
      var p = pals[k];
      if (p.c === id) {
        acierto(p); addC(b, "ok"); botones.forEach(function (o) { if (o !== b) addC(o, "dim"); });
        col[id].appendChild(el("span", "clapal", p.p)); beep(true); cur._espera = true;
        setTimeout(function () {
          cur._espera = false; if (!vivo(tok)) return;
          k++;
          if (k < n) mostrar();
          else { ora.innerHTML = "¡Listo! ✔"; remC(ora, "titila"); g.style.visibility = "hidden"; say(s.fin); cuandoTermine(function () { if (vivo(tok)) completar(); }); }
        }, TEST ? 0 : 900);
      } else {
        error(p); addC(b, "mal"); setTimeout(function () { remC(b, "mal"); }, 900);
        sonido(false); say(D.comunes.errorPal); bloquear();
      }
    }
    say(s.intro); bloquear(); mostrar();
  };

  /* Producción escrita: cambiar el final (sin puntaje; se puede mandar a la docente) */
  R.final = function (s) {
    titulo(s);
    var tok = cur, CL = "qst_final_ratones", texto = "";
    try { texto = localStorage.getItem(CL) || ""; } catch (e) {}
    var w = el("div", "finwrap"), izq = el("div", "finizq"), der = el("div", "finder");
    izq.appendChild(imagen(s.img, s.emoji, "finimg"));
    var ideas = el("div", "finideas", "<b>💡 Ideas para empezar:</b>");
    s.ideas.forEach(function (i) { ideas.appendChild(el("div", "", "• " + i)); });
    izq.appendChild(ideas);
    var ta = document.createElement("textarea"); ta.className = "fintxt interact"; ta.id = "finTxt";
    ta.placeholder = "Escribí acá tu nuevo final…"; ta.value = texto;
    var cuenta = el("div", "fincuenta");
    var rev = el("div", "finrev interact", "<b>✅ Antes de terminar, revisá:</b>"), checks = [];
    s.revisar.forEach(function (r) {
      var lab = document.createElement("label"), c = document.createElement("input");
      c.type = "checkbox"; c.onchange = estado; checks.push(c);
      lab.appendChild(c); lab.appendChild(document.createTextNode(" " + r.t)); rev.appendChild(lab);
    });
    var acc = el("div", "finacc interact");
    var bWa = el("a", "op t finwa", "💬 Mandar mi final por WhatsApp"); bWa.target = "_blank"; bWa.rel = "noopener";
    var bCo = el("button", "op t fincopia", "📋 Copiar");
    acc.appendChild(bWa); acc.appendChild(bCo);
    der.appendChild(ta); der.appendChild(cuenta); der.appendChild(rev); der.appendChild(acc);
    w.appendChild(izq); w.appendChild(der); stage.appendChild(w);
    var avisado = false;
    function palabras() { var t = ta.value.replace(/^\s+|\s+$/g, ""); return t ? t.split(/\s+/).length : 0; }
    function estado() {
      var np = palabras(), todo = checks.every(function (c) { return c.checked; });
      try { localStorage.setItem(CL, ta.value); } catch (e) {}
      cuenta.textContent = np + " palabras" + (np < s.minPalabras ? " · escribí al menos " + s.minPalabras : " ✔");
      cuenta.classList.toggle("ok", np >= s.minPalabras);
      var txt = "✍️ " + D.texto.titulo + " — Mi nuevo final\n\n" + ta.value.replace(/^\s+|\s+$/g, "") + "\n\n" + D.meta.area + " · QueSepanTodos.com";
      bWa.href = "https://wa.me/?text=" + encodeURIComponent(txt);
      var listo = np >= s.minPalabras && todo;
      acc.classList.toggle("activo", np >= s.minPalabras);
      if (listo && !cur.completa) { completar(); if (!avisado) { avisado = true; say(s.listo); } }
      if (!listo && cur.completa) { cur.completa = false; actSig(); }
    }
    ta.oninput = estado;
    bCo.onclick = function () {
      try { navigator.clipboard.writeText(ta.value).then(function () { bCo.textContent = "✔ Copiado"; }, function () { ta.select(); }); } catch (e) { ta.select(); }
    };
    estado();
    say(s.intro); bloquear();
  };

  R.cierre = function (s) {
    var w = el("div", "cierre");
    w.appendChild(imagen(s.img, s.emoji, "cimg"));
    w.appendChild(el("h1", "", "¡Terminaste!"));
    var tot = st.aciertos + st.errores, pc = tot ? Math.round(st.aciertos / tot * 100) : 0;
    w.appendChild(el("div", "stats",
      '<div>✅<b>' + st.aciertos + '</b><span>Aciertos</span></div>' +
      '<div>❌<b>' + st.errores + '</b><span>Errores</span></div>' +
      '<div>📊<b>' + pc + '%</b><span>Total</span></div>' +
      '<div>⭐<b>' + st.puntos + '</b><span>Puntos</span></div>'));
    var fila = el("div", "pfila"), b = el("button", "btnGrande", "🔄 Volver a jugar");
    b.onclick = reiniciar; fila.appendChild(b); fila.appendChild(firma()); w.appendChild(fila);
    try { if (window.QSTEnvio) w.appendChild(QSTEnvio.boton({ titulo: D.meta.titulo, grado: D.meta.area, aciertos: st.aciertos, errores: st.errores, puntos: st.puntos })); } catch (e) {}
    stage.appendChild(w); say(s.audio); completar();
  };

  /* ================= NAVEGACIÓN ================= */
  function limpiarEval(o) {
    if (Array.isArray(o)) o.forEach(limpiarEval);
    else if (o && typeof o === "object") { delete o._eval; delete o._oido; delete o._hecho; Object.keys(o).forEach(function (k) { limpiarEval(o[k]); }); }
  }
  function reiniciar() { st.aciertos = st.errores = st.puntos = 0; SQA = {}; limpiarEval(P); ir(0); }
  function ir(i) {
    if (i < 0 || i >= P.length) return;
    callar(); st.i = i; cur = { completa: false };
    var vf = stage.querySelector("iframe"); if (vf) vf.src = "about:blank"; vidAjuste = null;
    stage.className = ""; stage.innerHTML = "";
    var s = P[i], esp = s.tipo === "portada" || s.tipo === "cierre";
    document.body.setAttribute("data-tipo", s.tipo);
    barra.style.display = esp && !D.meta.revision ? "none" : ""; pie.style.display = esp ? "none" : "";
    lblTit.textContent = D.meta.tituloCorto || D.meta.titulo; lblProg.textContent = i + " / " + (P.length - 2);
    btnSig.disabled = true;
    R[s.tipo](s); pts(); actSig();
  }
  function setVH() { document.documentElement.style.setProperty("--vh", window.innerHeight + "px"); }

  var iniciado = false;
  function init() {
    if (iniciado) return; iniciado = true;
    setVH();
    window.addEventListener("resize", function () { setVH(); if (vidAjuste) vidAjuste(); if (cur.redibujar) cur.redibujar(); });
    try { if (window.speechSynthesis) { elegirVoz(); window.speechSynthesis.onvoiceschanged = elegirVoz; } } catch (e) {}
    document.title = D.meta.titulo + " · QueSepanTodos";
    var app = document.getElementById("app");
    barra = el("div", "barra");
    lblTit = el("div", "btit"); lblPts = el("div", "bpts");
    if (D.meta.revision) {
      var ant = el("button", "nav", "◀"), sgt = el("button", "nav", "▶");
      ant.onclick = function () { ir(st.i - 1); }; sgt.onclick = function () { ir(st.i + 1); };
      barra.appendChild(ant); barra.appendChild(lblTit); barra.appendChild(lblPts); barra.appendChild(sgt);
    } else { barra.appendChild(lblTit); barra.appendChild(lblPts); }
    stage = el("div"); stage.id = "escenario";
    pie = el("div", "pie"); lblProg = el("div", "prog");
    btnSig = el("button", "btnSig", "Siguiente ➜"); btnSig.id = "btnSig";
    btnSig.onclick = function () { if (!btnSig.disabled) ir(st.i + 1); };
    pie.appendChild(lblProg); pie.appendChild(btnSig);
    app.appendChild(barra); app.appendChild(stage); app.appendChild(pie);
    ir(0);
  }
  window.QST = { ir: ir, st: st, cur: function () { return cur; }, idle: idle };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
