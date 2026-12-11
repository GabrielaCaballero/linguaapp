import type { GrammarPoint } from "../schema";
import { card } from "./card";

// "Accent & word tips" (decisions.md 2026-12-11): how Mexico, Argentina and Spain differ, one card
// every few units (A2 words, B1 tú/vos/vosotros, B2 sounds, C1 slang). Recognition only: the
// learner keeps answering in neutral Latin-American Spanish.
export const grammar7: GrammarPoint[] = [
  card({
    id: "es-g-region-palabras", cefr: "A2",
    t: ["Tips: one thing, three words", "Tips: una cosa, tres palabras"],
    s: ["Mexico, Argentina and Spain often name everyday things differently.", "México, Argentina y España nombran distinto muchas cosas."],
    r: ["Everyday words change from country to country: a car is 'el carro' in Mexico, 'el auto' in Argentina and 'el coche' in Spain. The course teaches the form most heard in Latin America and accepts the others in your answers.", "El curso enseña la forma más común en Latinoamérica y acepta las demás."],
    table: {
      head: ["México", "Argentina", "España"],
      rows: [["el carro", "el auto", "el coche"], ["la computadora", "la computadora", "el ordenador"], ["el celular", "el celular", "el móvil"], ["el departamento", "el departamento", "el piso"], ["el camión", "el colectivo", "el autobús"], ["el jugo", "el jugo", "el zumo"]],
      meanings: [["car", "vehículo"], ["computer", "máquina"], ["mobile phone", "teléfono"], ["apartment, flat", "vivienda"], ["bus", "transporte"], ["juice", "bebida"]],
    },
    ex: [["Fuimos en carro al centro.", "We went downtown by car."], ["Mi celular no tiene batería.", "My mobile has no battery."]],
  }),
  card({
    id: "es-g-region-vos", cefr: "B1",
    t: ["Tips: tú, vos and vosotros", "Tips: tú, vos y vosotros"],
    s: ["Argentina says 'vos' for 'tú'; Spain says 'vosotros' for 'ustedes' among friends.", "Argentina: «vos»; España: «vosotros» en plural informal."],
    r: ["In Argentina and Uruguay 'vos' replaces 'tú', with its own stressed forms: 'vos tenés', 'vos sos'. Spain uses 'vosotros' as the informal plural ('vosotros tenéis'), while Latin America says 'ustedes' to everyone; in parts of Colombia even friends say 'usted'.", "Se entienden todas; el curso usa «tú» y «ustedes»."],
    table: {
      head: ["persona", "México", "Argentina", "España"],
      rows: [["tú: tener", "tienes", "tenés", "tienes"], ["tú: ser", "eres", "sos", "eres"], ["tú: hablar", "hablas", "hablás", "hablas"], ["ustedes: tener", "ustedes tienen", "ustedes tienen", "vosotros tenéis"]],
    },
    ex: [["¿Vos sos de Buenos Aires?", "Are you from Buenos Aires? (Argentina)"], ["¿Vosotros queréis un café?", "Do you all want a coffee? (Spain)"]],
    p: ["Recognise these forms, but answer with 'tú' and 'ustedes': the course doesn't accept 'vos' or 'vosotros' forms.", "Reconócelas, pero responde con «tú» y «ustedes»."],
  }),
  card({
    id: "es-g-region-sonidos", cefr: "B2",
    t: ["Tips: how the accents sound", "Tips: cómo suenan los acentos"],
    s: ["Spain says 'z' and soft 'c' like English 'th'; Buenos Aires says 'll' and 'y' like 'sh'.", "España: z como [θ]; Buenos Aires: ll / y como [ʃ]."],
    r: ["Latin America says 'z', 'ce' and 'ci' as [s], while central and northern Spain use the 'th' of 'think': 'gracias' sounds like 'grathias'. In Buenos Aires 'll' and 'y' sound like 'sh' ('calle' like 'cashe'), and in the Caribbean, southern Spain and often Argentina an 's' before a consonant softens to 'h' ('esto' like 'ehto').", "Seseo en Latinoamérica, [θ] en el centro y norte de España, [ʃ] rioplatense y s aspirada."],
    table: {
      head: ["sonido", "México", "Argentina", "España"],
      rows: [["z, ce, ci", "[s]", "[s]", "[θ]"], ["ll, y", "[ʝ]", "[ʃ]", "[ʝ]"], ["s + consonante", "[s]", "[s] o [h]", "[s]; [h] en el sur"]],
    },
    ex: [["Gracias por la cerveza.", "Thanks for the beer."], ["Yo me llamo Guillermo.", "My name is Guillermo."]],
  }),
  card({
    id: "es-g-region-coloquial", cefr: "C1",
    t: ["Tips: everyday slang in three countries", "Tips: lenguaje coloquial en tres países"],
    s: ["'órale', 'dale', 'vale'; 'padre', 'copado', 'guay': the same idea in three countries.", "Mismo sentido, otro país."],
    r: ["Informal words are the most local part of Spanish. Agreeing is '¡Órale!' in Mexico, '¡Dale!' in Argentina and '¡Vale!' in Spain; a job is 'la chamba', 'el laburo' or 'el curro'. Learn to recognise them, and use them with people from that country.", "Reconócelas; úsalas con hablantes de ese país."],
    table: {
      head: ["México", "Argentina", "España"],
      rows: [["¡Órale!", "¡Dale!", "¡Vale!"], ["padre", "copado", "guay"], ["la chamba", "el laburo", "el curro"], ["el chavo", "el pibe", "el chaval"]],
      meanings: [["OK! Let's go!", "¡De acuerdo!"], ["cool", "genial"], ["job (slang)", "trabajo"], ["kid, young guy", "muchacho"]],
    },
    ex: [["¡Qué padre está tu casa!", "Your house is so cool! (Mexico)"], ["Mañana tengo laburo.", "Tomorrow I've got work. (Argentina)"]],
  }),
];
