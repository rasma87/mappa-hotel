// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── Soul Art Hotel – AVVISI IN CIMA ALLA GUIDA ──────────────────────────────
// Un avviso compare come riquadro scuro in alto sulla mappa (es. sciopero, funicolare chiusa).
// Per aggiungerne uno: copiare l'esempio qui sotto, togliere le // e cambiare id, date e testo.
//   id     — un nome unico (se l'ospite chiude l'avviso, non lo rivede più)
//   dal/al — date "AAAA-MM-GG", comprese; senza "al" resta finché non lo si cancella da qui
//   testo  — nelle 4 lingue (se ne manca una si usa l'inglese)
//   tipo   — facoltativo: "meteo" per un'allerta meteo (icona temporale e titolo "Allerta meteo")
//   livello — solo per le allerte meteo: "gialla", "arancione" o "rossa" (colore del bordo e titolo)
// Senza avvisi la lista resta vuota e non compare nulla.
// Sito con le allerte meteo ufficiali: link nella scheda del meteo e sotto ogni allerta meteo
// (un'allerta può avere un suo link con  link:"https://..." )
const ALLERTE_URL = "https://www.comune.napoli.it/";

const AVVISI = [
    // { id:"sciopero-2027-01-10", dal:"2027-01-10", al:"2027-01-10",
    //   testo:{ it:"Oggi sciopero dei trasporti: metro e funicolari possono fermarsi.",
    //           en:"Transport strike today: metro and funiculars may stop.",
    //           fr:"Grève des transports aujourd'hui : métro et funiculaires peuvent s'arrêter.",
    //           es:"Huelga de transporte hoy: el metro y los funiculares pueden detenerse.", de:"Heute Streik im Nahverkehr: Metro und Standseilbahnen können ausfallen." } },
    // { id:"allerta-2027-01-12", tipo:"meteo", livello:"arancione", dal:"2027-01-12", al:"2027-01-13",
    //   testo:{ it:"Temporali forti e vento: evita il lungomare e i parchi; traghetti e aliscafi possono essere sospesi.",
    //           en:"Strong storms and wind: avoid the seafront and parks; ferries and hydrofoils may be cancelled.",
    //           fr:"Orages violents et vent : évitez le front de mer et les parcs ; ferries et hydroglisseurs peuvent être annulés.",
    //           es:"Tormentas fuertes y viento: evita el paseo marítimo y los parques; ferris y aliscafos pueden suspenderse.", de:"Starke Gewitter und Wind: Uferpromenade und Parks meiden; Fähren und Tragflügelboote können ausfallen." } },
];
