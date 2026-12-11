import type { Unit } from "../schema";
import { buildEs, g } from "./b";

export const unit: Unit = {
  id: "es-u03",
  lang: "es",
  index: 3,
  cefr: "A1.1",
  title: { target: "Los números", es: "Los números", en: "Numbers" },
  canDo: [
    { es: "Puedo contar del cero al veinte y entender un número de teléfono.", en: "I can count from zero to twenty and understand a phone number." },
    { es: "Puedo decir mi edad y preguntar la de otra persona.", en: "I can say my age and ask someone theirs." },
    { es: "Puedo preguntar cuánto cuesta algo.", en: "I can ask how much something costs." },
  ],
  icon: "🔢",
  items: buildEs(3, "A1.1", [
    // ── 0–10 ─────────────────────────────────────────────────
    { id: "cero", type: "word", pos: "num", target: "cero", en: "zero", distractors: ["cerro", "siete", "seis"], tags: ["number"] },
    { id: "uno", type: "word", pos: "num", target: "uno", en: "one", distractors: ["nueve", "dos", "once"], note: { en: "Before a masculine noun it drops the -o: 'un café'. Before a feminine noun: 'una casa'." }, tags: ["number"] },
    { id: "dos", type: "word", pos: "num", target: "dos", en: "two", distractors: ["doce", "tres", "diez"], tags: ["number"] },
    { id: "tres", type: "word", pos: "num", target: "tres", en: "three", distractors: ["trece", "seis", "dos"], tags: ["number"] },
    { id: "cuatro", type: "word", pos: "num", target: "cuatro", en: "four", distractors: ["catorce", "cuarto", "cinco"], tags: ["number"] },
    { id: "cinco", type: "word", pos: "num", target: "cinco", en: "five", distractors: ["quince", "cuatro", "seis"], tags: ["number"] },
    { id: "seis", type: "word", pos: "num", target: "seis", en: "six", distractors: ["siete", "dieciséis", "tres"], tags: ["number"] },
    { id: "siete", type: "word", pos: "num", target: "siete", en: "seven", distractors: ["seis", "diecisiete", "nueve"], tags: ["number"] },
    { id: "ocho", type: "word", pos: "num", target: "ocho", en: "eight", distractors: ["noche", "dieciocho", "cuatro"], tags: ["number"] },
    { id: "nueve", type: "word", pos: "num", target: "nueve", en: "nine", distractors: ["nuevo", "nieve", "siete"], note: { en: "Not to be confused with 'nuevo' (new)." }, tags: ["number"] },
    { id: "diez", type: "word", pos: "num", target: "diez", en: "ten", distractors: ["dos", "doce", "días"], tags: ["number"] },

    // ── 11–20 ────────────────────────────────────────────────
    { id: "once", type: "word", pos: "num", target: "once", en: "eleven", distractors: ["doce", "uno", "onze"], note: { en: "11 to 15 have their own names: once, doce, trece, catorce, quince." }, tags: ["number"] },
    { id: "doce", type: "word", pos: "num", target: "doce", en: "twelve", distractors: ["dos", "dulce", "once"], tags: ["number"] },
    { id: "trece", type: "word", pos: "num", target: "trece", en: "thirteen", distractors: ["tres", "treinta", "doce"], tags: ["number"] },
    { id: "catorce", type: "word", pos: "num", target: "catorce", en: "fourteen", distractors: ["cuatro", "cuarenta", "quince"], tags: ["number"] },
    { id: "quince", type: "word", pos: "num", target: "quince", en: "fifteen", distractors: ["cinco", "cincuenta", "catorce"], tags: ["number"] },
    {
      id: "dieciseis", type: "word", pos: "num", target: "dieciséis", en: "sixteen",
      distractors: ["sesenta", "diezseis", "seis"],
      note: { en: "From 16 to 19 it's 'ten and six' written as one word: dieciséis, diecisiete, dieciocho, diecinueve." },
      tags: ["number"],
    },
    { id: "veinte", type: "word", pos: "num", target: "veinte", en: "twenty", distractors: ["veintiuno", "treinta", "doce"], note: { en: "21 to 29 are also one word: veintiuno, veintidós, veinticinco." }, tags: ["number"] },
    {
      id: "veinticinco", type: "word", pos: "num", target: "veinticinco", en: "twenty-five",
      distractors: ["veintecinco", "quince", "cincuenta y dos"],
      tags: ["number"],
    },
    {
      id: "s-z-c", type: "sound", target: "doce", slow: true,
      en: "twelve",
      distractors: ["dose", "dothe", "doche"],
      note: { en: "In Latin America c (before e, i) and z sound like s: 'doce', 'diez'. In most of Spain they sound like th in 'think'." },
      exercises: ["pick-spelling", "listen"], tags: ["sound", "seseo"],
    },

    // ── Age: tener ───────────────────────────────────────────
    {
      id: "tener", type: "word", pos: "verb", target: "tener",
      en: "to have",
      forms: { yo: "tengo", "tú": "tienes", "él/ella/usted": "tiene", nosotros: "tenemos", "ellos/ustedes": "tienen" },
      distractors: ["temer", "tender", "tomar"],
      note: { en: "Irregular: 'tengo' (I have), and e becomes ie in 'tienes', 'tiene', 'tienen'." },
      grammar: ["es-g-tener"],
      tags: ["verb", "present"],
    },
    {
      id: "tab-tener", type: "paradigm", target: "tener — presente", spoken: "tener",
      en: "tener (to have): present",
      grammar: ["es-g-tener"],
      paradigm: {
        caption: g("Conjugate tener in the present", "Conjuga «tener» en presente"),
        cells: [
          { label: "yo", answer: "tengo", ruleId: "es-g-tener" },
          { label: "tú", answer: "tienes", ruleId: "es-g-tener" },
          { label: "él / ella / usted", answer: "tiene", ruleId: "es-g-tener" },
          { label: "nosotros", answer: "tenemos", ruleId: "es-g-tener" },
          { label: "ellos / ustedes", answer: "tienen", ruleId: "es-g-tener" },
        ],
      },
      tags: ["grammar", "present", "table"],
    },
    {
      id: "el-ano", type: "word", pos: "noun", target: "el año", gender: "m", plural: "los años",
      en: "the year",
      distractors: ["el día", "la mañana", "el mes"],
      note: { en: "Always with the ñ: without it the word means something very different." },
      tags: ["time", "noun"],
    },
    {
      id: "cuantos-anos", type: "phrase", pos: "phrase", target: "¿Cuántos años tienes?", register: "informal",
      en: "How old are you? (informal)",
      accept: [{ text: "¿Tú cuántos años tienes?" }],
      distractors: ["¿Cuántos años tiene usted?", "¿Cuántos años eres?", "¿Cuánto cuesta?"],
      note: { en: "Literally 'how many years do you have?'. With usted: '¿Cuántos años tiene?'" },
      tags: ["age", "register", "chunk"],
    },
    {
      id: "cuantos-anos-usted", type: "phrase", pos: "phrase", target: "¿Cuántos años tiene usted?", register: "formal",
      en: "How old are you? (formal)",
      accept: [{ text: "¿Cuántos años tiene?" }],
      distractors: ["¿Cuántos años tienes?", "¿Cuántos años es usted?", "¿Cuántos años tienen?"],
      tags: ["age", "register", "chunk"],
    },
    {
      id: "tengo-anos", type: "sentence", target: "Tengo veinticinco años.",
      en: "I'm twenty-five (years old).",
      accept: [{ text: "Yo tengo veinticinco años." }, { text: "Tengo 25 años." }],
      errors: [{ text: "Soy veinticinco años.", feedback: { en: "Age takes 'tener', not 'ser': 'Tengo veinticinco años.'", es: "La edad va con «tener»: «Tengo veinticinco años»." }, ruleId: "es-g-tener" }],
      distractors: ["Soy veinticinco años.", "Tengo veinticinco anos.", "Tiene veinticinco años."],
      tags: ["age"],
    },
    {
      id: "pat-tener-anos", type: "pattern", target: "Tengo … años",
      en: "saying your age with tener",
      pattern: {
        rule: g(
          "Spanish 'has' years: tener + number + años. Never use ser for age: Tengo treinta años, not 'Soy treinta'.",
          "La edad se dice con «tener» + número + «años». Nunca con «ser»: Tengo treinta años.",
        ),
        table: [
          ["¿Cuántos años tienes?", "Tengo veinte años."],
          ["¿Cuántos años tiene usted?", "Tengo cuarenta años."],
          ["¿Cuántos años tiene Pablo?", "Tiene doce años."],
        ],
        meanings: [
          g("How old are you? (informal) · I'm twenty.", "¿Cuántos años tienes? · Tengo veinte años."),
          g("How old are you? (formal) · I'm forty.", "¿Cuántos años tiene usted? · Tengo cuarenta años."),
          g("How old is Pablo? · He's twelve.", "¿Cuántos años tiene Pablo? · Tiene doce años."),
        ],
      },
      question: {
        prompt: g("How do you say 'I'm thirty'?", "¿Cómo dices que tienes treinta años?"),
        options: ["Tengo treinta años.", "Soy treinta años.", "Estoy treinta años."],
        answer: 0,
      },
      exercises: ["question"], grammar: ["es-g-tener"], tags: ["grammar", "age"],
    },

    // ── Phone and prices ─────────────────────────────────────
    {
      id: "el-numero", type: "word", pos: "noun", target: "el número", gender: "m", plural: "los números",
      en: "the number",
      distractors: ["el nombre", "la letra", "el año"],
      tags: ["number", "noun"],
    },
    {
      id: "mi-numero", type: "sentence", target: "Mi número es el cinco, cinco, cinco, dos, cero, uno, ocho.",
      en: "My number is 555-2018.",
      accept: [{ text: "Mi número es cinco, cinco, cinco, dos, cero, uno, ocho." }],
      distractors: ["Mi número es el cinco, cinco, cinco, doce, cero, uno, ocho.", "Mi nombre es el cinco, cinco, cinco, dos, cero, uno, ocho.", "Mi número son cinco, cinco, cinco, dos, cero, uno, ocho."],
      note: { en: "Phone numbers are often read digit by digit, or in pairs: 'veinte, dieciocho'." },
      annot: { Mi: g("my", "mi") },
      tags: ["number", "phone"],
    },
    {
      id: "cuanto-cuesta", type: "phrase", pos: "phrase", target: "¿Cuánto cuesta?",
      en: "How much is it? / How much does it cost?",
      accept: [{ text: "¿Cuánto es?" }, { text: "¿Cuánto vale?" }],
      distractors: ["¿Cuántos años tienes?", "¿Cuánto cuestan?", "¿Cómo cuesta?"],
      note: { en: "For more than one thing: '¿Cuánto cuestan?'" },
      tags: ["shopping", "chunk"],
    },
    {
      id: "cuesta-diez", type: "sentence", target: "Cuesta diez dólares.",
      en: "It costs ten dollars.",
      accept: [{ text: "Son diez dólares." }, { text: "Cuesta 10 dólares." }],
      distractors: ["Cuesta diez dólar.", "Cuestas diez dólares.", "Cuesta doce dólares."],
      tags: ["shopping", "number"],
    },
    {
      id: "lis-precio", type: "listening", target: "El café cuesta tres dólares y el pan cuesta dos.",
      en: "The coffee costs three dollars and the bread costs two.",
      question: {
        prompt: g("How much is the coffee?", "¿Cuánto cuesta el café?"),
        options: [g("Three dollars", "Tres dólares"), g("Two dollars", "Dos dólares"), g("Thirteen dollars", "Trece dólares")],
        answer: 0,
      },
      tags: ["listening", "number", "shopping"],
    },
    {
      id: "dlg-edad", type: "dialogue", target: "Tengo dieciséis años.", register: "informal",
      en: "I'm sixteen.",
      turns: [
        { who: "A", target: "¿Cuántos años tienes, Sofía?", en: "How old are you, Sofía?" },
        { who: "B", target: "Tengo dieciséis años. ¿Y tú?", en: "I'm sixteen. And you?" },
        { who: "A", target: "Yo tengo quince. Mi hermano tiene doce.", en: "I'm fifteen. My brother is twelve." },
        { who: "B", target: "¿Y tu número de teléfono?", en: "And your phone number?" },
        { who: "A", target: "Es el cinco, cinco, cinco, cero, siete, cero, nueve.", en: "It's 555-0709." },
      ],
      question: {
        prompt: g("How old is Sofía?", "¿Cuántos años tiene Sofía?"),
        options: [g("Sixteen", "Dieciséis"), g("Fifteen", "Quince"), g("Twelve", "Doce")],
        answer: 0,
      },
      tags: ["dialogue", "age", "number"],
    },
  ]),
};
