import type { Unit } from "../schema";
import { buildEs, g, noun, sent } from "./b";

export const unit: Unit = {
  id: "es-u06",
  lang: "es",
  index: 6,
  cefr: "A1.1",
  title: { target: "¿Dónde está?", es: "¿Dónde está?", en: "Where is it?" },
  canDo: [
    { es: "Puedo preguntar dónde está un lugar y entender respuestas sencillas.", en: "I can ask where a place is and understand simple directions." },
    { es: "Puedo decir qué hay cerca con «hay».", en: "I can say what there is nearby with hay." },
    { es: "Puedo elegir entre «ser» y «estar» en frases básicas.", en: "I can choose between ser and estar in basic sentences." },
  ],
  icon: "📍",
  items: buildEs(6, "A1.1", [
    // ── estar ────────────────────────────────────────────────
    {
      id: "estar", type: "word", pos: "verb", target: "estar",
      en: "to be (where something is, how someone is)",
      forms: { yo: "estoy", "tú": "estás", "él/ella/usted": "está", nosotros: "estamos", "ellos/ustedes": "están" },
      distractors: ["ser", "estación", "esperar"],
      note: { en: "The second 'to be': for where things are and how you feel. 'Estoy bien', 'Está en Lima'." },
      grammar: ["es-g-estar"],
      tags: ["verb", "estar", "present"],
    },
    {
      id: "tab-estar", type: "paradigm", target: "estar — presente", spoken: "estar",
      en: "estar (to be): present",
      grammar: ["es-g-estar"],
      paradigm: {
        caption: g("Conjugate estar in the present", "Conjuga «estar» en presente"),
        cells: [
          { label: "yo", answer: "estoy", ruleId: "es-g-estar" },
          { label: "tú", answer: "estás", ruleId: "es-g-estar" },
          { label: "él / ella / usted", answer: "está", ruleId: "es-g-estar" },
          { label: "nosotros", answer: "estamos", ruleId: "es-g-estar" },
          { label: "ellos / ustedes", answer: "están", ruleId: "es-g-estar" },
        ],
      },
      tags: ["grammar", "present", "table", "estar"],
    },

    // ── Places ───────────────────────────────────────────────
    {
      id: "el-bano", type: "word", pos: "noun", target: "el baño", gender: "m", plural: "los baños",
      en: "the bathroom / the restroom",
      distractors: ["el banco", "el barrio", "la baña"],
      tags: ["place", "noun"],
    },
    {
      id: "el-banco", type: "word", pos: "noun", target: "el banco", gender: "m", plural: "los bancos",
      en: "the bank",
      distractors: ["el baño", "el blanco", "la banca"],
      note: { en: "It also means a bench in a park." },
      tags: ["place", "noun"],
    },
    {
      id: "la-estacion", type: "word", pos: "noun", target: "la estación", gender: "f", plural: "las estaciones",
      en: "the station",
      distractors: ["el estacionamiento", "la estancia", "el hotel"],
      note: { en: "Words in -ción are feminine; the plural drops the accent: 'las estaciones'." },
      tags: ["place", "noun", "transport"],
    },
    {
      id: "el-hotel", type: "word", pos: "noun", target: "el hotel", gender: "m", plural: "los hoteles",
      en: "the hotel",
      distractors: ["la hotel", "el hostal", "el hospital"],
      note: { en: "The h is silent: 'o-TEL'." },
      tags: ["place", "noun"],
    },
    {
      id: "la-farmacia", type: "word", pos: "noun", target: "la farmacia", gender: "f", plural: "las farmacias",
      en: "the pharmacy / the drugstore",
      distractors: ["la fábrica", "el hospital", "la familia"],
      tags: ["place", "noun"],
    },
    {
      id: "la-calle", type: "word", pos: "noun", target: "la calle", gender: "f", plural: "las calles",
      en: "the street",
      distractors: ["el calle", "la casa", "la cama"],
      tags: ["place", "noun"],
    },

    // ── Where? ───────────────────────────────────────────────
    {
      id: "donde-esta-el-bano", type: "sentence", target: "¿Dónde está el baño?",
      en: "Where is the bathroom?",
      accept: [{ text: "¿Dónde están los baños?" }, { text: "Disculpe, ¿dónde está el baño?" }],
      errors: [{ text: "¿Dónde es el baño?", feedback: { en: "Where something is takes 'estar': '¿Dónde está…?'", es: "La ubicación va con «estar»: «¿Dónde está…?»." }, ruleId: "es-g-ser-estar" }],
      distractors: ["¿Dónde es el baño?", "¿Dónde está la baño?", "¿Dónde están el baño?"],
      tags: ["directions", "survival", "estar"],
    },
    {
      id: "aqui", type: "word", pos: "adv", target: "aquí",
      en: "here",
      accept: [{ text: "acá" }],
      distractors: ["allí", "así", "aquel"],
      note: { en: "Much of Latin America also says 'acá'." },
      tags: ["directions"],
    },
    {
      id: "alli", type: "word", pos: "adv", target: "allí",
      en: "there",
      accept: [{ text: "allá" }, { text: "ahí" }],
      distractors: ["aquí", "así", "ella"],
      note: { en: "'ahí' is 'there, near you'; 'allá' is 'over there'." },
      tags: ["directions"],
    },
    {
      id: "cerca", type: "word", pos: "adv", target: "cerca",
      en: "near / nearby",
      distractors: ["lejos", "cerda", "cena"],
      note: { en: "Near something: 'cerca de': 'cerca del hotel' (de + el = del)." },
      tags: ["directions"],
    },
    {
      id: "lejos", type: "word", pos: "adv", target: "lejos",
      en: "far / far away",
      distractors: ["cerca", "lejano", "luego"],
      tags: ["directions"],
    },
    {
      id: "a-la-derecha", type: "phrase", pos: "phrase", target: "a la derecha",
      en: "on the right",
      distractors: ["a la izquierda", "todo derecho", "a la derecho"],
      tags: ["directions", "chunk"],
    },
    {
      id: "a-la-izquierda", type: "phrase", pos: "phrase", target: "a la izquierda",
      en: "on the left",
      distractors: ["a la derecha", "al izquierdo", "a la esquina"],
      tags: ["directions", "chunk"],
    },
    {
      id: "todo-derecho", type: "phrase", pos: "phrase", target: "todo derecho",
      en: "straight ahead",
      accept: [{ text: "todo recto" }, { text: "derecho" }],
      distractors: ["a la derecha", "todo derecha", "muy derecho"],
      note: { en: "In Spain: 'todo recto'. Don't mix it up with 'a la derecha' (on the right)." },
      tags: ["directions", "chunk"],
    },
    {
      id: "esta-alli", type: "sentence", target: "Está allí, a la derecha.",
      en: "It's over there, on the right.",
      accept: [{ text: "Está ahí, a la derecha." }, { text: "Está allá, a la derecha." }],
      distractors: ["Es allí, a la derecha.", "Está allí, a la izquierda.", "Estás allí, a la derecha."],
      tags: ["directions", "estar"],
    },
    {
      id: "el-hotel-esta-cerca", type: "sentence", target: "El hotel está cerca de la estación.",
      en: "The hotel is near the station.",
      accept: [{ text: "El hotel queda cerca de la estación." }],
      distractors: ["El hotel es cerca de la estación.", "El hotel está cerca la estación.", "El hotel está lejos de la estación."],
      note: { en: "Many Latin Americans say 'queda' for places: 'El hotel queda cerca'." },
      tags: ["directions", "estar"],
    },

    // ── hay ──────────────────────────────────────────────────
    {
      id: "hay", type: "word", pos: "verb", target: "hay",
      en: "there is / there are",
      distractors: ["ay", "ahí", "has"],
      note: { en: "One form for singular and plural: 'hay un banco', 'hay dos bancos'. The h is silent: 'hay' sounds like 'eye'." },
      grammar: ["es-g-estar"],
      tags: ["basic", "hay"],
    },
    {
      id: "hay-una-farmacia", type: "sentence", target: "¿Hay una farmacia por aquí?",
      en: "Is there a pharmacy around here?",
      accept: [{ text: "¿Hay una farmacia cerca?" }, { text: "¿Hay una farmacia por acá?" }],
      errors: [{ text: "¿Está una farmacia por aquí?", feedback: { en: "For 'is there a…?' use 'hay': '¿Hay una farmacia…?'", es: "Para «¿hay algún…?» se usa «hay»." }, ruleId: "es-g-estar" }],
      distractors: ["¿Está una farmacia por aquí?", "¿Hay la farmacia por aquí?", "¿Es una farmacia por aquí?"],
      tags: ["directions", "hay"],
    },
    {
      id: "hay-dos-bancos", type: "sentence", target: "En esta calle hay dos bancos.",
      en: "There are two banks on this street.",
      accept: [{ text: "Hay dos bancos en esta calle." }],
      distractors: ["En esta calle están dos bancos.", "En esta calle hay dos banco.", "En esta calle son dos bancos."],
      tags: ["hay"],
    },
    {
      id: "pat-estar-hay", type: "pattern", target: "hay un… · el… está",
      en: "hay or estar?",
      pattern: {
        rule: g(
          "Use hay for something new, with un/una or a number: Hay un banco. Use estar for a specific thing, with el/la: El banco está allí.",
          "«hay» para algo nuevo, con un/una o un número: Hay un banco. «estar» para algo concreto, con el/la: El banco está allí.",
        ),
        table: [
          ["hay", "estar"],
          ["Hay un hotel cerca.", "El hotel está cerca."],
          ["¿Hay una farmacia?", "¿Dónde está la farmacia?"],
          ["Hay dos baños.", "Los baños están allí."],
        ],
        meanings: [
          g("there is · it is (somewhere)", "hay · estar"),
          g("There's a hotel nearby. · The hotel is nearby.", "Hay un hotel cerca. · El hotel está cerca."),
          g("Is there a pharmacy? · Where is the pharmacy?", "¿Hay una farmacia? · ¿Dónde está la farmacia?"),
          g("There are two bathrooms. · The bathrooms are over there.", "Hay dos baños. · Los baños están allí."),
        ],
      },
      question: {
        prompt: g("Complete: 'Perdón, ¿dónde ___ la estación?'", "Completa: «Perdón, ¿dónde ___ la estación?»"),
        options: ["está", "hay", "es"],
        answer: 0,
      },
      exercises: ["question"], grammar: ["es-g-estar"], tags: ["grammar", "estar", "hay"],
    },
    {
      id: "pat-ser-estar", type: "pattern", target: "ser / estar",
      en: "the two verbs 'to be'",
      pattern: {
        rule: g(
          "ser says who or what someone is: name, origin, job. estar says where someone or something is, and how someone is right now.",
          "«ser» dice quién o qué es alguien: nombre, origen, profesión. «estar» dice dónde está algo o alguien, y cómo está ahora.",
        ),
        table: [
          ["ser", "estar"],
          ["Soy Ana.", "Estoy bien."],
          ["Soy de México.", "Estoy en Chicago."],
          ["Es mi padre.", "Está en el banco."],
        ],
        meanings: [
          g("to be (identity) · to be (place, state)", "ser · estar"),
          g("I'm Ana. · I'm fine.", "Soy Ana. · Estoy bien."),
          g("I'm from Mexico. · I'm in Chicago.", "Soy de México. · Estoy en Chicago."),
          g("He's my father. · He's at the bank.", "Es mi padre. · Está en el banco."),
        ],
      },
      question: {
        prompt: g("Complete: 'Mi hermana ___ en Bogotá.' (she's there now)", "Completa: «Mi hermana ___ en Bogotá.» (vive allí ahora)"),
        options: ["está", "es", "hay"],
        answer: 0,
      },
      exercises: ["question"], grammar: ["es-g-ser-estar"], tags: ["grammar", "ser", "estar"],
    },
    {
      id: "estoy-bien", type: "sentence", target: "Estoy bien, gracias.",
      en: "I'm fine, thank you.",
      accept: [{ text: "Estoy muy bien, gracias." }, { text: "Bien, gracias." }],
      errors: [{ text: "Soy bien, gracias.", feedback: { en: "How you feel takes 'estar': 'Estoy bien.'", es: "Cómo te sientes va con «estar»: «Estoy bien»." }, ruleId: "es-g-ser-estar" }],
      distractors: ["Soy bien, gracias.", "Está bien, gracias.", "Estoy bueno, gracias."],
      tags: ["estar", "introductions"],
    },

    // ── Listening + dialogue ─────────────────────────────────
    {
      id: "lis-direcciones", type: "listening", target: "La farmacia está en la calle Bolívar, a la izquierda del banco.",
      en: "The pharmacy is on Bolívar Street, to the left of the bank.",
      question: {
        prompt: g("Where is the pharmacy?", "¿Dónde está la farmacia?"),
        options: [g("To the left of the bank", "A la izquierda del banco"), g("To the right of the bank", "A la derecha del banco"), g("Next to the station", "Al lado de la estación")],
        answer: 0,
      },
      tags: ["listening", "directions"],
    },
    {
      id: "dlg-estacion", type: "dialogue", target: "Está cerca. Todo derecho y a la derecha.", register: "formal",
      en: "It's close. Straight ahead and then on the right.",
      turns: [
        { who: "A", target: "Disculpe, ¿dónde está la estación?", en: "Excuse me, where is the station?" },
        { who: "B", target: "Está cerca. Todo derecho y a la derecha.", en: "It's close. Straight ahead and then on the right." },
        { who: "A", target: "¿Hay un hotel cerca de la estación?", en: "Is there a hotel near the station?" },
        { who: "B", target: "Sí, hay dos. El hotel Sol está en la calle Mayo.", en: "Yes, there are two. The Hotel Sol is on Mayo Street." },
        { who: "A", target: "Muchas gracias.", en: "Thank you very much." },
        { who: "B", target: "De nada.", en: "You're welcome." },
      ],
      question: {
        prompt: g("How many hotels are there near the station?", "¿Cuántos hoteles hay cerca de la estación?"),
        options: [g("Two", "Dos"), g("One", "Uno"), g("None", "Ninguno")],
        answer: 0,
      },
      tags: ["dialogue", "directions"],
    },
    // ── More (2026-12-11) ────────────────────────────────────
    noun("el-supermercado", "el supermercado", "m", "los supermercados", "the supermarket", ["el mercado", "el supervisor", "el superior"]),
    noun("el-museo", "el museo", "m", "los museos", "the museum", ["el mueble", "el muslo", "la musa"]),
    sent("perdone-donde-esta", "Perdone, ¿dónde está el museo?", "Excuse me, where is the museum? (formal)", ["Perdone, ¿dónde es el museo?", "Perdone, ¿dónde hay el museo?", "Perdone, ¿dónde está la museo?"], { register: "formal", note: { en: "'Perdone' gets a stranger's attention politely; with a friend, 'Perdona'." } }),
  ]),
};
