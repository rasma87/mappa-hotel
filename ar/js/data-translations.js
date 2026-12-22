// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── Soul Art Hotel – TRANSLATIONS ──────────────────────────────────────────
// MOBILE_TAB_LABELS · HOTEL_STRINGS · T · WEATHER_UI

// ── MOBILE TAB LABEL TRANSLATIONS ────────────────────────────────────────────
const MOBILE_TAB_LABELS = {
    en: { map:"Map", places:"Places", transit:"Transport", hotel:"Hotel" },
    it: { map:"Mappa", places:"Luoghi", transit:"Trasporti", hotel:"Hotel" },
    fr: { map:"Carte", places:"Lieux", transit:"Transports", hotel:"H\u00F4tel" },
    es: { map:"Mapa", places:"Lugares", transit:"Transportes", hotel:"Hotel" },
    de: { map:"Karte", places:"Orte", transit:"Verkehr", hotel:"Hotel" }
};


const HOTEL_STRINGS = {
    en: {
        reception_title: "Reception",
        reception_desc: "Open 24 hours, 7 days a week",
        reception_badge: "24/7",
        door_title: "Front Door Code",
        door_sub: "Enter the code on the keypad to open the door",
        contacts_title: "Contacts",
        phone_label: "Phone",
        whatsapp_label: "WhatsApp",
        address_title: "Address",
        address_value: "Piazza Carit\u00E0 32, Naples",
        wifi_title: "Wi-Fi",
        wifi_desc: "Free Wi-Fi throughout the hotel. Ask at reception for the password.",
        wifi_free: "Free Wi-Fi throughout the hotel.", wifi_network: "Network", wifi_password: "Password",
        checkin_title: "Check-in / Check-out",
        checkin_desc: "Check-in from 14:00 \u2022 Check-out by 11:00",
        credits_title: "Photo credits",
        credits_intro: "Map photos from Wikimedia Commons. Tap a place to see the original.",
        suggest_title: "Suggestions",
        suggest_desc: "How can we improve this guide? Leave us a suggestion: it only takes a few seconds.",
        suggest_btn: "Leave a suggestion"
    },
    it: {
        reception_title: "Reception",
        reception_desc: "Aperta 24 ore su 24, 7 giorni su 7",
        reception_badge: "24/7",
        door_title: "Codice Portone",
        door_sub: "Inserisci il codice sul tastierino per aprire il portone",
        contacts_title: "Contatti",
        phone_label: "Telefono",
        whatsapp_label: "WhatsApp",
        address_title: "Indirizzo",
        address_value: "Piazza Carit\u00E0 32, Napoli",
        wifi_title: "Wi-Fi",
        wifi_desc: "Wi-Fi gratuito in tutto l\u2019hotel. Chiedere la password in reception.",
        wifi_free: "Wi-Fi gratuito in tutto l\u2019hotel.", wifi_network: "Rete", wifi_password: "Password",
        checkin_title: "Check-in / Check-out",
        checkin_desc: "Check-in dalle 14:00 \u2022 Check-out entro le 11:00",
        credits_title: "Crediti foto",
        credits_intro: "Foto dei segnaposto da Wikimedia Commons. Tocca un luogo per vedere l\u2019originale.",
        suggest_title: "Suggerimenti",
        suggest_desc: "Come possiamo migliorare questa guida? Lasciaci un consiglio: bastano pochi secondi.",
        suggest_btn: "Lascia un suggerimento"
    },
    fr: {
        reception_title: "R\u00E9ception",
        reception_desc: "Ouverte 24h/24, 7j/7",
        reception_badge: "24/7",
        door_title: "Code de la Porte",
        door_sub: "Entrez le code sur le clavier pour ouvrir la porte",
        contacts_title: "Contacts",
        phone_label: "T\u00E9l\u00E9phone",
        whatsapp_label: "WhatsApp",
        address_title: "Adresse",
        address_value: "Piazza Carit\u00E0 32, Naples",
        wifi_title: "Wi-Fi",
        wifi_desc: "Wi-Fi gratuit dans tout l\u2019h\u00F4tel. Demandez le mot de passe \u00E0 la r\u00E9ception.",
        wifi_free: "Wi-Fi gratuit dans tout l\u2019h\u00F4tel.", wifi_network: "R\u00E9seau", wifi_password: "Mot de passe",
        checkin_title: "Check-in / Check-out",
        checkin_desc: "Check-in \u00E0 partir de 14h00 \u2022 Check-out avant 11h00",
        credits_title: "Cr\u00E9dits photo",
        credits_intro: "Photos des rep\u00E8res\u00A0: Wikimedia Commons. Touchez un lieu pour voir l\u2019original.",
        suggest_title: "Suggestions",
        suggest_desc: "Comment am\u00E9liorer ce guide\u00A0? Laissez-nous une suggestion\u00A0: quelques secondes suffisent.",
        suggest_btn: "Laisser une suggestion"
    },
    es: {
        reception_title: "Recepci\u00F3n",
        reception_desc: "Abierta las 24 horas, 7 d\u00EDas a la semana",
        reception_badge: "24/7",
        door_title: "C\u00F3digo del Port\u00F3n",
        door_sub: "Introduce el c\u00F3digo en el teclado para abrir la puerta",
        contacts_title: "Contactos",
        phone_label: "Tel\u00E9fono",
        whatsapp_label: "WhatsApp",
        address_title: "Direcci\u00F3n",
        address_value: "Piazza Carit\u00E0 32, N\u00E1poles",
        wifi_title: "Wi-Fi",
        wifi_desc: "Wi-Fi gratuito en todo el hotel. Pide la contrase\u00F1a en recepci\u00F3n.",
        wifi_free: "Wi-Fi gratuito en todo el hotel.", wifi_network: "Red", wifi_password: "Contrase\u00F1a",
        checkin_title: "Check-in / Check-out",
        checkin_desc: "Check-in desde las 14:00 \u2022 Check-out antes de las 11:00",
        credits_title: "Cr\u00e9ditos de las fotos",
        credits_intro: "Fotos de los marcadores: Wikimedia Commons. Toca un lugar para ver el original.",
        suggest_title: "Sugerencias",
        suggest_desc: "\u00BFC\u00F3mo podemos mejorar esta gu\u00EDa? D\u00E9janos una sugerencia: solo te llevar\u00E1 unos segundos.",
        suggest_btn: "Dejar una sugerencia"
    },
    de: {
        reception_title: "Rezeption",
        reception_desc: "Rund um die Uhr geöffnet, 7 Tage die Woche",
        reception_badge: "24/7",
        door_title: "Code der Haustür",
        door_sub: "Geben Sie den Code am Tastenfeld ein, um die Tür zu öffnen",
        contacts_title: "Kontakt",
        phone_label: "Telefon",
        whatsapp_label: "WhatsApp",
        address_title: "Adresse",
        address_value: "Piazza Carità 32, Neapel",
        wifi_title: "WLAN",
        wifi_desc: "Kostenloses WLAN im ganzen Hotel. Das Passwort erhalten Sie an der Rezeption.",
        wifi_free: "Kostenloses WLAN im ganzen Hotel.", wifi_network: "Netzwerk", wifi_password: "Passwort",
        checkin_title: "Check-in / Check-out",
        checkin_desc: "Check-in ab 14:00 \u2022 Check-out bis 11:00",
        credits_title: "Fotonachweis",
        credits_intro: "Fotos der Karte von Wikimedia Commons. Tippen Sie auf einen Ort, um das Original zu sehen.",
        suggest_title: "Vorschl\u00E4ge",
        suggest_desc: "Wie k\u00F6nnen wir diesen Guide verbessern? Hinterlassen Sie uns einen Vorschlag: Es dauert nur wenige Sekunden.",
        suggest_btn: "Vorschlag senden"
    }
};

function renderHotelInfo(lang) {
    const s = HOTEL_STRINGS[lang] || HOTEL_STRINGS.en;
    const h = CURRENT_HOTEL;
    const address = h.address ? (h.address[lang] || h.address.en) : s.address_value;
    const el = document.getElementById("panel-tab-hotel");
    el.innerHTML = `
        <div style="padding:0 0 20px">
            <img src="${h.logo}" alt="${h.name}" style="width:100%;height:auto;display:block;object-fit:contain">
        </div>

        <div style="display:flex;justify-content:center;gap:8px;padding:0 0 20px">
            ${ ['it','en','fr','es','de'].map(l => `<button onclick="setLang('${l}')" class="lang-btn${l===lang?' active':''}" style="touch-action:manipulation">${l.toUpperCase()}</button>`).join('') }
        </div>

        ${ h.reception || h.checkin ? `<div class="hotel-info-section">
            <div class="hotel-info-title">${s.reception_title}</div>
            ${ h.reception ? `<div class="hotel-info-card">
                <div class="hotel-info-row">
                    <div class="hotel-info-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 17a8 8 0 0 1 16 0"/><path d="M2.5 17h19"/><path d="M4 20.5h16"/><path d="M12 9V7"/><path d="M10 6.5h4"/></svg>
                    </div>
                    <div class="hotel-info-text">
                        <h4>${s.reception_title}</h4>
                        <p>${s.reception_desc}</p>
                    </div>
                </div>
            </div>` : '' }
            ${ h.checkin ? `<div class="hotel-info-card">
                <div class="hotel-info-row">
                    <div class="hotel-info-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="4"/><path d="M10.5 12.5L20 3"/><path d="M16.5 6.5l2.5 2.5"/><path d="M14 9l2 2"/></svg>
                    </div>
                    <div class="hotel-info-text">
                        <h4>${s.checkin_title}</h4>
                        <p>${s.checkin_desc}</p>
                    </div>
                </div>
            </div>` : '' }
        </div>` : '' }

        ${ h.doorCode ? `<div class="hotel-info-section">
            <div class="hotel-info-title">${s.door_title}</div>
            <div class="hotel-code-box" style="padding:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div class="hotel-code-sub" style="margin-top:0;color:#aaa;font-size:0.7rem;flex:1">${s.door_sub}</div>
                <div class="hotel-code-value" style="font-size:1.5rem;letter-spacing:4px;flex-shrink:0">${h.doorCode}</div>
            </div>
        </div>` : '' }

        <div class="hotel-info-section">
            <div class="hotel-info-title">${s.contacts_title}</div>
            ${ h.phone ? `<a class="hotel-contact-btn" href="${h.phone.href}">
                <div class="hotel-contact-icon phone">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div class="hotel-contact-text">
                    <span>${s.phone_label}</span>
                    <strong>${h.phone.label}</strong>
                </div>
                <span class="hotel-contact-arrow">&#x203A;</span>
            </a>` : '' }
            ${ h.whatsapp ? `<a class="hotel-contact-btn" href="${h.whatsapp.href}" target="_blank">
                <div class="hotel-contact-icon whatsapp">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" fill="currentColor"/>
                      <path d="M11.99 2C6.476 2 2 6.477 2 11.99c0 1.79.468 3.47 1.28 4.934L2 22l5.233-1.237A9.953 9.953 0 0011.99 22C17.524 22 22 17.523 22 11.99 22 6.476 17.524 2 11.99 2zm0 18.18a8.177 8.177 0 01-4.17-1.143l-.3-.178-3.1.732.78-2.98-.195-.307A8.178 8.178 0 013.82 11.99c0-4.508 3.663-8.17 8.17-8.17 4.508 0 8.17 3.662 8.17 8.17 0 4.507-3.662 8.17-8.17 8.17z" fill="currentColor"/>
                    </svg>
                </div>
                <div class="hotel-contact-text">
                    <span>${s.whatsapp_label}</span>
                    <strong>${h.whatsapp.label}</strong>
                </div>
                <span class="hotel-contact-arrow">&#x203A;</span>
            </a>` : '' }
            <a class="hotel-contact-btn" href="${hotelPlaceUrl(h.name, h.coor, h.addressQuery)}" target="_blank" style="margin-top:4px">
                <div class="hotel-contact-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8z"/></svg>
                </div>
                <div class="hotel-contact-text">
                    <span>${s.address_title}</span>
                    <strong>${address}</strong>
                </div>
                <span class="hotel-contact-arrow">&#x203A;</span>
            </a>
            ${ USE_APPLE_MAPS ? `<a class="hotel-maps-alt" href="${googlePlaceUrl(h.addressQuery)}" target="_blank" rel="noopener">${(T[lang] || T.en).openInGoogle}</a>` : '' }
        </div>

        ${ h.wifi ? `<div class="hotel-info-section">
            <div class="hotel-info-title">${s.wifi_title}</div>
            <div class="hotel-info-card">
                <div class="hotel-info-row">
                    <div class="hotel-info-icon">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 9a15 15 0 0 1 20 0"/><path d="M5.5 12.5a10 10 0 0 1 13 0"/><path d="M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="0.6" fill="currentColor"/></svg>
                    </div>
                    <div class="hotel-info-text">
                        <h4>${s.wifi_title}</h4>
                        ${ typeof h.wifi === 'object'
                            ? `<p>${s.wifi_free}</p><p>${s.wifi_network}: <strong>${h.wifi.name}</strong><br>${s.wifi_password}: <strong style="user-select:all">${h.wifi.password}</strong></p>`
                            : `<p>${s.wifi_desc}</p>` }
                    </div>
                </div>
            </div>
        </div>` : '' }

        ${ CURRENT_HOTEL.suggestUrl ? `<div class="hotel-info-section">
            <div class="hotel-info-title">${s.suggest_title}</div>
            <p class="hotel-suggest-desc">${s.suggest_desc}</p>
            <a class="hotel-contact-btn" href="${CURRENT_HOTEL.suggestUrl}" target="_blank" rel="noopener">
                <div class="hotel-contact-icon">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.8V16h5v-.3c0-.7.4-1.4 1-1.8A6 6 0 0 0 12 3z"/></svg>
                </div>
                <div class="hotel-contact-text">
                    <strong>${s.suggest_btn}</strong>
                </div>
                <span class="hotel-contact-arrow">&#x203A;</span>
            </a>
        </div>` : '' }

        <details class="hotel-credits">
            <summary>${s.credits_title}</summary>
            <p>${s.credits_intro}</p>
            <ul>${photoCreditsHtml(lang)}</ul>
        </details>`;
}

function photoCreditsHtml(lang) {
    const esc = text => String(text).replace(/[&<>"]/g, ch => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" })[ch]);
    return POI_DATA.filter(poi => PHOTO_CREDITS[poi.id]).map(poi => {
        const c = PHOTO_CREDITS[poi.id];
        const license = c.licenseUrl
            ? '<a href="' + esc(c.licenseUrl) + '" target="_blank" rel="noopener">' + esc(c.license) + '</a>'
            : esc(c.license);
        return '<li><a href="' + esc(c.page) + '" target="_blank" rel="noopener">' + esc(poi.nome[lang] || poi.nome.en) + '</a> — ' + esc(c.author) + ', ' + license + '</li>';
    }).join("");
}

// ── TRANSLATIONS ──────────────────────────────────────────────────────────────
const T = {
    en: {
        subtitle: "Guest Guide",
        all: "All", monument: "Monuments", museum: "Museums",
        transport: "Transport", nature: "Viewpoints", daytrip: "Out of Town",
        catLabel: { monument:"Monument", museum:"Museum", transport:"Transport", nature:"Viewpoint", daytrip:"Day Trip" },   // ogni gita ha la sua etichetta (Island/Ruins/Phlegraean Fields) in data-poi.js,
        fromHotel: "From the hotel",
        hours: "Hours", tickets: "Tickets",
        ticketTitle: "\u{1F550} Opening Hours & Tickets",
        directions: "Directions", openInGoogle: "Open in Google Maps",
        website: "Website",
        youAreHere: "You are here \u2736",
        free: "Free",
        closed: "Closed"
    },
    it: {
        subtitle: "Guest Guide",
        all: "Tutti", monument: "Monumenti", museum: "Musei",
        transport: "Trasporti", nature: "Panoramici", daytrip: "Fuori citt\u00E0",
        catLabel: { monument:"Monumento", museum:"Museo", transport:"Trasporti", nature:"Punto Panoramico", daytrip:"Gita di un giorno" },
        fromHotel: "Dall'hotel",
        hours: "Orari", tickets: "Biglietti",
        ticketTitle: "\u{1F550} Orari & Biglietti",
        directions: "Indicazioni", openInGoogle: "Apri in Google Maps",
        website: "Sito web",
        youAreHere: "Siete qui \u2736",
        free: "Gratuito",
        closed: "Chiuso"
    },
    fr: {
        subtitle: "Guest Guide",
        all: "Tout", monument: "Monuments", museum: "Mus\u00E9es",
        transport: "Transports", nature: "Points de vue", daytrip: "Hors de la ville",
        catLabel: { monument:"Monument", museum:"Mus\u00E9e", transport:"Transport", nature:"Point de vue", daytrip:"Excursion" },
        fromHotel: "De l'h\u00F4tel",
        hours: "Horaires", tickets: "Billets",
        ticketTitle: "\u{1F550} Horaires & Billets",
        directions: "Itin\u00E9raire", openInGoogle: "Ouvrir dans Google Maps",
        website: "Site web",
        youAreHere: "Vous \u00EAtes ici \u2736",
        free: "Gratuit",
        closed: "Ferm\u00E9"
    },
    es: {
        subtitle: "Guest Guide",
        all: "Todo", monument: "Monumentos", museum: "Museos",
        transport: "Transportes", nature: "Miradores", daytrip: "Fuera de la ciudad",
        catLabel: { monument:"Monumento", museum:"Museo", transport:"Transporte", nature:"Mirador", daytrip:"Excursión" },
        fromHotel: "Desde el hotel",
        hours: "Horario", tickets: "Entradas",
        ticketTitle: "\u{1F550} Horario & Entradas",
        directions: "C\u00F3mo llegar", openInGoogle: "Abrir en Google Maps",
        website: "Sitio web",
        youAreHere: "Est\u00E1is aqu\u00ED \u2736",
        free: "Gratis",
        closed: "Cerrado"
    },
    de: {
        subtitle: "Guest Guide",
        all: "Alle", monument: "Denkmäler", museum: "Museen",
        transport: "Verkehr", nature: "Aussicht", daytrip: "Ausflüge",
        catLabel: { monument:"Denkmal", museum:"Museum", transport:"Verkehr", nature:"Aussichtspunkt", daytrip:"Tagesausflug" },
        fromHotel: "Vom Hotel",
        hours: "Öffnungszeiten", tickets: "Tickets",
        ticketTitle: "\u{1F550} Öffnungszeiten & Tickets",
        directions: "Route", openInGoogle: "In Google Maps öffnen",
        website: "Website",
        youAreHere: "Sie sind hier \u2736",
        free: "Kostenlos",
        closed: "Geschlossen"
    }
};

// ── WEATHER ───────────────────────────────────────────────────────────────────
const WEATHER_UI = {
    en: {
        title: "Weather in Naples", today: "Today", feelsLike: "Feels like", wind: "Wind", rain: "Rain", sunset: "Sunset",
        officialAlerts: "Official weather alerts: City of Naples", updated: "Updated at", source: "Based on data from", close: "Close",
        types: { clear:"Clear", mostlyClear:"Mostly clear", partly:"Partly cloudy", overcast:"Overcast", fog:"Fog", lightRain:"Light rain", rain:"Rain", showers:"Showers", sleet:"Sleet", snow:"Snow", storm:"Thunderstorm" }
    },
    it: {
        title: "Meteo a Napoli", today: "Oggi", feelsLike: "Percepita", wind: "Vento", rain: "Pioggia", sunset: "Tramonto",
        officialAlerts: "Allerte meteo ufficiali: Comune di Napoli", updated: "Aggiornato alle", source: "Elaborazione su dati", close: "Chiudi",
        types: { clear:"Sereno", mostlyClear:"Prevalentemente sereno", partly:"Parzialmente nuvoloso", overcast:"Coperto", fog:"Nebbia", lightRain:"Pioggia debole", rain:"Pioggia", showers:"Rovesci", sleet:"Nevischio", snow:"Neve", storm:"Temporale" }
    },
    fr: {
        title: "Météo à Naples", today: "Auj.", feelsLike: "Ressenti", wind: "Vent", rain: "Pluie", sunset: "Coucher",
        officialAlerts: "Alertes m\u00E9t\u00E9o officielles : Ville de Naples", updated: "Mis à jour à", source: "D'après les données de", close: "Fermer",
        types: { clear:"Dégagé", mostlyClear:"Plutôt dégagé", partly:"Partiellement nuageux", overcast:"Couvert", fog:"Brouillard", lightRain:"Pluie faible", rain:"Pluie", showers:"Averses", sleet:"Neige fondue", snow:"Neige", storm:"Orage" }
    },
    es: {
        title: "Tiempo en Nápoles", today: "Hoy", feelsLike: "Sensación", wind: "Viento", rain: "Lluvia", sunset: "Atardecer",
        officialAlerts: "Alertas meteorol\u00F3gicas oficiales: Ayuntamiento de N\u00E1poles", updated: "Actualizado a las", source: "Basado en datos de", close: "Cerrar",
        types: { clear:"Despejado", mostlyClear:"Mayormente despejado", partly:"Parcialmente nuboso", overcast:"Cubierto", fog:"Niebla", lightRain:"Lluvia débil", rain:"Lluvia", showers:"Chubascos", sleet:"Aguanieve", snow:"Nieve", storm:"Tormenta" }
    },
    de: {
        title: "Wetter in Neapel", today: "Heute", feelsLike: "Gefühlt", wind: "Wind", rain: "Regen", sunset: "Sonnenunterg.",
        officialAlerts: "Offizielle Wetterwarnungen: Stadt Neapel", updated: "Aktualisiert um", source: "Auf Grundlage von Daten von", close: "Schließen",
        types: { clear:"Klar", mostlyClear:"Überwiegend klar", partly:"Teilweise bewölkt", overcast:"Bedeckt", fog:"Nebel", lightRain:"Leichter Regen", rain:"Regen", showers:"Schauer", sleet:"Schneeregen", snow:"Schnee", storm:"Gewitter" }
    }
};

// ── SALVA LA GUIDA SUL TELEFONO (riquadro in basso, app.js → sezione INSTALLA) ──
// {share} viene sostituito dall'icona Condividi di Safari
const INSTALL_UI = {
    en: { title:"Keep the guide on your phone", ios:"Tap {share} and then \u201CAdd to Home Screen\u201D: it opens like an app, even offline.", prompt:"Install it like an app: it opens with one tap and works offline.", menu:"Open the browser menu \u22EE and choose \u201CAdd to Home screen\u201D: it works offline too.", install:"Install", close:"Close" },
    it: { title:"Tieni la guida sul telefono", ios:"Tocca {share} e poi \u00ABAggiungi alla schermata Home\u00BB: la apri come un\u2019app, anche senza Internet.", prompt:"Installala come un\u2019app: si apre con un tocco e funziona anche senza Internet.", menu:"Apri il menu \u22EE del browser e scegli \u00ABAggiungi a schermata Home\u00BB: funziona anche senza Internet.", install:"Installa", close:"Chiudi" },
    fr: { title:"Gardez le guide sur votre t\u00E9l\u00E9phone", ios:"Touchez {share} puis \u00AB\u00A0Sur l\u2019\u00E9cran d\u2019accueil\u00A0\u00BB\u00A0: il s\u2019ouvre comme une app, m\u00EAme hors ligne.", prompt:"Installez-le comme une app\u00A0: il s\u2019ouvre d\u2019un geste et fonctionne hors ligne.", menu:"Ouvrez le menu \u22EE du navigateur et choisissez \u00AB\u00A0Ajouter \u00E0 l\u2019\u00E9cran d\u2019accueil\u00A0\u00BB\u00A0: il fonctionne aussi hors ligne.", install:"Installer", close:"Fermer" },
    es: { title:"Lleva la gu\u00EDa en tu m\u00F3vil", ios:"Toca {share} y luego \u00ABA\u00F1adir a pantalla de inicio\u00BB: se abre como una app, incluso sin Internet.", prompt:"Inst\u00E1lala como una app: se abre con un toque y funciona sin Internet.", menu:"Abre el men\u00FA \u22EE del navegador y elige \u00ABA\u00F1adir a pantalla de inicio\u00BB: tambi\u00E9n funciona sin Internet.", install:"Instalar", close:"Cerrar" },
    de: { title:"Den Guide aufs Handy holen", ios:"Tippen Sie auf {share} und dann auf „Zum Home-Bildschirm“: Er öffnet sich wie eine App, auch offline.", prompt:"Installieren Sie ihn wie eine App: Er öffnet sich mit einem Tipp und funktioniert auch offline.", menu:"Öffnen Sie das Browsermenü \u22EE und wählen Sie „Zum Startbildschirm hinzufügen“: Er funktioniert auch offline.", install:"Installieren", close:"Schließen" }
};

// ── AVVISI: titoli delle allerte meteo (data-avvisi.js, tipo:"meteo") ──
const NOTICE_UI = {
    en: { details:"Details: City of Naples", weather:"Weather alert", levels:{ gialla:"Yellow weather alert", arancione:"Orange weather alert", rossa:"Red weather alert" } },
    it: { details:"Dettagli: Comune di Napoli", weather:"Allerta meteo", levels:{ gialla:"Allerta meteo gialla", arancione:"Allerta meteo arancione", rossa:"Allerta meteo rossa" } },
    fr: { details:"D\u00E9tails : Ville de Naples", weather:"Alerte m\u00E9t\u00E9o", levels:{ gialla:"Alerte m\u00E9t\u00E9o jaune", arancione:"Alerte m\u00E9t\u00E9o orange", rossa:"Alerte m\u00E9t\u00E9o rouge" } },
    es: { details:"Detalles: Ayuntamiento de N\u00E1poles", weather:"Alerta meteorol\u00F3gica", levels:{ gialla:"Alerta meteorol\u00F3gica amarilla", arancione:"Alerta meteorol\u00F3gica naranja", rossa:"Alerta meteorol\u00F3gica roja" } },
    de: { details:"Details: Stadt Neapel", weather:"Wetterwarnung", levels:{ gialla:"Wetterwarnung Gelb", arancione:"Wetterwarnung Orange", rossa:"Wetterwarnung Rot" } }
};
