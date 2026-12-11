import type { Item, Region } from "../schema";

// Regional Spanish (decisions.md 2026-12-11). Words, phrases and core sentences keep one neutral
// Latin-American voice, so beginners hear one model. Dialogues and listening texts get a speaker
// from Mexico, Argentina or Spain, introduced gradually: none in A0–A1.1, a few in A1.2, mixed in
// A2, all from B1. Each region is chosen to fit the text's own words (Spain: coche, ayuntamiento,
// suspender; Mexico: ahorita, carro; Argentina: Montevideo, ¿Viste…?). `accent` picks the
// recording voice (scripts/tts/voices.json) and the on-screen label.
export const ACCENTS: Record<string, Region> = {
  // A1.2
  "es-u08-dlg-invitacion": "MX",
  "es-u09-lis-mercado": "MX",
  // A2
  "es-u10-lis-finde": "AR",
  "es-u10-dlg-finde": "MX",
  "es-u11-lis-infancia": "ES",
  "es-u11-dlg-infancia": "MX",
  "es-u12-dlg-hotel": "AR",
  // B1
  "es-u13-lis-farmacia": "MX",
  "es-u13-dlg-medico": "AR",
  "es-u14-lis-oferta": "ES",
  "es-u14-dlg-entrevista": "MX",
  "es-u15-lis-opinion": "AR",
  "es-u15-dlg-debate": "ES",
  "es-u16-lis-historia": "MX",
  "es-u16-dlg-historia": "ES",
  "es-u17-lis-suenos": "AR",
  "es-u17-dlg-loteria": "ES",
  "es-u18-lis-noticia": "MX",
  "es-u18-dlg-reciclaje": "ES",
  // B2
  "es-u19-lis-correo": "AR",
  "es-u19-dlg-entrevista-b2": "MX",
  "es-u20-lis-noticia-b2": "MX",
  "es-u20-dlg-noticias": "AR",
  "es-u21-lis-arrepentimiento": "AR",
  "es-u21-dlg-examen": "ES",
  "es-u22-lis-critica": "ES",
  "es-u22-dlg-museo": "MX",
  "es-u23-lis-debate": "MX",
  "es-u23-dlg-debate-b2": "ES",
  "es-u24-lis-coloquial": "MX",
  "es-u24-dlg-coloquial": "ES",
  // C1
  "es-u25-lis-negociacion": "MX",
  "es-u25-dlg-negociacion": "AR",
  "es-u26-lis-elecciones": "ES",
  "es-u26-dlg-politica": "ES",
  "es-u27-lis-academico": "MX",
  "es-u27-dlg-tutora": "ES",
  "es-u28-lis-ironia": "ES",
  "es-u28-dlg-ironia": "MX",
  "es-u29-lis-economia": "AR",
  "es-u29-dlg-hipoteca": "ES",
  "es-u30-lis-literatura": "MX",
  "es-u30-dlg-club-lectura": "AR",
};

/** How Mexico, Argentina or Spain say an item. Standard forms are also accepted as answers;
 *  `dialect` ones (voseo, vosotros) are tips only: the learner answers with tú and ustedes. */
export const VARIANTS: Record<string, NonNullable<Item["variants"]>> = {
  "es-u04-el-jugo": [{ region: "ES", text: "el zumo" }],
  "es-u09-la-papa": [{ region: "ES", text: "la patata" }],
  "es-u12-el-boleto": [{ region: "ES", text: "el billete" }],
  "es-u15-tienes-razon": [{ region: "AR", text: "Tenés razón.", dialect: true }],
  "es-u24-la-plata": [{ region: "ES", text: "la pasta" }],
};
