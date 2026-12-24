# Soul Art Hotel – Guest Guide

PWA interattiva per ospiti dell'hotel: mappa Leaflet di Napoli con POI, trasporti e info hotel.
**GitHub Pages:** https://rasma87.github.io/mappa-hotel/

---

## Struttura file

```
js/
├── data-translations.js   — MOBILE_TAB_LABELS · HOTEL_STRINGS · T · WEATHER_UI (stringhe multilingua)
├── data-poi.js            — POI_DATA · WIKI_PAGES · PHOTO_CREDITS · CATEGORIE
├── data-transit.js        — TRANSIT · TRANSIT_UI · TRANSIT_STATIONS · STATION_STYLE
├── data-avvisi.js         — AVVISI (avvisi in cima alla guida: sciopero, chiusure…)
└── app.js                 — tutta la logica (mappa, UI, rendering, init)
tools/
└── smoke-test.mjs         — prova automatica in Chrome headless (node tools/smoke-test.mjs)
css/
└── style.css
fonts/                     — Heros Web (gemello libero di Helvetica) + licenza
img/
├── logo-hotel.png
└── thumbs/                — miniature 96×96 dei segnaposto (<id>.jpg)
index.html                 — carica i 5 JS in ordine
build.py                   — crea soul-art-hotel-guide.html (python build.py)
sw.js                      — Service Worker PWA (CACHE_VERSION attuale: 85)
soul-art-hotel-guide.html  — file standalone con tutto inlined (per distribuzione diretta)
ar/                        — guida dell'Art Resort Galleria Umberto, copia separata (vedi sotto)
scegli.html                — pagina di lavoro con lo switch Soul Art / AR (vedi sotto)
```

---

## Lavoro da più dispositivi

Il progetto viene modificato da più posti: PC di casa, PC dell'albergo, sessioni cloud (claude.ai/code o app Claude su telefono/tablet). L'unico punto di sincronizzazione è GitHub; la memoria di Claude non è condivisa tra dispositivi, questo file sì.

- **A inizio sessione, prima di qualsiasi modifica:** `git pull --rebase origin master`
- **A fine lavoro:** sempre commit + push su `master`, così gli altri dispositivi trovano la versione aggiornata
- Conflitto su `CACHE_VERSION` in `sw.js`: usare il valore più alto tra i due + 1
- **Il sito si aggiorna solo da `master`.** Le sessioni cloud lavorano su un ramo `claude/...`: a fine lavoro portare le modifiche su `master` con `git fetch origin && git rebase origin/master && git push origin HEAD:master` (il proxy GitHub delle sessioni cloud lo permette; `master` non è protetto). Se il push su `master` viene rifiutato, aprire una pull request verso `master` e dire all'utente che va unita (su GitHub: "Merge pull request"), altrimenti le modifiche non arrivano mai online.

### Sessioni cloud (lavoro con il PC spento)

- L'utente le apre dall'app Claude (sezione **Code**) o da claude.ai/code, scegliendo il repository `rasma87/mappa-hotel`.
- Non c'è un'anteprima da guardare: **prima di pubblicare eseguire `node tools/smoke-test.mjs`**, che apre la guida in Chrome headless (`CHROME_PATH`) e controlla segnaposto, foto, schede, lingue, pannelli e file unico. Deve finire con "TUTTO OK".
- Se il test dice che Leaflet non si carica, la rete dell'ambiente blocca unpkg.com: dirlo all'utente invece di pubblicare alla cieca.
- Le animazioni CSS non avanzano in una scheda non visibile: le prove sui tempi si fanno in Chrome headless, non nel riquadro del browser.

---

## Deploy

```bash
# 1. Modifica i file (e bumpa CACHE_VERSION in sw.js se tocchi JS o CSS)
# 2. Ricostruisci il file standalone — funziona su Windows, Mac, Linux e cloud
python build.py        # oppure: python3 build.py
# 3. Prova automatica: deve finire con "TUTTO OK"
node tools/smoke-test.mjs
# 4. Commit e push (i file .zip sono esclusi da .gitignore)
git add -A && git commit -m "descrizione" && git push origin master
```

**GitHub Pages** aggiorna in ~1 min dopo il push. Per verificare che sia online: `curl -s https://rasma87.github.io/mappa-hotel/sw.js | grep CACHE_VERSION`.

---

## Service Worker – regola importante

**Ogni volta che si modificano file JS o CSS, bumbare `CACHE_VERSION` in `sw.js`** altrimenti il browser serve la versione in cache.

```js
// sw.js – riga 3
const CACHE_VERSION = 85;  // incrementare ad ogni deploy con modifiche
```

Dopo il bump l'utente deve: aprire l'app → aspettare 10 sec → chiudere e riaprire la scheda.

---

## Immagini nei POI (`data-poi.js`)

Ogni POI può avere:

Oggi ogni luogo prende la foto grande della scheda da `PHOTO_CREDITS[id].photo`: è la stessa foto libera della miniatura, a 960 px su upload.wikimedia.org. Niente foto di giornali, TripAdvisor o Google.

I campi seguenti servono solo a un luogo nuovo che non ha ancora la voce in `PHOTO_CREDITS`:

| Campo | Comportamento |
|-------|---------------|
| `imgForce: "url"` | Usa questa URL direttamente, bypassa Wikipedia |
| `img: "url"` | Fallback se Wikipedia non ha immagine |
| (nessuno) | Solo Wikipedia API |

**Priorità in `loadImage()`:**
0. `PHOTO_CREDITS[poi.id].photo` → usa direttamente
1. `imgForce` → usa direttamente
2. `imgCache[poi.id]` → se già scaricata in sessione
3. `WIKI_PAGES[nome]` → chiama Wikipedia API (network-only, non cachata dal SW)
4. `poi.img` → fallback diretto
5. nessuna → sfondo beige (placeholder emoji nascosta via CSS)

**`WIKI_PAGES`** mappa `nome[currentLang]` → nome articolo Wikipedia en.
Le chiavi devono corrispondere ESATTAMENTE ai valori di `poi.nome[lang]`.

### Foto dei segnaposto (miniature)

- Ogni segnaposto mostra una foto rotonda 40 px con il pallino del colore della categoria; le stesse miniature sono nella lista dei luoghi.
- File: `img/thumbs/<id>.jpg`, JPEG 96×96 (ritaglio quadrato centrale, qualità ~80, circa 3-4 KB).
- Una foto si mostra solo se il luogo ha una voce in `PHOTO_CREDITS` (`data-poi.js`): `author`, `license`, `page` (pagina Commons), `licenseUrl`, `photo` (foto grande della scheda, 960 px). Senza voce compare il disegno della categoria (`CATEGORIE[cat].icon`); oggi tutti i luoghi hanno la foto (il Museo dell'Acqua usa la facciata della Pietrasanta, dove si trova).
- Per scaricare da Commons dalle sessioni cloud serve l'ambiente "mappa-hotel", che permette upload.wikimedia.org e commons.wikimedia.org. Le API Commons a volte rispondono 429 (troppe richieste): riprovare dopo qualche secondo.
- **Solo foto libere** (Wikimedia Commons) o dell'hotel: niente foto di giornali, TripAdvisor o Google. Le licenze CC BY chiedono di citare autore e licenza: i crediti compaiono in fondo alla scheda Hotel (`photoCreditsHtml()` in `data-translations.js`).
- Nel file unico `build.py` incorpora le miniature (`THUMBS_INLINE`).

---

## Aggiungere un POI

In `js/data-poi.js`, aggiungere un oggetto a `POI_DATA`:

```js
{
    id: "mypoi",
    cat: "monument",          // monument | museum | transport | nature | daytrip
    coor: [40.xxx, 14.xxx],
    img: "https://...",       // fallback immagine
    dirTo: [40.xxx, 14.xxx],  // opzionale: destinazione indicazioni (default: coor del POI)
    url: "https://...",       // opzionale: tasto "Sito web" nella scheda
    urlLabel: { en:"...", it:"...", fr:"...", es:"...", de:"..." }, // opzionale: nome del tasto se il link non è il sito ufficiale (es. "Orari traghetti")
    nome: { en:"Name", it:"Nome", fr:"Nom", es:"Nombre", de:"..." },
    desc: { en:"...", it:"...", fr:"...", es:"...", de:"..." },
    distanza: { en:"10 min walk", it:"10 min a piedi", fr:"10 min à pied", es:"10 min a pie", de:"..." },
    sempreAperto: true,       // omettere se ha orari/biglietti
    ticketInfo: { ... }       // opzionale
}
```

Aggiungere la chiave nome.en (e varianti linguistiche) a `WIKI_PAGES` se esiste articolo Wikipedia.

Per la foto del segnaposto: creare `img/thumbs/<id>.jpg` e aggiungere la voce in `PHOTO_CREDITS` (vedi "Foto dei segnaposto").

### Raggruppamento dei segnaposto

- I luoghi vicini che si sovrapporrebbero diventano un cerchio bianco senza bordo, con alone grigio e numero nero (i colori della guida sono bianco e nero) (plugin Leaflet.markercluster 1.5.3 da unpkg, in `index.html` e nella cache del SW). Toccandolo la mappa si avvicina.
- Da zoom 16 (`POI_CLUSTER_OFF_ZOOM` in `app.js`) i luoghi sono sempre separati; aprire una scheda o toccare un luogo nella lista porta almeno a quello zoom.
- I segnaposto stanno in `poiLayer`, non direttamente sulla mappa.
- Su telefono, toccando un luogo nella lista dei Luoghi, la lista si chiude, la mappa si centra sul luogo (senza aprire la scheda: scelta dell'utente) e il segnaposto ha un anello nero (pulsa 3 volte, circa 5 secondi, poi resta fermo) (`highlightPoi()` in `app.js`, CSS `.poi-selected`), finché non si sceglie un altro luogo, si tocca la mappa o si apre un pannello. Aprendo un pannello (Hotel, Luoghi, Trasporti; su computer Hotel o Trasporti) si chiudono anche la scheda del luogo e l'anello (`mobileTab()`, `switchTab()`).

---

## Indicazioni (Apple Mappe su iPhone, Google Maps altrove)

- Su iPhone e iPad (`USE_APPLE_MAPS` in `app.js`) il tasto "Indicazioni" e l'indirizzo dell'hotel aprono **Apple Mappe**, sempre installata; sotto c'è il link "Apri in Google Maps" (`#detail-directions-alt`, `.hotel-maps-alt`). Motivo: senza l'app, Google Maps su iPhone si apre nel browser ed è scomodo.
- Su Android e computer resta solo Google Maps. Indirizzi costruiti da `directionsUrl()`, `googleDirectionsUrl()`, `appleDirectionsUrl()`, `hotelPlaceUrl()`; percorso a piedi (`travelmode=walking` / `dirflg=w`).

- **POI normali**: dal hotel al POI (`poi.coor`)
- **Gite (daytrip)**: dal hotel a `poi.dirTo`
  - Pompei, Ercolano, Reggia di Caserta, Vesuvio → Napoli Centrale `[40.85314, 14.26879]`
  - Capri, Ischia, Procida, Sorrento, Positano, Amalfi → Molo Beverello `[40.83820, 14.25479]`
  - Campi Flegrei (Anfiteatro Flavio, Macellum, Baia, Castello di Baia, Cuma) → stazione Montesanto (Cumana / Metro 2)
- La categoria `daytrip` si chiama "Fuori città" (Out of Town / Hors de la ville / Fuera de la ciudad); ogni luogo ha la sua etichetta `catLabel`: Isola, Scavi, Reggia, Vulcano, Costiera, Costiera Sorrentina, Campi Flegrei. Niente orari o prezzi inventati per i Campi Flegrei, e nessun link (scelta dell'utente: niente tasto "Sito web").

---

## Carattere

Tutta la guida usa Helvetica Neue: la variabile `--font` in `:root` (`css/style.css`), da usare sempre con `var(--font)`, anche negli stili scritti in `app.js`. Attenzione a non sostituire anche la definizione di `--font` con `var(--font)`: sarebbe circolare e tutta la guida passerebbe al carattere di base del browser (la prova automatica lo controlla).
- Su iPhone e Mac c'è Helvetica Neue. Su Android e Windows non esiste (è a pagamento, non si può incorporare): lì si usa **Heros Web**, gemello libero di Helvetica (TeX Gyre Heros, licenza GUST/LPPL) in `fonts/` (normale, grassetto, corsivo; solo lettere latine, ~22 KB ciascuno). Il browser lo scarica solo se Helvetica Neue manca.
- I file sono nella cache del SW; `build.py` li incorpora nel file unico.

---

## Barra in alto (telefono)

- Fascia scura a tutta larghezza (`#mobile-header`, altezza `--bar-h`, rispetta la tacca dell'iPhone con `safe-area-inset-top`): meteo a sinistra (`#weather-chip`), "Soul Art Hotel – Guest Guide" al centro, lingua a destra.
- Lingue a menu (`#mobile-lang.menu`): si vede solo la lingua attiva con ▾; toccandola scendono le altre, scelta la lingua o toccando altrove il menu si chiude. Senza la classe `menu` tornerebbero i 4 tasti, che però si sovrappongono al nome.
- Su computer non cambia nulla: lingue e meteo restano nel pannello e in alto a destra.
- La striscia del telefono con ora e batteria ha lo stesso colore della fascia (#1C1C1C): su iPhone con l'app aperta dall'icona la pagina passa sotto la striscia (`black-translucent` + `viewport-fit=cover`), quindi si vede la fascia stessa; su Android e nei browser lo fa `theme-color` (index.html e manifest.json). Con `viewport-fit=cover` la barra in basso tiene conto della linea Home dell'iPhone: altezza `--tabs-h`. Su iPhone il cambio di colore si vede dopo aver tolto e rimesso l'icona sulla schermata Home.

---

## Avvisi in cima e "Tieni la guida sul telefono"

- **Avvisi**: lista `AVVISI` in `js/data-avvisi.js` (id, `dal`/`al` "AAAA-MM-GG" comprese, `testo` in 5 lingue). Riquadro scuro in alto sulla mappa (`renderNotices()` in `app.js`), solo nei giorni indicati (ora di Napoli); chi lo chiude con × non lo rivede. Lista vuota = nulla. **Allerta meteo**: aggiungere `tipo:"meteo"` e `livello:"gialla"|"arancione"|"rossa"` → icona temporale, titolo tradotto ("Allerta meteo arancione", testi in `NOTICE_UI`) e bordo del colore dell'allerta. Si mette a mano (allerte della Protezione Civile Campania): nessun collegamento automatico. Sotto ogni allerta meteo e nella scheda del meteo c'è il link alle allerte ufficiali del Comune di Napoli (`ALLERTE_URL` in `data-avvisi.js`; un'allerta può avere il suo `link`).
- **Tieni la guida sul telefono**: riquadro bianco in basso, solo su telefono nel browser (non se aperta dall'icona), una volta per sessione dopo 25 s con la mappa libera (`INSTALL_HINT_DELAY`). iPhone: spiega Condividi → «Aggiungi alla schermata Home»; Android: tasto "Installa" se il browser lo permette, altrimenti spiega il menu ⋮. Chiuso con × non ricompare. Testi in `INSTALL_UI` (`data-translations.js`).

## Crediti della mappa

Nessuna scritta fissa in basso (niente "Leaflet"): la citazione © OpenStreetMap, obbligatoria per la licenza dei dati, compare toccando la piccola "i" sopra i tasti dello zoom (`L.Control.MapCredit` in `app.js`). Non toglierla del tutto.
Su telefono zoom e "i" si nascondono mentre è aperto un pannello (Hotel, Luoghi, Trasporti) o la scheda di un luogo (CSS `body:has(...) .leaflet-bottom`).

---

## Art Resort Galleria Umberto ("AR", cartella `ar/`)

- Guida separata dal Soul Art, scelta dell'utente per non andare in conflitto: **una modifica all'AR si fa solo dentro `ar/`, una al Soul Art solo fuori da `ar/`**. Le due copie non condividono file.
- Link: https://rasma87.github.io/mappa-hotel/ar/
- Stessa struttura del Soul Art (`ar/index.html`, `ar/js/`, `ar/css/`, `ar/img/`, `ar/fonts/`, `ar/sw.js`, `ar/manifest.json`). Dati dell'hotel in `ar/js/data-hotels.js`.
- Service Worker suo: `ar/sw.js`, cache `artresort-v<N>`, con il suo `CACHE_VERSION` (da aumentare quando si cambiano JS o CSS dell'AR). Il SW del Soul Art usa `soulart-v<N>`, ignora gli indirizzi `/ar/` e ognuno cancella solo le proprie cache vecchie: non toccare queste regole, altrimenti una guida svuota la cache dell'altra.
- Niente file unico per l'AR (build.py e la prova automatica sono del Soul Art): prima di pubblicare l'AR aprirla in Chrome headless (Playwright) e guardarla.
- Aspetto come il sito ufficiale: **solo i titoli in oro** (titoli delle sezioni e delle schede, nome dell'hotel nella barra, "Guest Guide", tasto attivo in basso, simboli della scheda Hotel; regola "Titoli in oro" in fondo a `ar/css/style.css`). Testi, orari e numeri restano scuri (`--ink` #1A1A1A, `--ink-muted` #808080); nelle schede Hotel e Luoghi anche le scritte che sarebbero grigie sono nere (stessa regola); i nomi dei luoghi sono neri, nella lista Luoghi e nella scheda del luogo: tutto in oro era "troppo oro" (scelta dell'utente). Carattere **Cormorant Garamond** per tutti i testi (scelto perché in tema con il logo; titoli e nomi dei luoghi in semi-grassetto e un po' più grandi, regola in fondo a `ar/css/style.css`) e **Pinyon Script** per le scritte "Guest Guide" (`--font`, `--font-title`; file in `ar/fonts/`, Google Fonts, licenza OFL). Numeri **dritti** (`lining-nums`, regola "Numeri dritti" in fondo a `ar/css/style.css`): quelli di base del Cormorant sono all'antica, con l'1 simile a una I.
- Barra in alto del telefono **dorata con scritte bianche** (tasto della lingua bianco con scritta oro; regola "Barra in alto dorata" in fondo a `ar/css/style.css`); anche la striscia di ora e batteria è oro (`theme-color` #B68300 in `ar/index.html` e `ar/manifest.json`). La barra in basso resta scura.
- Dati: coordinate `[40.838388446730654, 14.249294962354945]`; logo e oro `#B68300` dal sito ufficiale (artresortgalleriaumberto.com); segnaposto = corona del logo; telefono +39 081-4976224; WhatsApp +39 393-9124002; reception 24 ore; nessun codice portone; Wi-Fi "Hotel Art Resort" / ArtResort2016 scritti nella scheda; check-in dalle 14, check-out entro le 11 (dati da Raffaele). Distanze a piedi calcolate dalla posizione (0,014 min per metro); la Galleria Umberto I è "L'hotel è qui" senza segnaposto.

---

## Pagina di lavoro con lo switch (`scegli.html`)

- https://rasma87.github.io/mappa-hotel/scegli.html — solo per Raffaele, non collegata dalle guide (meta `noindex`): in alto uno switch Soul Art / Art Resort, sotto la guida scelta a tutto schermo (due `iframe`, ognuno con la sua guida: passando dall'una all'altra si ritrova il punto in cui si era). Ricorda l'ultima scelta (`localStorage` "guida-scelta"); `#ar` o `#soul` in fondo al link la forzano.
- Non fa parte delle guide: non è nella cache dei Service Worker e non cambia né il Soul Art né l'AR.

## Suggerimenti degli ospiti (moduli Google)

- In fondo alla scheda Hotel, sopra i crediti foto, la sezione «Suggerimenti» con il tasto «Lascia un suggerimento» (5 lingue, testi `suggest_*` in `HOTEL_STRINGS`). Apre un modulo Google in una nuova scheda.
- Un modulo per hotel (scelta dell'utente), creati da Raffaele con l'account Google r.vatiero e condivisi con rasma87 (l'account collegato a Claude); le risposte finiscono nel foglio Google di ciascun modulo, nell'account r.vatiero.
- Soul Art: `SUGGEST_URL` in `js/data-translations.js` (vuoto = nessun tasto). AR: `suggestUrl` in `ar/js/data-hotels.js` (`null` = nessun tasto). Usare il link che dà Google (Pubblica → Copia link per chi risponde, tipo forms.gle/…): quello costruito dall'id del modulo (`/d/<id>/viewform`) dava «documento non pubblicato».
- Se un modulo non è pubblicato gli ospiti vedono «modulo non disponibile»: va pubblicato da Google Moduli (tasto Pubblica).

---

## Copyright

La guida è di **Raffaele Vatiero**, fatta di sua iniziativa e concessa in uso a Soul Art Hotel (la proprietà resta sua). Tutti i diritti riservati: file `LICENSE` (italiano e inglese, con l'elenco delle parti di terzi che mantengono le proprie licenze) e una riga "© 2026 Raffaele Vatiero" in cima a ogni file di codice, a `index.html` e quindi al file unico. Non è visibile agli ospiti. Ogni nuovo file di codice deve avere la stessa riga in cima.

---

## Lingue supportate

`it` · `en` · `fr` · `es` · `de` (tedesco aggiunto a dicembre 2026, in entrambe le guide: Soul Art e AR)
Lingua default: `it`
Ogni testo multilingua ha le 5 chiavi; un testo nuovo va scritto anche in tedesco (`de`), altrimenti compare in inglese. In tedesco si dà del Lei ("Sie"). I nomi dei luoghi in tedesco restano quelli italiani (`nome.de` = `nome.it`, anche Pompei, Sorrento, Campi Flegrei, Costiera Amalfitana): scelta dell'utente.
Traduzione UI in `js/data-translations.js` → oggetto `T`

---

## Dati hotel

Coordinate: `[40.844445798762386, 14.2496106966444]` (in `js/app.js` → `const HOTEL`)

---

## Trasporti (`data-transit.js`)

- `TRANSIT` → dati linee metro/funicolare (orari, frequenze, chiusure)
- `TRANSIT_UI` → etichette multilingua pannello trasporti
- `TRANSIT_STATIONS` → coordinate fermate per i marker sulla mappa
- `STATION_STYLE` → colori e label di linee e fermate (M1 giallo, M2 blu, funicolari arancione): unico punto da cui cambiarli

**Orari per giorno e capolinea**: campo `schedule` nell'oggetto linea (gruppi di giorni → righe `from`/`first`/`last`) → tabella al posto di Prima/Ultima. Usato per la Linea 1: Dom–Gio da Piscinola 6:00–22:30, da Centro Direzionale 6:15–23:00; Ven–Sab da Piscinola 6:00–1:20, da Centro Direzionale 6:15–1:32. Senza `rows` (gruppo → `first`/`last`) è una riga per gruppo di giorni: usato per le funicolari Centrale (Lun–Mar 7:00–22:30; Mer, Gio, Dom 7:00–0:30; Ven–Sab 7:00–2:00; corse dirette ogni 30 min nella nota) e di Chiaia (Mer–Gio 7:00–22:30; Dom, Lun, Mar 7:00–0:30; Ven–Sab 7:00–2:00).

**Chiusura funicolare**: campo `closureNote` nell'oggetto linea → banner rosso nel pannello.

---

## Meteo (`app.js` → sezione METEO)

- Dati da MET Norway (nessuna chiave; licenza CC BY 4.0: la citazione nella scheda meteo è obbligatoria). URL in `WEATHER_URL` e `SUNSET_URL`, aggiornati ogni 30 min.
- Condizioni MET per le chiamate dal browser: solo richieste semplici, senza header personalizzati, e traffico basso. Con molto traffico serve un proxy con cache.
- Previsioni in UTC, orarie per circa 60 ore e poi ogni 6 ore: `weatherDays()` le raggruppa per giorno a Napoli. MET non fornisce la probabilità di pioggia, quindi si mostrano i mm previsti.
- Il SW usa network-first per `api.met.no`, con `ignoreVary`: offline mostra l'ultimo dato salvato.
- Se non ci sono dati, o sono più vecchi di 6 ore (`WEATHER_MAX_AGE_MS`), il tasto meteo resta nascosto.
- Testi in `WEATHER_UI`; simboli MET → tipo con `weatherType()`, tipo → icona in `WEATHER_TYPES`.

---

## Animazione di apertura ("il logo si posa sull'hotel")

- Solo alla prima apertura di ogni sessione: lo script in cima a `index.html` mostra lo splash e mette la classe `intro` su `<html>` (`sessionStorage`).
- Il logo dello splash vola e si rimpicciolisce sul segnaposto dell'hotel: `flyLogoToHotel()` in `app.js` (sezione ANIMAZIONE DI APERTURA) calcola il punto reale sulla mappa. Tempi nelle costanti `INTRO_*`, in ms dall'apertura della pagina.
- All'arrivo compare il segnaposto dell'hotel, poi gli altri luoghi dal più vicino al più lontano (CSS `.intro …` con `--intro-base`).
- Su telefono il pannello Hotel sale dopo l'atterraggio (`INTRO_HOTEL_PANEL`), solo se l'ospite non ha già toccato nulla.
- Il primo tocco interrompe l'entrata. Con "riduci movimento" o con il codice in ritardo il logo non vola: sfuma e basta.
- Le animazioni CSS non avanzano se la finestra del browser non è visibile: per misurare i tempi usare una finestra visibile o Chrome headless.

---

## Preview locale

Server Python già configurato in `.claude/launch.json` sulla porta **8181**:
```bash
python -m http.server 8181
# poi aprire http://localhost:8181
```
