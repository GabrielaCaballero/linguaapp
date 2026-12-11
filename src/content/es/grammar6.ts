import type { GrammarPoint } from "../schema";
import { card } from "./card";

// A1.2–A2 grammar points added when the course was deepened (2026-12-11): topics every textbook
// covers at that level that units 7–12 lacked.
export const grammar6: GrammarPoint[] = [
  card({
    id: "es-g-negacion", cefr: "A1.2",
    t: ["Double negatives: no… nunca, nada, nadie", "La doble negación"],
    s: ["no + verb + nunca / nada / nadie; or nunca + verb.", "no + verbo + nunca / nada / nadie."],
    r: ["Spanish doubles negatives. If 'nunca', 'nada' or 'nadie' comes after the verb, 'no' goes before it: 'No desayuno nunca'. If the negative word comes first, there is no 'no': 'Nunca desayuno'.", "Negativo detrás del verbo: «no» delante; negativo delante: sin «no»."],
    table: { head: ["detrás", "delante"], rows: [["No desayuno nunca.", "Nunca desayuno."], ["No llama nadie.", "Nadie llama."]] },
    ex: [["No conozco a nadie aquí.", "I don't know anybody here."], ["Los lunes no hago nada.", "On Mondays I don't do anything."]],
    p: ["'Hago nada' is wrong: say 'No hago nada'.", "«No hago nada», no «hago nada»."],
  }),
  card({
    id: "es-g-progresivo", cefr: "A1.2",
    t: ["estar + gerund: what's happening now", "«estar» + gerundio"],
    s: ["'estar' (estoy, estás…) + '-ando' / '-iendo'.", "estar + -ando / -iendo."],
    r: ["'estar' + gerund describes an action in progress right now: 'Estoy comiendo'. The gerund ends in '-ando' for -ar verbs and '-iendo' for -er and -ir verbs; between vowels it is '-yendo': 'leyendo'. Unlike English, it is not used for plans: 'Mañana trabajo'.", "Acción en curso; no se usa para planes futuros."],
    table: { head: ["infinitivo", "gerundio"], rows: [["hablar", "hablando"], ["comer", "comiendo"], ["vivir", "viviendo"], ["leer", "leyendo"], ["dormir", "durmiendo"]] },
    ex: [["Ahora estoy trabajando.", "I'm working now."], ["¿Qué estás leyendo?", "What are you reading?"]],
    p: ["For future plans use the present or 'ir a': 'Mañana salgo', not 'Mañana estoy saliendo'.", "«Mañana salgo», no «mañana estoy saliendo»."],
  }),
  card({
    id: "es-g-comparativos", cefr: "A1.2",
    t: ["Comparing: más… que, tan… como", "Comparativos"],
    s: ["más / menos + adjective + que · tan + adjective + como · mejor, peor.", "más / menos … que; tan … como; mejor, peor."],
    r: ["'más' + adjective + 'que' means 'more … than'; 'menos' + adjective + 'que' means 'less … than'. Equality is 'tan' + adjective + 'como'. 'bueno' and 'malo' have their own forms: 'mejor' and 'peor'.", "Superioridad, inferioridad e igualdad; «mejor» y «peor» son irregulares."],
    table: { head: ["tipo", "ejemplo"], rows: [["más … que", "más caro que"], ["menos … que", "menos caro que"], ["tan … como", "tan caro como"], ["irregular", "mejor, peor"]] },
    ex: [["Este mercado es más barato que el supermercado.", "This market is cheaper than the supermarket."], ["Mi hermana es tan alta como yo.", "My sister is as tall as me."]],
    p: ["'más bueno' and 'más malo' sound wrong for quality: use 'mejor' and 'peor'.", "«mejor», no «más bueno»."],
  }),
  card({
    id: "es-g-acentos", cefr: "A2",
    t: ["Stress and written accents", "Acentuación"],
    s: ["Ends in vowel, n, s → stress on the second-to-last syllable; otherwise on the last. Exceptions take an accent.", "Vocal, n, s: penúltima; resto: última; excepciones con tilde."],
    r: ["Words ending in a vowel, n or s are stressed on the second-to-last syllable ('casa', 'hablan'); all others on the last ('hablar', 'ciudad'). A written accent marks every exception ('café', 'árbol', 'habló') and tells apart pairs like 'si' (if) and 'sí' (yes).", "La tilde marca las excepciones y distingue pares: si / sí."],
    table: { head: ["sin tilde", "con tilde"], rows: [["hablo", "habló"], ["papa", "papá"], ["esta", "está"], ["si", "sí"]], meanings: [["I speak / he spoke", "presente / pretérito"], ["potato / dad", "comida / familia"], ["this / is", "demostrativo / verbo"], ["if / yes", "condición / afirmación"]] },
    ex: [["Ayer mi papá habló con el médico.", "Yesterday my dad spoke to the doctor."], ["Sí, si tengo tiempo.", "Yes, if I have time."]],
  }),
  card({
    id: "es-g-pronombres-prep", cefr: "A2",
    t: ["Pronouns after prepositions: para mí, conmigo", "Pronombres con preposición"],
    s: ["mí, ti after prepositions; con → conmigo, contigo.", "mí, ti; conmigo, contigo."],
    r: ["After a preposition, 'yo' becomes 'mí' and 'tú' becomes 'ti': 'para mí', 'sin ti'. With 'con' they join: 'conmigo', 'contigo'. All other persons keep the subject form: 'con él', 'para usted', 'sin nosotros'.", "Solo cambian «yo» y «tú»."],
    table: { head: ["preposición", "yo", "tú"], rows: [["para", "para mí", "para ti"], ["sin", "sin mí", "sin ti"], ["con", "conmigo", "contigo"]] },
    ex: [["¿Este regalo es para mí?", "Is this present for me?"], ["Me voy contigo.", "I'm going with you."]],
    p: ["'con mí' and 'con ti' don't exist: say 'conmigo', 'contigo'.", "«conmigo», nunca «con mí»."],
  }),
];
