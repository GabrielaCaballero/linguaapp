import type { PlacementItem } from "../schema";
import { spreadAnswers } from "../build";
import { g } from "./b";

// 42 items · 6 per band (A0, A1.1, A1.2, A2, B1, B2, C1) · per band: 2 vocab, 2 grammar, 1 listening,
// 1 reading. Units now run A0–C1; only A0/A1.1 items seed unit items. Options are authored with the key
// first; spreadAnswers() rotates them deterministically.
// b: A0 −2.5 · A1.1 −1.5 · A1.2 −0.5 · A2 +0.5 · B1 +1.5 · B2 +2.5 · C1 +3.3 (±0.4 within band).
const MEAN = g("What does it mean?", "¿Qué significa?");
const DONE = g("Complete the sentence.", "Completa la frase.");
const HEAR = g("What did you hear?", "¿Qué escuchaste?");

const bank: PlacementItem[] = [
  // ── A0 ─────────────────────────────────────────────────────
  {
    id: "es-p-01", lang: "es", cefr: "A0", b: -2.8, skill: "vocab", kind: "mcq", stem: "Buenas noches.",
    mcq: { prompt: MEAN, options: [g("Good evening / Good night.", "Buenas noches."), g("Good morning.", "Buenos días."), g("Goodbye.", "Adiós."), g("Thank you.", "Gracias.")], answer: 0 },
    seeds: ["es-u01-buenas-noches", "es-u01-buenos-dias", "es-u01-buenas-tardes"],
  },
  {
    id: "es-p-02", lang: "es", cefr: "A0", b: -2.3, skill: "vocab", kind: "mcq", stem: "De nada.",
    mcq: { prompt: MEAN, options: [g("You're welcome.", "De nada."), g("Please.", "Por favor."), g("Nothing to say.", "Nada que decir."), g("Sorry.", "Perdón.")], answer: 0 },
    seeds: ["es-u01-de-nada", "es-u01-gracias", "es-u01-por-favor"],
  },
  {
    id: "es-p-03", lang: "es", cefr: "A0", b: -2.6, skill: "grammar", kind: "cloze", stem: "Hola, ___ llamo Ana.",
    mcq: { prompt: DONE, options: ["me", "te", "se", "mi"], answer: 0 },
    seeds: ["es-u01-me-llamo", "es-u01-llamarse"],
  },
  {
    id: "es-p-04", lang: "es", cefr: "A0", b: -2.2, skill: "grammar", kind: "mcq",
    mcq: {
      prompt: g("At a bank, you ask an older woman you don't know how she is:", "En un banco le preguntas a una señora mayor que no conoces cómo está:"),
      options: ["¿Cómo está usted?", "¿Cómo estás?", "¿Cómo estás usted?", "¿Cómo eres?"],
      answer: 0,
    },
    seeds: ["es-u01-pat-tu-usted", "es-u01-como-esta-usted", "es-u01-como-estas"],
  },
  {
    id: "es-p-05", lang: "es", cefr: "A0", b: -2.5, skill: "listening", kind: "listen", spoken: "Hasta mañana.",
    mcq: { prompt: HEAR, options: [g("See you tomorrow.", "Hasta mañana."), g("See you later.", "Hasta luego."), g("Good morning.", "Buenos días."), g("Nice to meet you.", "Mucho gusto.")], answer: 0 },
    seeds: ["es-u01-hasta-manana", "es-u01-hasta-luego"],
  },
  {
    id: "es-p-06", lang: "es", cefr: "A0", b: -2.4, skill: "reading", kind: "mcq", stem: "—¿Cómo te llamas?\n—Soy Daniel. Mucho gusto.",
    mcq: { prompt: g("What is Daniel saying?", "¿Qué dice Daniel?"), options: [g("His name, and 'nice to meet you'", "Su nombre y «mucho gusto»"), g("Where he is from", "De dónde es"), g("That he doesn't understand", "Que no entiende"), g("Goodbye", "Adiós")], answer: 0 },
    seeds: ["es-u01-como-te-llamas", "es-u01-mucho-gusto", "es-u01-soy-lucia"],
  },

  // ── A1.1 ───────────────────────────────────────────────────
  {
    id: "es-p-07", lang: "es", cefr: "A1.1", b: -1.8, skill: "vocab", kind: "mcq", stem: "la hermana",
    mcq: { prompt: MEAN, options: [g("the sister", "la hermana"), g("the mother", "la madre"), g("the daughter", "la hija"), g("the grandmother", "la abuela")], answer: 0 },
    seeds: ["es-u05-la-hermana", "es-u05-el-hermano"],
  },
  {
    id: "es-p-08", lang: "es", cefr: "A1.1", b: -1.3, skill: "vocab", kind: "mcq", stem: "¿Cuánto cuesta?",
    mcq: { prompt: MEAN, options: [g("How much is it?", "¿Cuánto cuesta?"), g("How old are you?", "¿Cuántos años tienes?"), g("Where is it?", "¿Dónde está?"), g("What time is it?", "¿Qué hora es?")], answer: 0 },
    seeds: ["es-u03-cuanto-cuesta", "es-u03-cuesta-diez"],
  },
  {
    id: "es-p-09", lang: "es", cefr: "A1.1", b: -1.6, skill: "grammar", kind: "cloze", stem: "Yo ___ treinta años.",
    mcq: { prompt: DONE, options: ["tengo", "soy", "estoy", "tiene"], answer: 0 },
    seeds: ["es-u03-tengo-anos", "es-u03-pat-tener-anos", "es-u03-tener"],
  },
  {
    id: "es-p-10", lang: "es", cefr: "A1.1", b: -1.2, skill: "grammar", kind: "cloze", stem: "Perdón, ¿dónde ___ la estación?",
    mcq: { prompt: DONE, options: ["está", "es", "hay", "estás"], answer: 0 },
    seeds: ["es-u06-pat-estar-hay", "es-u06-donde-esta-el-bano", "es-u06-estar"],
  },
  {
    id: "es-p-11", lang: "es", cefr: "A1.1", b: -1.5, skill: "listening", kind: "listen", spoken: "Soy de México, pero vivo en Chicago.",
    mcq: { prompt: g("Where does the speaker live?", "¿Dónde vive la persona?"), options: [g("In Chicago", "En Chicago"), g("In Mexico", "En México"), g("In Chile", "En Chile"), g("In Colombia", "En Colombia")], answer: 0 },
    seeds: ["es-u02-vivo-en", "es-u02-soy-de", "es-u02-pero"],
  },
  {
    id: "es-p-12", lang: "es", cefr: "A1.1", b: -1.4, skill: "reading", kind: "mcq", stem: "Mis padres viven en Quito. Tengo una hermana; ella vive en Madrid con su esposo.",
    mcq: { prompt: g("Who lives in Madrid?", "¿Quién vive en Madrid?"), options: [g("The writer's sister and her husband", "La hermana y su esposo"), g("The writer's parents", "Los padres"), g("The writer", "La persona que escribe"), g("The writer's brother", "El hermano")], answer: 0 },
    seeds: ["es-u05-pat-posesivos", "es-u05-los-padres", "es-u05-el-esposo"],
  },

  // ── A1.2 ───────────────────────────────────────────────────
  {
    id: "es-p-13", lang: "es", cefr: "A1.2", b: -0.7, skill: "vocab", kind: "mcq", stem: "el desayuno",
    mcq: { prompt: MEAN, options: [g("breakfast", "el desayuno"), g("dinner", "la cena"), g("lunch", "el almuerzo"), g("a snack", "la merienda")], answer: 0 },
  },
  {
    id: "es-p-14", lang: "es", cefr: "A1.2", b: -0.3, skill: "vocab", kind: "mcq", stem: "Me levanto temprano.",
    mcq: { prompt: MEAN, options: [g("I get up early.", "Me levanto temprano."), g("I go to bed late.", "Me acuesto tarde."), g("I'm always late.", "Siempre llego tarde."), g("I wash early.", "Me lavo temprano.")], answer: 0 },
  },
  {
    id: "es-p-15", lang: "es", cefr: "A1.2", b: -0.6, skill: "grammar", kind: "cloze", stem: "A mí me ___ las películas de terror.",
    mcq: { prompt: DONE, options: ["gustan", "gusta", "gusto", "gustas"], answer: 0 },
  },
  {
    id: "es-p-16", lang: "es", cefr: "A1.2", b: -0.2, skill: "grammar", kind: "cloze", stem: "Mañana ___ a visitar a mi abuela.",
    mcq: { prompt: DONE, options: ["voy", "vas", "iré a", "fui"], answer: 0 },
  },
  {
    id: "es-p-17", lang: "es", cefr: "A1.2", b: -0.5, skill: "listening", kind: "listen", spoken: "Los sábados me levanto a las diez y desayuno con mi familia.",
    mcq: { prompt: g("What does the speaker do on Saturdays?", "¿Qué hace los sábados?"), options: [g("Gets up at ten and has breakfast with family", "Se levanta a las diez y desayuna en familia"), g("Gets up at two and works", "Se levanta a las dos y trabaja"), g("Has dinner with friends at ten", "Cena con amigos a las diez"), g("Goes to bed at ten", "Se acuesta a las diez")], answer: 0 },
  },
  {
    id: "es-p-18", lang: "es", cefr: "A1.2", b: -0.4, skill: "reading", kind: "mcq", stem: "Hola, Pedro: no puedo ir al cine hoy porque tengo que trabajar. ¿Vamos el viernes? Un abrazo, Marta.",
    mcq: { prompt: g("Why is Marta writing?", "¿Por qué escribe Marta?"), options: [g("To move the cinema plan to Friday", "Para cambiar el cine al viernes"), g("To invite Pedro to her work", "Para invitar a Pedro a su trabajo"), g("To say she's sick", "Para decir que está enferma"), g("To buy tickets for today", "Para comprar entradas para hoy")], answer: 0 },
  },

  // ── A2 ─────────────────────────────────────────────────────
  {
    id: "es-p-19", lang: "es", cefr: "A2", b: 0.3, skill: "vocab", kind: "mcq", stem: "Estoy embarazada.",
    mcq: { prompt: MEAN, options: [g("I'm pregnant.", "Estoy embarazada."), g("I'm embarrassed.", "Tengo vergüenza."), g("I'm in a hurry.", "Tengo prisa."), g("I'm bored.", "Estoy aburrida.")], answer: 0 },
  },
  {
    id: "es-p-20", lang: "es", cefr: "A2", b: 0.7, skill: "vocab", kind: "mcq", stem: "Ya reservé el vuelo.",
    mcq: { prompt: MEAN, options: [g("I've already booked the flight.", "Ya reservé el vuelo."), g("I'm still looking for the flight.", "Todavía busco el vuelo."), g("I missed the flight.", "Perdí el vuelo."), g("The flight is full.", "El vuelo está lleno.")], answer: 0 },
  },
  {
    id: "es-p-21", lang: "es", cefr: "A2", b: 0.4, skill: "grammar", kind: "cloze", stem: "Ayer ___ al mercado con mi hermana.",
    mcq: { prompt: DONE, options: ["fui", "voy", "iba a", "fue"], answer: 0 },
  },
  {
    id: "es-p-22", lang: "es", cefr: "A2", b: 0.8, skill: "grammar", kind: "cloze", stem: "Este café es ___ caro que el otro.",
    mcq: { prompt: DONE, options: ["más", "muy", "tan", "mucho"], answer: 0 },
  },
  {
    id: "es-p-23", lang: "es", cefr: "A2", b: 0.5, skill: "listening", kind: "listen", spoken: "El año pasado viajamos a Cartagena y nos quedamos dos semanas en un hotel cerca de la playa.",
    mcq: { prompt: g("How long did they stay?", "¿Cuánto tiempo se quedaron?"), options: [g("Two weeks", "Dos semanas"), g("Two days", "Dos días"), g("A year", "Un año"), g("Ten days", "Diez días")], answer: 0 },
  },
  {
    id: "es-p-24", lang: "es", cefr: "A2", b: 0.2, skill: "reading", kind: "mcq", stem: "Se alquila departamento de dos habitaciones, cerca del metro. No se permiten mascotas.",
    mcq: { prompt: g("What does the ad say?", "¿Qué dice el anuncio?"), options: [g("A two-bedroom apartment for rent; no pets", "Se alquila un departamento de dos habitaciones; sin mascotas"), g("A two-bedroom apartment for sale; pets welcome", "Se vende un departamento; se aceptan mascotas"), g("A room in a shared house near the beach", "Una habitación compartida cerca de la playa"), g("A job at a metro station", "Un trabajo en el metro")], answer: 0 },
  },

  // ── B1 ─────────────────────────────────────────────────────
  {
    id: "es-p-25", lang: "es", cefr: "B1", b: 1.3, skill: "vocab", kind: "mcq", stem: "Me di cuenta de que había perdido las llaves.",
    mcq: { prompt: MEAN, options: [g("I realized I had lost the keys.", "Me di cuenta de que había perdido las llaves."), g("I gave him the keys I had found.", "Le di las llaves que había encontrado."), g("I counted the keys I had.", "Conté las llaves que tenía."), g("I told him I had lost the keys.", "Le dije que había perdido las llaves.")], answer: 0 },
  },
  {
    id: "es-p-26", lang: "es", cefr: "B1", b: 1.7, skill: "vocab", kind: "mcq", stem: "Al final, la reunión se suspendió.",
    mcq: { prompt: MEAN, options: [g("In the end, the meeting was called off.", "Al final, la reunión se canceló."), g("In the end, the meeting was a success.", "Al final, la reunión salió bien."), g("In the end, the meeting was a failure.", "Al final, la reunión fue un fracaso."), g("Finally, the meeting started.", "Por fin empezó la reunión.")], answer: 0 },
  },
  {
    id: "es-p-27", lang: "es", cefr: "B1", b: 1.4, skill: "grammar", kind: "cloze", stem: "Cuando era niña, ___ todos los veranos en la playa.",
    mcq: { prompt: DONE, options: ["pasaba", "pasé", "pasaré", "pase"], answer: 0 },
  },
  {
    id: "es-p-28", lang: "es", cefr: "B1", b: 1.8, skill: "grammar", kind: "cloze", stem: "Quiero que tú ___ conmigo a la fiesta.",
    mcq: { prompt: DONE, options: ["vengas", "vienes", "venir", "vendrás"], answer: 0 },
  },
  {
    id: "es-p-29", lang: "es", cefr: "B1", b: 1.5, skill: "listening", kind: "listen", spoken: "Te llamé anoche, pero no contestaste. ¿Estabas ocupado o ya estabas durmiendo?",
    mcq: { prompt: g("What does the speaker want to know?", "¿Qué quiere saber?"), options: [g("Why the other person didn't answer last night", "Por qué no contestó anoche"), g("Whether the other person is free tonight", "Si está libre esta noche"), g("When the other person goes to bed", "A qué hora se acuesta"), g("Who called last night", "Quién llamó anoche")], answer: 0 },
  },
  {
    id: "es-p-30", lang: "es", cefr: "B1", b: 1.2, skill: "reading", kind: "mcq", stem: "Aunque llovió toda la mañana, el partido no se canceló: los jugadores salieron a la cancha a las tres, como estaba previsto.",
    mcq: { prompt: g("What happened to the match?", "¿Qué pasó con el partido?"), options: [g("It was played at three, as planned", "Se jugó a las tres, como estaba previsto"), g("It was cancelled because of the rain", "Se canceló por la lluvia"), g("It was moved to the morning", "Se pasó a la mañana"), g("The players didn't show up", "Los jugadores no fueron")], answer: 0 },
  },

  // ── B2 ─────────────────────────────────────────────────────
  {
    id: "es-p-31", lang: "es", cefr: "B2", b: 2.3, skill: "vocab", kind: "mcq", stem: "No hay que darle tantas vueltas.",
    mcq: { prompt: MEAN, options: [g("There's no need to overthink it.", "No hay que pensarlo tanto."), g("You don't have to walk around it so much.", "No hay que caminar tanto."), g("Don't give it back so many times.", "No hay que devolverlo tantas veces."), g("There aren't many turns left.", "No quedan muchas vueltas.")], answer: 0 },
  },
  {
    id: "es-p-32", lang: "es", cefr: "B2", b: 2.7, skill: "vocab", kind: "mcq", stem: "Su propuesta fue acogida con escepticismo.",
    mcq: { prompt: MEAN, options: [g("Her proposal was received with skepticism.", "Su propuesta se recibió con escepticismo."), g("Her proposal was welcomed with enthusiasm.", "Su propuesta se recibió con entusiasmo."), g("Her proposal was rejected outright.", "Su propuesta se rechazó de plano."), g("Her proposal was sent to a skeptic.", "Su propuesta se envió a un escéptico.")], answer: 0 },
  },
  {
    id: "es-p-33", lang: "es", cefr: "B2", b: 2.4, skill: "grammar", kind: "cloze", stem: "Si ___ más tiempo, aprendería a tocar la guitarra.",
    mcq: { prompt: DONE, options: ["tuviera", "tengo", "tendría", "tenga"], answer: 0 },
  },
  {
    id: "es-p-34", lang: "es", cefr: "B2", b: 2.8, skill: "grammar", kind: "cloze", stem: "Me sorprendió que no ___ a la reunión.",
    mcq: { prompt: DONE, options: ["vinieras", "vienes", "viniste", "vengas"], answer: 0 },
  },
  {
    id: "es-p-35", lang: "es", cefr: "B2", b: 2.5, skill: "listening", kind: "listen", spoken: "De haber sabido que el museo cerraba los lunes, habríamos ido el domingo.",
    mcq: { prompt: g("What does the speaker regret?", "¿Qué lamenta?"), options: [g("Not going on Sunday, because the museum was closed Monday", "No haber ido el domingo, porque el lunes estaba cerrado"), g("Going to the museum on Sunday", "Haber ido al museo el domingo"), g("Not knowing the museum's address", "No saber la dirección del museo"), g("That the museum is closed on Sundays", "Que el museo cierre los domingos")], answer: 0 },
  },
  {
    id: "es-p-36", lang: "es", cefr: "B2", b: 2.2, skill: "reading", kind: "mcq", stem: "Pese a las críticas iniciales, la nueva línea de tren ha reducido a la mitad el tiempo de viaje entre ambas ciudades, lo que ha terminado por convencer a los más escépticos.",
    mcq: { prompt: g("What does the text say about the new train line?", "¿Qué dice el texto de la nueva línea de tren?"), options: [g("It halved travel time and won over the skeptics", "Redujo el viaje a la mitad y convenció a los escépticos"), g("It was criticized and then cancelled", "Fue criticada y luego cancelada"), g("It doubled travel time between the cities", "Duplicó el tiempo de viaje"), g("The skeptics are still against it", "Los escépticos siguen en contra")], answer: 0 },
  },
  // ── C1 ─────────────────────────────────────────────────────
  {
    id: "es-p-37", lang: "es", cefr: "C1", b: 3.1, skill: "vocab", kind: "mcq", stem: "La reforma ha quedado en papel mojado.",
    mcq: { prompt: MEAN, options: [g("The reform has come to nothing in practice.", "La reforma no se ha aplicado."), g("The reform was printed on wet paper.", "La reforma se imprimió en papel húmedo."), g("The reform has been approved in writing.", "La reforma se aprobó por escrito."), g("The reform is still being drafted.", "La reforma aún se está redactando.")], answer: 0 },
  },
  {
    id: "es-p-38", lang: "es", cefr: "C1", b: 3.5, skill: "vocab", kind: "mcq", stem: "El ministro se escudó en tecnicismos para no responder.",
    mcq: { prompt: MEAN, options: [g("The minister hid behind technicalities to avoid answering.", "El ministro usó tecnicismos como excusa para no responder."), g("The minister explained the technical details clearly.", "El ministro explicó claramente los detalles técnicos."), g("The minister asked technicians to answer for him.", "El ministro pidió a los técnicos que respondieran."), g("The minister defended the technicians.", "El ministro defendió a los técnicos.")], answer: 0 },
  },
  {
    id: "es-p-39", lang: "es", cefr: "C1", b: 3.2, skill: "grammar", kind: "cloze", stem: "No firmaremos el acuerdo a menos que ___ la cláusula de penalización.",
    mcq: { prompt: DONE, options: ["eliminen", "eliminan", "eliminarán", "eliminarían"], answer: 0 },
  },
  {
    id: "es-p-40", lang: "es", cefr: "C1", b: 3.6, skill: "grammar", kind: "cloze", stem: "Es una ciudad ___ calles conservan el trazado medieval.",
    mcq: { prompt: DONE, options: ["cuyas", "cuya", "que sus", "cuyos"], answer: 0 },
  },
  {
    id: "es-p-41", lang: "es", cefr: "C1", b: 3.0, skill: "listening", kind: "listen", spoken: "Por mucho que insistan, no pienso cambiar de opinión; de haberlo sabido antes, ni siquiera habría aceptado la reunión.",
    mcq: { prompt: g("What is the speaker's position?", "¿Cuál es la postura del hablante?"), options: [g("Firm: they won't change their mind and regret agreeing to meet", "Firme: no cambiará de opinión y lamenta haber aceptado la reunión"), g("Open to persuasion if they insist", "Abierto a cambiar si insisten"), g("Happy they agreed to the meeting", "Contento de haber aceptado la reunión"), g("Unsure what was decided", "No sabe qué se decidió")], answer: 0 },
  },
  {
    id: "es-p-42", lang: "es", cefr: "C1", b: 3.4, skill: "reading", kind: "mcq", stem: "Si bien el informe reconoce avances en materia de empleo, advierte de que, de no corregirse la brecha salarial, los logros alcanzados podrían quedar en entredicho.",
    mcq: { prompt: g("What does the report warn about?", "¿De qué advierte el informe?"), options: [g("Progress could be undermined if the wage gap isn't fixed", "Los avances peligran si no se corrige la brecha salarial"), g("Employment has not improved at all", "El empleo no ha mejorado nada"), g("The wage gap has already been closed", "La brecha salarial ya se ha cerrado"), g("The report's figures are unreliable", "Las cifras del informe no son fiables")], answer: 0 },
  },
];

export const placement: PlacementItem[] = spreadAnswers(bank);
