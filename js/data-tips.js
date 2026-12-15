// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── CONSIGLI DELLO STAFF (BOZZA) ─────────────────────────────────────────────
// Domande frequenti degli ospiti, organizzate per situazione.
// type "route":  percorso a piedi; le tappe (id di POI_DATA) vengono unite da una linea sulla mappa
// type "places": luoghi consigliati, numerati sulla mappa senza linea
// type "info":   solo testo (es. ristoranti, ancora da compilare)
// Testi in bozza: italiano e inglese; francese e spagnolo da tradurre.

const TIPS_UPDATED = { it:"Ultimo controllo: dicembre 2026", en:"Last checked: December 2026" };

const TIPS_UI = {
    it: { title:"Consigli dello staff", showMap:"Mostra sulla mappa", hideMap:"Nascondi dalla mappa", ask:"Chiedi alla reception", notFound:"Non trovi quello che cerchi?", stops:"Tappe", draft:"BOZZA – non pubblicata" },
    en: { title:"Staff tips", showMap:"Show on map", hideMap:"Hide from map", ask:"Ask reception", notFound:"Can't find what you need?", stops:"Stops", draft:"DRAFT – not published" }
};

const TIPS = [
    {
        id: "halfday",
        type: "route",
        q:    { it:"Ho mezza giornata: cosa vedo?", en:"I have half a day: what should I see?" },
        lead: { it:"Il centro storico a piedi, circa 3–4 ore con le visite. Si parte dall'hotel e si torna in metro da Museo o Dante.",
                en:"The historic centre on foot, about 3–4 hours including visits. Start from the hotel and come back by metro from Museo or Dante." },
        stops: ["gesunuovo", "santachiara", "sansevero", "sangregorio", "duomo"],
        note: { it:"Cappella Sansevero: meglio prenotare online, la coda può essere lunga.",
                en:"Cappella Sansevero: better to book online, the queue can be long." }
    },
    {
        id: "rain",
        type: "places",
        q:    { it:"Piove: cosa vedo al coperto?", en:"It's raining: what can I see indoors?" },
        lead: { it:"Luoghi al chiuso vicini all'hotel, tutti raggiungibili a piedi o con una fermata di metro.",
                en:"Indoor places close to the hotel, all within walking distance or one metro stop." },
        stops: ["museo", "sotterranea", "sansevero", "galleria", "teatrosancarlo"]
    },
    {
        id: "dinner",
        type: "info",
        q:    { it:"Dove ceno stasera?", en:"Where can I have dinner tonight?" },
        lead: { it:"Qui andranno i ristoranti scelti dallo staff, con tipo di cucina, prezzo, giorno di chiusura e se serve prenotare.",
                en:"The restaurants chosen by our staff will go here, with cuisine, price, closing day and whether to book." },
        example: [
            { name:"[Nome ristorante]", kind:{ it:"Pizzeria · €", en:"Pizzeria · €" }, closed:{ it:"Chiuso la domenica", en:"Closed on Sunday" }, book:{ it:"Senza prenotazione", en:"No booking needed" } },
            { name:"[Nome ristorante]", kind:{ it:"Trattoria · €€", en:"Trattoria · €€" }, closed:{ it:"Chiuso il lunedì", en:"Closed on Monday" }, book:{ it:"Meglio prenotare", en:"Better to book" } }
        ]
    }
];
