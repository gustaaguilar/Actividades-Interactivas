/* Sumo y resto — Ruta de recuperación 1.er grado
   QueSepanTodos.com · © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0
   Basado en los Aprendizajes Base de Matemática (Res. 796/2025, DGE Mendoza), 1.er grado: operaciones, repertorio de cálculos y signos. */
window.DATOS = {
 "meta": {
  "titulo": "Sumo y resto",
  "area": "Matemática · 1.er grado",
  "subtitulo": "Ruta de recuperación 1.er grado",
  "color": [
   "#c2410c",
   "#fb923c"
  ],
  "fuente": "Basado en los Aprendizajes Base de Matemática (Res. 796/2025, DGE Mendoza), 1.er grado: operaciones, repertorio de cálculos y signos.",
  "indicadores": {
   "problemas": "Resuelve problemas de unir, agregar y quitar",
   "recta": "Resuelve problemas de avanzar y retroceder",
   "calculos": "Usa el repertorio de cálculos (+1, −1, dobles, 10)",
   "signos": "Reconoce los signos +, − e ="
  },
  "revision": false,
  "mail": "profegustaaguilar@gmail.com",
  "puntosPorAcierto": 10
 },
 "audios": {
  "err_gen": "Todavía no. Mirá bien y probá otra vez.",
  "portada": "¡Hola! Soy Lola otra vez. En la finca juntamos, regalamos y vendemos duraznos todo el día. ¿Me ayudás a sumar y restar?",
  "cierre": "¡Terminaste! Sumaste, restaste y resolviste problemas como una experta. ¡Gracias por ayudarme en la finca!",
  "n_1": "Sumar es juntar. Si tengo cuatro duraznos y junto tres más, tengo siete.",
  "n_2": "Restar es quitar. Si tengo siete duraznos y me como dos, me quedan cinco.",
  "n_3": "En la pista, sumar es avanzar. La rana está en el tres y salta cuatro casilleros: llega al siete.",
  "pr_instr": "Leé el problema, mirá los duraznos y elegí el resultado.",
  "pr_err": "Todavía no. Contá los duraznos con el dedo y probá otra vez.",
  "pr_q1": "Lola juntó cinco duraznos y Tomi juntó cuatro. ¿Cuántos juntaron entre los dos?",
  "pr_ok1": "¡Muy bien! Cinco más cuatro son nueve.",
  "pr_q2": "En la canasta hay ocho duraznos. Lola agrega seis. ¿Cuántos hay ahora?",
  "pr_ok2": "¡Muy bien! Ocho más seis son catorce.",
  "pr_q3": "Tomi tenía doce duraznos y regaló cinco. ¿Cuántos le quedan?",
  "pr_ok3": "¡Muy bien! Doce menos cinco son siete.",
  "pr_q4": "Había quince duraznos. Lola sacó siete para hacer mermelada. ¿Cuántos quedan?",
  "pr_ok4": "¡Muy bien! Quince menos siete son ocho.",
  "re_instr": "La rana salta en la pista. Fijate dónde está, cuántos casilleros salta y para dónde. ¿Dónde queda?",
  "re_err": "Todavía no. Contá los saltos casillero por casillero.",
  "re_q1": "La rana está en el cuatro y salta cinco casilleros para adelante. ¿Dónde queda?",
  "re_ok1": "¡Muy bien! Cuatro más cinco es nueve.",
  "re_q2": "La rana está en el doce y salta cuatro casilleros para atrás. ¿Dónde queda?",
  "re_ok2": "¡Muy bien! Doce menos cuatro es ocho.",
  "re_q3": "La rana está en el siete y salta seis casilleros para adelante. ¿Dónde queda?",
  "re_ok3": "¡Muy bien! Siete más seis es trece.",
  "re_q4": "La rana está en el diez y salta siete casilleros para atrás. ¿Dónde queda?",
  "re_ok4": "¡Muy bien! Diez menos siete es tres.",
  "uno_instr": "Sumar uno es contar el que sigue. Restar uno es contar el de antes. ¿Cuánto es?",
  "uno_ok1": "¡Muy bien! Después del veintinueve viene el treinta.",
  "uno_ok2": "¡Muy bien! Antes del cuarenta está el treinta y nueve.",
  "uno_ok3": "¡Muy bien! Cincuenta y siete más uno es cincuenta y ocho.",
  "uno_ok4": "¡Muy bien! Setenta menos uno es sesenta y nueve.",
  "do_instr": "Los dobles: sumamos dos veces el mismo número. ¿Cuánto es?",
  "do_ok1": "¡Muy bien! Tres más tres es seis.",
  "do_ok2": "¡Muy bien! Cinco más cinco es diez.",
  "do_ok3": "¡Muy bien! Cuatro más cuatro es ocho.",
  "do_ok4": "¡Muy bien! Seis más seis es doce.",
  "di_instr": "Cada bandeja tiene lugar para diez duraznos. ¿Cuántos faltan para llenarla?",
  "di_ok1": "¡Muy bien! Siete más tres es diez.",
  "di_ok2": "¡Muy bien! Cuatro más seis es diez.",
  "di_ok3": "¡Muy bien! Nueve más uno es diez.",
  "di_ok4": "¡Muy bien! Cinco más cinco es diez.",
  "mdz_instr": "Sumar diez es agregar una bandeja llena. Restar diez es sacar una. ¿Cuánto es?",
  "mdz_ok1": "¡Muy bien! Veintitrés más diez es treinta y tres.",
  "mdz_ok2": "¡Muy bien! Cuarenta y cinco más diez es cincuenta y cinco.",
  "mdz_ok3": "¡Muy bien! Sesenta y ocho menos diez es cincuenta y ocho.",
  "mdz_ok4": "¡Muy bien! Noventa menos diez es ochenta.",
  "cien_instr": "Con cajones de diez: ¿cuántos faltan para llegar a cien?",
  "cien_ok1": "¡Muy bien! Treinta más setenta es cien.",
  "cien_ok2": "¡Muy bien! Cincuenta más cincuenta es cien.",
  "cien_ok3": "¡Muy bien! Sesenta más cuarenta es cien.",
  "cien_ok4": "¡Muy bien! Veinte más ochenta es cien.",
  "si_instr": "Elegí el signo que falta: más, menos o igual.",
  "si_err": "Ese signo no va. Pensá: ¿se junta, se quita o es el resultado?",
  "si_ok1": "¡Muy bien! Cinco más tres es igual a ocho.",
  "si_ok2": "¡Muy bien! Nueve menos cuatro es igual a cinco.",
  "si_ok3": "¡Muy bien! Seis más dos es igual a ocho.",
  "si_ok4": "¡Muy bien! Diez menos cinco es igual a cinco.",
  "si_ok5": "¡Muy bien! Siete más siete es igual a catorce.",
  "pf_instr": "Últimos problemas. Leé con atención, pensá si hay que sumar o restar, y elegí el resultado.",
  "pf_q1": "Lola tiene veinte duraznos. Le regalan diez más. ¿Cuántos tiene ahora?",
  "pf_ok1": "¡Muy bien! Veinte más diez es treinta.",
  "pf_q2": "En el camión hay dieciocho cajones. Bajan ocho. ¿Cuántos quedan?",
  "pf_ok2": "¡Muy bien! Dieciocho menos ocho es diez.",
  "pf_q3": "Tomi tiene seis duraznos y Lola tiene seis y seis más. ¿Cuántos tiene Lola?",
  "pf_ok3": "¡Muy bien! Seis más seis es doce."
 },
 "pantallas": [
  {
   "tipo": "portada"
  },
  {
   "tipo": "narrar",
   "titulo": "Sumar y restar",
   "pasos": [
    {
     "audio": "n_1",
     "texto": "4 + 3 = 7 · sumar es juntar o agregar",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     }
    },
    {
     "audio": "n_2",
     "texto": "7 − 2 = 5 · restar es quitar",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     }
    },
    {
     "audio": "n_3",
     "texto": "3 + 4 = 7 · sumar es avanzar",
     "visual": {
      "tipo": "recta",
      "desde": 0,
      "hasta": 12,
      "inicio": 3,
      "salto": 4,
      "bicho": "img/rana.png"
     }
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "problemas",
   "audioInstr": "pr_instr",
   "items": [
    {
     "pregunta": "Lola juntó 5 duraznos y Tomi juntó 4. ¿Cuántos juntaron entre los dos?",
     "audioQ": "pr_q1",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     },
     "opciones": [
      "9",
      "1",
      "10",
      "8"
     ],
     "correcta": "9",
     "audioOk": "pr_ok1",
     "audioErr": "pr_err"
    },
    {
     "pregunta": "En la canasta hay 8 duraznos. Lola agrega 6. ¿Cuántos hay ahora?",
     "audioQ": "pr_q2",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     },
     "opciones": [
      "14",
      "2",
      "12",
      "15"
     ],
     "correcta": "14",
     "audioOk": "pr_ok2",
     "audioErr": "pr_err"
    },
    {
     "pregunta": "Tomi tenía 12 duraznos y regaló 5. ¿Cuántos le quedan?",
     "audioQ": "pr_q3",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     },
     "opciones": [
      "7",
      "17",
      "6",
      "8"
     ],
     "correcta": "7",
     "audioOk": "pr_ok3",
     "audioErr": "pr_err"
    },
    {
     "pregunta": "Había 15 duraznos. Lola sacó 7 para hacer mermelada. ¿Cuántos quedan?",
     "audioQ": "pr_q4",
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs tachado\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div>"
     },
     "opciones": [
      "8",
      "22",
      "7",
      "9"
     ],
     "correcta": "8",
     "audioOk": "pr_ok4",
     "audioErr": "pr_err"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "recta",
   "audioInstr": "re_instr",
   "items": [
    {
     "pregunta": "La rana está en el 4 y salta 5 casilleros para adelante. ¿Dónde queda?",
     "audioQ": "re_q1",
     "visual": {
      "tipo": "recta",
      "desde": 0,
      "hasta": 15,
      "inicio": 4,
      "bicho": "img/rana.png"
     },
     "final": 9,
     "opciones": [
      "9",
      "10",
      "8",
      "1"
     ],
     "correcta": "9",
     "audioErr": "re_err",
     "audioOk": "re_ok1"
    },
    {
     "pregunta": "La rana está en el 12 y salta 4 casilleros para atrás. ¿Dónde queda?",
     "audioQ": "re_q2",
     "visual": {
      "tipo": "recta",
      "desde": 0,
      "hasta": 15,
      "inicio": 12,
      "bicho": "img/rana.png"
     },
     "final": 8,
     "opciones": [
      "8",
      "16",
      "9",
      "7"
     ],
     "correcta": "8",
     "audioErr": "re_err",
     "audioOk": "re_ok2"
    },
    {
     "pregunta": "La rana está en el 7 y salta 6 casilleros para adelante. ¿Dónde queda?",
     "audioQ": "re_q3",
     "visual": {
      "tipo": "recta",
      "desde": 0,
      "hasta": 15,
      "inicio": 7,
      "bicho": "img/rana.png"
     },
     "final": 13,
     "opciones": [
      "13",
      "12",
      "1",
      "14"
     ],
     "correcta": "13",
     "audioErr": "re_err",
     "audioOk": "re_ok3"
    },
    {
     "pregunta": "La rana está en el 10 y salta 7 casilleros para atrás. ¿Dónde queda?",
     "audioQ": "re_q4",
     "visual": {
      "tipo": "recta",
      "desde": 0,
      "hasta": 15,
      "inicio": 10,
      "bicho": "img/rana.png"
     },
     "final": 3,
     "opciones": [
      "3",
      "17",
      "4",
      "2"
     ],
     "correcta": "3",
     "audioErr": "re_err",
     "audioOk": "re_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "calculos",
   "audioInstr": "uno_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">29 + 1 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "30",
      "28",
      "39",
      "20"
     ],
     "correcta": "30",
     "revelar": {
      "sel": "#hN",
      "html": "30"
     },
     "audioOk": "uno_ok1"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">40 − 1 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "39",
      "41",
      "30",
      "49"
     ],
     "correcta": "39",
     "revelar": {
      "sel": "#hN",
      "html": "39"
     },
     "audioOk": "uno_ok2"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">57 + 1 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "58",
      "56",
      "67",
      "59"
     ],
     "correcta": "58",
     "revelar": {
      "sel": "#hN",
      "html": "58"
     },
     "audioOk": "uno_ok3"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">70 − 1 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "69",
      "71",
      "60",
      "68"
     ],
     "correcta": "69",
     "revelar": {
      "sel": "#hN",
      "html": "69"
     },
     "audioOk": "uno_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "calculos",
   "audioInstr": "do_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"cuenta-grande\">3 + 3 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "3",
      "5",
      "6",
      "7"
     ],
     "correcta": "6",
     "revelar": {
      "sel": "#hN",
      "html": "6"
     },
     "audioOk": "do_ok1"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"cuenta-grande\">5 + 5 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "5",
      "9",
      "10",
      "11"
     ],
     "correcta": "10",
     "revelar": {
      "sel": "#hN",
      "html": "10"
     },
     "audioOk": "do_ok2"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"cuenta-grande\">4 + 4 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "4",
      "7",
      "8",
      "9"
     ],
     "correcta": "8",
     "revelar": {
      "sel": "#hN",
      "html": "8"
     },
     "audioOk": "do_ok3"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"grupos\"><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><span class=\"signo\">+</span><div class=\"grupo\"><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"dzs\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"cuenta-grande\">6 + 6 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "6",
      "11",
      "12",
      "13"
     ],
     "correcta": "12",
     "revelar": {
      "sel": "#hN",
      "html": "12"
     },
     "audioOk": "do_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "calculos",
   "audioInstr": "di_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span></div><div class=\"cuenta-grande\">7 + <span class=\"hueco-num\" id=\"hN\">?</span> = 10</div>"
     },
     "opciones": [
      "3",
      "4",
      "7",
      "10"
     ],
     "correcta": "3",
     "revelar": {
      "sel": "#hN",
      "html": "3"
     },
     "audioOk": "di_ok1"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span></div><div class=\"cuenta-grande\">4 + <span class=\"hueco-num\" id=\"hN\">?</span> = 10</div>"
     },
     "opciones": [
      "4",
      "6",
      "7",
      "10"
     ],
     "correcta": "6",
     "revelar": {
      "sel": "#hN",
      "html": "6"
     },
     "audioOk": "di_ok2"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"></span></div><div class=\"cuenta-grande\">9 + <span class=\"hueco-num\" id=\"hN\">?</span> = 10</div>"
     },
     "opciones": [
      "1",
      "2",
      "9",
      "10"
     ],
     "correcta": "1",
     "revelar": {
      "sel": "#hN",
      "html": "1"
     },
     "audioOk": "di_ok3"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span><span class=\"hueco\"></span></div><div class=\"cuenta-grande\">5 + <span class=\"hueco-num\" id=\"hN\">?</span> = 10</div>"
     },
     "opciones": [
      "5",
      "6",
      "10"
     ],
     "correcta": "5",
     "revelar": {
      "sel": "#hN",
      "html": "5"
     },
     "audioOk": "di_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "calculos",
   "audioInstr": "mdz_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandejas\"><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"sueltos\"><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"cuenta-grande\">23 + 10 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "33",
      "24",
      "13",
      "43"
     ],
     "correcta": "33",
     "revelar": {
      "sel": "#hN",
      "html": "33"
     },
     "audioOk": "mdz_ok1"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandejas\"><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"sueltos\"><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"cuenta-grande\">45 + 10 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "55",
      "46",
      "35",
      "65"
     ],
     "correcta": "55",
     "revelar": {
      "sel": "#hN",
      "html": "55"
     },
     "audioOk": "mdz_ok2"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandejas\"><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"sueltos\"><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=suelto><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"cuenta-grande\">68 − 10 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "58",
      "67",
      "78",
      "48"
     ],
     "correcta": "58",
     "revelar": {
      "sel": "#hN",
      "html": "58"
     },
     "audioOk": "mdz_ok3"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"bandejas\"><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div><div class=\"bandeja\"><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span><span class=\"hueco\"><img class=\"dz\" src=\"img/durazno.png\" alt=\"\"></span></div></div><div class=\"sueltos\"></div><div class=\"cuenta-grande\">90 − 10 = <span class=\"hueco-num\" id=\"hN\">?</span></div>"
     },
     "opciones": [
      "80",
      "89",
      "70",
      "100"
     ],
     "correcta": "80",
     "revelar": {
      "sel": "#hN",
      "html": "80"
     },
     "audioOk": "mdz_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "calculos",
   "audioInstr": "cien_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cajones-10\"><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span></div><div class=\"cuenta-grande\">30 + <span class=\"hueco-num\" id=\"hN\">?</span> = 100</div>"
     },
     "opciones": [
      "30",
      "60",
      "70",
      "80"
     ],
     "correcta": "70",
     "revelar": {
      "sel": "#hN",
      "html": "70"
     },
     "audioOk": "cien_ok1"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cajones-10\"><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span></div><div class=\"cuenta-grande\">50 + <span class=\"hueco-num\" id=\"hN\">?</span> = 100</div>"
     },
     "opciones": [
      "40",
      "50",
      "60",
      "70"
     ],
     "correcta": "50",
     "revelar": {
      "sel": "#hN",
      "html": "50"
     },
     "audioOk": "cien_ok2"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cajones-10\"><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span></div><div class=\"cuenta-grande\">60 + <span class=\"hueco-num\" id=\"hN\">?</span> = 100</div>"
     },
     "opciones": [
      "30",
      "40",
      "50",
      "60"
     ],
     "correcta": "40",
     "revelar": {
      "sel": "#hN",
      "html": "40"
     },
     "audioOk": "cien_ok3"
    },
    {
     "pregunta": "¿Cuánto es?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cajones-10\"><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span><span class=\"caj10\"><img src=\"img/cajon.png\" alt=\"\"><b>10</b></span></div><div class=\"cuenta-grande\">20 + <span class=\"hueco-num\" id=\"hN\">?</span> = 100</div>"
     },
     "opciones": [
      "20",
      "70",
      "80",
      "90"
     ],
     "correcta": "80",
     "revelar": {
      "sel": "#hN",
      "html": "80"
     },
     "audioOk": "cien_ok4"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "signos",
   "audioInstr": "si_instr",
   "imagen": "img/tomi.png",
   "items": [
    {
     "pregunta": "¿Qué signo falta?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">5 <span class=\"hueco-num\" id=\"hN\">?</span> 3 = 8</div>"
     },
     "opciones": [
      "+",
      "−",
      "="
     ],
     "correcta": "+",
     "revelar": {
      "sel": "#hN",
      "html": "+"
     },
     "audioOk": "si_ok1",
     "audioErr": "si_err"
    },
    {
     "pregunta": "¿Qué signo falta?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">9 <span class=\"hueco-num\" id=\"hN\">?</span> 4 = 5</div>"
     },
     "opciones": [
      "+",
      "−",
      "="
     ],
     "correcta": "−",
     "revelar": {
      "sel": "#hN",
      "html": "−"
     },
     "audioOk": "si_ok2",
     "audioErr": "si_err"
    },
    {
     "pregunta": "¿Qué signo falta?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">6 + 2 <span class=\"hueco-num\" id=\"hN\">?</span> 8</div>"
     },
     "opciones": [
      "+",
      "−",
      "="
     ],
     "correcta": "=",
     "revelar": {
      "sel": "#hN",
      "html": "="
     },
     "audioOk": "si_ok3",
     "audioErr": "si_err"
    },
    {
     "pregunta": "¿Qué signo falta?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">10 <span class=\"hueco-num\" id=\"hN\">?</span> 5 = 5</div>"
     },
     "opciones": [
      "+",
      "−",
      "="
     ],
     "correcta": "−",
     "revelar": {
      "sel": "#hN",
      "html": "−"
     },
     "audioOk": "si_ok4",
     "audioErr": "si_err"
    },
    {
     "pregunta": "¿Qué signo falta?",
     "audioQ": null,
     "visual": {
      "tipo": "html",
      "html": "<div class=\"cuenta-grande\">7 <span class=\"hueco-num\" id=\"hN\">?</span> 7 = 14</div>"
     },
     "opciones": [
      "+",
      "−",
      "="
     ],
     "correcta": "+",
     "revelar": {
      "sel": "#hN",
      "html": "+"
     },
     "audioOk": "si_ok5",
     "audioErr": "si_err"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "problemas",
   "audioInstr": "pf_instr",
   "imagen": "img/lola.png",
   "items": [
    {
     "pregunta": "Lola tiene 20 duraznos. Le regalan 10 más. ¿Cuántos tiene ahora?",
     "audioQ": "pf_q1",
     "visual": {
      "tipo": "img",
      "src": "img/lola.png",
      "chica": true
     },
     "opciones": [
      "30",
      "10",
      "21",
      "40"
     ],
     "correcta": "30",
     "audioOk": "pf_ok1",
     "audioErr": "pr_err"
    },
    {
     "pregunta": "En el camión hay 18 cajones. Bajan 8. ¿Cuántos quedan?",
     "audioQ": "pf_q2",
     "visual": {
      "tipo": "img",
      "src": "img/cajon.png",
      "chica": true
     },
     "opciones": [
      "10",
      "26",
      "11",
      "9"
     ],
     "correcta": "10",
     "audioOk": "pf_ok2",
     "audioErr": "pr_err"
    },
    {
     "pregunta": "Tomi tiene 6 duraznos y Lola tiene el doble: 6 y 6 más. ¿Cuántos tiene Lola?",
     "audioQ": "pf_q3",
     "visual": {
      "tipo": "img",
      "src": "img/tomi.png",
      "chica": true
     },
     "opciones": [
      "12",
      "6",
      "11",
      "18"
     ],
     "correcta": "12",
     "audioOk": "pf_ok3",
     "audioErr": "pr_err"
    }
   ]
  },
  {
   "tipo": "cierre"
  }
 ]
};
