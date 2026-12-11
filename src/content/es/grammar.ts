import type { GrammarPoint } from "../schema";
import { g } from "./b";
import { grammar2 } from "./grammar2";
import { grammar3 } from "./grammar3";
import { grammar4 } from "./grammar4";
import { grammar5 } from "./grammar5";
import { grammar6 } from "./grammar6";
import { grammar7 } from "./grammar7";

// Grammar points for Spanish units 1–6 (content v2.1): the rule, how to work it out, the table,
// examples and the classic mistake for English speakers. Items link to them through `grammar` /
// `ruleId`. Written for English speakers; the Spanish side mirrors it (the contract needs both).
const core: GrammarPoint[] = [
  // ── u01 ──────────────────────────────────────────────────
  {
    id: "es-g-tu-usted",
    lang: "es",
    cefr: "A0",
    title: g("tú and usted: informal and formal 'you'", "«tú» y «usted»"),
    short: g("tú with friends and family; usted with strangers, and the verb as for 'he/she': ¿Cómo está usted?", "«tú» en confianza; «usted» con desconocidos, y el verbo como con «él»: ¿Cómo está usted?"),
    rule: g(
      "tú is for people you're close to: friends, family, children, people your age. usted is the polite form for strangers, older people, shops and offices. usted takes the same verb form as 'he' and 'she', even though it means 'you'.",
      "«tú» es el trato de confianza. «usted» es el trato formal: desconocidos, personas mayores, tiendas y oficinas. «usted» lleva la misma forma verbal que «él» y «ella».",
    ),
    steps: [
      g("Who are you talking to? Friend, family, child → tú. Stranger, older person, official → usted.", "¿Con quién hablas? Amigo, familia, niño → tú. Desconocido, persona mayor → usted."),
      g("If in doubt, start with usted; people will tell you if they prefer tú.", "Si dudas, empieza con «usted»."),
      g("With usted, use the 'he/she' form of the verb: está, se llama, tiene.", "Con «usted», el verbo va como con «él»: está, se llama, tiene."),
    ],
    table: {
      head: ["", "tú", "usted"],
      rows: [
        ["llamarse", "¿Cómo te llamas?", "¿Cómo se llama?"],
        ["estar", "¿Cómo estás?", "¿Cómo está?"],
        ["ser", "¿De dónde eres?", "¿De dónde es?"],
      ],
      meanings: [
        g("to be called: What's your name?", "llamarse"),
        g("to be: How are you?", "estar"),
        g("to be: Where are you from?", "ser"),
      ],
    },
    examples: [
      { target: "Buenos días. ¿Cómo está usted?", gloss: g("Good morning. How are you? (formal)", "Buenos días. ¿Cómo está usted?") },
      { target: "¡Hola! ¿Cómo estás?", gloss: g("Hi! How are you? (informal)", "¡Hola! ¿Cómo estás?") },
    ],
    pitfalls: g(
      "'¿Cómo estás usted?' mixes the two: with usted the verb never ends in -s. Say '¿Cómo está usted?'",
      "«¿Cómo estás usted?» mezcla las dos formas: con «usted» el verbo no lleva -s.",
    ),
  },
  {
    id: "es-g-llamarse",
    lang: "es",
    cefr: "A0",
    title: g("llamarse: saying your name", "«llamarse»: decir el nombre"),
    short: g("me llamo, te llamas, se llama: 'I call myself'. The little word before the verb is part of it.", "me llamo, te llamas, se llama: el pronombre va antes del verbo."),
    rule: g(
      "Spanish says 'I call myself': me llamo Ana. The verb is llamar with a small pronoun in front that matches the person: me, te, se.",
      "En español el nombre se dice con «llamarse»: me llamo Ana. El pronombre (me, te, se) concuerda con la persona.",
    ),
    steps: [
      g("Pick the pronoun: yo → me, tú → te, él / ella / usted → se.", "Elige el pronombre: yo → me, tú → te, usted → se."),
      g("Add the verb form: llamo, llamas, llama.", "Añade la forma del verbo: llamo, llamas, llama."),
    ],
    table: {
      head: ["", "llamarse"],
      rows: [
        ["yo", "me llamo"],
        ["tú", "te llamas"],
        ["él / ella / usted", "se llama"],
      ],
      meanings: [g("my name is", "me llamo"), g("your name is (informal)", "te llamas"), g("his / her / your (formal) name is", "se llama")],
    },
    examples: [
      { target: "Me llamo Daniel.", gloss: g("My name is Daniel.", "Me llamo Daniel.") },
      { target: "¿Cómo se llama usted?", gloss: g("What's your name? (formal)", "¿Cómo se llama usted?") },
    ],
    pitfalls: g("'Yo llamo Ana' means 'I call Ana' (on the phone). Keep the 'me': 'Me llamo Ana.'", "«Yo llamo Ana» significa otra cosa: falta «me»."),
  },
  {
    id: "es-g-ser",
    lang: "es",
    cefr: "A0",
    title: g("ser: to be (who you are)", "«ser»: quién eres"),
    short: g("ser for who or what someone is: soy, eres, es, somos, son.", "«ser» para la identidad: soy, eres, es, somos, son."),
    rule: g(
      "ser is the 'to be' of identity: names, nationality, where you're from, jobs. It is irregular, so learn its forms by heart.",
      "«ser» es el verbo de la identidad: nombre, nacionalidad, origen, profesión. Es irregular.",
    ),
    table: {
      head: ["", "ser"],
      rows: [
        ["yo", "soy"],
        ["tú", "eres"],
        ["él / ella / usted", "es"],
        ["nosotros", "somos"],
        ["ellos / ustedes", "son"],
      ],
      meanings: [g("I am", "soy"), g("you are (informal)", "eres"), g("he / she is; you are (formal)", "es"), g("we are", "somos"), g("they are; you all are", "son")],
    },
    examples: [
      { target: "Soy Lucía. Soy de Chile.", gloss: g("I'm Lucía. I'm from Chile.", "Soy Lucía. Soy de Chile.") },
      { target: "¿Eres Tomás?", gloss: g("Are you Tomás?", "¿Eres Tomás?") },
    ],
    pitfalls: g("Where you're from is ser ('Soy de México'), but where you are now is estar ('Estoy en México').", "El origen va con «ser»; dónde estás ahora, con «estar»."),
  },

  // ── u02 ──────────────────────────────────────────────────
  {
    id: "es-g-adj-genero",
    lang: "es",
    cefr: "A1.1",
    title: g("Nationalities: masculine and feminine", "Nacionalidades: masculino y femenino"),
    short: g("-o → -a (mexicano/mexicana); consonant + a (inglés/inglesa); -e doesn't change (canadiense).", "-o → -a; consonante + a; -e no cambia."),
    rule: g(
      "Adjectives of nationality agree with the person. Those in -o change to -a; those ending in a consonant add -a (and drop a written accent); those in -e are the same for both. They're written in lower case.",
      "Las nacionalidades concuerdan con la persona: -o pasa a -a, tras consonante se añade -a, y en -e no cambian. Van con minúscula.",
    ),
    steps: [
      g("Look at the ending of the masculine form.", "Mira la terminación de la forma masculina."),
      g("-o → -a. Consonant → add -a (inglés → inglesa). -e → no change.", "-o → -a. Consonante → +a. -e → igual."),
      g("For more than one person add -s, or -es after a consonant: ingleses.", "En plural, -s, o -es tras consonante: ingleses."),
    ],
    table: {
      head: ["", "él", "ella"],
      rows: [
        ["-o", "mexicano", "mexicana"],
        ["consonant", "inglés", "inglesa"],
        ["-e", "canadiense", "canadiense"],
      ],
      meanings: [g("Mexican", "mexicano"), g("English", "inglés"), g("Canadian", "canadiense")],
    },
    examples: [
      { target: "Carlos es colombiano y Laura es colombiana.", gloss: g("Carlos is Colombian and Laura is Colombian.", "Carlos es colombiano y Laura es colombiana.") },
      { target: "Emma es inglesa.", gloss: g("Emma is English.", "Emma es inglesa.") },
    ],
    pitfalls: g("Don't capitalize nationalities or languages: 'Soy estadounidense', 'Hablo inglés'.", "Las nacionalidades y los idiomas van con minúscula."),
  },
  {
    id: "es-g-presente",
    lang: "es",
    cefr: "A1.1",
    title: g("Present tense: regular -ar and -ir verbs", "Presente: verbos regulares en -ar e -ir"),
    short: g("Stem + ending: -o, -as/-es, -a/-e, -amos/-imos, -an/-en.", "Raíz + terminación: -o, -as/-es, -a/-e, -amos/-imos, -an/-en."),
    rule: g(
      "Drop -ar or -ir to get the stem (habl-, viv-) and add the ending for the person. The ending shows who is doing it, so the pronoun is usually left out.",
      "Quita -ar o -ir (habl-, viv-) y añade la terminación de la persona. La terminación ya dice quién, así que el pronombre suele omitirse.",
    ),
    steps: [
      g("Find the stem: hablar → habl-, vivir → viv-.", "Busca la raíz: hablar → habl-, vivir → viv-."),
      g("Who is doing it? Pick the person.", "¿Quién lo hace? Elige la persona."),
      g("-ar verbs: -o, -as, -a, -amos, -an. -ir verbs: -o, -es, -e, -imos, -en.", "-ar: -o, -as, -a, -amos, -an. -ir: -o, -es, -e, -imos, -en."),
    ],
    table: {
      head: ["", "hablar", "vivir"],
      rows: [
        ["yo", "hablo", "vivo"],
        ["tú", "hablas", "vives"],
        ["él / ella / usted", "habla", "vive"],
        ["nosotros", "hablamos", "vivimos"],
        ["ellos / ustedes", "hablan", "viven"],
      ],
      meanings: [g("I speak · I live", "yo"), g("you speak · live (informal)", "tú"), g("he / she speaks · lives", "él / ella / usted"), g("we speak · live", "nosotros"), g("they speak · live", "ellos / ustedes")],
    },
    examples: [
      { target: "Hablo inglés y un poco de español.", gloss: g("I speak English and a little Spanish.", "Hablo inglés y un poco de español.") },
      { target: "¿Dónde vives?", gloss: g("Where do you live?", "¿Dónde vives?") },
    ],
    pitfalls: g("No helper verb in questions or negatives: '¿Hablas español?' (Do you speak Spanish?), 'No hablo francés' (I don't speak French).", "En preguntas y negaciones no hay verbo auxiliar: «¿Hablas español?», «No hablo francés»."),
  },

  // ── u03 ──────────────────────────────────────────────────
  {
    id: "es-g-tener",
    lang: "es",
    cefr: "A1.1",
    title: g("tener: to have, and saying your age", "«tener»: tener y la edad"),
    short: g("tengo, tienes, tiene, tenemos, tienen. Age: Tengo veinte años.", "tengo, tienes, tiene, tenemos, tienen. Edad: Tengo veinte años."),
    rule: g(
      "tener is irregular: 'tengo' for I, and e becomes ie in tienes, tiene, tienen. Spanish uses it for age: you 'have' years.",
      "«tener» es irregular: «tengo», y e → ie en tienes, tiene, tienen. La edad se dice con «tener».",
    ),
    steps: [
      g("Age = tener + number + años.", "Edad = tener + número + años."),
      g("Ask: ¿Cuántos años tienes? (tú) / ¿Cuántos años tiene? (usted).", "Pregunta: ¿Cuántos años tienes? / ¿Cuántos años tiene?"),
    ],
    table: {
      head: ["", "tener"],
      rows: [
        ["yo", "tengo"],
        ["tú", "tienes"],
        ["él / ella / usted", "tiene"],
        ["nosotros", "tenemos"],
        ["ellos / ustedes", "tienen"],
      ],
      meanings: [g("I have", "tengo"), g("you have (informal)", "tienes"), g("he / she has; you have (formal)", "tiene"), g("we have", "tenemos"), g("they have; you all have", "tienen")],
    },
    examples: [
      { target: "Tengo veinticinco años.", gloss: g("I'm twenty-five.", "Tengo veinticinco años.") },
      { target: "¿Tienes hermanos?", gloss: g("Do you have brothers or sisters?", "¿Tienes hermanos?") },
    ],
    pitfalls: g("'Soy veinte años' is a classic English-speaker mistake: age always takes tener. 'Tengo veinte años.'", "«Soy veinte años» es un error típico: la edad va con «tener»."),
  },

  // ── u04 ──────────────────────────────────────────────────
  {
    id: "es-g-articulos",
    lang: "es",
    cefr: "A1.1",
    title: g("Articles: el, la, un, una", "Artículos: el, la, un, una"),
    short: g("Every noun is masculine (el, un) or feminine (la, una). Learn the article with the word.", "Todo sustantivo es masculino (el, un) o femenino (la, una)."),
    rule: g(
      "Spanish nouns have a gender. Most ending in -o are masculine and most ending in -a are feminine, but not all: learn el or la with each new word. Feminine nouns starting with a stressed a take el: el agua.",
      "Los sustantivos tienen género. Casi todos en -o son masculinos y en -a femeninos, pero no todos: aprende el artículo con la palabra. Los femeninos con a tónica llevan «el»: el agua.",
    ),
    steps: [
      g("Is the noun masculine or feminine? Check its article in the word list.", "¿Es masculino o femenino?"),
      g("'the': el (m) / la (f). 'a': un (m) / una (f).", "el / la; un / una."),
      g("Plural: los / las, unos / unas.", "Plural: los / las, unos / unas."),
    ],
    table: {
      head: ["", "the", "a / some"],
      rows: [
        ["m", "el café", "un café"],
        ["f", "la galleta", "una galleta"],
        ["m pl", "los cafés", "unos cafés"],
        ["f pl", "las galletas", "unas galletas"],
      ],
      meanings: [g("coffee", "café"), g("cookie", "galleta"), g("coffees", "cafés"), g("cookies", "galletas")],
    },
    examples: [
      { target: "Un café y una galleta, por favor.", gloss: g("A coffee and a cookie, please.", "Un café y una galleta, por favor.") },
      { target: "El agua está fría.", gloss: g("The water is cold.", "El agua está fría.") },
    ],
    pitfalls: g("'el agua' is still feminine: 'el agua fría', and in the plural 'las aguas'.", "«el agua» sigue siendo femenino: el agua fría, las aguas."),
  },
  {
    id: "es-g-plural",
    lang: "es",
    cefr: "A1.1",
    title: g("Plurals", "El plural"),
    short: g("Vowel + s (cafés), consonant + es (panes); el → los, la → las.", "Vocal + s, consonante + es; el → los, la → las."),
    rule: g(
      "Nouns ending in a vowel add -s; nouns ending in a consonant add -es. The article becomes plural too.",
      "Si termina en vocal, se añade -s; si termina en consonante, -es. El artículo también va en plural.",
    ),
    steps: [
      g("Ends in a vowel? Add -s: galleta → galletas.", "¿Termina en vocal? +s."),
      g("Ends in a consonant? Add -es: pan → panes, hotel → hoteles.", "¿Termina en consonante? +es."),
      g("-ción loses its accent: estación → estaciones.", "-ción pierde la tilde: estaciones."),
    ],
    table: {
      head: ["one", "more than one"],
      rows: [
        ["el jugo", "los jugos"],
        ["la galleta", "las galletas"],
        ["el pan", "los panes"],
        ["la estación", "las estaciones"],
      ],
      meanings: [g("juice", "jugo"), g("cookie", "galleta"), g("bread", "pan"), g("station", "estación")],
    },
    examples: [
      { target: "Dos cafés, por favor.", gloss: g("Two coffees, please.", "Dos cafés, por favor.") },
      { target: "Hay dos hoteles.", gloss: g("There are two hotels.", "Hay dos hoteles.") },
    ],
  },
  {
    id: "es-g-querer",
    lang: "es",
    cefr: "A1.1",
    title: g("querer: e → ie", "«querer»: e → ie"),
    short: g("quiero, quieres, quiere, queremos, quieren: e → ie except for 'we'.", "quiero, quieres, quiere, queremos, quieren."),
    rule: g(
      "Some verbs change e to ie in the stressed syllable: quiero, quieres, quiere, quieren. The 'we' form keeps the e: queremos. tener and entender work the same way.",
      "Algunos verbos cambian e → ie en la sílaba tónica: quiero, quieres. «nosotros» mantiene la e: queremos.",
    ),
    table: {
      head: ["", "querer"],
      rows: [
        ["yo", "quiero"],
        ["tú", "quieres"],
        ["él / ella / usted", "quiere"],
        ["nosotros", "queremos"],
        ["ellos / ustedes", "quieren"],
      ],
      meanings: [g("I want", "quiero"), g("you want (informal)", "quieres"), g("he / she wants; you want (formal)", "quiere"), g("we want", "queremos"), g("they want; you all want", "quieren")],
    },
    examples: [
      { target: "Quiero un café, por favor.", gloss: g("I'd like a coffee, please.", "Quiero un café, por favor.") },
      { target: "¿Qué quieres tomar?", gloss: g("What would you like to drink?", "¿Qué quieres tomar?") },
    ],
    pitfalls: g("'Queremos', not 'quieremos': the 'we' form never changes.", "«queremos», no «quieremos»."),
  },

  // ── u05 ──────────────────────────────────────────────────
  {
    id: "es-g-posesivos",
    lang: "es",
    cefr: "A1.1",
    title: g("mi, tu, su: my, your, his, her", "Posesivos: mi, tu, su"),
    short: g("mi / tu / su + one thing; mis / tus / sus + more than one.", "mi / tu / su; en plural mis / tus / sus."),
    rule: g(
      "Possessives agree with the thing owned, not the owner: mis padres (my parents). su can mean his, her, their or the formal your.",
      "El posesivo concuerda con lo poseído: mis padres. «su» puede ser de él, de ella, de ellos o de usted.",
    ),
    steps: [
      g("Who owns it? I → mi, you (tú) → tu, he / she / they / you (usted) → su.", "¿De quién? yo → mi, tú → tu, él / ella / usted → su."),
      g("Is the thing owned plural? Add -s: mis, tus, sus.", "¿Es plural lo poseído? +s."),
    ],
    table: {
      head: ["", "one", "more"],
      rows: [
        ["yo", "mi hijo", "mis hijos"],
        ["tú", "tu hija", "tus hijas"],
        ["él / ella / usted", "su padre", "sus padres"],
      ],
      meanings: [g("my son · sons", "mi hijo · mis hijos"), g("your daughter · daughters", "tu hija · tus hijas"), g("his / her / your father · parents", "su padre · sus padres")],
    },
    examples: [
      { target: "Mi hermana se llama Laura.", gloss: g("My sister's name is Laura.", "Mi hermana se llama Laura.") },
      { target: "Mis padres viven en Lima.", gloss: g("My parents live in Lima.", "Mis padres viven en Lima.") },
    ],
    pitfalls: g("'tu' (your) has no accent; 'tú' (you) does. 'mi' (my) has none; 'mí' (me) does.", "«tu» y «mi» sin tilde; «tú» y «mí» con tilde."),
  },

  // ── u06 ──────────────────────────────────────────────────
  {
    id: "es-g-estar",
    lang: "es",
    cefr: "A1.1",
    title: g("estar and hay: where things are", "«estar» y «hay»"),
    short: g("estar for where a specific thing is (El banco está allí); hay for what exists (Hay un banco).", "«estar» para ubicar algo concreto; «hay» para lo que existe."),
    rule: g(
      "estar tells you where someone or something specific is: El hotel está cerca. hay (there is / there are) introduces something new, with un, una or a number, and never changes form.",
      "«estar» ubica algo concreto: El hotel está cerca. «hay» presenta algo nuevo, con un, una o un número, y no cambia.",
    ),
    steps: [
      g("Specific thing (el, la, a name)? Use estar: ¿Dónde está el baño?", "¿Algo concreto? estar."),
      g("Something new (un, una, a number, nothing)? Use hay: ¿Hay un baño?", "¿Algo nuevo? hay."),
    ],
    table: {
      head: ["", "estar"],
      rows: [
        ["yo", "estoy"],
        ["tú", "estás"],
        ["él / ella / usted", "está"],
        ["nosotros", "estamos"],
        ["ellos / ustedes", "están"],
      ],
      meanings: [g("I am", "estoy"), g("you are (informal)", "estás"), g("he / she / it is; you are (formal)", "está"), g("we are", "estamos"), g("they are; you all are", "están")],
    },
    examples: [
      { target: "¿Dónde está la farmacia?", gloss: g("Where is the pharmacy?", "¿Dónde está la farmacia?") },
      { target: "Hay una farmacia cerca.", gloss: g("There's a pharmacy nearby.", "Hay una farmacia cerca.") },
    ],
    pitfalls: g("'Hay el banco' is wrong: hay goes with un / una. Say 'Hay un banco' or 'El banco está allí'.", "«Hay el banco» está mal: «hay» va con un / una."),
  },
  {
    id: "es-g-ser-estar",
    lang: "es",
    cefr: "A1.1",
    title: g("ser or estar?", "¿«ser» o «estar»?"),
    short: g("ser: who or what (name, origin, job). estar: where, and how right now.", "«ser»: quién o qué. «estar»: dónde y cómo ahora."),
    rule: g(
      "Both mean 'to be'. ser tells who or what someone is: name, nationality, origin, job. estar tells where something is and how someone is at the moment.",
      "Los dos significan «to be». «ser»: identidad, nacionalidad, origen, profesión. «estar»: ubicación y estado del momento.",
    ),
    steps: [
      g("Is it about identity or origin? → ser: Soy de México.", "¿Identidad u origen? → ser."),
      g("Is it about a place or how someone feels now? → estar: Estoy en Chicago. Estoy bien.", "¿Lugar o estado? → estar."),
    ],
    table: {
      head: ["", "ser", "estar"],
      rows: [
        ["yo", "Soy Ana.", "Estoy bien."],
        ["origen / lugar", "Soy de Perú.", "Estoy en Lima."],
        ["él", "Es mi padre.", "Está en casa."],
      ],
      meanings: [g("I'm Ana. · I'm fine.", "Soy Ana. · Estoy bien."), g("I'm from Peru. · I'm in Lima.", "Soy de Perú. · Estoy en Lima."), g("He's my father. · He's at home.", "Es mi padre. · Está en casa.")],
    },
    examples: [
      { target: "Soy de México, pero estoy en Chicago.", gloss: g("I'm from Mexico, but I'm in Chicago.", "Soy de México, pero estoy en Chicago.") },
      { target: "¿Dónde está el baño?", gloss: g("Where is the bathroom?", "¿Dónde está el baño?") },
    ],
    pitfalls: g("'Soy bien' and '¿Dónde es el baño?' are classic mistakes: feelings and locations take estar.", "«Soy bien» y «¿Dónde es el baño?» son errores típicos: van con «estar»."),
  },
];

export const grammar: GrammarPoint[] = [...core, ...grammar2, ...grammar3, ...grammar4, ...grammar5, ...grammar6, ...grammar7];
