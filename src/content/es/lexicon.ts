import type { Lexicon } from "../schema";

// Closed-class tokens must match exactly (lowercase; the checker normalises case). Spanish has two
// contractions, al (a + el) and del (de + el), written as whole tokens.
export const lexicon: Lexicon = {
  closedClass: [
    // definite and indefinite articles
    "el", "la", "los", "las", "lo", "un", "una", "unos", "unas",
    // prepositions and contractions
    "a", "de", "en", "con", "sin", "por", "para", "sobre", "entre", "desde", "hasta", "hacia", "contra", "según", "al", "del",
    // subject pronouns (Latin America: ustedes, no vosotros)
    "yo", "tú", "él", "ella", "usted", "nosotros", "nosotras", "ustedes", "ellos", "ellas",
    // object and reflexive pronouns
    "me", "te", "se", "nos", "le", "les", "mí", "ti", "conmigo", "contigo",
    // possessives (agreement is the grammar point)
    "mi", "mis", "tu", "tus", "su", "sus", "nuestro", "nuestra", "nuestros", "nuestras",
    // conjunctions and relatives
    "y", "e", "o", "u", "pero", "que", "si", "porque", "cuando", "como",
    // ser, estar, haber (present)
    "soy", "eres", "es", "somos", "son", "estoy", "estás", "está", "estamos", "están", "hay",
    // negation
    "no", "ni",
  ],
  minimalPairs: [
    // the accent changes the word
    ["si", "sí"], ["tu", "tú"], ["el", "él"], ["mi", "mí"], ["te", "té"], ["se", "sé"], ["mas", "más"],
    ["esta", "está"], ["papa", "papá"], ["como", "cómo"], ["que", "qué"], ["donde", "dónde"],
    ["hablo", "habló"],
    // ñ and rr change the word
    ["ano", "año"], ["pena", "peña"], ["una", "uña"], ["cana", "caña"], ["pero", "perro"], ["caro", "carro"],
    // look-alikes taught in the course
    ["nueve", "nuevo"], ["dos", "doce"], ["tres", "trece"], ["baño", "banco"], ["hay", "ahí"], ["hijo", "hija"],
    ["hermano", "hermana"], ["este", "esta"], ["cerca", "cerda"], ["ser", "ver"],
  ],
  names: ["Ana", "Daniel", "Marta", "Lucía", "Tomás", "Carlos", "Laura", "Pablo", "Sofía", "Diego", "Chicago", "Miami", "Lima", "Bogotá", "Buenos Aires", "Bolívar", "Sol", "Mayo"],
};
