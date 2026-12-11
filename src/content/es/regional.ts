import type { Item } from "../schema";

// Regional Spanish (decisions.md 2026-12-11), text only: how Mexico, Argentina or Spain say an item.
// Recordings stay in the one neutral voice (regional voices were tried and dropped).
/** How Mexico, Argentina or Spain say an item. Standard forms are also accepted as answers;
 *  `dialect` ones (voseo, vosotros) are tips only: the learner answers with tú and ustedes. */
export const VARIANTS: Record<string, NonNullable<Item["variants"]>> = {
  "es-u04-el-jugo": [{ region: "ES", text: "el zumo" }],
  "es-u09-la-papa": [{ region: "ES", text: "la patata" }],
  "es-u12-el-boleto": [{ region: "ES", text: "el billete" }],
  "es-u15-tienes-razon": [{ region: "AR", text: "Tenés razón.", dialect: true }],
  "es-u24-la-plata": [{ region: "ES", text: "la pasta" }],
};
