// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── Soul Art Hotel – APP LOGIC ──────────────────────────────────────────────
// UI · Map · Image loading · Detail · Lang · Tabs · Markers · Init



// ── MOBILE TAB NAVIGATION ─────────────────────────────────────────────────────
let currentMobileTab = 'map';
let mobileCatFilter = 'all';
let transitAddTimer = null;

function mobileTab(tab, force) {
    if (window.innerWidth > 680) return;
    closeWeather();
    // Ri-tap del tab attivo → chiude il pannello (torna alla mappa)
    // force=true salta il toggle (usato per ri-renderizzare al cambio lingua)
    if (!force && tab === currentMobileTab && tab !== 'map') tab = 'map';
    currentMobileTab = tab;
    const panel = document.getElementById('mobile-panel');

    ['map','places','transit','hotel'].forEach(t => {
        const el = document.getElementById('mob-tab-' + t);
        if (el) el.classList.toggle('active', t === tab);
    });

    if (tab === 'map') {
        panel.classList.remove('open');
        panel.classList.remove('transit-mode');
        panel.classList.remove('half-open');
        if (transitAddTimer) { clearTimeout(transitAddTimer); transitAddTimer = null; }
        transitMarkers.forEach(m => { try { m.closePopup(); if (map.hasLayer(m)) map.removeLayer(m); } catch(e){} });
        map.closePopup();
        return;
    }

    // Aprendo un pannello si chiude il luogo scelto: scheda dettaglio e anello sulla mappa
    closeDetail();
    clearPoiHighlight();

    const inner = document.getElementById('mobile-panel-inner');

    if (tab === 'transit') {
        panel.classList.add('transit-mode');
        panel.classList.remove('half-open');
        panel.classList.add('open');
        transitAddTimer = setTimeout(function() {
            transitAddTimer = null;
            transitMarkers.forEach(function(m) {
                try { if (!map.hasLayer(m)) m.addTo(map); } catch(e) {}
            });
            map.invalidateSize();
        }, 50);
        renderTransit(currentLang);
        inner.innerHTML = document.getElementById('panel-tab-transit').innerHTML;
    } else {
        if (transitAddTimer) { clearTimeout(transitAddTimer); transitAddTimer = null; }
        transitMarkers.forEach(m => { try { m.closePopup(); if (map.hasLayer(m)) map.removeLayer(m); } catch(e){} });
        map.closePopup();
        panel.classList.remove('transit-mode');
        panel.classList.toggle('half-open', tab === 'places' || tab === 'tips');
        if (tab !== 'tips') clearTipsMap();
        panel.classList.add('open');
        inner.innerHTML = '';
        if (tab === 'places') {
            renderMobilePlaces();
        } else if (tab === 'tips') {
            renderTips(inner);
        } else if (tab === 'hotel') {
            renderHotelInfo(currentLang);
            inner.innerHTML = document.getElementById('panel-tab-hotel').innerHTML;
        }
    }
}

function renderMobilePlaces() {
    const t = T[currentLang];
    const inner = document.getElementById('mobile-panel-inner');
    const cats    = ['all','monument','museum','transport','nature','daytrip'];
    const labels  = [t.all, t.monument, t.museum, t.transport, t.nature, t.daytrip];

    // top:20px = altezza della barra drag sticky sopra, così non si sovrappongono
    const filterBar = '<div style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 0 12px;position:sticky;top:20px;background:var(--pb);z-index:1;border-bottom:1px solid var(--pb2);margin-bottom:4px">' +
        cats.map((cat, i) => {
            const active = mobileCatFilter === cat;
            return '<button onclick="setMobileFilter(\'' + cat + '\')" style="touch-action:manipulation;font-family:var(--font);font-size:0.62rem;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;border:1px solid ' + (active ? 'var(--gold)' : '#C8BFA8') + ';background:' + (active ? 'var(--gold)' : 'transparent') + ';color:' + (active ? 'white' : 'var(--text-muted)') + ';padding:5px 10px;border-radius:20px;cursor:pointer">' + labels[i] + '</button>';
        }).join('') + '</div>';

    const pois = mobileCatFilter === 'all' ? POI_DATA : POI_DATA.filter(p => p.cat === mobileCatFilter);
    const list = pois.map(poi => {
        return '<div onclick="mobilePoi(\'' + poi.id + '\')" style="padding:10px 4px;display:flex;align-items:center;gap:12px;border-bottom:1px solid rgba(0,0,0,0.06);cursor:pointer">' +
            poiBadgeHtml(poi, "poi-thumb") +
            '<div><div style="font-family:var(--font);font-size:1rem;font-weight:600;color:var(--dark)">' + (poi.nome[currentLang] || poi.nome.en) + '</div>' +
            '<div style="font-size:0.65rem;color:var(--text-muted);letter-spacing:1px;text-transform:uppercase">' + catLabelOf(poi, t) + '</div></div></div>';
    }).join('');

    inner.innerHTML = filterBar + '<div>' + list + '</div>';
}

function setMobileFilter(cat) {
    mobileCatFilter = cat;
    renderMobilePlaces();
}

function mobilePoi(id) {
    const poi = POI_DATA.find(p => p.id === id);
    if (!poi) return;
    // Scelto un luogo, la lista si chiude e la mappa si centra sul luogo, a tutto schermo.
    // Niente scheda: l'utente ha preferito così (la scheda si apre toccando il segnaposto).
    // Almeno lo zoom in cui i luoghi non sono raggruppati, così il segnaposto si vede
    mobileTab('map');
    const zoom = Math.max(map.getZoom(), POI_CLUSTER_OFF_ZOOM);
    map.setView(poi.coor, zoom, { animate: true });
    highlightPoi(poi.id);
}

// ── LUOGO EVIDENZIATO ────────────────────────────────────────────────────────
// Il luogo scelto dalla lista ha un anello nero che pulsa, finché non se ne sceglie un altro
// o si tocca la mappa. Si cambia l'icona (non solo una classe) perché il raggruppamento
// ricrea i segnaposto e una classe aggiunta a mano andrebbe persa.
let highlightedPoiId = null;
function highlightPoi(id) {
    clearPoiHighlight();
    const marker = poiMarkers[id];
    if (!marker) return;
    const base = marker.options.icon;
    marker.options.baseIcon = base;
    marker.setIcon(L.divIcon(Object.assign({}, base.options, { className: "poi-selected" })));
    marker.setZIndexOffset(900);
    highlightedPoiId = id;
}
function clearPoiHighlight() {
    if (!highlightedPoiId) return;
    const marker = poiMarkers[highlightedPoiId];
    if (marker && marker.options.baseIcon) { marker.setIcon(marker.options.baseIcon); marker.setZIndexOffset(0); }
    highlightedPoiId = null;
}


const HOTEL = { coor: CURRENT_HOTEL.coor };   // hotel scelto dal link (data-hotels.js)
const hotelNameHtml = () => '<b style="font-family:var(--font)">' + CURRENT_HOTEL.name + '</b>';

// Nome, logo e icona dell'hotel scelto: titolo, barra in alto, pannello, icona sul telefono
(function applyHotelBranding() {
    const h = CURRENT_HOTEL;
    document.title = h.name + " \u2013 Guest Guide";
    const mob = document.querySelector("#mobile-header > div");
    if (mob && mob.firstChild && mob.firstChild.nodeType === 3) mob.firstChild.nodeValue = h.name + " ";
    if (mob) mob.classList.toggle("long-name", h.name.length > 18);
    document.querySelectorAll("#panel-header .hotel-logo-img").forEach(img => { img.src = h.logo; img.alt = h.name; });
    if (h.gold) document.documentElement.style.setProperty("--gold", h.gold);
    if (HOTEL_ID !== "soulart") {
        const manifest = document.querySelector('link[rel="manifest"]');
        if (manifest) manifest.href = "manifest-" + HOTEL_ID + ".json";
        const appTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]');
        if (appTitle) appTitle.content = h.short;
        const touchIcon = document.querySelector('link[rel="apple-touch-icon"]');
        if (touchIcon) touchIcon.href = h.marker || h.logo;
    }
})();

// Distanza dall'hotel: per il Soul Art quella scritta a mano; per gli altri hotel i tragitti a piedi
// si calcolano dalla posizione: 0,014 minuti per metro in linea d'aria, la media dei tempi scritti
// a mano per il Soul Art (le strade non sono dritte, quindi è meno di una camminata ideale). Treni, aliscafi, funicolari
// e autobus restano come scritti in data-poi.js.
const WALK_MIN_PER_M = 0.014;
const POI_HERE_M = 60;   // un luogo così vicino è l'hotel stesso (es. la Galleria per l'Art Resort)
const WALK_UNIT = { en:"walk", it:"a piedi", fr:"\u00E0 pied", es:"a pie" };
const HERE_TEXT = { en:"The hotel is here", it:"L'hotel \u00E8 qui", fr:"L'h\u00F4tel est ici", es:"El hotel est\u00E1 aqu\u00ED" };
function poiDistanceText(poi) {
    const written = typeof poi.distanza === "object" ? (poi.distanza[currentLang] || poi.distanza.en) : poi.distanza;
    if (CURRENT_HOTEL.handDistances) return written;
    const walkOnly = typeof poi.distanza === "object" && /^~\d+ min walk$/.test(poi.distanza.en);
    if (!walkOnly) return written;
    const metres = L.latLng(HOTEL.coor).distanceTo(poi.coor);
    if (metres < POI_HERE_M) return HERE_TEXT[currentLang] || HERE_TEXT.en;
    const minutes = Math.max(2, Math.round(metres * WALK_MIN_PER_M));
    return "~" + minutes + " min " + (WALK_UNIT[currentLang] || WALK_UNIT.en);
}
const imgCache = {};
// Etichetta della categoria: un luogo può averne una sua (es. Isola / Scavi per le gite)
function catLabelOf(poi, t) { return poi.catLabel ? (poi.catLabel[currentLang] || poi.catLabel.en) : t.catLabel[poi.cat]; }

// ── MAPPE PER LE INDICAZIONI ─────────────────────────────────────────────────
// Su iPhone e iPad Google Maps può mancare (senza app si apre nel browser, scomodo):
// lì si usa Apple Mappe, sempre installata, con "Apri in Google Maps" come seconda scelta.
// Su Android e computer resta Google Maps.
const USE_APPLE_MAPS = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);   // iPad che si presenta come Mac
function googleDirectionsUrl(from, to) {
    return "https://www.google.com/maps/dir/?api=1&origin=" + from[0] + "," + from[1] + "&destination=" + to[0] + "," + to[1] + "&travelmode=walking";
}
function appleDirectionsUrl(from, to) {
    return "https://maps.apple.com/?saddr=" + from[0] + "," + from[1] + "&daddr=" + to[0] + "," + to[1] + "&dirflg=w";
}
function directionsUrl(from, to) {
    return USE_APPLE_MAPS ? appleDirectionsUrl(from, to) : googleDirectionsUrl(from, to);
}
// Posizione dell'hotel (scheda Hotel → indirizzo)
function googlePlaceUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}
function hotelPlaceUrl(name, coor, query) {
    return USE_APPLE_MAPS
        ? "https://maps.apple.com/?ll=" + coor[0] + "," + coor[1] + "&q=" + encodeURIComponent(name)
        : googlePlaceUrl(query);
}
let currentLang = "it";
let currentOpenPoi = null;

// ── MAP ───────────────────────────────────────────────────────────────────────
const map = L.map("map", { zoomControl:false, attributionControl:false }).setView(HOTEL.coor, 14);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom:19 }).addTo(map);
L.control.zoom({ position:"bottomright" }).addTo(map);
// Niente scritte fisse in basso: la citazione di OpenStreetMap, obbligatoria per la licenza
// dei dati, compare toccando la "i". OSM accetta questa forma su schermi piccoli.
L.Control.MapCredit = L.Control.extend({
    onAdd() {
        const box = L.DomUtil.create("div", "map-credit");
        box.innerHTML = '<span class="map-credit-text">\u00A9 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></span>' +
            '<button type="button" class="map-credit-btn" aria-label="Map data credits">i</button>';
        L.DomEvent.disableClickPropagation(box);
        box.querySelector("button").addEventListener("click", () => box.classList.toggle("open"));
        return box;
    }
});
new L.Control.MapCredit({ position:"bottomright" }).addTo(map);

const hotelIcon = L.divIcon({
    html:'<div class="hotel-marker-wrap"><img src="' + (CURRENT_HOTEL.marker || CURRENT_HOTEL.logo) + '" alt="' + CURRENT_HOTEL.short + '"></div>',
    className:"", iconSize:[44,44], iconAnchor:[22,22], popupAnchor:[0,-26]
});
// zIndexOffset: l'hotel resta sopra i cerchi dei luoghi vicini
const hotelMarker = L.marker(HOTEL.coor, { icon:hotelIcon, zIndexOffset:1000 }).addTo(map);

// ── ANIMAZIONE DI APERTURA ────────────────────────────────────────────────────
// Il logo dello splash si rimpicciolisce e vola sul segnaposto dell'hotel, che compare
// all'arrivo; poi gli altri luoghi si accendono intorno. Tempi in ms dall'apertura della pagina.
const INTRO_FLIGHT_START = 1050;
const INTRO_FLIGHT_MS = 950;
const INTRO_LANDING = 1850;
const INTRO_HOTEL_PANEL = 3000;
const introPlaying = document.documentElement.classList.contains("intro");
let introInteracted = false;

(function () {
    const root = document.documentElement;
    if (!introPlaying) return;
    // Se il codice parte tardi (rete lenta) l'entrata non aspetta oltre
    const base = Math.max(0, INTRO_LANDING - performance.now());
    root.style.setProperty("--intro-base", Math.round(base) + "ms");
    const end = () => root.classList.remove("intro");
    setTimeout(end, base + 2000);
    // Al primo tocco l'app deve rispondere subito, senza contenuti ancora in attesa di comparire
    ["pointerdown", "keydown", "wheel"].forEach(type => window.addEventListener(type, () => {
        introInteracted = true;
        end();
    }, { once:true, passive:true }));
    setTimeout(flyLogoToHotel, Math.max(0, INTRO_FLIGHT_START - performance.now()));
    const splash = document.getElementById("splash");
    setTimeout(() => { splash.style.display = "none"; }, Math.max(0, 2600 - performance.now()));
})();

function flyLogoToHotel() {
    const logo = document.querySelector("#splash img");
    const late = performance.now() > INTRO_FLIGHT_START + 250;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Senza volo resta la dissolvenza del logo definita nel CSS
    if (!logo || !logo.animate || late || reduceMotion || introInteracted) return;
    // offsetLeft/Top ignorano la trasformazione della comparsa: danno il centro reale del logo
    const mapBox = document.getElementById("map").getBoundingClientRect();
    const hotel = map.latLngToContainerPoint(HOTEL.coor);
    const dx = mapBox.left + hotel.x - (logo.offsetLeft + logo.offsetWidth / 2);
    const dy = mapBox.top + hotel.y - (logo.offsetTop + logo.offsetHeight / 2);
    const landed = "translate(" + dx + "px, " + dy + "px) scale(" + (44 / logo.offsetWidth) + ")";
    logo.animate([
        { transform: "none", opacity: 1 },
        { transform: landed, opacity: 1, offset: 0.85 },
        { transform: landed, opacity: 0 }
    ], { duration: INTRO_FLIGHT_MS, easing: "cubic-bezier(0.45, 0, 0.2, 1)", fill: "forwards" });
}

// ── BUILD LIST & MARKERS ──────────────────────────────────────────────────────
const listEl = document.getElementById("poi-list");
const poiMarkers = {};

// Foto rotonda del luogo con il pallino della categoria; senza foto, il disegno della categoria.
// THUMBS_INLINE esiste solo nel file unico creato da build.py, che incorpora le miniature.
function poiBadgeHtml(poi, cls, extraStyle) {
    const cat = CATEGORIE[poi.cat];
    const style = "--c:" + cat.color + (extraStyle || "");
    if (PHOTO_CREDITS[poi.id]) {
        const src = (typeof THUMBS_INLINE !== "undefined" && THUMBS_INLINE[poi.id]) || "img/thumbs/" + poi.id + ".jpg";
        return '<div class="' + cls + ' photo" style="' + style + ';background-image:url(' + src + ')"><i></i></div>';
    }
    return '<div class="' + cls + '" style="' + style + ';background:' + cat.color + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + cat.icon + '</svg></div>';
}

// Nell'animazione di apertura i segnaposto compaiono dal più vicino all'hotel al più lontano
const introRank = {};
POI_DATA.slice()
    .sort((a, b) => map.distance(HOTEL.coor, a.coor) - map.distance(HOTEL.coor, b.coor))
    .forEach((poi, i) => { introRank[poi.id] = Math.min(i, 30); });

// Luoghi vicini che si sovrapporrebbero diventano un cerchio con il numero; toccandolo la
// mappa si avvicina. Da zoom 16 (quello delle schede) si vedono sempre tutti separati.
// Se il plugin non si carica, i segnaposto restano tutti visibili come prima.
const POI_CLUSTER_OFF_ZOOM = 16;
const poiLayer = L.markerClusterGroup ? L.markerClusterGroup({
    maxClusterRadius: 64,
    disableClusteringAtZoom: POI_CLUSTER_OFF_ZOOM,
    showCoverageOnHover: false,
    spiderfyOnMaxZoom: false,
    iconCreateFunction: cluster => {
        const children = cluster.getAllChildMarkers();
        const rank = Math.min(...children.map(m => introRank[m.options.poiId] || 0));
        return L.divIcon({
            html: '<div class="custom-marker cluster" style="--i:' + rank + '">' + children.length + '</div>',
            className:"", iconSize:[44,44], iconAnchor:[22,22]
        });
    }
}) : L.layerGroup();
map.addLayer(poiLayer);

POI_DATA.forEach((poi, index) => {
    const size = PHOTO_CREDITS[poi.id] ? 40 : 32;
    const icon = L.divIcon({
        html: poiBadgeHtml(poi, "custom-marker", ";--i:" + introRank[poi.id]),
        className:"", iconSize:[size,size], iconAnchor:[size / 2, size / 2], popupAnchor:[0, -(size / 2 + 2)]
    });
    const marker = L.marker(poi.coor, { icon, poiId: poi.id });
    // Il luogo in cui si trova l'hotel (es. la Galleria per l'Art Resort) resta nella lista ma
    // non ha un segnaposto suo: starebbe sotto quello dell'hotel
    const isHotelItself = map.distance(HOTEL.coor, poi.coor) < POI_HERE_M;
    if (!isHotelItself) poiLayer.addLayer(marker);
    marker.on("click", () => { map.setView(poi.coor, 16, {animate:true}); openDetail(poi); });
    poiMarkers[poi.id] = marker;

    const item = document.createElement("div");
    item.className = "poi-item";
    item.style.setProperty("--i", Math.min(index, 14));
    item.dataset.cat = poi.cat;
    item.dataset.id = poi.id;
    item.innerHTML = poiBadgeHtml(poi, "poi-thumb") + '<div class="poi-info"><h3 class="poi-name">' + poi.nome.en + '</h3><span class="poi-cat-label">Monument</span></div>';
    item.addEventListener("click", () => {
        map.setView(poi.coor, 16, {animate:true});
        openDetail(poi);
        document.querySelectorAll(".poi-item").forEach(el => el.classList.remove("active"));
        item.classList.add("active");
    });
    listEl.appendChild(item);
});

// ── IMAGE LOADING ─────────────────────────────────────────────────────────────
// imgLoadSeq: token che invalida le fetch Wikipedia lente quando l'utente
// apre un altro POI prima che la precedente sia arrivata
let imgLoadSeq = 0;

function loadImage(poi) {
    const seq = ++imgLoadSeq;
    const imgEl = document.getElementById("detail-img");
    const wrap  = document.getElementById("detail-img-wrap");
    imgEl.classList.remove("loaded");
    imgEl.src = "";
    const oldPh = wrap.querySelector("#detail-img-placeholder");
    if (oldPh) oldPh.remove();

    // Foto libera della scheda (stessa della miniatura, crediti in PHOTO_CREDITS)
    const credit = PHOTO_CREDITS[poi.id];
    if (credit && credit.photo) { applyImg(imgEl, credit.photo, wrap, poi, seq); return; }
    // imgForce: URL esplicita che bypassa Wikipedia (solo per immagini custom)
    if (poi.imgForce) { applyImg(imgEl, poi.imgForce, wrap, poi, seq); return; }

    const poiName = poi.nome[currentLang] || poi.nome.en;
    const page = WIKI_PAGES[poiName] || WIKI_PAGES[poi.nome.en];

    if (imgCache[poi.id]) { applyImg(imgEl, imgCache[poi.id], wrap, poi, seq); return; }
    if (!page) { poi.img ? applyImg(imgEl, poi.img, wrap, poi, seq) : showFallback(wrap, poi); return; }

    fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(page))
        .then(r => r.json())
        .then(d => {
            const src = (d && d.originalimage && d.originalimage.source) || (d && d.thumbnail && d.thumbnail.source);
            if (src) imgCache[poi.id] = src;
            if (seq !== imgLoadSeq) return; // nel frattempo è stato aperto un altro POI
            if (src) { applyImg(imgEl, src, wrap, poi, seq); }
            else if (poi.img) { applyImg(imgEl, poi.img, wrap, poi, seq); }
            else showFallback(wrap, poi);
        })
        .catch(() => {
            if (seq !== imgLoadSeq) return;
            poi.img ? applyImg(imgEl, poi.img, wrap, poi, seq) : showFallback(wrap, poi);
        });
}

function applyImg(imgEl, src, wrap, poi, seq) {
    imgEl.onload  = () => { if (seq === imgLoadSeq) imgEl.classList.add("loaded"); };
    imgEl.onerror = () => { if (seq === imgLoadSeq) showFallback(wrap, poi); };
    imgEl.src = src;
}
function showFallback(wrap, poi) {
    if (wrap.querySelector("#detail-img-placeholder")) return;
    const ph = document.createElement("div");
    ph.id = "detail-img-placeholder";
    ph.textContent = poi ? CATEGORIE[poi.cat].emoji : "\u{1F4CD}";
    wrap.appendChild(ph);
}

// ── OPEN DETAIL ───────────────────────────────────────────────────────────────
function openDetail(poi) {
    currentOpenPoi = poi;
    // Su mobile chiudi il pannello se è aperto (evita sovrapposizione)
    if (window.innerWidth <= 680 && currentMobileTab !== 'map') mobileTab('map');
    if (window.innerWidth <= 680) closeWeather();
    const t  = T[currentLang];
    const cat = CATEGORIE[poi.cat];

    const catEl = document.getElementById("detail-category");
    catEl.textContent = catLabelOf(poi, t);
    catEl.style.setProperty("--c", cat.color);
    document.getElementById("detail-name").textContent = poi.nome[currentLang] || poi.nome.en;
    document.getElementById("detail-desc").textContent = poi.desc[currentLang] || poi.desc.en;
    loadImage(poi);

    const dist = poiDistanceText(poi);
    document.getElementById("detail-meta").innerHTML =
        '<div class="meta-item"><span class="meta-icon">\u{1F4CD}</span><div><span class="meta-label">' + t.fromHotel + '</span><span class="meta-value">' + dist + '</span></div></div>';

    const tc = document.getElementById("detail-ticket");
    if (!poi.sempreAperto && poi.ticketInfo) {
        const ti = poi.ticketInfo;
        const orHtml = ti.orari.map(o => {
            const g = typeof o.giorni === "object" ? (o.giorni[currentLang] || o.giorni.en) : o.giorni;
            const r = typeof o.ore === "object" ? (o.ore[currentLang] || o.ore.en) : o.ore;
            return '<div class="ticket-row"><span class="ticket-row-label">' + g + '</span><span class="ticket-row-value">' + r + '</span></div>';
        }).join("");
        const biHtml = ti.biglietti.map(b => {
            const tipo = typeof b.tipo === "object" ? (b.tipo[currentLang] || b.tipo.en) : b.tipo;
            const isFree = b.prezzo === "Free";
            const prLabel = isFree ? t.free : b.prezzo;
            return '<div class="ticket-row"><span class="ticket-row-label">' + tipo + '</span><span class="ticket-row-value' + (isFree ? " free" : "") + '">' + prLabel + '</span></div>';
        }).join("");
        const noteText = ti.note ? (typeof ti.note === "object" ? (ti.note[currentLang] || ti.note.en) : ti.note) : "";
        tc.innerHTML = '<div class="ticket-box"><div class="ticket-box-title">' + t.ticketTitle + '</div><div class="ticket-section"><div><div class="ticket-col-label">' + t.hours + '</div>' + orHtml + '</div><div><div class="ticket-col-label">' + t.tickets + '</div>' + biHtml + '</div></div>' + (noteText ? '<div class="ticket-note">\u2139\uFE0F ' + noteText + '</div>' : '') + '</div>';
        tc.style.display = "block";
    } else {
        tc.innerHTML = "";
        tc.style.display = "none";
    }

    // Travel tip box (daytrip POIs only)
    const tipEl = document.getElementById("detail-travel-tip");
    if (tipEl) {
        if (poi.travelTip) {
            tipEl.textContent = poi.travelTip[currentLang] || poi.travelTip.en;
            tipEl.style.display = "block";
        } else {
            tipEl.style.display = "none";
        }
    }

    const dirLbl = poi.dirLabel ? (poi.dirLabel[currentLang] || poi.dirLabel.en) : t.directions;
    document.getElementById("dir-label").textContent = dirLbl;
    const dest = poi.dirTo || poi.coor;
    document.getElementById("detail-directions").href = directionsUrl(HOTEL.coor, dest);
    const altEl = document.getElementById("detail-directions-alt");
    if (altEl) {
        altEl.style.display = USE_APPLE_MAPS ? "block" : "none";
        altEl.href = googleDirectionsUrl(HOTEL.coor, dest);
        altEl.textContent = t.openInGoogle;
    }
    const wsEl = document.getElementById("detail-website");
    if (wsEl) {
        document.getElementById("web-label").textContent = poi.urlLabel ? (poi.urlLabel[currentLang] || poi.urlLabel.en) : t.website;
        if (poi.url) { wsEl.href = poi.url; wsEl.style.display = "inline-flex"; }
        else { wsEl.style.display = "none"; }
    }
    document.getElementById("detail-card").classList.add("open");
}

// ── LANGUAGE SWITCH ───────────────────────────────────────────────────────────
function setLang(lang) {
    currentLang = lang;
    const t = T[lang];

    // Update all lang buttons (panel + mobile)
    document.querySelectorAll(".lang-btn").forEach(b => {
        b.classList.toggle("active", b.dataset.lang === lang);
    });

    // Header subtitle
    document.getElementById("hdr-subtitle").textContent = t.subtitle;
    const mobSub = document.getElementById("mob-subtitle");
    if (mobSub) mobSub.textContent = "Guest Guide";

    // Filter labels
    document.getElementById("f-all").textContent = t.all;
    document.getElementById("f-monument").textContent = t.monument;
    document.getElementById("f-museum").textContent = t.museum;
    document.getElementById("f-transport").textContent = t.transport;
    document.getElementById("f-nature").textContent = t.nature;
    document.getElementById("f-daytrip").textContent = t.daytrip;

    // Hotel popup
    hotelMarker.setPopupContent(hotelNameHtml() + '<br><small style="color:#888">' + t.youAreHere + '</small>');

    // List items
    document.querySelectorAll(".poi-item").forEach(item => {
        const poi = POI_DATA.find(p => p.id === item.dataset.id);
        if (!poi) return;
        item.querySelector(".poi-name").textContent = poi.nome[lang] || poi.nome.en;
        item.querySelector(".poi-cat-label").textContent = catLabelOf(poi, t);
    });

    renderNotices();
    renderInstallHint();

    // Re-render open card if any
    if (currentOpenPoi) openDetail(currentOpenPoi);

    // Update tab labels
    const tl = TAB_LABELS[lang];
    if (tl) {
        document.getElementById("tab-places-label").textContent = tl.places;
        document.getElementById("tab-transit-label").textContent = tl.transit;
        document.getElementById("tab-tips-label").textContent = tl.tips;
    }
    const tipsEl = document.getElementById("panel-tab-tips");
    if (tipsEl && tipsEl.style.display !== "none") renderTips(tipsEl);

    // Re-render transit if visible
    const transitEl = document.getElementById("panel-tab-transit");
    if (transitEl && transitEl.style.display !== "none") renderTransit(lang);
    const hotelEl = document.getElementById("panel-tab-hotel");
    if (hotelEl && hotelEl.style.display !== "none") renderHotelInfo(lang);

    // Update mobile tab labels
    const ml = MOBILE_TAB_LABELS[lang] || MOBILE_TAB_LABELS.en;
    ['map','places','transit','hotel','tips'].forEach(t => {
        const el = document.getElementById('mobt-' + t);
        if (el) el.textContent = ml[t];
    });
    // Re-render mobile panel if open (force: non è un re-tap, non deve chiudere)
    if (currentMobileTab !== 'map') mobileTab(currentMobileTab, true);

    // Aggiorna testo banner offline nella nuova lingua
    if (typeof window._updateOfflineBanner === 'function') window._updateOfflineBanner();

    renderWeather();
}



function renderTransit(lang) {
    const tu = TRANSIT_UI[lang] || TRANSIT_UI.en;
    let html = '';

    // Helper to render a group of lines
    function renderGroup(sectionTitle, lines) {
        html += '<div class="transit-section"><div class="transit-section-title">' + sectionTitle + '</div>';
        lines.forEach(l => {
            html += '<div class="transit-line">';
            html += '<div class="transit-line-header">';
            const lineStyle = STATION_STYLE[l.icon];
            html += '<span class="transit-badge" style="background:' + lineStyle.bg + ';color:' + lineStyle.fg + ';border-radius:6px;font-size:0.58rem">' + l.icon + '</span>';
            html += '<div><div class="transit-line-name">' + (l.name[lang]||l.name.en) + '</div>';
            html += '<div class="transit-line-sub">' + (l.sub[lang]||l.sub.en) + '</div></div></div>';
            if (l.schedule && !l.schedule[0].rows) {
                // Tabella semplice: una riga per gruppo di giorni
                html += '<div class="transit-schedule"><div class="transit-sched-group"><div class="transit-sched-head"><span></span><span>' + tu.first + '</span><span>' + tu.last + '</span></div>';
                l.schedule.forEach(g => {
                    html += '<div class="transit-sched-row"><span>' + (g.days[lang]||g.days.en) + '</span><span>' + g.first + '</span><span>' + g.last + '</span></div>';
                });
                html += '</div></div>';
            } else if (l.schedule) {
                // Tabella: per ogni gruppo di giorni, prima e ultima corsa da ciascun capolinea
                html += '<div class="transit-schedule">';
                l.schedule.forEach(g => {
                    html += '<div class="transit-sched-group"><div class="transit-sched-head"><span>' + (g.days[lang]||g.days.en) + '</span><span>' + tu.first + '</span><span>' + tu.last + '</span></div>';
                    g.rows.forEach(r => {
                        html += '<div class="transit-sched-row"><span>' + tu.from + ' ' + r.from + '</span><span>' + r.first + '</span><span>' + r.last + '</span></div>';
                    });
                    html += '</div>';
                });
                html += '</div>';
            } else {
                html += '<div class="transit-hours">';
                html += '<div class="transit-hour-item"><span class="transit-hour-label">' + tu.first + '</span><span class="transit-hour-value">' + l.first + '</span></div>';
                html += '<div class="transit-hour-item"><span class="transit-hour-label">' + tu.last + '</span><span class="transit-hour-value">' + l.last + '</span></div>';
                html += '</div>';
            }
            html += '<div class="transit-freq">' + (l.freq[lang]||l.freq.en) + '</div>';
            if (l.closureNote) html += '<div style="font-size:0.7rem;font-weight:600;color:#b71c1c;background:#fdecea;border-left:3px solid #b71c1c;border-radius:4px;padding:5px 8px;margin-top:7px">\u26A0\uFE0F ' + (l.closureNote[lang]||l.closureNote.en) + '</div>';
            if (l.note) html += '<div style="font-size:0.65rem;color:#888;margin-top:5px;font-style:italic">\u2139\uFE0F ' + (l.note[lang]||l.note.en) + '</div>';
            // Fermate: clic centra la mappa sulla stazione
            const lineStops = TRANSIT_STATIONS.filter(s => s.type === l.icon);
            if (lineStops.length) {
                html += '<div style="margin-top:9px;border-top:1px solid rgba(0,0,0,0.07);padding-top:7px">';
                lineStops.forEach(stop => {
                    const idx = TRANSIT_STATIONS.indexOf(stop);
                    html += '<div onclick="goToStation(' + idx + ')" style="padding:3px 0;cursor:pointer">';
                    html += '<span style="font-size:0.78rem;color:#4285F4">' + stop.label + '</span>';
                    html += '</div>';
                });
                html += '</div>';
            }
            html += '</div>';
        });
        html += '</div>';
    }

    renderGroup('<span class="transit-badge" style="background:var(--pa);margin-right:4px">M</span>' + tu.metro, TRANSIT.metro.lines);
    html += '<div class="transit-divider"></div>';
    renderGroup('<span class="transit-badge" style="background:' + STATION_STYLE.FC.bg + ';color:' + STATION_STYLE.FC.fg + ';margin-right:4px">F</span>' + tu.funicolare, TRANSIT.funicolare.lines);
    html += '<div class="transit-tip"><strong>' + tu.tipTitle + '</strong>' + tu.tip + '</div>';

    document.getElementById("panel-tab-transit").innerHTML = html;
}

function goToStation(idx) {
    const st = TRANSIT_STATIONS[idx];
    const marker = transitMarkers[idx];
    if (!st) return;
    const focus = () => {
        map.panTo(st.coor, { animate: true });
        if (marker) { if (!map.hasLayer(marker)) marker.addTo(map); marker.openPopup(); }
    };
    if (window.innerWidth <= 680) {
        mobileTab('map');
        setTimeout(focus, 350);
    } else {
        focus();
    }
}

// ── TAB SWITCHING ─────────────────────────────────────────────────────────────
function switchTab(tab) {
    const isPlaces  = (tab === 'places');
    const isTransit = (tab === 'transit');
    const isHotel   = (tab === 'hotel');
    const isTips    = (tab === 'tips');
    document.getElementById('tab-tips').classList.toggle('active', isTips);
    document.getElementById('panel-tab-tips').style.display = isTips ? 'block' : 'none';
    if (isTips) renderTips(document.getElementById('panel-tab-tips')); else clearTipsMap();
    document.getElementById('tab-places').classList.toggle('active', isPlaces);
    document.getElementById('tab-transit').classList.toggle('active', isTransit);
    document.getElementById('tab-hotel').classList.toggle('active', isHotel);
    document.getElementById('panel-tab-places').style.display  = isPlaces  ? 'flex'  : 'none';
    document.getElementById('panel-tab-transit').style.display = isTransit ? 'block' : 'none';
    document.getElementById('panel-tab-hotel').style.display   = isHotel   ? 'block' : 'none';
    if (isTransit) renderTransit(currentLang);
    if (isHotel)   renderHotelInfo(currentLang);
    // Su computer, passando a Hotel o Trasporti si chiude il luogo aperto
    if (!isPlaces && typeof currentOpenPoi !== 'undefined' && currentOpenPoi) closeDetail();
    if (typeof transitMarkers !== 'undefined') {
        transitMarkers.forEach(m => {
            if (isTransit) { if (!map.hasLayer(m)) m.addTo(map); }
            else { if (map.hasLayer(m)) map.removeLayer(m); }
        });
    }
}

const TAB_LABELS = {
    en: { places:"\uD83D\uDDFA Places",   transit:"\uD83D\uDE87 Transport", hotel:"\uD83C\uDFE8 Hotel", tips:"\uD83D\uDCAC Tips" },
    it: { places:"\uD83D\uDDFA Luoghi",   transit:"\uD83D\uDE87 Trasporti", hotel:"\uD83C\uDFE8 Hotel", tips:"\uD83D\uDCAC Consigli" },
    fr: { places:"\uD83D\uDDFA Lieux",    transit:"\uD83D\uDE87 Transports", hotel:"\uD83C\uDFE8 H\u00F4tel", tips:"\uD83D\uDCAC Conseils" },
    es: { places:"\uD83D\uDDFA Lugares",  transit:"\uD83D\uDE87 Transportes", hotel:"\uD83C\uDFE8 Hotel", tips:"\uD83D\uDCAC Consejos" }
};

// Bind lang buttons
document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        // Barra del telefono a menu: la lingua attiva apre e chiude la scelta
        const menu = btn.closest("#mobile-lang.menu");
        if (menu && btn.classList.contains("active")) { menu.classList.toggle("open"); return; }
        if (menu) menu.classList.remove("open");
        setLang(btn.dataset.lang);
    });
});
// Il menu delle lingue si chiude toccando altrove
document.addEventListener("click", e => {
    const menu = document.querySelector("#mobile-lang.open");
    if (menu && !menu.contains(e.target)) menu.classList.remove("open");
});

// Close card
function closeDetail() {
    document.getElementById("detail-card").classList.remove("open");
    document.querySelectorAll(".poi-item").forEach(el => el.classList.remove("active"));
    currentOpenPoi = null;
}
document.getElementById("detail-close").addEventListener("click", closeDetail);
document.addEventListener("keydown", e => {
    if (e.key === "Escape" && currentOpenPoi) closeDetail();
});

// Filters
document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.cat;
        document.querySelectorAll(".poi-item").forEach(item => {
            item.style.display = (cat === "all" || item.dataset.cat === cat) ? "flex" : "none";
        });
    });
});



const transitMarkers = [];

TRANSIT_STATIONS.forEach(st => {
    const s = STATION_STYLE[st.type];
    const isMetro = st.type.startsWith("M");
    const icon = L.divIcon({
        html: '<div style="width:' + (isMetro ? 22 : 20) + 'px;height:' + (isMetro ? 22 : 20) + 'px;border-radius:50%;background:' + s.bg + ';border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;color:' + s.fg + ';font-family:var(--font);box-shadow:0 2px 6px rgba(0,0,0,0.35)">' + s.label + '</div>',
        className: "", iconSize: [isMetro ? 22 : 20, isMetro ? 22 : 20], iconAnchor: [isMetro ? 11 : 10, isMetro ? 11 : 10]
    });
    const marker = L.marker(st.coor, { icon, interactive:true });
    marker.bindPopup(
        '<div style="font-family:var(--font);display:flex;align-items:center;gap:6px;padding:2px 0">' +
        '<span style="background:' + s.bg + ';color:' + s.fg + ';border-radius:4px;padding:2px 6px;font-size:0.6rem;font-weight:700;flex-shrink:0">' + st.type + '</span>' +
        '<b style="font-size:0.85rem">' + st.label + '</b>' +
        '</div>'
    );
    transitMarkers.push(marker);
});

// Show/hide transit markers when switching tabs

// ── OFFLINE INDICATOR ─────────────────────────────────────────────────────────
const OFFLINE_MSG = {
    it: "📡 Modalità offline — la mappa e i contenuti in cache sono disponibili",
    en: "📡 Offline mode — map and cached content are available",
    fr: "📡 Mode hors ligne — la carte et le contenu en cache sont disponibles",
    es: "📡 Modo sin conexión — el mapa y el contenido en caché están disponibles"
};

(function () {
    const banner = document.createElement('div');
    banner.id = 'offline-banner';
    document.body.appendChild(banner);

    function updateStatus() {
        document.body.classList.toggle('is-offline', !navigator.onLine);
        banner.textContent = OFFLINE_MSG[currentLang] || OFFLINE_MSG.en;
    }
    window.addEventListener('online',  updateStatus);
    window.addEventListener('offline', updateStatus);
    // Esponi per aggiornare il testo al cambio lingua
    window._updateOfflineBanner = () => {
        banner.textContent = OFFLINE_MSG[currentLang] || OFFLINE_MSG.en;
    };
    updateStatus();
})();

// ── MOBILE PANEL: swipe-down to close ─────────────────────────────────────────
(function() {
    const panel = document.getElementById('mobile-panel');
    if (!panel) return;
    let startX = 0, startY = 0;
    panel.addEventListener('touchstart', function(e) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });
    panel.addEventListener('touchend', function(e) {
        if (panel.scrollTop > 0) return;
        const dy = e.changedTouches[0].clientY - startY;
        const dx = Math.abs(e.changedTouches[0].clientX - startX);
        if (dy > 60 && dx < 80) mobileTab('map');
    }, { passive: true });
})();

// ── METEO ─────────────────────────────────────────────────────────────────────
// MET Norway ammette chiamate dirette dal browser solo se semplici: niente header personalizzati
const WEATHER_COORDS = "lat=" + HOTEL.coor[0].toFixed(2) + "&lon=" + HOTEL.coor[1].toFixed(2);
const WEATHER_URL = "https://api.met.no/weatherapi/locationforecast/2.0/complete?" + WEATHER_COORDS;
const SUNSET_URL = "https://api.met.no/weatherapi/sunrise/3.0/sun?" + WEATHER_COORDS;
const WEATHER_REFRESH_MS = 30 * 60 * 1000;
// Oltre questa età le previsioni lette dalla cache offline non sono più affidabili
const WEATHER_MAX_AGE_MS = 6 * 60 * 60 * 1000;
const WEATHER_DAYS = 5;
const WEATHER_TYPES = {
    clear:       { icon:"☀️" },
    mostlyClear: { icon:"🌤️" },
    partly:      { icon:"⛅" },
    overcast:    { icon:"☁️" },
    fog:         { icon:"🌫️" },
    lightRain:   { icon:"🌦️" },
    rain:        { icon:"🌧️" },
    showers:     { icon:"🌦️" },
    sleet:       { icon:"🌨️" },
    snow:        { icon:"🌨️" },
    storm:       { icon:"⛈️" }
};
const ROME_DATE = new Intl.DateTimeFormat("en-GB", { timeZone:"Europe/Rome", year:"numeric", month:"2-digit", day:"2-digit" });
const ROME_TIME = new Intl.DateTimeFormat("en-GB", { timeZone:"Europe/Rome", hour:"2-digit", minute:"2-digit", hourCycle:"h23" });
let weatherData = null;
let weatherSunset = null;
let weatherFetchedAt = 0;

function romeDay(date) {
    const p = {};
    ROME_DATE.formatToParts(date).forEach(part => { p[part.type] = part.value; });
    return p.year + "-" + p.month + "-" + p.day;
}

// Es. "lightrainshowers_day" → "showers"
function weatherType(symbol) {
    const s = symbol.split("_")[0];
    if (s.includes("thunder")) return "storm";
    if (s.includes("snow")) return "snow";
    if (s.includes("sleet")) return "sleet";
    if (s.includes("rainshowers")) return "showers";
    if (s.includes("rain")) return s.startsWith("light") ? "lightRain" : "rain";
    return { clearsky:"clear", fair:"mostlyClear", partlycloudy:"partly", cloudy:"overcast", fog:"fog" }[s] || "overcast";
}

// Simbolo del periodo più lungo che non sconfina nel giorno dopo
function daySymbol(entry, day) {
    const start = Date.parse(entry.time);
    const spans = [12, 6, 1].filter(h => entry.data["next_" + h + "_hours"]);
    const span = spans.find(h => romeDay(new Date(start + (h - 1) * 3600000)) === day) || spans[0];
    return span ? entry.data["next_" + span + "_hours"].summary.symbol_code : "cloudy";
}

// Le previsioni sono orarie (poi ogni 6 ore) e in UTC: raggruppa per giorno di calendario a Napoli
function weatherDays(entries) {
    const days = [];
    entries.forEach(entry => {
        const day = romeDay(new Date(entry.time));
        let group = days[days.length - 1];
        if (!group || group.day !== day) {
            group = { day, entries:[], temps:[], rain:0 };
            days.push(group);
        }
        group.entries.push(entry);
        group.temps.push(entry.data.instant.details.air_temperature);
        const next1 = entry.data.next_1_hours;
        if (next1) group.rain += next1.details.precipitation_amount || 0;
        const next6 = entry.data.next_6_hours;
        if (next6 && next6.details.air_temperature_max !== undefined &&
            romeDay(new Date(Date.parse(entry.time) + 5 * 3600000)) === day) {
            group.temps.push(next6.details.air_temperature_max, next6.details.air_temperature_min);
        }
    });
    return days.slice(0, WEATHER_DAYS).map(group => {
        const daytime = group.entries.find(e => ROME_TIME.format(new Date(e.time)) >= "06:00") || group.entries[0];
        return { day:group.day, rain:group.rain, max:Math.max(...group.temps), min:Math.min(...group.temps), symbol:daySymbol(daytime, group.day) };
    });
}

function isWeatherFresh(d) {
    const series = d && d.properties && d.properties.timeseries;
    return !!(series && series.length) && Date.now() - Date.parse(series[0].time) < WEATHER_MAX_AGE_MS;
}

function renderWeather() {
    const chip = document.getElementById("weather-chip");
    const card = document.getElementById("weather-card");
    const d = weatherData;
    const fresh = isWeatherFresh(d);
    chip.classList.toggle("ready", fresh);
    if (!fresh) { closeWeather(); return; }

    const u = WEATHER_UI[currentLang] || WEATHER_UI.en;
    const series = d.properties.timeseries;
    let curIdx = 0;
    series.forEach((entry, i) => { if (Date.parse(entry.time) <= Date.now()) curIdx = i; });
    const cur = series[curIdx];
    const now = cur.data.instant.details;
    const symbol = cur.data.next_1_hours ? cur.data.next_1_hours.summary.symbol_code : "cloudy";
    const type = weatherType(symbol);
    const isClearNight = symbol.endsWith("_night") && (type === "clear" || type === "mostlyClear");
    const icon = isClearNight ? "🌙" : WEATHER_TYPES[type].icon;
    const temp = Math.round(now.air_temperature) + "°";
    const dayList = weatherDays(series.slice(curIdx));
    const feelsLike = now.apparent_air_temperature;
    const rainText = dayList[0].rain.toLocaleString(currentLang, { maximumFractionDigits:1 }) + " mm";
    const sunsetText = weatherSunset ? ROME_TIME.format(new Date(weatherSunset)) : "–";
    const updatedText = ROME_TIME.format(new Date(d.properties.meta.updated_at));

    chip.innerHTML = '<span aria-hidden="true">' + icon + '</span>' + temp;
    chip.setAttribute("aria-label", u.title + ": " + temp + ", " + u.types[type]);
    card.setAttribute("aria-label", u.title);

    const stat = (label, value) => '<div class="weather-stat"><span>' + label + '</span><strong>' + value + '</strong></div>';
    const dayFormat = new Intl.DateTimeFormat(currentLang, { weekday:"short", timeZone:"UTC" });
    const days = dayList.map((item, i) => {
        const dayType = weatherType(item.symbol);
        return '<div class="weather-day">' +
            '<span class="weather-day-name">' + (i === 0 ? u.today : dayFormat.format(new Date(item.day))) + '</span>' +
            '<span class="weather-day-icon" title="' + u.types[dayType] + '">' + WEATHER_TYPES[dayType].icon + '</span>' +
            '<strong>' + Math.round(item.max) + '°</strong>' +
            '<span class="weather-day-min">' + Math.round(item.min) + '°</span>' +
        '</div>';
    }).join("");

    card.innerHTML =
        '<button class="weather-close" type="button" onclick="closeWeather()" aria-label="' + u.close + '">&times;</button>' +
        '<div class="weather-title">' + u.title + '</div>' +
        '<div class="weather-now">' +
            '<span class="weather-now-icon" aria-hidden="true">' + icon + '</span>' +
            '<div><div class="weather-now-temp">' + temp + '</div><div class="weather-now-desc">' + u.types[type] + '</div></div>' +
        '</div>' +
        '<div class="weather-stats">' +
            stat(u.feelsLike, feelsLike === undefined ? "–" : Math.round(feelsLike) + "°") +
            stat(u.wind, Math.round(now.wind_speed * 3.6) + " km/h") +
            stat(u.rain, rainText) +
            stat(u.sunset, sunsetText) +
        '</div>' +
        '<div class="weather-days">' + days + '</div>' +
        (typeof ALLERTE_URL !== "undefined" ? '<a class="weather-alerts" href="' + ALLERTE_URL + '" target="_blank" rel="noopener">\u26A0\uFE0F ' + u.officialAlerts + ' \u2192</a>' : '') +
        '<div class="weather-foot">' + u.updated + ' ' + updatedText + '<br>' + u.source + ' <a href="https://api.met.no/doc/License" target="_blank" rel="noopener">MET Norway (CC BY 4.0)</a></div>';
}

function setWeatherOpen(open) {
    document.getElementById("weather-card").classList.toggle("open", open);
    document.getElementById("weather-chip").setAttribute("aria-expanded", String(open));
}
function closeWeather() { setWeatherOpen(false); }

function fetchJson(url) {
    return fetch(url).then(r => r.ok ? r.json() : Promise.reject(r.status));
}

function loadWeather() {
    fetchJson(SUNSET_URL + "&date=" + romeDay(new Date()))
        .then(sun => { weatherSunset = sun.properties.sunset.time; })
        .catch(() => {})
        .then(() => fetchJson(WEATHER_URL))
        .then(forecast => {
            weatherData = forecast;
            weatherFetchedAt = Date.now();
        })
        .catch(() => {})
        .then(renderWeather);
}

function refreshWeatherIfDue() {
    if (!document.hidden && Date.now() - weatherFetchedAt > WEATHER_REFRESH_MS) loadWeather();
}

document.getElementById("weather-chip").addEventListener("click", () => {
    const open = !document.getElementById("weather-card").classList.contains("open");
    // Su mobile la card meteo e la scheda dettaglio occuperebbero lo stesso spazio
    if (open && window.innerWidth <= 680 && currentOpenPoi) closeDetail();
    setWeatherOpen(open);
});
map.on("click", closeWeather);
map.on("click", clearPoiHighlight);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeWeather(); });
document.addEventListener("visibilitychange", refreshWeatherIfDue);
window.addEventListener("online", loadWeather);
setInterval(refreshWeatherIfDue, 5 * 60 * 1000);

// ── AVVISI IN CIMA ───────────────────────────────────────────────────────────
// Dati in data-avvisi.js (AVVISI). Si mostrano solo nei giorni indicati (ora di Napoli);
// chi chiude un avviso non lo rivede (localStorage, se disponibile).
function storeGet(storage, key) { try { return window[storage].getItem(key); } catch (e) { return null; } }
function storeSet(storage, key, value) { try { window[storage].setItem(key, value); } catch (e) {} }
function napoliToday() {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone:"Europe/Rome", year:"numeric", month:"2-digit", day:"2-digit" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
}
function activeNotices() {
    if (typeof AVVISI === "undefined") return [];
    const today = napoliToday();
    return AVVISI.filter(a => a && a.id && a.testo
        && (!a.dal || a.dal <= today) && (!a.al || today <= a.al)
        && !storeGet("localStorage", "avviso-chiuso-" + a.id));
}
function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
const NOTICE_LEVELS = ["gialla", "arancione", "rossa"];
function renderNotices() {
    let box = document.getElementById("notices");
    const list = activeNotices();
    if (!list.length) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement("div"); box.id = "notices"; box.setAttribute("role", "status"); document.body.appendChild(box); }
    const closeLabel = (INSTALL_UI[currentLang] || INSTALL_UI.en).close;
    const nu = NOTICE_UI[currentLang] || NOTICE_UI.en;
    box.innerHTML = list.map(a => {
        // Allerta meteo: titolo con il livello (gialla/arancione/rossa) e bordo del colore dell'allerta
        const meteo = a.tipo === "meteo";
        const level = meteo && NOTICE_LEVELS.includes(a.livello) ? a.livello : "";
        const title = meteo ? '<strong class="notice-title">' + (level ? nu.levels[level] : nu.weather) + '</strong>' : "";
        return '<div class="notice' + (meteo ? ' notice-meteo' : '') + (level ? ' notice-' + level : '') + '">'
            + '<span class="notice-icon" aria-hidden="true">' + (meteo ? '\u26C8\uFE0F' : '\u26A0\uFE0F') + '</span><span class="notice-text">' + title
            + escapeHtml(a.testo[currentLang] || a.testo.en || a.testo.it)
            + (meteo ? '<a class="notice-link" href="' + escapeHtml(a.link || ALLERTE_URL) + '" target="_blank" rel="noopener">' + nu.details + ' \u2192</a>' : '') + '</span>'
            + '<button type="button" class="notice-close" data-id="' + escapeHtml(a.id) + '" aria-label="' + closeLabel + '">&times;</button></div>';
    }).join("");
    box.querySelectorAll(".notice-close").forEach(btn => btn.addEventListener("click", () => {
        storeSet("localStorage", "avviso-chiuso-" + btn.dataset.id, "1");
        renderNotices();
    }));
}

// ── INSTALLA: "TIENI LA GUIDA SUL TELEFONO" ─────────────────────────────────
// Solo su telefono, nel browser (non se la guida è già aperta dall'icona), una volta per sessione,
// dopo INSTALL_HINT_DELAY sulla mappa. Chiuso con ×, o installata, non ricompare più.
const INSTALL_HINT_DELAY = 25000;
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
let installPromptEvent = null;
let installHintShown = false;
const SHARE_ICON = '<svg class="install-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="Condividi"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 11v8a2 2 0 002 2h10a2 2 0 002-2v-8"/></svg>';
function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
}
function installHintAllowed() {
    return window.innerWidth <= 680 && !isStandalone() && location.protocol.startsWith("http")
        && !storeGet("localStorage", "installa-chiuso") && !storeGet("sessionStorage", "installa-visto");
}
function closeInstallHint(forever) {
    const el = document.getElementById("install-hint");
    if (el) el.remove();
    if (forever) storeSet("localStorage", "installa-chiuso", "1");
}
function renderInstallHint() {
    const el = document.getElementById("install-hint");
    if (!el) return;
    const u = INSTALL_UI[currentLang] || INSTALL_UI.en;
    const text = IS_IOS ? u.ios.replace("{share}", SHARE_ICON) : (installPromptEvent ? u.prompt : u.menu);
    el.innerHTML = '<button type="button" class="install-close" aria-label="' + u.close + '">&times;</button>'
        + '<div class="install-title">' + u.title + '</div><div class="install-text">' + text + '</div>'
        + (!IS_IOS && installPromptEvent ? '<button type="button" class="install-btn">' + u.install + '</button>' : '');
    el.querySelector(".install-close").addEventListener("click", () => closeInstallHint(true));
    const btn = el.querySelector(".install-btn");
    if (btn) btn.addEventListener("click", () => {
        const ev = installPromptEvent; installPromptEvent = null;
        ev.prompt();
        ev.userChoice.then(c => { if (c && c.outcome === "accepted") closeInstallHint(true); else renderInstallHint(); }).catch(() => {});
    });
}
function showInstallHint() {
    if (installHintShown || !installHintAllowed()) return;
    // Non coprire ciò che l'ospite sta guardando: solo con la mappa libera
    if (currentMobileTab !== "map" || currentOpenPoi || document.getElementById("weather-card").classList.contains("open")) { setTimeout(showInstallHint, 10000); return; }
    installHintShown = true;
    storeSet("sessionStorage", "installa-visto", "1");
    const el = document.createElement("div");
    el.id = "install-hint"; el.setAttribute("role", "dialog");
    document.body.appendChild(el);
    renderInstallHint();
}
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPromptEvent = e; renderInstallHint(); });
window.addEventListener("appinstalled", () => closeInstallHint(true));
setTimeout(showInstallHint, INSTALL_HINT_DELAY);

// ── INIT ──────────────────────────────────────────────────────────────────────
hotelMarker.bindPopup(hotelNameHtml() + '<br><small style="color:#888">' + T.it.youAreHere + '</small>');
switchTab('places');
setLang("it");
if (introPlaying && window.innerWidth <= 680) {
    // Su telefono il pannello Hotel coprirebbe la mappa: sale dopo che il logo si è posato,
    // e solo se l'ospite non ha già toccato qualcosa
    mobileTab('map');
    setTimeout(() => {
        if (!introInteracted && currentMobileTab === 'map') mobileTab('hotel');
    }, Math.max(0, INTRO_HOTEL_PANEL - performance.now()));
} else {
    mobileTab('hotel');
}
loadWeather();



// ── CONSIGLI DELLO STAFF (BOZZA) ──────────────────────────────────────────────
// Domande per situazione (data-tips.js). "Mostra sulla mappa" disegna le tappe numerate,
// unite da una linea tratteggiata se è un percorso a piedi (linea dritta, non la strada esatta).
// var e non let/const: mobileTab() può chiamare clearTipsMap() prima che questa parte del file sia eseguita
var tipOpenId = TIPS[0] ? TIPS[0].id : null;
var tipShownId = null;
var tipsLayer = L.layerGroup().addTo(map);
const tipText = o => (o && (o[currentLang] || o.en || o.it)) || "";
const tipUi = () => TIPS_UI[currentLang] || TIPS_UI.en;

function renderTips(target) {
    const ui = tipUi();
    const wa = CURRENT_HOTEL.whatsapp ? CURRENT_HOTEL.whatsapp.href : null;
    const cards = TIPS.map(tip => {
        const open = tip.id === tipOpenId;
        let body = '<p class="tip-lead">' + tipText(tip.lead) + '</p>';
        if (tip.stops) {
            body += '<ol class="tip-stops">' + tip.stops.map((id, i) => {
                const poi = POI_DATA.find(p => p.id === id);
                if (!poi) return "";
                return '<li onclick="openTipStop(\'' + tip.id + '\',\'' + id + '\')"><span class="tip-num">' + (i + 1) + '</span>' +
                    poiBadgeHtml(poi, "poi-thumb") + '<span class="tip-stop-name">' + (poi.nome[currentLang] || poi.nome.en) + '</span></li>';
            }).join("") + '</ol>';
        }
        if (tip.note) body += '<p class="tip-note">' + tipText(tip.note) + '</p>';
        if (tip.example) {
            body += '<div class="tip-example">' + tip.example.map(r =>
                '<div class="tip-rest"><strong>' + r.name + '</strong><span>' + tipText(r.kind) + '</span><span>' + tipText(r.closed) + ' · ' + tipText(r.book) + '</span></div>').join("") + '</div>';
        }
        body += '<div class="tip-actions">';
        if (tip.stops) body += '<button type="button" class="tip-btn dark" onclick="showTipOnMap(\'' + tip.id + '\')">' + (tipShownId === tip.id ? ui.hideMap : ui.showMap) + '</button>';
        body += (wa ? '<a class="tip-btn" href="' + wa + '" target="_blank" rel="noopener">' + ui.ask + '</a>' : '') + '</div>';
        return '<div class="tip' + (open ? ' open' : '') + '"><button type="button" class="tip-q" onclick="toggleTip(\'' + tip.id + '\')">' +
            '<span>' + tipText(tip.q) + '</span><span class="tip-sign">' + (open ? '\u2212' : '+') + '</span></button>' +
            (open ? '<div class="tip-body">' + body + '</div>' : '') + '</div>';
    }).join("");
    target.innerHTML = '<div class="tips"><div class="tips-draft">' + ui.draft + '</div>' +
        '<div class="tips-title">' + ui.title + '</div>' + cards +
        '<div class="tips-foot">' + (wa ? ui.notFound + ' <a href="' + wa + '" target="_blank" rel="noopener">' + ui.ask + '</a>' : '') +
        '<div class="tips-updated">' + tipText(TIPS_UPDATED) + '</div></div></div>';
}

function rerenderTips() {
    if (window.innerWidth <= 680) { if (currentMobileTab === 'tips') renderTips(document.getElementById('mobile-panel-inner')); }
    else renderTips(document.getElementById('panel-tab-tips'));
}

function toggleTip(id) {
    tipOpenId = tipOpenId === id ? null : id;
    // Cambiando domanda il percorso di quella precedente sparisce dalla mappa
    if (tipShownId && tipShownId !== tipOpenId) clearTipsMap();
    rerenderTips();
}

function clearTipsMap() {
    if (!tipsLayer) return;
    tipsLayer.clearLayers();
    // Gli altri luoghi tornano visibili
    if (tipShownId && !map.hasLayer(poiLayer)) map.addLayer(poiLayer);
    tipShownId = null;
}

function showTipOnMap(id) {
    if (tipShownId === id) { clearTipsMap(); rerenderTips(); return; }
    clearTipsMap();
    const tip = TIPS.find(t => t.id === id);
    // Mentre si guarda un consiglio restano sulla mappa solo l'hotel e le tappe numerate
    map.removeLayer(poiLayer);
    const pois = tip.stops.map(s => POI_DATA.find(p => p.id === s)).filter(Boolean);
    const pts = pois.map(p => p.coor);
    if (tip.type === "route") {
        L.polyline([HOTEL.coor].concat(pts), { color:"#1A1A1A", weight:3, opacity:0.75, dashArray:"2 8", lineCap:"round", interactive:false }).addTo(tipsLayer);
    }
    pois.forEach((poi, i) => {
        L.marker(poi.coor, {
            icon: L.divIcon({ html:'<div class="tip-pin"><span>' + (i + 1) + '</span></div>', className:"", iconSize:[26,26], iconAnchor:[13,34] }),
            zIndexOffset: 2000
        }).on("click", () => { map.setView(poi.coor, 16, { animate:true }); openDetail(poi); }).addTo(tipsLayer);
    });
    tipShownId = id;
    const mobile = window.innerWidth <= 680;
    const bounds = L.latLngBounds((tip.type === "route" ? [HOTEL.coor] : []).concat(pts));
    // Su telefono il pannello copre la metà bassa: le tappe vanno nella metà alta
    map.fitBounds(bounds, mobile
        ? { paddingTopLeft:[30, 80], paddingBottomRight:[30, map.getSize().y * 0.5 + 30], maxZoom:16 }
        : { padding:[50, 50], maxZoom:16 });
    rerenderTips();
}

function openTipStop(tipId, poiId) {
    const poi = POI_DATA.find(p => p.id === poiId);
    if (!poi) return;
    if (tipShownId !== tipId) showTipOnMap(tipId);
    map.setView(poi.coor, 16, { animate:true });
    openDetail(poi);
}
