// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── HOTEL DELLA GUIDA ───────────────────────────────────────────────────────
// Guida dell'Art Resort Galleria Umberto (cartella ar/, indipendente dal Soul Art).
// Per aggiungere un hotel: una voce qui, il logo in img/logo-<id>.png (420×120, sfondo bianco)
// e un manifest-<id>.json (nome e start_url con ?hotel=<id>, per l'icona sul telefono).
// Un campo a null nasconde la sezione corrispondente nella scheda Hotel.
// wifi: true = "chiedere la password in reception"; { name, password } = rete e password scritte nella scheda.
// marker: immagine quadrata del segnaposto (senza, si usa il logo); gold: colore oro della guida (senza, quello del Soul Art).

const HOTELS = {
    galleria: {
        name: "Art Resort Galleria Umberto",
        short: "Art Resort",
        logo: "img/logo-galleria.png",   // logo del sito ufficiale (artresortgalleriaumberto.com), oro su bianco
        marker: "img/marker-galleria.png", // la corona del logo, per il segnaposto rotondo
        gold: "#B68300",                   // oro del sito ufficiale: sostituisce l'oro del Soul Art in tutta la guida
        coor: [40.838388446730654, 14.249294962354945],   // posizione esatta data da Raffaele
        handDistances: false,             // distanze a piedi calcolate dalla posizione dell'hotel
        phone: { href: "tel:+390814976224", label: "+39 081-4976224" },   // dal sito ufficiale
        whatsapp: { href: "https://wa.me/393939124002", label: "+39 393-9124002" },
        addressQuery: "Galleria Umberto I 83 Napoli",
        address: { it: "Galleria Umberto I, 83 \u2013 Napoli", en: "Galleria Umberto I, 83 \u2013 Naples",
                   fr: "Galleria Umberto I, 83 \u2013 Naples", es: "Galleria Umberto I, 83 \u2013 N\u00E1poles", de:"Galleria Umberto I, 83 – Neapel" },
        doorCode: null,
        reception: true,        // reception 24 ore (stesso testo del Soul Art)
        checkin: true,          // check-in dalle 14, check-out entro le 11 (come il Soul Art)
        wifi: { name: "Hotel Art Resort", password: "ArtResort2016" },
        suggestUrl: "https://docs.google.com/forms/d/1Ml4As1oUfNrovUuMROVD-pNZbTii89oovWBoJTb3lC4/viewform"   // modulo Google dei suggerimenti degli ospiti (tasto in fondo alla scheda Hotel); null = nessun tasto
    }
};

const HOTEL_ID = "galleria";   // questa copia della guida (cartella ar/) è solo per l'Art Resort
const CURRENT_HOTEL = HOTELS[HOTEL_ID];
