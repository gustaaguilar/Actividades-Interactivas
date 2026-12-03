/* Los números hasta el 99.999 — Intensificación de diciembre, 5.° grado
   QueSepanTodos.com · © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0
   Basado en las actividades de repaso e intensificación de diciembre 2026 (Matemática, 5.° grado). */
window.DATOS = {
 "meta": {
  "titulo": "Los números hasta el 99.999",
  "area": "Matemática · 5.° grado",
  "subtitulo": "Intensificación de diciembre",
  "mail": "profegustaaguilar@gmail.com",
  "puntosPorAcierto": 10,
  "revision": false,
  "indicadores": {
   "lee": "Lee números de 5 cifras",
   "escribe": "Escribe números de 5 cifras",
   "compara": "Compara y ordena números",
   "descompone": "Descompone en forma aditiva y multiplicativa"
  }
 },
 "audios": {
  "portada": "¡Hola! Soy Tino, el cartero de Lavalle. Todos los días reparto cartas y paquetes, y para no perderme tengo que leer muy bien los números grandes. ¿Me ayudás? Vamos a repasar los números hasta el noventa y nueve mil novecientos noventa y nueve.",
  "cierre": "¡Terminaste! Leíste, escribiste, comparaste y descompusiste números de cinco cifras. ¡Gracias por ayudarme a repartir las cartas!",
  "err_gen": "Todavía no. Mirá bien y probá otra vez.",

  "nl_1": "Este es el cuadro de valores. Cada cifra del número ocupa un lugar: decenas de mil, unidades de mil, centenas, decenas y unidades.",
  "nl_2": "Para leerlo, primero miramos las cifras que están antes del punto y les agregamos la palabra mil: cuarenta y cinco mil.",
  "nl_3": "Después leemos las tres cifras que quedan, como un número de todos los días: seiscientos ocho.",
  "nl_4": "Todo junto: cuarenta y cinco mil seiscientos ocho. El punto nos ayuda a separar los miles.",
  "nl_5": "Mirá este otro: cincuenta y siete mil nueve. Los ceros no se nombran al leer, pero ocupan su lugar. ¡Nunca hay que olvidarlos al escribir!",

  "ca_instr": "Tino tiene que entregar cartas en estas cuatro casas. Leé en qué domicilio se encuentra cada una y tocá la casa correcta.",
  "ca_q_57009": "Se encuentra en el domicilio que tiene el número: cincuenta y siete mil nueve.",
  "ca_ok_57009": "¡Muy bien! Lavalle, cincuenta y siete mil nueve. Los dos ceros ocupan el lugar de las centenas y de las decenas.",
  "ca_q_50090": "Se encuentra en el domicilio que tiene el número: cincuenta mil noventa.",
  "ca_ok_50090": "¡Excelente! Costa de Araujo, cincuenta mil noventa. El nueve está en el lugar de las decenas: vale noventa.",
  "ca_q_37900": "Se encuentra en el domicilio que tiene el número: treinta y siete mil novecientos.",
  "ca_ok_37900": "¡Muy bien! California, treinta y siete mil novecientos. El nueve está en las centenas: vale novecientos.",
  "ca_q_18098": "Se encuentra en el domicilio que tiene el número: dieciocho mil noventa y ocho.",
  "ca_ok_18098": "¡Genial! San Martín, dieciocho mil noventa y ocho. El cero está en el lugar de las centenas.",
  "ca_err": "Esa casa no es. Leé otra vez el número y fijate dónde van los ceros.",

  "di_instr": "Dictado. A Tino le dictaron los números por teléfono. Escuchá cada número y tocá el que está bien escrito.",
  "di_q_99622": "Noventa y nueve mil seiscientos veintidós.",
  "di_ok_99622": "¡Muy bien! Noventa y nueve mil seiscientos veintidós se escribe nueve, nueve, punto, seis, dos, dos.",
  "di_q_34001": "Treinta y cuatro mil uno.",
  "di_ok_34001": "¡Muy bien! Treinta y cuatro mil uno: no hay centenas ni decenas, por eso van dos ceros antes del uno.",
  "di_q_40088": "Cuarenta mil ochenta y ocho.",
  "di_ok_40088": "¡Excelente! Cuarenta mil ochenta y ocho: el cero de las unidades de mil y el cero de las centenas no se nombran, pero se escriben.",
  "di_err": "Ese no es. Escuchá otra vez el número y fijate cuántos ceros lleva.",

  "le_instr": "Ahora al revés: mirá el número del sobre y tocá cómo se lee.",
  "le_q": "¿Cómo se lee este número?",
  "le_ok_15001": "¡Muy bien! Quince mil uno: el uno está solo en el lugar de las unidades.",
  "le_ok_20800": "¡Muy bien! Veinte mil ochocientos: el ocho está en las centenas y vale ochocientos.",
  "le_ok_50302": "¡Excelente! Cincuenta mil trescientos dos.",
  "le_ok_81015": "¡Muy bien! Ochenta y un mil quince.",
  "le_err": "Esa no es. Separá el número en el punto: primero leé los miles y después lo que queda.",

  "pg_instr": "Tino lleva libros a la biblioteca. Mirá los números de página de cada libro.",
  "pg_q_mayor": "Rodeá el número de página mayor. Tocá el libro.",
  "pg_ok_mayor": "¡Muy bien! Noventa y tres mil novecientos ochenta y siete es el mayor: tiene nueve decenas de mil, más que todos los demás.",
  "pg_q_menor": "Ahora tocá el libro con el número de página menor.",
  "pg_ok_menor": "¡Muy bien! Doce mil quinientos sesenta y ocho es el menor: tiene solo una decena de mil.",
  "pg_err": "Ese no es. Compará primero la cifra de las decenas de mil, la que está más a la izquierda.",

  "or_instr": "Tino ordena las cartas en el bolso, de menor a mayor. Tocá los números en orden, empezando por el más chico.",
  "or_ok_pag": "¡Muy bien! Doce mil quinientos sesenta y ocho, veinte mil cuatrocientos cincuenta y seis, treinta y cinco mil novecientos ochenta y noventa y tres mil novecientos ochenta y siete.",
  "or_ok_dom": "¡Excelente! Dieciocho mil noventa y ocho, treinta y siete mil novecientos, cincuenta mil noventa y cincuenta y siete mil nueve.",
  "or_err": "Ese todavía no. Buscá el más chico de los que quedan.",

  "es_instr": "Ahora escribí vos. Leé el número en palabras y escribilo con el teclado. Cuando termines, tocá el botón verde para verificar.",
  "es_q_43508": "Cuarenta y tres mil quinientos ocho.",
  "es_ok_43508": "¡Muy bien! Cuarenta y tres mil quinientos ocho: cuatro, tres, punto, cinco, cero, ocho.",
  "es_q_70090": "Setenta mil noventa.",
  "es_ok_70090": "¡Excelente! Setenta mil noventa: siete, cero, punto, cero, nueve, cero. ¡Tres ceros!",
  "es_q_30509": "Treinta mil quinientos nueve.",
  "es_ok_30509": "¡Muy bien! Treinta mil quinientos nueve: tres, cero, punto, cinco, cero, nueve.",
  "es_err": "Todavía no. Fijate qué lugares quedan vacíos: ahí va un cero. Probá otra vez.",

  "nd_1": "Descomponer un número es abrirlo según el valor de cada cifra. Vamos a abrir el cuarenta y cinco mil seiscientos ocho.",
  "nd_2": "El cuatro está en las decenas de mil: vale cuarenta mil.",
  "nd_3": "El cinco está en las unidades de mil: vale cinco mil.",
  "nd_4": "El seis está en las centenas: vale seiscientos.",
  "nd_5": "El cero de las decenas no suma nada, así que no lo escribimos.",
  "nd_6": "Y el ocho vale ocho unidades. Esta es la descomposición aditiva: es una suma.",
  "nd_7": "En la descomposición multiplicativa, cada cifra se multiplica por el valor de su lugar: cuatro por diez mil, más cinco por mil, más seis por cien, más ocho por uno.",

  "da_instr": "Descomposición aditiva. Mirá la cifra que titila en el cuadro y tocá cuánto vale. Así vas armando la suma.",
  "da_q_45608": "Abrí en forma aditiva el cuarenta y cinco mil seiscientos ocho.",
  "da_ok_45608": "¡Muy bien! Cuarenta y cinco mil seiscientos ocho es igual a cuarenta mil, más cinco mil, más seiscientos, más ocho.",
  "da_q_78608": "Abrí en forma aditiva el setenta y ocho mil seiscientos ocho.",
  "da_ok_78608": "¡Excelente! Setenta y ocho mil seiscientos ocho es igual a setenta mil, más ocho mil, más seiscientos, más ocho.",
  "da_q_30509": "Abrí en forma aditiva el treinta mil quinientos nueve.",
  "da_ok_30509": "¡Muy bien! Treinta mil quinientos nueve es igual a treinta mil, más quinientos, más nueve. Los ceros no se escriben en la suma.",

  "dm_instr": "Descomposición multiplicativa. Mirá la cifra que titila y tocá por cuánto se multiplica, según el lugar que ocupa.",
  "dm_q_60338": "Abrí en forma multiplicativa el sesenta mil trescientos treinta y ocho.",
  "dm_ok_60338": "¡Muy bien! Seis por diez mil, más tres por cien, más tres por diez, más ocho por uno.",
  "dm_q_24004": "Abrí en forma multiplicativa el veinticuatro mil cuatro.",
  "dm_ok_24004": "¡Excelente! Dos por diez mil, más cuatro por mil, más cuatro por uno.",
  "dm_q_30509": "Abrí en forma multiplicativa el treinta mil quinientos nueve.",
  "dm_ok_30509": "¡Muy bien! Tres por diez mil, más cinco por cien, más nueve por uno.",
  "dd_err": "Todavía no. Fijate en qué columna del cuadro está la cifra que titila."
 },
 "pantallas": [
  { "tipo": "portada" },

  { "tipo": "narPos", "titulo": "¿Cómo se lee un número grande?",
    "pasos": [
     { "num": "45608", "luz": [], "texto": "Cada cifra ocupa un lugar en el cuadro.", "audio": "nl_1" },
     { "num": "45608", "luz": [0, 1], "texto": "45 → cuarenta y cinco mil", "audio": "nl_2" },
     { "num": "45608", "luz": [2, 3, 4], "texto": "608 → seiscientos ocho", "audio": "nl_3" },
     { "num": "45608", "luz": [0, 1, 2, 3, 4], "texto": "45.608 → cuarenta y cinco mil seiscientos ocho", "audio": "nl_4" },
     { "num": "57009", "luz": [2, 3], "texto": "57.009 → cincuenta y siete mil nueve", "audio": "nl_5" }
    ] },

  { "tipo": "tocar", "ind": "lee", "audioInstr": "ca_instr", "icono": "casa",
    "tarjetas": [
     { "etiqueta": "Lavalle", "valor": "57.009" },
     { "etiqueta": "Costa de Araujo", "valor": "50.090" },
     { "etiqueta": "California", "valor": "37.900" },
     { "etiqueta": "San Martín", "valor": "18.098" }
    ],
    "items": [
     { "pregunta": "Se encuentra en el domicilio que tiene el número: cincuenta y siete mil nueve.", "correcta": "57.009", "audioQ": "ca_q_57009", "audioOk": "ca_ok_57009", "audioErr": "ca_err" },
     { "pregunta": "Se encuentra en el domicilio que tiene el número: cincuenta mil noventa.", "correcta": "50.090", "audioQ": "ca_q_50090", "audioOk": "ca_ok_50090", "audioErr": "ca_err" },
     { "pregunta": "Se encuentra en el domicilio que tiene el número: treinta y siete mil novecientos.", "correcta": "37.900", "audioQ": "ca_q_37900", "audioOk": "ca_ok_37900", "audioErr": "ca_err" },
     { "pregunta": "Se encuentra en el domicilio que tiene el número: dieciocho mil noventa y ocho.", "correcta": "18.098", "audioQ": "ca_q_18098", "audioOk": "ca_ok_18098", "audioErr": "ca_err" }
    ] },

  { "tipo": "elegir", "ind": "escribe", "audioInstr": "di_instr", "rotulo": "📞 Dictado",
    "items": [
     { "muestra": "Noventa y nueve mil seiscientos veintidós", "pregunta": "Tocá el número correcto.", "opciones": ["99.022", "99.622", "96.622", "90.290"], "correcta": "99.622", "audioQ": "di_q_99622", "audioOk": "di_ok_99622", "audioErr": "di_err" },
     { "muestra": "Treinta y cuatro mil uno", "pregunta": "Tocá el número correcto.", "opciones": ["34.011", "34.001", "34.101", "34.010"], "correcta": "34.001", "audioQ": "di_q_34001", "audioOk": "di_ok_34001", "audioErr": "di_err" },
     { "muestra": "Cuarenta mil ochenta y ocho", "pregunta": "Tocá el número correcto.", "opciones": ["40.808", "40.888", "40.088", "40.880"], "correcta": "40.088", "audioQ": "di_q_40088", "audioOk": "di_ok_40088", "audioErr": "di_err" }
    ] },

  { "tipo": "elegir", "ind": "lee", "audioInstr": "le_instr", "rotulo": "✉️ Número del sobre", "grande": true,
    "items": [
     { "muestra": "15.001", "pregunta": "¿Cómo se lee este número?", "opciones": ["quince mil once", "quince mil ciento uno", "quince mil uno"], "correcta": "quince mil uno", "audioQ": "le_q", "audioOk": "le_ok_15001", "audioErr": "le_err" },
     { "muestra": "20.800", "pregunta": "¿Cómo se lee este número?", "opciones": ["veinte mil ochenta", "veinte mil ochocientos", "veinte mil ocho"], "correcta": "veinte mil ochocientos", "audioQ": "le_q", "audioOk": "le_ok_20800", "audioErr": "le_err" },
     { "muestra": "50.302", "pregunta": "¿Cómo se lee este número?", "opciones": ["cincuenta mil trescientos dos", "cincuenta mil treinta y dos", "quinientos mil trescientos dos", "cincuenta y tres mil dos"], "correcta": "cincuenta mil trescientos dos", "audioQ": "le_q", "audioOk": "le_ok_50302", "audioErr": "le_err" },
     { "muestra": "81.015", "pregunta": "¿Cómo se lee este número?", "opciones": ["ochenta y un mil quince", "ochenta y un mil ciento cincuenta", "ochenta mil ciento quince", "ochenta y un mil cincuenta"], "correcta": "ochenta y un mil quince", "audioQ": "le_q", "audioOk": "le_ok_81015", "audioErr": "le_err" }
    ] },

  { "tipo": "tocar", "ind": "compara", "audioInstr": "pg_instr", "icono": "libro", "sinMezclar": true,
    "tarjetas": [
     { "etiqueta": "PÁG.", "valor": "20.456" },
     { "etiqueta": "PÁG.", "valor": "35.980" },
     { "etiqueta": "PÁG.", "valor": "93.987" },
     { "etiqueta": "PÁG.", "valor": "12.568" }
    ],
    "items": [
     { "pregunta": "Rodeá el número de página mayor.", "correcta": "93.987", "audioQ": "pg_q_mayor", "audioOk": "pg_ok_mayor", "audioErr": "pg_err" },
     { "pregunta": "Ahora tocá el número de página menor.", "correcta": "12.568", "audioQ": "pg_q_menor", "audioOk": "pg_ok_menor", "audioErr": "pg_err" }
    ] },

  { "tipo": "ordenarNum", "ind": "compara", "audioInstr": "or_instr", "consigna": "Ordená de menor a mayor.",
    "items": [
     { "rotulo": "📚 Páginas de los libros", "numeros": ["20.456", "35.980", "93.987", "12.568"], "audioOk": "or_ok_pag" },
     { "rotulo": "🏠 Domicilios", "numeros": ["57.009", "50.090", "37.900", "18.098"], "audioOk": "or_ok_dom" }
    ] },

  { "tipo": "escribir", "ind": "escribe", "audioInstr": "es_instr",
    "items": [
     { "n": "43508", "pregunta": "Cuarenta y tres mil quinientos ocho", "audioQ": "es_q_43508", "audioOk": "es_ok_43508", "audioErr": "es_err" },
     { "n": "70090", "pregunta": "Setenta mil noventa", "audioQ": "es_q_70090", "audioOk": "es_ok_70090", "audioErr": "es_err" },
     { "n": "30509", "pregunta": "Treinta mil quinientos nueve", "audioQ": "es_q_30509", "audioOk": "es_ok_30509", "audioErr": "es_err" }
    ] },

  { "tipo": "narPos", "titulo": "Descomponer un número",
    "pasos": [
     { "num": "45608", "luz": [], "expr": "", "texto": "Abrimos el número según el valor de cada cifra.", "audio": "nd_1" },
     { "num": "45608", "luz": [0], "expr": "45.608 = <b>40.000</b>", "texto": "El 4 vale 40.000", "audio": "nd_2" },
     { "num": "45608", "luz": [1], "expr": "45.608 = 40.000 + <b>5.000</b>", "texto": "El 5 vale 5.000", "audio": "nd_3" },
     { "num": "45608", "luz": [2], "expr": "45.608 = 40.000 + 5.000 + <b>600</b>", "texto": "El 6 vale 600", "audio": "nd_4" },
     { "num": "45608", "luz": [3], "expr": "45.608 = 40.000 + 5.000 + 600", "texto": "El 0 no suma nada", "audio": "nd_5" },
     { "num": "45608", "luz": [4], "expr": "45.608 = 40.000 + 5.000 + 600 + <b>8</b>", "texto": "Descomposición aditiva", "audio": "nd_6" },
     { "num": "45608", "luz": [0, 1, 2, 4], "expr": "45.608 = <b>4 × 10.000</b> + <b>5 × 1.000</b> + <b>6 × 100</b> + <b>8 × 1</b>", "texto": "Descomposición multiplicativa", "audio": "nd_7" }
    ] },

  { "tipo": "descomp", "ind": "descompone", "modo": "a", "audioInstr": "da_instr",
    "items": [
     { "n": "45608", "audioQ": "da_q_45608", "audioOk": "da_ok_45608", "audioErr": "dd_err" },
     { "n": "78608", "audioQ": "da_q_78608", "audioOk": "da_ok_78608", "audioErr": "dd_err" },
     { "n": "30509", "audioQ": "da_q_30509", "audioOk": "da_ok_30509", "audioErr": "dd_err" }
    ] },

  { "tipo": "descomp", "ind": "descompone", "modo": "m", "audioInstr": "dm_instr",
    "items": [
     { "n": "60338", "audioQ": "dm_q_60338", "audioOk": "dm_ok_60338", "audioErr": "dd_err" },
     { "n": "24004", "audioQ": "dm_q_24004", "audioOk": "dm_ok_24004", "audioErr": "dd_err" },
     { "n": "30509", "audioQ": "dm_q_30509", "audioOk": "dm_ok_30509", "audioErr": "dd_err" }
    ] },

  { "tipo": "cierre" }
 ]
};
