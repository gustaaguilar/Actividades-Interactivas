/* Los números hasta el 100 — Ruta de recuperación 1.er grado
   QueSepanTodos.com · © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0
   Basado en los Aprendizajes Base de Matemática (Res. 796/2025, DGE Mendoza), 1.er grado. */
window.DATOS = {
 "meta": {
  "titulo": "Los números hasta el 100",
  "area": "Matemática · 1.er grado",
  "subtitulo": "Ruta de recuperación 1.er grado",
  "mail": "profegustaaguilar@gmail.com",
  "puntosPorAcierto": 10,
  "revision": false,
  "indicadores": {
   "lee": "Lee números hasta el 100",
   "escribe": "Escribe números hasta el 100",
   "ordena": "Ordena números hasta el 100",
   "descompone": "Arma y desarma números en dieces y unos",
   "cuadro": "Cifras que cambian y que no cambian en el cuadro"
  }
 },
 "audios": {
  "err_gen": "Todavía no. Mirá bien y probá otra vez.",
  "portada": "¡Hola! Soy Lola. En la finca de mi familia, en Mendoza, cosechamos duraznos y los ponemos en bandejas de diez. ¿Me ayudás? Vamos a jugar con los números hasta el cien.",
  "cierre": "¡Terminaste! Leíste, escribiste, armaste y ordenaste números hasta el cien. ¡Gracias por ayudarme en la finca!",
  "n1_1": "Este es el cuadro de los números del cero al cien. Cada fila tiene diez números.",
  "n1_2": "Mirá esta fila: veinte, veintiuno, veintidós, veintitrés... Todos empiezan con dos.",
  "n1_3": "Y en esta columna, todos terminan con cinco: cinco, quince, veinticinco, treinta y cinco.",
  "n1_4": "Si avanzás un casillero hacia la derecha, el número aumenta uno. Si bajás un casillero, aumenta diez.",
  "cu_instr": "En el cuadro se borraron algunos números. Mirá el casillero que titila y elegí el número que va ahí.",
  "cu_q": "¿Qué número va en el casillero que titila?",
  "cu_ok_27": "¡Muy bien! Es el veintisiete: está en la fila del veinte y en la columna del siete.",
  "cu_err": "Todavía no. Mirá con qué empiezan los números de esa fila y con qué terminan los de esa columna.",
  "cu_ok_48": "¡Muy bien! Es el cuarenta y ocho: está en la fila del cuarenta y en la columna del ocho.",
  "cu_ok_53": "¡Muy bien! Es el cincuenta y tres: está en la fila del cincuenta y en la columna del tres.",
  "cu_ok_66": "¡Muy bien! Es el sesenta y seis: está en la fila del sesenta y en la columna del seis.",
  "cu_ok_81": "¡Muy bien! Es el ochenta y uno: está en la fila del ochenta y en la columna del uno.",
  "cu_ok_99": "¡Muy bien! Es el noventa y nueve: está en la fila del noventa y en la columna del nueve.",
  "fi_instr": "Mirá la parte del cuadro que está marcada. Fijate qué cifra se repite en todos los números.",
  "fi_q_f": "¿Con qué cifra empiezan todos los números de esta fila?",
  "fi_ok_4": "¡Muy bien! Cuarenta, cuarenta y uno, cuarenta y dos... todos empiezan con cuatro.",
  "fi_q_c": "¿Con qué cifra terminan todos los números de esta columna?",
  "fi_ok_7": "¡Muy bien! Siete, diecisiete, veintisiete... todos terminan con siete.",
  "fi_ok_8": "¡Excelente! Ochenta, ochenta y uno, ochenta y dos... todos empiezan con ocho.",
  "fi_ok_2": "¡Genial! Dos, doce, veintidós, treinta y dos... todos terminan con dos.",
  "fi_err": "Esa cifra no se repite en todos. Mirá otra vez los números marcados.",
  "le_instr": "Lola va a pedirte un número. Leé el pedido y tocá el número correcto.",
  "le_q_74": "Tocá el número setenta y cuatro.",
  "le_ok_74": "¡Muy bien! Ese es el setenta y cuatro.",
  "le_err": "Ese no es. Leé otra vez el pedido y probá de nuevo.",
  "le_q_35": "Tocá el número treinta y cinco.",
  "le_ok_35": "¡Muy bien! Ese es el treinta y cinco.",
  "le_q_58": "Tocá el número cincuenta y ocho.",
  "le_ok_58": "¡Muy bien! Ese es el cincuenta y ocho.",
  "le_q_90": "Tocá el número noventa.",
  "le_ok_90": "¡Muy bien! Ese es el noventa.",
  "le_q_16": "Tocá el número dieciséis.",
  "le_ok_16": "¡Muy bien! Ese es el dieciséis.",
  "le_q_100": "Tocá el número cien.",
  "le_ok_100": "¡Muy bien! Ese es el cien.",
  "es_instr": "Ahora escribí con las teclas el número que te dicta Lola. Cuando termines, tocá el botón verde de verificar.",
  "es_q_43": "Escribí el número cuarenta y tres.",
  "es_ok_43": "¡Muy bien! Escribiste cuarenta y tres: cuatro dieces y tres unos.",
  "es_err": "Todavía no es ese número. Escuchalo otra vez y escribilo de nuevo.",
  "es_q_29": "Escribí el número veintinueve.",
  "es_ok_29": "¡Muy bien! Escribiste veintinueve: dos dieces y nueve unos.",
  "es_q_60": "Escribí el número sesenta.",
  "es_ok_60": "¡Muy bien! Escribiste sesenta: seis dieces.",
  "es_q_87": "Escribí el número ochenta y siete.",
  "es_ok_87": "¡Muy bien! Escribiste ochenta y siete: ocho dieces y siete unos.",
  "es_q_15": "Escribí el número quince.",
  "es_ok_15": "¡Muy bien! Escribiste quince: un diez y cinco unos.",
  "es_q_100": "Escribí el número cien.",
  "es_ok_100": "¡Muy bien! Escribiste cien.",
  "n2_1": "En cada bandeja entran diez duraznos. Una bandeja llena son diez.",
  "n2_2": "Dos bandejas son veinte. Tres bandejas son treinta.",
  "n2_3": "Si además hay cuatro duraznos sueltos, tenemos treinta y cuatro: tres dieces y cuatro unos.",
  "co_instr": "Contá cuántos duraznos cosechó Lola. Acordate: cada bandeja tiene diez.",
  "co_q": "¿Cuántos duraznos hay?",
  "co_ok_23": "¡Muy bien! Dos bandejas son veinte, y tres sueltos: veintitrés.",
  "co_err": "Todavía no. Contá de diez en diez las bandejas y después sumá los sueltos.",
  "co_ok_41": "¡Muy bien! Cuatro bandejas son cuarenta, y uno suelto: cuarenta y uno.",
  "co_ok_56": "¡Muy bien! Cinco bandejas son cincuenta, y seis sueltos: cincuenta y seis.",
  "co_ok_30": "¡Muy bien! Tres bandejas son treinta.",
  "co_ok_68": "¡Muy bien! Seis bandejas son sesenta, y ocho sueltos: sesenta y ocho.",
  "ar_instr": "Ahora armá vos el pedido. Tocá más bandeja o más durazno hasta tener el número. Si te pasás, tocá quitar. Al final, tocá verificar.",
  "ar_q_35": "Armá el treinta y cinco.",
  "ar_ok_35": "¡Muy bien! Treinta y cinco son tres bandejas y cinco duraznos sueltos.",
  "ar_err": "Todavía no. Contá cuántas bandejas y cuántos sueltos pusiste. Cada bandeja tiene diez.",
  "ar_q_52": "Armá el cincuenta y dos.",
  "ar_ok_52": "¡Muy bien! Cincuenta y dos son cinco bandejas y dos duraznos sueltos.",
  "ar_q_18": "Armá el dieciocho.",
  "ar_ok_18": "¡Muy bien! Dieciocho son una bandeja y ocho duraznos sueltos.",
  "ar_q_70": "Armá el setenta.",
  "ar_ok_70": "¡Muy bien! Setenta son siete bandejas y ningún suelto.",
  "ar_diez": "Con diez duraznos sueltos se llena una bandeja. Usá el botón de bandeja.",
  "de_instr": "Mirá las bandejas y completá la cuenta con el número que falta.",
  "de_q_46": "Cuarenta y seis es igual a cuarenta más, ¿cuánto?",
  "de_ok_46": "¡Muy bien! Cuarenta y seis es cuarenta más seis.",
  "de_err": "Todavía no. Contá las bandejas de diez en diez y después los sueltos.",
  "de_q_63": "Sesenta y tres es igual a ¿cuánto?, más tres.",
  "de_ok_63": "¡Muy bien! Sesenta y tres es sesenta más tres.",
  "de_q_28": "Veintiocho es igual a veinte más, ¿cuánto?",
  "de_ok_28": "¡Muy bien! Veintiocho es veinte más ocho.",
  "de_q_95": "Noventa y cinco es igual a ¿cuánto?, más cinco.",
  "de_ok_95": "¡Muy bien! Noventa y cinco es noventa más cinco.",
  "ve_instr": "Los cajones están numerados en fila. Mirá el cajón que titila y elegí qué número le corresponde.",
  "ve_q_39": "¿Qué número va justo después del treinta y nueve?",
  "ve_ok_39": "¡Muy bien! Después del treinta y nueve viene el cuarenta.",
  "ve_err": "Todavía no. Contá en voz alta desde el número que ves y probá otra vez.",
  "ve_q_50": "¿Qué número va justo antes del cincuenta?",
  "ve_ok_50": "¡Muy bien! Antes del cincuenta está el cuarenta y nueve.",
  "ve_q_69": "¿Qué número va justo después del sesenta y nueve?",
  "ve_ok_69": "¡Muy bien! Después del sesenta y nueve viene el setenta.",
  "ve_q_81": "¿Qué número va justo antes del ochenta y uno?",
  "ve_ok_81": "¡Muy bien! Antes del ochenta y uno está el ochenta.",
  "ve_q_99": "¿Qué número va justo después del noventa y nueve?",
  "ve_ok_99": "¡Muy bien! Después del noventa y nueve viene el cien.",
  "se_instr": "Completá la fila de carteles. Tocá el número que va en el cartel que titila.",
  "se_q1": "Contamos de diez en diez.",
  "se_ok1": "¡Muy bien! Diez, veinte, treinta, cuarenta, cincuenta, sesenta, setenta.",
  "se_q2": "Cada cartel tiene diez más que el anterior.",
  "se_ok2": "¡Excelente! Cuatro, catorce, veinticuatro, treinta y cuatro, cuarenta y cuatro, cincuenta y cuatro, sesenta y cuatro. Siempre termina en cuatro.",
  "se_q3": "Contamos de uno en uno.",
  "se_ok3": "¡Genial! Cincuenta y ocho, cincuenta y nueve, sesenta. Después del cincuenta y nueve empieza la fila del sesenta.",
  "se_err": "Ese no va. Mirá cómo cambian los números de un cartel al otro.",
  "cp_instr": "Dos puestos venden duraznos. Tocá el cartel del puesto que tiene más.",
  "cp_q": "¿Qué puesto tiene más duraznos?",
  "cp_ok_38_83": "¡Muy bien! Ochenta y tres es más que treinta y ocho.",
  "cp_err": "Ese tiene menos. Fijate cuántos dieces tiene cada número.",
  "cp_ok_61_59": "¡Muy bien! Sesenta y uno es más que cincuenta y nueve.",
  "cp_ok_70_17": "¡Muy bien! Setenta es más que diecisiete.",
  "cp_ok_45_54": "¡Muy bien! Cincuenta y cuatro es más que cuarenta y cinco.",
  "cp_ok_99_100": "¡Muy bien! Cien es más que noventa y nueve.",
  "or_instr": "Subí los cajones al camión en orden, del número más chico al más grande. Tocalos uno por uno.",
  "or_ok_12_21_35_53": "Doce, veintiuno, treinta y cinco, cincuenta y tres. ¡Quedaron ordenados de menor a mayor!",
  "or_ok_6_48_60_84": "Seis, cuarenta y ocho, sesenta, ochenta y cuatro. ¡Quedaron ordenados de menor a mayor!",
  "or_ok_9_19_90_99": "Nueve, diecinueve, noventa, noventa y nueve. ¡Quedaron ordenados de menor a mayor!",
  "or_err": "Ese todavía no. Buscá el número más chico de los que quedan."
 },
 "pantallas": [
  {
   "tipo": "portada"
  },
  {
   "tipo": "narCuadro",
   "ind": null,
   "titulo": "El cuadro de los números",
   "pasos": [
    {
     "audio": "n1_1",
     "texto": "Del 0 al 100",
     "accion": {
      "todo": true
     }
    },
    {
     "audio": "n1_2",
     "texto": "20, 21, 22, 23… todos empiezan con 2",
     "accion": {
      "fila": 2
     }
    },
    {
     "audio": "n1_3",
     "texto": "5, 15, 25, 35… todos terminan con 5",
     "accion": {
      "col": 5
     }
    },
    {
     "audio": "n1_4",
     "texto": "34 → 35 (uno más) · 35 → 45 (diez más)",
     "accion": {
      "camino": [
       34,
       35,
       45
      ]
     }
    }
   ]
  },
  {
   "tipo": "cuadroHueco",
   "ind": "cuadro",
   "consigna": "¿Qué número va en el casillero que titila?",
   "audioInstr": "cu_instr",
   "items": [
    {
     "n": 27,
     "opciones": [
      27,
      72,
      26,
      37
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_27",
     "audioErr": "cu_err"
    },
    {
     "n": 48,
     "opciones": [
      48,
      84,
      47,
      58
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_48",
     "audioErr": "cu_err"
    },
    {
     "n": 53,
     "opciones": [
      53,
      35,
      52,
      63
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_53",
     "audioErr": "cu_err"
    },
    {
     "n": 66,
     "opciones": [
      66,
      56,
      65,
      76
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_66",
     "audioErr": "cu_err"
    },
    {
     "n": 81,
     "opciones": [
      81,
      18,
      80,
      91
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_81",
     "audioErr": "cu_err"
    },
    {
     "n": 99,
     "opciones": [
      99,
      90,
      89,
      100
     ],
     "audioQ": "cu_q",
     "audioOk": "cu_ok_99",
     "audioErr": "cu_err"
    }
   ]
  },
  {
   "tipo": "cuadroCifra",
   "ind": "cuadro",
   "audioInstr": "fi_instr",
   "items": [
    {
     "fila": 4,
     "pregunta": "¿Con qué cifra empiezan todos los números de esta fila?",
     "audioQ": "fi_q_f",
     "opciones": [
      "4",
      "0",
      "9",
      "5"
     ],
     "correcta": "4",
     "audioOk": "fi_ok_4",
     "audioErr": "fi_err"
    },
    {
     "col": 7,
     "pregunta": "¿Con qué cifra terminan todos los números de esta columna?",
     "audioQ": "fi_q_c",
     "opciones": [
      "7",
      "1",
      "9",
      "0"
     ],
     "correcta": "7",
     "audioOk": "fi_ok_7",
     "audioErr": "fi_err"
    },
    {
     "fila": 8,
     "pregunta": "¿Con qué cifra empiezan todos los números de esta fila?",
     "audioQ": "fi_q_f",
     "opciones": [
      "8",
      "0",
      "9",
      "1"
     ],
     "correcta": "8",
     "audioOk": "fi_ok_8",
     "audioErr": "fi_err"
    },
    {
     "col": 2,
     "pregunta": "¿Con qué cifra terminan todos los números de esta columna?",
     "audioQ": "fi_q_c",
     "opciones": [
      "2",
      "1",
      "9",
      "5"
     ],
     "correcta": "2",
     "audioOk": "fi_ok_2",
     "audioErr": "fi_err"
    }
   ]
  },
  {
   "tipo": "elegir",
   "ind": "lee",
   "imagen": "img/lola.png",
   "escena": "img/finca.jpg",
   "audioInstr": "le_instr",
   "items": [
    {
     "pregunta": "Tocá el número setenta y cuatro.",
     "audioQ": "le_q_74",
     "opciones": [
      "74",
      "47",
      "70",
      "84"
     ],
     "correcta": "74",
     "audioOk": "le_ok_74",
     "audioErr": "le_err"
    },
    {
     "pregunta": "Tocá el número treinta y cinco.",
     "audioQ": "le_q_35",
     "opciones": [
      "35",
      "53",
      "25",
      "30"
     ],
     "correcta": "35",
     "audioOk": "le_ok_35",
     "audioErr": "le_err"
    },
    {
     "pregunta": "Tocá el número cincuenta y ocho.",
     "audioQ": "le_q_58",
     "opciones": [
      "58",
      "85",
      "48",
      "57"
     ],
     "correcta": "58",
     "audioOk": "le_ok_58",
     "audioErr": "le_err"
    },
    {
     "pregunta": "Tocá el número noventa.",
     "audioQ": "le_q_90",
     "opciones": [
      "90",
      "19",
      "9",
      "80"
     ],
     "correcta": "90",
     "audioOk": "le_ok_90",
     "audioErr": "le_err"
    },
    {
     "pregunta": "Tocá el número dieciséis.",
     "audioQ": "le_q_16",
     "opciones": [
      "16",
      "61",
      "60",
      "26"
     ],
     "correcta": "16",
     "audioOk": "le_ok_16",
     "audioErr": "le_err"
    },
    {
     "pregunta": "Tocá el número cien.",
     "audioQ": "le_q_100",
     "opciones": [
      "100",
      "10",
      "90",
      "99"
     ],
     "correcta": "100",
     "audioOk": "le_ok_100",
     "audioErr": "le_err"
    }
   ]
  },
  {
   "tipo": "escribir",
   "ind": "escribe",
   "imagen": "img/lola.png",
   "audioInstr": "es_instr",
   "items": [
    {
     "n": 43,
     "pregunta": "Escribí el número cuarenta y tres.",
     "audioQ": "es_q_43",
     "audioOk": "es_ok_43",
     "audioErr": "es_err"
    },
    {
     "n": 29,
     "pregunta": "Escribí el número veintinueve.",
     "audioQ": "es_q_29",
     "audioOk": "es_ok_29",
     "audioErr": "es_err"
    },
    {
     "n": 60,
     "pregunta": "Escribí el número sesenta.",
     "audioQ": "es_q_60",
     "audioOk": "es_ok_60",
     "audioErr": "es_err"
    },
    {
     "n": 87,
     "pregunta": "Escribí el número ochenta y siete.",
     "audioQ": "es_q_87",
     "audioOk": "es_ok_87",
     "audioErr": "es_err"
    },
    {
     "n": 15,
     "pregunta": "Escribí el número quince.",
     "audioQ": "es_q_15",
     "audioOk": "es_ok_15",
     "audioErr": "es_err"
    },
    {
     "n": 100,
     "pregunta": "Escribí el número cien.",
     "audioQ": "es_q_100",
     "audioOk": "es_ok_100",
     "audioErr": "es_err"
    }
   ]
  },
  {
   "tipo": "narBandejas",
   "ind": null,
   "titulo": "Dieces y unos",
   "pasos": [
    {
     "audio": "n2_1",
     "texto": "1 bandeja = 10",
     "b": 1,
     "s": 0
    },
    {
     "audio": "n2_2",
     "texto": "3 bandejas = 30",
     "b": 3,
     "s": 0
    },
    {
     "audio": "n2_3",
     "texto": "30 + 4 = 34",
     "b": 3,
     "s": 4
    }
   ]
  },
  {
   "tipo": "contar",
   "ind": "descompone",
   "audioInstr": "co_instr",
   "items": [
    {
     "n": 23,
     "opciones": [
      "23",
      "32",
      "5",
      "22"
     ],
     "correcta": "23",
     "pregunta": "¿Cuántos duraznos hay?",
     "audioQ": "co_q",
     "audioOk": "co_ok_23",
     "audioErr": "co_err"
    },
    {
     "n": 41,
     "opciones": [
      "41",
      "14",
      "5",
      "40"
     ],
     "correcta": "41",
     "pregunta": "¿Cuántos duraznos hay?",
     "audioQ": "co_q",
     "audioOk": "co_ok_41",
     "audioErr": "co_err"
    },
    {
     "n": 56,
     "opciones": [
      "56",
      "65",
      "11",
      "46"
     ],
     "correcta": "56",
     "pregunta": "¿Cuántos duraznos hay?",
     "audioQ": "co_q",
     "audioOk": "co_ok_56",
     "audioErr": "co_err"
    },
    {
     "n": 30,
     "opciones": [
      "30",
      "3",
      "13",
      "40"
     ],
     "correcta": "30",
     "pregunta": "¿Cuántos duraznos hay?",
     "audioQ": "co_q",
     "audioOk": "co_ok_30",
     "audioErr": "co_err"
    },
    {
     "n": 68,
     "opciones": [
      "68",
      "86",
      "14",
      "58"
     ],
     "correcta": "68",
     "pregunta": "¿Cuántos duraznos hay?",
     "audioQ": "co_q",
     "audioOk": "co_ok_68",
     "audioErr": "co_err"
    }
   ]
  },
  {
   "tipo": "armar",
   "ind": "descompone",
   "imagen": "img/lola.png",
   "audioInstr": "ar_instr",
   "items": [
    {
     "n": 35,
     "pregunta": "Armá el 35: treinta y cinco duraznos.",
     "audioQ": "ar_q_35",
     "audioOk": "ar_ok_35",
     "audioErr": "ar_err"
    },
    {
     "n": 52,
     "pregunta": "Armá el 52: cincuenta y dos duraznos.",
     "audioQ": "ar_q_52",
     "audioOk": "ar_ok_52",
     "audioErr": "ar_err"
    },
    {
     "n": 18,
     "pregunta": "Armá el 18: dieciocho duraznos.",
     "audioQ": "ar_q_18",
     "audioOk": "ar_ok_18",
     "audioErr": "ar_err"
    },
    {
     "n": 70,
     "pregunta": "Armá el 70: setenta duraznos.",
     "audioQ": "ar_q_70",
     "audioOk": "ar_ok_70",
     "audioErr": "ar_err"
    }
   ]
  },
  {
   "tipo": "descomponer",
   "ind": "descompone",
   "audioInstr": "de_instr",
   "items": [
    {
     "n": 46,
     "falta": "u",
     "opciones": [
      "6",
      "4",
      "10",
      "60"
     ],
     "correcta": "6",
     "audioQ": "de_q_46",
     "audioOk": "de_ok_46",
     "audioErr": "de_err"
    },
    {
     "n": 63,
     "falta": "d",
     "opciones": [
      "60",
      "6",
      "30",
      "3"
     ],
     "correcta": "60",
     "audioQ": "de_q_63",
     "audioOk": "de_ok_63",
     "audioErr": "de_err"
    },
    {
     "n": 28,
     "falta": "u",
     "opciones": [
      "8",
      "2",
      "10",
      "80"
     ],
     "correcta": "8",
     "audioQ": "de_q_28",
     "audioOk": "de_ok_28",
     "audioErr": "de_err"
    },
    {
     "n": 95,
     "falta": "d",
     "opciones": [
      "90",
      "9",
      "50",
      "5"
     ],
     "correcta": "90",
     "audioQ": "de_q_95",
     "audioOk": "de_ok_95",
     "audioErr": "de_err"
    }
   ]
  },
  {
   "tipo": "vecinos",
   "ind": "ordena",
   "audioInstr": "ve_instr",
   "items": [
    {
     "n": 39,
     "pos": "sig",
     "opciones": [
      "40",
      "30",
      "38",
      "49"
     ],
     "correcta": "40",
     "pregunta": "¿Qué número va justo después del 39?",
     "audioQ": "ve_q_39",
     "audioOk": "ve_ok_39",
     "audioErr": "ve_err"
    },
    {
     "n": 50,
     "pos": "ant",
     "opciones": [
      "49",
      "40",
      "51",
      "59"
     ],
     "correcta": "49",
     "pregunta": "¿Qué número va justo antes del 50?",
     "audioQ": "ve_q_50",
     "audioOk": "ve_ok_50",
     "audioErr": "ve_err"
    },
    {
     "n": 69,
     "pos": "sig",
     "opciones": [
      "70",
      "60",
      "68",
      "79"
     ],
     "correcta": "70",
     "pregunta": "¿Qué número va justo después del 69?",
     "audioQ": "ve_q_69",
     "audioOk": "ve_ok_69",
     "audioErr": "ve_err"
    },
    {
     "n": 81,
     "pos": "ant",
     "opciones": [
      "80",
      "70",
      "82",
      "79"
     ],
     "correcta": "80",
     "pregunta": "¿Qué número va justo antes del 81?",
     "audioQ": "ve_q_81",
     "audioOk": "ve_ok_81",
     "audioErr": "ve_err"
    },
    {
     "n": 99,
     "pos": "sig",
     "opciones": [
      "100",
      "90",
      "98",
      "101"
     ],
     "correcta": "100",
     "pregunta": "¿Qué número va justo después del 99?",
     "audioQ": "ve_q_99",
     "audioOk": "ve_ok_99",
     "audioErr": "ve_err"
    }
   ]
  },
  {
   "tipo": "serie",
   "ind": "ordena",
   "audioInstr": "se_instr",
   "items": [
    {
     "serie": [
      10,
      20,
      30,
      40,
      50,
      60,
      70
     ],
     "huecos": [
      2,
      5
     ],
     "pregunta": "Contamos de diez en diez.",
     "audioQ": "se_q1",
     "audioOk": "se_ok1",
     "opciones": [
      [
       "32",
       "29",
       "30",
       "31"
      ],
      [
       "59",
       "60",
       "61",
       "62"
      ]
     ],
     "audioErr": "se_err"
    },
    {
     "serie": [
      4,
      14,
      24,
      34,
      44,
      54,
      64
     ],
     "huecos": [
      3,
      5
     ],
     "pregunta": "Cada cartel tiene diez más.",
     "audioQ": "se_q2",
     "audioOk": "se_ok2",
     "opciones": [
      [
       "33",
       "34",
       "35",
       "43"
      ],
      [
       "45",
       "53",
       "54",
       "55"
      ]
     ],
     "audioErr": "se_err"
    },
    {
     "serie": [
      56,
      57,
      58,
      59,
      60,
      61,
      62
     ],
     "huecos": [
      3,
      4
     ],
     "pregunta": "Contamos de uno en uno.",
     "audioQ": "se_q3",
     "audioOk": "se_ok3",
     "opciones": [
      [
       "49",
       "59",
       "69",
       "95"
      ],
      [
       "62",
       "50",
       "60",
       "70"
      ]
     ],
     "audioErr": "se_err"
    }
   ]
  },
  {
   "tipo": "comparar",
   "ind": "ordena",
   "imagen": "img/lola.png",
   "audioInstr": "cp_instr",
   "items": [
    {
     "a": 38,
     "b": 83,
     "correcta": "83",
     "pregunta": "¿Qué puesto tiene más duraznos?",
     "audioQ": "cp_q",
     "audioOk": "cp_ok_38_83",
     "audioErr": "cp_err"
    },
    {
     "a": 61,
     "b": 59,
     "correcta": "61",
     "pregunta": "¿Qué puesto tiene más duraznos?",
     "audioQ": "cp_q",
     "audioOk": "cp_ok_61_59",
     "audioErr": "cp_err"
    },
    {
     "a": 70,
     "b": 17,
     "correcta": "70",
     "pregunta": "¿Qué puesto tiene más duraznos?",
     "audioQ": "cp_q",
     "audioOk": "cp_ok_70_17",
     "audioErr": "cp_err"
    },
    {
     "a": 45,
     "b": 54,
     "correcta": "54",
     "pregunta": "¿Qué puesto tiene más duraznos?",
     "audioQ": "cp_q",
     "audioOk": "cp_ok_45_54",
     "audioErr": "cp_err"
    },
    {
     "a": 99,
     "b": 100,
     "correcta": "100",
     "pregunta": "¿Qué puesto tiene más duraznos?",
     "audioQ": "cp_q",
     "audioOk": "cp_ok_99_100",
     "audioErr": "cp_err"
    }
   ]
  },
  {
   "tipo": "ordenarNum",
   "ind": "ordena",
   "escena": "img/camion.png",
   "audioInstr": "or_instr",
   "consigna": "Del más chico al más grande.",
   "items": [
    {
     "numeros": [
      12,
      21,
      35,
      53
     ],
     "audioOk": "or_ok_12_21_35_53",
     "audioErr": null
    },
    {
     "numeros": [
      48,
      84,
      6,
      60
     ],
     "audioOk": "or_ok_6_48_60_84",
     "audioErr": null
    },
    {
     "numeros": [
      99,
      9,
      90,
      19
     ],
     "audioOk": "or_ok_9_19_90_99",
     "audioErr": null
    }
   ]
  },
  {
   "tipo": "cierre"
  }
 ]
};
