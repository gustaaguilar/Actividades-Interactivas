/* El consejo de los ratones — Lengua 5.° grado — QueSepanTodos.com
   Intensificación de diciembre 2026. Basado en las actividades de repaso e intensificación
   de diciembre (Lengua, 5.° grado) y su texto «El consejo de los ratones» (La Fontaine, adaptación).
   © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0 */
function A(a, t) { return { a: a, t: t }; }
function op(t, ok) { return { t: t, ok: !!ok }; }

/* El texto, tal cual el material */
var TEXTO = {
  titulo: "El consejo de los ratones",
  autor: "La Fontaine (adaptación)",
  lineas: [
    "En Ratópolis, ciudad de los ratones, vivían tranquilamente estos pequeños animales.",
    "Un día llegó un enorme y malvado gato que cazaba a los habitantes del lugar ya que eran su plato favorito.",
    "Los ratones estaban verdaderamente desesperados y no sabían cómo escapar de las garras de su enemigo.",
    "Tenían que juntarse y encontrar una solución para tan grave problema de supervivencia.",
    "Así que pusieron día, fecha, hora y lugar para convocar al consejo de ratones.",
    "Era bien de noche cuando se reunieron para discutir sobre el tema que los preocupaba.",
    "Después de saludarse varios de ellos pidieron la palabra y presentaron distintas soluciones, pero estas no convencían a todos los participantes del congreso.",
    "Hasta que, después de un largo silencio, se escuchó la voz del listo Roequeso:",
    "—Yo propongo ponerle al invasor un cascabel con una cinta atada al cuello. Así lo oiremos llegar y podremos protegernos de sus ataques.",
    "Todos estuvieron de acuerdo con Roequeso, su idea era genial.",
    "—¿Y quién será el encargado de ponérselo? —preguntó el presidente del consejo.",
    "—Yo soy corto de vista —dijo uno.",
    "—Y yo muy viejo —agregó otro.",
    "—¡Yo soy muy, pero muy joven! —exclamó un tercero.",
    "Y así, uno a uno, se disculparon ante el congreso y se fueron marchando a sus casas sin darle una verdadera solución al problema.",
    "«Es fácil proponer soluciones, lo difícil es ponerlas en práctica»."
  ]
};

window.DATOS = {
  meta: {
    titulo: "El consejo de los ratones",
    tituloCorto: "El consejo de los ratones",
    subtitulo: "Leemos y comprendemos una fábula 🐭🔔",
    nivel: "Lengua · 5.° grado · Intensificación de diciembre",
    area: "Lengua · 5.° grado",
    autor: "💻 Informática Educativa · Profe Gustavo Aguilar",
    mail: "✉️ profegustaaguilar@gmail.com",
    foto: "img/profe.jpg",
    fotoMini: "img/profe_mini.jpg",
    licencia: "© 2026 Gustavo Aguilar · CC BY-NC-ND 4.0",
    video: "",
    revision: false /* flechas ◀ ▶ para revisar rápido — poner en false antes de subir */
  },
  texto: TEXTO,
  comunes: {
    error: A("comun_error", "¡Uy, esa no es! Volvé a leer el texto y probá de nuevo."),
    errorPal: A("comun_error_pal", "Esa no es. Pensá: ¿la palabra nombra algo, dice cómo es, o dice lo que alguien hace?"),
    errorMom: A("comun_error_mom", "Ese no es. Pensá: ¿presenta la situación, cuenta el problema, o cuenta cómo termina?")
  },
  pantallas: [
    /* 0 */
    { tipo: "portada", img: "img/portada.jpg", emoji: "🐭🔔",
      audio: A("d00_portada", "¡Hola! Hoy vamos a leer una fábula muy antigua: El consejo de los ratones. Después vas a responder preguntas, buscar los momentos de la narración, clasificar palabras y, al final, inventar tu propio final. ¡Tocá el botón verde para empezar!") },

    /* 1 — Leer el texto */
    { tipo: "lectura", titulo: "📖 Leemos el texto",
      intro: A("d01_intro", "Escuchá con atención y seguí la lectura con la vista. Cada renglón se marca mientras se lee."),
      tituloAudio: A("d01_titulo", "El consejo de los ratones."),
      fin: A("d01_fin", "¡Terminamos de leer! Si querés escuchar otra vez una parte, tocá el renglón. Después tocá Siguiente."),
      partes: [
        { desde: 1, hasta: 1, img: "img/ratopolis.jpg", emoji: "🐭" },
        { desde: 2, hasta: 5, img: "img/gato.jpg", emoji: "🐱" },
        { desde: 6, hasta: 7, img: "img/reunion.jpg", emoji: "🌙" },
        { desde: 8, hasta: 10, img: "img/roequeso.jpg", emoji: "🔔" },
        { desde: 11, hasta: 14, img: "img/excusas.jpg", emoji: "🙊" },
        { desde: 15, hasta: 16, img: "img/marchan.jpg", emoji: "🏠" }
      ] },

    /* 2 — Responder (a – f) */
    { tipo: "opcion", titulo: "❓ Respondemos", leer: true, img: "img/reunion.jpg", emoji: "🐭",
      intro: A("d02_intro", "Ahora respondé las preguntas sobre el texto. Si necesitás, tocá el libro para volver a leerlo."),
      items: [
        { texto: "a) ¿Dónde vivían los ratones y cómo era su vida al principio?",
          pregunta: A("d02_qa", "¿Dónde vivían los ratones y cómo era su vida al principio?"),
          opciones: [op("En Ratópolis, y vivían tranquilos.", 1), op("En el campo, y vivían escondidos."), op("En Ratópolis, y vivían asustados."), op("En la casa del gato, y vivían felices.")],
          conf: A("d02_ca", "¡Muy bien! Vivían en Ratópolis, la ciudad de los ratones, y vivían tranquilamente.") },
        { texto: "b) ¿Qué problema surgió repentinamente?",
          pregunta: A("d02_qb", "¿Qué problema surgió repentinamente?"),
          opciones: [op("Llegó un enorme y malvado gato que cazaba a los ratones.", 1), op("Los ratones se quedaron sin comida."), op("Una tormenta inundó la ciudad."), op("El presidente del consejo se perdió.")],
          conf: A("d02_cb", "¡Exacto! Un día llegó un enorme y malvado gato, y los ratones eran su plato favorito.") },
        { texto: "c) ¿Qué decisión tomaron los ratones para enfrentar el problema?",
          pregunta: A("d02_qc", "¿Qué decisión tomaron los ratones para enfrentar el problema?"),
          opciones: [op("Juntarse en un consejo para buscar una solución.", 1), op("Mudarse a otra ciudad."), op("Pelear todos juntos contra el gato."), op("Hacerse amigos del gato.")],
          conf: A("d02_cc", "¡Muy bien! Pusieron día, fecha, hora y lugar para convocar al consejo de ratones.") },
        { texto: "d) ¿En qué momento del día se realizó la reunión?",
          pregunta: A("d02_qd", "¿En qué momento del día se realizó la reunión?"),
          opciones: [op("De noche", 1), op("A la mañana"), op("Al mediodía"), op("A la tarde")],
          conf: A("d02_cd", "¡Correcto! El texto dice: era bien de noche cuando se reunieron.") },
        { texto: "e) ¿Cuál fue la propuesta de Roequeso?",
          pregunta: A("d02_qe", "¿Cuál fue la propuesta de Roequeso?"),
          opciones: [op("Ponerle al gato un cascabel con una cinta atada al cuello.", 1), op("Poner trampas por toda la ciudad."), op("Cavar un túnel para escapar."), op("Pedirle al gato que se fuera.")],
          conf: A("d02_ce", "¡Muy bien! Con el cascabel lo oirían llegar y podrían protegerse de sus ataques.") },
        { texto: "f) ¿Pudieron ponerle el cascabel al gato? ¿Por qué?",
          pregunta: A("d02_qf", "¿Pudieron ponerle el cascabel al gato? ¿Por qué?"),
          opciones: [op("No, porque nadie se animó a ponérselo: todos dieron excusas.", 1), op("Sí, porque Roequeso se lo puso."), op("No, porque el gato se escapó de la ciudad."), op("Sí, porque el presidente del consejo se lo puso.")],
          conf: A("d02_cf", "¡Exacto! Ninguno se animó: uno era corto de vista, otro muy viejo y otro muy joven.") }
      ] },

    /* 3 — Clase de texto y moraleja */
    { tipo: "opcion", titulo: "🦉 ¿Qué clase de texto es?", leer: true, img: "img/marchan.jpg", emoji: "📜",
      intro: A("d03_intro", "Pensemos qué clase de texto leímos."),
      items: [
        { texto: "¿Qué clase de texto es el leído?",
          pregunta: A("d03_q1", "¿Qué clase de texto es el leído? ¿Una fábula, un cuento o una poesía?"),
          opciones: [op("Fábula", 1), op("Cuento"), op("Poesía")],
          conf: A("d03_c1", "¡Muy bien! Es una fábula: sus personajes son animales que actúan como personas y termina con una enseñanza, la moraleja.") },
        { texto: "¿Cuál es la moraleja de la fábula?",
          pregunta: A("d03_q2", "¿Cuál es la moraleja, la enseñanza de esta fábula?"),
          opciones: [op("Es fácil proponer soluciones, lo difícil es ponerlas en práctica.", 1), op("Los gatos y los ratones nunca pueden ser amigos."), op("Hay que reunirse siempre de noche."), op("El más viejo es el que tiene que decidir.")],
          conf: A("d03_c2", "¡Exacto! Es fácil proponer soluciones, lo difícil es ponerlas en práctica.") }
      ] },

    /* 4 — Momentos de la narración */
    { tipo: "momentos", titulo: "🎨 Los momentos de la narración", leer: true,
      consigna: "Tocá el momento de cada parte: <b class='mi'>inicio</b>, <b class='mn'>nudo</b> o <b class='md'>desenlace</b>.",
      intro: A("d04_intro", "Recordemos los momentos de la narración. El inicio presenta a los personajes y cómo estaban al principio. El nudo cuenta el problema y lo que hacen para resolverlo. El desenlace cuenta cómo termina la historia. Leé la parte que titila y tocá su momento: inicio en amarillo, nudo en naranja o desenlace en verde."),
      fin: A("d04_fin", "¡Muy bien! El inicio presenta Ratópolis tranquila; el nudo cuenta la llegada del gato, la reunión y la pregunta de quién le pondría el cascabel; y el desenlace cuenta que todos se fueron sin solucionar el problema."),
      partes: [
        { txt: "En Ratópolis, ciudad de los ratones, vivían tranquilamente estos pequeños animales.", m: "inicio",
          audio: A("d04_c1", "Inicio: presenta el lugar, a los personajes y cómo vivían al principio.") },
        { txt: "Un día llegó un enorme y malvado gato… Los ratones estaban verdaderamente desesperados…", m: "nudo",
          audio: A("d04_c2", "Nudo: aparece el problema, el gato.") },
        { txt: "Era bien de noche cuando se reunieron… se escuchó la voz del listo Roequeso: —Yo propongo ponerle al invasor un cascabel…", m: "nudo",
          audio: A("d04_c3", "Nudo: los ratones buscan una solución.") },
        { txt: "—¿Y quién será el encargado de ponérselo? —preguntó el presidente del consejo. —Yo soy corto de vista… —Y yo muy viejo…", m: "nudo",
          audio: A("d04_c4", "Nudo: nadie se anima a ponerle el cascabel.") },
        { txt: "Y así, uno a uno, se disculparon ante el congreso y se fueron marchando a sus casas sin darle una verdadera solución al problema.", m: "desenlace",
          audio: A("d04_c5", "Desenlace: así termina la historia.") }
      ] },

    /* 5 — Extraer del texto: sustantivos, adjetivos y verbos */
    { tipo: "clasificar", titulo: "🔎 Extraemos palabras del texto", leer: true, img: "img/roequeso.jpg", emoji: "🔎",
      consigna: "¿Qué clase de palabra es la que está marcada?",
      intro: A("d05_intro", "Vamos a extraer palabras del texto: dos sustantivos propios, tres sustantivos comunes, dos adjetivos y tres verbos. Mirá la palabra marcada en la oración y tocá qué clase de palabra es."),
      fin: A("d05_fin", "¡Excelente! Ratópolis y Roequeso son sustantivos propios; ratones, gato y cascabel, sustantivos comunes; enorme y malvado, adjetivos; y cazaba, reunieron y preguntó, verbos."),
      clases: [
        { id: "propio", t: "Sustantivo propio", ayuda: "nombre propio, con mayúscula" },
        { id: "comun", t: "Sustantivo común", ayuda: "nombra personas, animales o cosas" },
        { id: "adj", t: "Adjetivo", ayuda: "dice cómo es" },
        { id: "verbo", t: "Verbo", ayuda: "dice lo que se hace" }
      ],
      palabras: [
        { p: "Ratópolis", c: "propio", o: "En Ratópolis, ciudad de los ratones, vivían tranquilamente estos pequeños animales." },
        { p: "Roequeso", c: "propio", o: "Se escuchó la voz del listo Roequeso." },
        { p: "ratones", c: "comun", o: "Los ratones estaban verdaderamente desesperados." },
        { p: "gato", c: "comun", o: "Un día llegó un enorme y malvado gato." },
        { p: "cascabel", c: "comun", o: "Yo propongo ponerle al invasor un cascabel con una cinta atada al cuello." },
        { p: "enorme", c: "adj", o: "Un día llegó un enorme y malvado gato." },
        { p: "malvado", c: "adj", o: "Un día llegó un enorme y malvado gato." },
        { p: "cazaba", c: "verbo", o: "El gato cazaba a los habitantes del lugar." },
        { p: "reunieron", c: "verbo", o: "Era bien de noche cuando se reunieron." },
        { p: "preguntó", c: "verbo", o: "—¿Y quién será el encargado de ponérselo? —preguntó el presidente del consejo." }
      ] },

    /* 6 — Sinónimos */
    { tipo: "opcion", titulo: "🟰 Sinónimos", leer: true, img: "img/ratopolis.jpg", emoji: "🟰",
      intro: A("d06_intro", "Los sinónimos son palabras que significan lo mismo o casi lo mismo. Elegí el sinónimo de cada palabra."),
      items: [
        { texto: "El sinónimo de <b>tranquilo</b> es ____",
          pregunta: A("d06_q1", "¿Cuál es el sinónimo de tranquilo?"),
          opciones: [op("sereno", 1), op("nervioso"), op("veloz"), op("ruidoso")],
          conf: A("d06_c1", "¡Muy bien! Tranquilo y sereno significan casi lo mismo.") },
        { texto: "El sinónimo de <b>malvado</b> es ____",
          pregunta: A("d06_q2", "¿Cuál es el sinónimo de malvado?"),
          opciones: [op("cruel", 1), op("bondadoso"), op("cansado"), op("gracioso")],
          conf: A("d06_c2", "¡Exacto! Malvado y cruel son sinónimos.") },
        { texto: "El sinónimo de <b>listo</b> es ____",
          pregunta: A("d06_q3", "¿Cuál es el sinónimo de listo, como el listo Roequeso?"),
          opciones: [op("inteligente", 1), op("distraído"), op("miedoso"), op("lento")],
          conf: A("d06_c3", "¡Muy bien! El listo Roequeso es un ratón inteligente.") },
        { texto: "El sinónimo de <b>problema</b> es ____",
          pregunta: A("d06_q4", "¿Cuál es el sinónimo de problema?"),
          opciones: [op("dificultad", 1), op("solución"), op("respuesta"), op("alegría")],
          conf: A("d06_c4", "¡Correcto! Problema y dificultad son sinónimos.") }
      ] },

    /* 7 — Antónimos */
    { tipo: "opcion", titulo: "↔️ Antónimos", leer: true, img: "img/gato.jpg", emoji: "↔️",
      intro: A("d07_intro", "Los antónimos son palabras que significan lo contrario. Elegí el antónimo de cada palabra."),
      items: [
        { texto: "El antónimo de <b>enorme</b> es ____",
          pregunta: A("d07_q1", "¿Cuál es el antónimo de enorme?"),
          opciones: [op("diminuto", 1), op("gigante"), op("grande"), op("alto")],
          conf: A("d07_c1", "¡Muy bien! Lo contrario de enorme es diminuto, muy pequeño.") },
        { texto: "El antónimo de <b>tranquilo</b> es ____",
          pregunta: A("d07_q2", "¿Cuál es el antónimo de tranquilo?"),
          opciones: [op("nervioso", 1), op("sereno"), op("calmado"), op("quieto")],
          conf: A("d07_c2", "¡Exacto! Lo contrario de tranquilo es nervioso.") },
        { texto: "El antónimo de <b>noche</b> es ____",
          pregunta: A("d07_q3", "¿Cuál es el antónimo de noche?"),
          opciones: [op("día", 1), op("oscuridad"), op("luna"), op("tarde")],
          conf: A("d07_c3", "¡Muy bien! Lo contrario de noche es día.") },
        { texto: "El antónimo de <b>difícil</b> es ____",
          pregunta: A("d07_q4", "¿Cuál es el antónimo de difícil?"),
          opciones: [op("fácil", 1), op("complicado"), op("duro"), op("pesado")],
          conf: A("d07_c4", "¡Correcto! Lo contrario de difícil es fácil, como dice la moraleja.") }
      ] },

    /* 8 — Cambiar el final */
    { tipo: "final", titulo: "✍️ Momento de producir", leer: true, img: "img/excusas.jpg", emoji: "✍️",
      consigna: "Debes cambiar el final de la historia. Ten en cuenta letra legible, coherencia, cohesión, signos de puntuación y ortografía.",
      intro: A("d08_intro", "¡Llegó el momento de escribir! Vas a cambiar el final de la historia. Pensá: ¿qué pasaría si alguien se animara a ponerle el cascabel al gato? Escribí tu final en el recuadro. Cuando termines, releelo y marcá cada punto de la lista."),
      ideas: ["¿Qué pasaría si un ratón valiente se animara?", "¿Y si trabajaran todos juntos?", "¿Y si el gato descubriera el plan?"],
      revisar: [
        { id: "coh", t: "Se entiende y sigue la historia (coherencia)." },
        { id: "con", t: "Usé conectores: entonces, después, finalmente… (cohesión)." },
        { id: "pun", t: "Empecé con mayúscula y usé puntos y comas." },
        { id: "ort", t: "Revisé cómo se escriben las palabras (ortografía)." }
      ],
      minPalabras: 25,
      listo: A("d08_listo", "¡Muy bien! Ya tenés tu nuevo final. Podés mandárselo a tu docente por WhatsApp. Después tocá Siguiente.") },

    /* 9 */
    { tipo: "cierre", img: "img/cierre.jpg", emoji: "🎉",
      audio: A("d09_cierre", "¡Terminaste! Leíste la fábula, respondiste las preguntas, encontraste los momentos de la narración, clasificaste palabras y escribiste un nuevo final. ¡Recordá: lo difícil es poner las soluciones en práctica!") }
  ]
};
