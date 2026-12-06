/* De la colmena a la mesa — Lengua 3.er grado — QueSepanTodos.com
   Comprensión lectora con lectura dialógica (antes, durante y después de leer).
   Basado en la "Caja de herramientas: comprensión lectora" (Programa Provincial de
   Alfabetización, DGE Mendoza) y su texto "De la colmena a la mesa".
   © 2026 Gustavo Aguilar · CC BY-NC-ND 4.0 */
function A(a, t) { return { a: a, t: t }; }
function op(t, ok) { return { t: t, ok: !!ok }; }

/* El texto, tal cual el material */
var TEXTO = {
  titulo: "De la colmena a la mesa",
  lineas: [
    "¡Miren todas esas abejas trabajando sin parar!",
    "Están recolectando el néctar con el que fabricarán la miel.",
    "¿Cómo llega la miel a la mesa?",
    "Los apicultores juntan la miel de las colmenas.",
    "Para protegerse de las picaduras de las abejas,",
    "tienen que usar un traje con un diseño especial.",
    "Parece el de un astronauta.",
    "¡Sí, el apicultor cubre todo su cuerpo con un traje blanco!",
    "Usan una escafandra en la cabeza y cuello.",
    "Guantes en las manos.",
    "Un overol de tela repelente de color blanco",
    "con muchos bolsillos para llevar la miel.",
    "Una vez que se extrae la miel,",
    "se filtra y se deja reposar.",
    "Después se envasa ¡y listo!",
    "¡A disfrutar de un pan con manteca y miel!"
  ]
};
function lin(i) { return A("lin_" + (i < 10 ? "0" : "") + i, TEXTO.lineas[i - 1]); }

/* Rutina de pensamiento SQA: lo que sé / lo que quiero saber / lo que aprendí */
var SQA = [
  { id: "q1", pregunta: A("sqa_q1", "¿Quién fabrica la miel? ¿Con qué la fabrica?"),
    respuesta: A("sqa_r1", "Las abejas fabrican la miel con el néctar de las flores.") },
  { id: "q2", pregunta: A("sqa_q2", "¿Quiénes juntan la miel de las colmenas?"),
    respuesta: A("sqa_r2", "Los apicultores juntan la miel de las colmenas.") },
  { id: "q3", pregunta: A("sqa_q3", "¿Por qué el apicultor usa un traje especial?"),
    respuesta: A("sqa_r3", "Para protegerse de las picaduras de las abejas.") },
  { id: "q4", pregunta: A("sqa_q4", "¿Qué se hace con la miel después de sacarla?"),
    respuesta: A("sqa_r4", "Se filtra, se deja reposar y después se envasa.") }
];

window.DATOS = {
  meta: {
    titulo: "De la colmena a la mesa",
    tituloCorto: "De la colmena a la mesa",
    subtitulo: "Leemos y comprendemos un texto sobre la miel 🍯🐝",
    nivel: "Lengua · 3.er grado",
    area: "Lengua · 3.er grado",
    autor: "💻 Informática Educativa · Profe Gustavo Aguilar",
    mail: "✉️ profegustaaguilar@gmail.com",
    foto: "img/profe.jpg",
    fotoMini: "img/profe_mini.jpg",
    licencia: "© 2026 Gustavo Aguilar · CC BY-NC-ND 4.0",
    video: "",
    revision: false  /* flechas ◀ ▶ para revisar rápido — poner en false antes de subir */
  },
  texto: TEXTO,
  sqa: SQA,
  comunes: {
    error: A("comun_error", "¡Uy, esa no es! Leé otra vez y probá de nuevo."),
    errorPal: A("comun_error_pal", "Esa palabra no va ahí. Probá con otra."),
    vfVerdadero: A("comun_vf", "¿Es verdadero o falso?")
  },
  pantallas: [
    /* 0 */
    { tipo: "portada", img: "img/portada.jpg", emoji: "🐝🍯",
      audio: A("d00_portada", "¡Hola! Hoy vamos a leer un texto que nos cuenta cómo llega la miel a nuestra mesa. Antes, durante y después de leer, vas a pensar, mirar y responder. ¡Tocá el botón verde para empezar!") },

    /* 1 — Antes de leer: activar lo que ya sabemos */
    { tipo: "explorar", titulo: "👀 Antes de leer: ¿qué ves?",
      consigna: "Tocá cada imagen y escuchá.",
      intro: A("d01_intro", "Antes de leer, miremos estas imágenes. Tocá cada una y escuchá."),
      items: [
        { img: "img/abejas_panal.jpg", emoji: "🐝", lab: "Abejas",
          dice: A("d01_abejas", "Estas son abejas. Están en el panal, adentro de la colmena. ¿Sabés qué insecto fabrica la miel? ¡Sí, las abejas!") },
        { img: "img/frasco_miel.jpg", emoji: "🍯", lab: "Miel",
          dice: A("d01_miel", "Esto es miel. ¿Alguna vez la probaste? ¿Te gusta? ¿Qué sabor tiene? ¡Es dulce!") },
        { img: "img/apicultor.jpg", emoji: "🧑‍🌾", lab: "¿Quién es?",
          dice: A("d01_apicultor", "Esta persona trabaja con las abejas. ¿Por qué tendrá un traje tan raro? Lo vamos a descubrir en el texto.") }
      ] },

    /* 2 — SQA: lo que sé y lo que quiero saber */
    { tipo: "sqaIni", titulo: "🤔 ¿Qué sabemos sobre la miel?", img: "img/sqa.jpg", emoji: "🤔",
      intro: A("d02_intro", "¿Qué sabemos sobre la miel? Vas a escuchar algunas preguntas. Si ya sabés la respuesta, tocá Ya lo sé. Si no la sabés, tocá Quiero saberlo. ¡No hay respuestas malas!"),
      se: A("d02_se", "¡Bien! Va a la columna Lo que sé."),
      quiero: A("d02_quiero", "¡Buenísimo! Va a la columna Lo que quiero saber. El texto te va a ayudar."),
      fin: A("d02_fin", "¡Listo! Ahora vamos a leer para comprobar lo que sabés y descubrir lo que querés saber.") },

    /* 3 — Vocabulario: néctar (organizador gráfico de vocabulario) */
    { tipo: "vocab", titulo: "📒 Una palabra nueva", palabra: "néctar", img: "img/nectar.jpg", emoji: "🌸",
      pasos: [
        { campo: "pal", audio: A("d03_p1", "Esta es una palabra nueva del texto: néctar.") },
        { campo: "img", audio: A("d03_p2", "Mirá la imagen: la abeja está metida adentro de la flor.") },
        { campo: "def", texto: "Es el jugo azucarado de las flores, que chupan las abejas y otros insectos.",
          audio: A("d03_p3", "¿Qué significa néctar? Es el jugo azucarado de las flores, que chupan las abejas y otros insectos.") },
        { campo: "sin", texto: "jugo", audio: A("d03_p4", "Una palabra parecida es jugo.") },
        { campo: "ora", texto: "Las abejas recolectan el néctar para fabricar la miel.",
          audio: A("d03_p5", "Una oración con esta palabra: Las abejas recolectan el néctar para fabricar la miel.") }
      ] },

    /* 4 — Vocabulario: unir palabra con imagen */
    { tipo: "unir", titulo: "🔗 Palabras del texto", consigna: "Tocá una palabra y después su imagen.",
      intro: A("d04_intro", "Estas palabras aparecen en el texto. Tocá una palabra y después la imagen que le corresponde."),
      pares: [
        { id: "escafandra", txt: "escafandra", img: "img/escafandra.jpg", emoji: "🪖",
          nombre: A("pal_escafandra", "escafandra"),
          conf: A("d04_ok_escafandra", "¡Muy bien! La escafandra es un sombrero protector que cubre la cabeza y el cuello.") },
        { id: "overol", txt: "overol", img: "img/overol.jpg", emoji: "👕",
          nombre: A("pal_overol", "overol"),
          conf: A("d04_ok_overol", "¡Sí! El overol es un traje entero, de una sola pieza.") },
        { id: "colmena", txt: "colmena", img: "img/colmena.jpg", emoji: "📦",
          nombre: A("pal_colmena", "colmena"),
          conf: A("d04_ok_colmena", "¡Bien! La colmena es el nido, la casa de las abejas.") },
        { id: "apicultores", txt: "apicultores", img: "img/apicultores.jpg", emoji: "🧑‍🌾",
          nombre: A("pal_apicultores", "apicultores"),
          conf: A("d04_ok_apicultores", "¡Correcto! Los apicultores son las personas que crían abejas y juntan la miel.") }
      ] },

    /* 5 — ¿Qué veo? Campo semántico */
    { tipo: "campo", titulo: "🐝 ¿Qué veo? Palabras de la miel", img: "img/abejas_panal.jpg", emoji: "🐝",
      consigna: "Tocá solo las palabras que tienen que ver con la imagen.",
      intro: A("d05_intro", "Mirá la imagen. ¿Qué palabras tienen que ver con ella? Tocá solo esas palabras."),
      fin: A("d05_fin", "¡Encontraste todas! Abeja, colmena, panal, néctar, miel y flor son palabras de la misma familia de ideas."),
      palabras: [
        { t: "abeja", ok: 1, dice: A("d05_abeja", "Abeja. ¡Sí, va!") },
        { t: "colmena", ok: 1, dice: A("d05_colmena", "Colmena. ¡Sí, va!") },
        { t: "panal", ok: 1, dice: A("d05_panal", "Panal. ¡Sí, va!") },
        { t: "néctar", ok: 1, dice: A("d05_nectar", "Néctar. ¡Sí, va!") },
        { t: "miel", ok: 1, dice: A("d05_miel", "Miel. ¡Sí, va!") },
        { t: "flor", ok: 1, dice: A("d05_flor", "Flor. ¡Sí, va! De las flores sale el néctar.") },
        { t: "nieve", dice: A("d05_nieve", "Nieve. Mmm, la nieve no tiene que ver con las abejas.") },
        { t: "auto", dice: A("d05_auto", "Auto. No, el auto no tiene que ver con la miel.") },
        { t: "pez", dice: A("d05_pez", "Pez. No, el pez vive en el agua, no en la colmena.") }
      ] },

    /* 6 — Durante la lectura: lectura con pausas */
    { tipo: "lectura", titulo: "📖 Leemos: De la colmena a la mesa",
      intro: A("d06_intro", "Ahora vamos a leer un texto muy breve que nos explica cómo se produce la miel. Seguí cada renglón con la vista. A veces vamos a hacer una pausa para pensar."),
      tituloAudio: A("lin_00", "De la colmena a la mesa."),
      partes: [
        { img: "img/lectura1.jpg", emoji: "🐝", desde: 1, hasta: 4, marca: ["colmenas", "néctar"],
          pausa: [
            { texto: "En el texto, ¿qué son las colmenas?", pregunta: A("d06_p1", "¡Pausa! En el texto, ¿qué son las colmenas?"),
              opciones: [op("Los nidos, las casas de las abejas.", 1), op("Las flores del campo."), op("Los frascos de miel.")],
              conf: A("d06_ok1", "¡Muy bien! Las colmenas son los nidos de las abejas. Y el néctar es el jugo de las flores.") }
          ] },
        { img: "img/lectura2.jpg", emoji: "🧑‍🚀", desde: 5, hasta: 12, marca: ["escafandra", "overol", "repelente"],
          pausa: [
            { texto: "¿En qué se parece el traje del apicultor al de un astronauta?", pregunta: A("d06_p2", "¡Pausa! ¿En qué se parece el traje del apicultor al de un astronauta?"),
              opciones: [op("Los dos cubren todo el cuerpo y la cabeza.", 1), op("Los dos sirven para volar."), op("Los dos son de color negro.")],
              conf: A("d06_ok2", "¡Exacto! Los dos trajes cubren todo el cuerpo, y en la cabeza llevan una escafandra.") },
            { texto: "¿Qué quiere decir «tela repelente»?", pregunta: A("d06_p3", "¿Qué quiere decir tela repelente?"),
              opciones: [op("Una tela que rechaza a los insectos.", 1), op("Una tela que atrae a las abejas."), op("Una tela muy finita y transparente.")],
              conf: A("d06_ok3", "¡Sí! Repelente quiere decir que rechaza a los insectos. Así las abejas no lo pican.") }
          ] },
        { img: "img/lectura3.jpg", emoji: "🍯", desde: 13, hasta: 16, marca: ["filtra", "reposar"],
          pausa: [
            { texto: "Según el texto, ¿con qué comemos la miel?", pregunta: A("d06_p4", "¡Pausa! Según el texto, ¿con qué comemos la miel?"),
              opciones: [op("Con pan con manteca.", 1), op("Con fideos."), op("Con papas fritas.")],
              conf: A("d06_ok4", "¡Muy bien! El texto dice: ¡A disfrutar de un pan con manteca y miel!") }
          ] }
      ],
      fin: A("d06_fin", "¡Terminamos de leer! Si querés volver a escuchar un renglón, tocalo. Después, tocá Siguiente.") },

    /* 7 — Vocabulario en el texto: reposar y filtrar */
    { tipo: "opcion", titulo: "🔎 ¿Qué significa?", img: "img/miel_filtrar.jpg", emoji: "🍯", leer: true,
      intro: A("d07_intro", "En el texto dice: se filtra y se deja reposar. ¿Qué significan esas palabras?"),
      items: [
        { texto: "¿Qué significa «filtrar» la miel?", pregunta: A("d07_p1", "¿Qué significa filtrar la miel?"),
          opciones: [op("Pasarla por un colador para sacarle las basuritas.", 1), op("Calentarla en una olla."), op("Ponerle azúcar.")],
          conf: A("d07_ok1", "¡Sí! Filtrar es pasarla por un colador para que quede limpia, sin pedacitos de cera.") },
        { texto: "¿Qué significa dejar «reposar» la miel?", pregunta: A("d07_p2", "¿Qué significa dejar reposar la miel?"),
          opciones: [op("Dejarla quieta un tiempo, sin moverla.", 1), op("Revolverla muy rápido."), op("Tirarla a la basura.")],
          conf: A("d07_ok2", "¡Correcto! Reposar es dejarla quieta, descansando, para que suban las burbujitas y quede lista.") }
      ] },

    /* 8 — Relaciones: causa y efecto, inferencia */
    { tipo: "opcion", titulo: "💭 Pensamos sobre el texto", img: "img/apicultor.jpg", emoji: "🧑‍🌾", leer: true,
      intro: A("d08_intro", "Pensemos sobre lo que leímos. Si necesitás, tocá el libro para volver a leer el texto."),
      items: [
        { texto: "¿Para qué necesitan usar guantes los apicultores?", pregunta: A("d08_p1", "¿Para qué necesitan usar guantes los apicultores?"),
          opciones: [op("Para que las abejas no les piquen las manos.", 1), op("Porque hace mucho frío."), op("Para no ensuciarse con tierra.")],
          conf: A("d08_ok1", "¡Muy bien! El texto dice que el traje es para protegerse de las picaduras. Los guantes cuidan las manos.") },
        { texto: "¿Por qué el traje será de color blanco? ¿Qué creés?", pregunta: A("d08_p2", "¿Por qué el traje será de color blanco? ¿Qué creés?"),
          opciones: [op("Porque las abejas se ponen más tranquilas con los colores claros.", 1), op("Porque así no se ensucia nunca."), op("Porque es el color de la miel.")],
          conf: A("d08_ok2", "¡Bien pensado! Esto no lo dice el texto: lo pensamos nosotros. Los colores oscuros ponen nerviosas a las abejas, y con el blanco están más tranquilas.") }
      ] },

    /* 9 — Verdadero o falso: el traje del apicultor */
    { tipo: "vf", titulo: "✅ ¿Verdadero o falso?", img: "img/lectura2.jpg", emoji: "🧑‍🚀", leer: true,
      intro: A("d09_intro", "Leé cada oración sobre el traje del apicultor y decidí si es verdadera o falsa."),
      items: [
        { t: A("d09_a1", "El apicultor cubre todo su cuerpo con un traje blanco."), v: true,
          conf: A("d09_ok1", "¡Verdadero! El texto dice: el apicultor cubre todo su cuerpo con un traje blanco.") },
        { t: A("d09_a2", "La escafandra se usa en los pies."), v: false,
          conf: A("d09_ok2", "¡Falso! La escafandra se usa en la cabeza y el cuello.") },
        { t: A("d09_a3", "El overol tiene muchos bolsillos para llevar la miel."), v: true,
          conf: A("d09_ok3", "¡Verdadero! El overol tiene muchos bolsillos para llevar la miel.") },
        { t: A("d09_a4", "Los apicultores trabajan sin guantes."), v: false,
          conf: A("d09_ok4", "¡Falso! Los apicultores usan guantes en las manos.") },
        { t: A("d09_a5", "El traje del apicultor parece el de un astronauta."), v: true,
          conf: A("d09_ok5", "¡Verdadero! El texto dice que parece el de un astronauta.") }
      ] },

    /* 10 — Idea principal */
    { tipo: "opcion", titulo: "🎯 La idea principal", img: "img/portada.jpg", emoji: "🍯", leer: true,
      intro: A("d10_intro", "Ahora pensemos en todo el texto junto."),
      items: [
        { texto: "¿A qué pregunta responde el texto?", pregunta: A("d10_p1", "¿A qué pregunta responde el texto?"),
          opciones: [op("¿Cómo llega la miel a la mesa?", 1), op("¿Dónde viven los osos?"), op("¿Cómo se hace el pan?")],
          conf: A("d10_ok1", "¡Sí! El texto responde: ¿Cómo llega la miel a la mesa? Esa pregunta está escrita en el mismo texto.") },
        { texto: "¿De qué trata el texto?", pregunta: A("d10_p2", "¿De qué trata el texto?"),
          opciones: [op("De cómo llega la miel a nuestra mesa.", 1), op("De la vida en las colmenas."), op("De las abejas."), op("Del traje del apicultor.")],
          conf: A("d10_ok2", "¡Muy bien! Esa es la idea principal. Las abejas y el traje del apicultor son ideas secundarias: ayudan a contarla.") }
      ] },

    /* 11 — Comparar: ¿se viste igual un cosechador de viña? */
    { tipo: "opcion", titulo: "🍇 ¿Se viste igual?", img: "img/cosechador.jpg", emoji: "🍇", leer: true,
      intro: A("d11_intro", "En Mendoza, en la vendimia, muchas personas cosechan uvas en las viñas."),
      items: [
        { texto: "¿Un cosechador de viña se viste igual que un apicultor?", pregunta: A("d11_p1", "¿Un cosechador de viña se viste igual que un apicultor? ¿Por qué?"),
          opciones: [op("No, porque las uvas no pican: no necesita escafandra ni traje especial.", 1), op("Sí, porque en la viña hay colmenas."), op("Sí, porque también junta miel.")],
          conf: A("d11_ok1", "¡Exacto! El apicultor se protege de las picaduras. El cosechador usa ropa cómoda, gorra y un tacho para las uvas.") }
      ] },

    /* 12 — Organizador secuencial: de la colmena a la mesa */
    { tipo: "secuencia", titulo: "🐝 De la colmena a la mesa", leer: true,
      consigna: "Tocá los pasos en orden, del primero al último.",
      intro: A("d12_intro", "¿Qué pasos se siguen para que la miel llegue a nuestra mesa? Tocá los pasos en orden, del primero al último."),
      fin: A("d12_fin", "¡Excelente! Los apicultores juntan la miel, se extrae, se filtra, reposa y se envasa. ¡De la colmena a la mesa!"),
      pasos: [
        { id: "junta", txt: "Los apicultores juntan la miel", img: "img/p_juntan.jpg", emoji: "🧑‍🌾", audio: A("d12_s1", "Los apicultores juntan la miel.") },
        { id: "extrae", txt: "Se extrae", img: "img/p_extrae.jpg", emoji: "⚙️", audio: A("d12_s2", "Se extrae.") },
        { id: "filtra", txt: "Se filtra", img: "img/p_filtra.jpg", emoji: "🫗", audio: A("d12_s3", "Se filtra.") },
        { id: "reposa", txt: "Reposa", img: "img/p_reposa.jpg", emoji: "⏳", audio: A("d12_s4", "Reposa.") },
        { id: "envasa", txt: "Se envasa", img: "img/p_envasa.jpg", emoji: "🍯", audio: A("d12_s5", "Se envasa.") }
      ] },

    /* 13 — Armar oraciones del texto */
    { tipo: "ordenar", titulo: "🧩 Armamos oraciones del texto", img: "img/apicultores.jpg", emoji: "🧩", leer: true,
      consigna: "Tocá las palabras en orden para armar la oración.",
      intro: A("d13_intro", "Armá oraciones del texto. Tocá las palabras en orden."),
      oraciones: [
        { texto: "Los apicultores juntan la miel de las colmenas.", audio: A("d13_o1", "Los apicultores juntan la miel de las colmenas.") },
        { texto: "Guantes en las manos.", audio: A("d13_o2", "Guantes en las manos.") },
        { texto: "Parece el de un astronauta.", audio: A("d13_o3", "Parece el de un astronauta.") }
      ] },

    /* 14 — Usar el vocabulario nuevo en otras oraciones */
    { tipo: "opcion", titulo: "✏️ Las palabras nuevas en otras oraciones", img: "img/jardin.jpg", emoji: "📒",
      intro: A("d14_intro", "Las palabras nuevas también sirven para otras oraciones. Elegí la palabra que falta."),
      items: [
        { texto: "Mi tío es ____ y tiene diez colmenas en el campo.", pregunta: A("d14_p1", "Mi tío es… y tiene diez colmenas en el campo."),
          opciones: [op("apicultor", 1), op("astronauta"), op("néctar")],
          conf: A("d14_ok1", "¡Sí! Mi tío es apicultor y tiene diez colmenas en el campo.") },
        { texto: "La mariposa chupa el ____ de la flor.", pregunta: A("d14_p2", "La mariposa chupa el… de la flor."),
          opciones: [op("néctar", 1), op("overol"), op("guante")],
          conf: A("d14_ok2", "¡Muy bien! La mariposa chupa el néctar de la flor.") },
        { texto: "Para pintar la pared, papá se puso un ____ con bolsillos.", pregunta: A("d14_p3", "Para pintar la pared, papá se puso un… con bolsillos."),
          opciones: [op("overol", 1), op("panal"), op("frasco")],
          conf: A("d14_ok3", "¡Correcto! Papá se puso un overol con bolsillos.") },
        { texto: "Con un colador, mamá ____ el jugo para sacarle las semillas.", pregunta: A("d14_p4", "Con un colador, mamá… el jugo para sacarle las semillas."),
          opciones: [op("filtra", 1), op("envasa"), op("reposa")],
          conf: A("d14_ok4", "¡Excelente! Mamá filtra el jugo con un colador.") }
      ] },

    /* 15 — Metacognición: lo que aprendí */
    { tipo: "sqaFin", titulo: "🔍 Lo que aprendí", img: "img/sqa.jpg", emoji: "🔍",
      intro: A("d15_intro", "Volvamos a nuestras preguntas. Tocá cada una para escuchar lo que aprendimos en el texto."),
      fin: A("d15_fin", "¡Mirá todo lo que aprendiste leyendo! Leer nos ayuda a saber más.") },

    /* 16 */
    { tipo: "cierre", img: "img/cierre.jpg", emoji: "🍯",
      audio: A("d16_cierre", "¡Terminaste! Leíste, pensaste y aprendiste cómo llega la miel de la colmena a la mesa. ¡A disfrutar de un pan con manteca y miel!") }
  ]
};
