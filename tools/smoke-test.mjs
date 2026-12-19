// Prova automatica della guida in un Chrome invisibile, per controllare una modifica
// prima di pubblicarla anche dove non c'è un browser da guardare (sessioni cloud).
// Uso, dalla cartella del progetto:  node tools/smoke-test.mjs
// Esito: 0 = tutto ok, 1 = qualcosa non va, 2 = prova impossibile (Chrome o rete mancanti).
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const HTTP_PORT = 8199, CDP_PORT = 9339;
const BASE = `http://127.0.0.1:${HTTP_PORT}/`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
const check = (ok, label, detail = "") => { results.push(ok); console.log((ok ? "OK  " : "NO  ") + label + (detail ? "  (" + detail + ")" : "")); };

const chromePath = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe"].find(p => p && existsSync(p));
if (!chromePath) { console.log("Chrome non trovato: imposta CHROME_PATH."); process.exit(2); }

const profile = mkdtempSync(join(tmpdir(), "guida-test-"));
const server = spawn(process.platform === "win32" ? "python" : "python3",
    ["-m", "http.server", String(HTTP_PORT), "--bind", "127.0.0.1"], { cwd: ROOT, stdio: "ignore" });
const chromeArgs = ["--headless=new", `--remote-debugging-port=${CDP_PORT}`, `--user-data-dir=${profile}`,
    "--no-first-run", "--disable-extensions", "about:blank"];
if (process.getuid && process.getuid() === 0) chromeArgs.push("--no-sandbox");
const chrome = spawn(chromePath, chromeArgs, { stdio: "ignore" });

async function waitFor(url) {
    for (let i = 0; i < 40; i++) {
        try { const r = await fetch(url); if (r.ok) return r; } catch { /* non ancora pronto */ }
        await sleep(250);
    }
    throw new Error("non risponde: " + url);
}

let exitCode = 1;
try {
    await waitFor(BASE);
    const { webSocketDebuggerUrl } = await (await waitFor(`http://127.0.0.1:${CDP_PORT}/json/version`)).json();
    const ws = new WebSocket(webSocketDebuggerUrl);
    await new Promise(r => ws.addEventListener("open", r));
    let id = 0; const pending = new Map(); const errors = [];
    const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
        const i = ++id; pending.set(i, { res, rej });
        ws.send(JSON.stringify({ id: i, method, params, sessionId }));
    });
    ws.addEventListener("message", ev => {
        const m = JSON.parse(ev.data);
        if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); return; }
        if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    });
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId: page } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, page); await send("Runtime.enable", {}, page);
    // Senza splash: l'animazione di apertura qui non serve
    await send("Page.addScriptToEvaluateOnNewDocument", { source: "try { sessionStorage.setItem('splashed','1'); } catch (e) {}" }, page);
    const evalJs = async expr => {
        const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }, page);
        if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
        return r.result.value;
    };
    const open = async (url, width, height, mobile) => {
        await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile }, page);
        await send("Page.navigate", { url }, page);
        for (let i = 0; i < 40 && !(await evalJs("typeof POI_DATA !== 'undefined' && document.readyState === 'complete'")); i++) await sleep(250);
        await sleep(1500);
    };

    await open(BASE, 375, 812, true);
    if (!(await evalJs("typeof L !== 'undefined'"))) {
        console.log("Leaflet non caricato: la rete di questo ambiente blocca unpkg.com. Prova non possibile qui.");
        exitCode = 2;
    } else {
        const app = await evalJs(`(async () => {
            const photos = POI_DATA.filter(p => PHOTO_CREDITS[p.id]).map(p => 'img/thumbs/' + p.id + '.jpg');
            const sizes = await Promise.all(photos.map(src => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth); i.onerror = () => r(0); i.src = src; })));
            // Allo zoom iniziale i luoghi vicini sono raggruppati; da zoom 16 devono vedersi tutti
            const inView = () => [...document.querySelectorAll('.custom-marker')].length;
            const clusters = document.querySelectorAll('.custom-marker.cluster').length;
            const clustered = [...document.querySelectorAll('.custom-marker.cluster')].reduce((n, c) => n + Number(c.textContent), 0);
            const out = { pois: POI_DATA.length, markers: poiLayer.getLayers().length, clusters, clustered, startMarkers: inView(),
                photos: photos.length, credits: Object.keys(PHOTO_CREDITS).length, photosLoaded: sizes.filter(w => w > 0).length,
                details: 0, freePhotos: 0, langs: 0, transitLines: 0, creditItems: 0, placesItems: 0 };
            for (const poi of POI_DATA) { openDetail(poi); if (document.getElementById('detail-name').textContent) out.details++;
                if (document.getElementById('detail-img').src.startsWith('https://upload.wikimedia.org/')) out.freePhotos++; }
            closeDetail();
            for (const lang of ['en', 'fr', 'es', 'it']) { setLang(lang); if (document.getElementById('f-all').textContent === T[lang].all) out.langs++; }
            mobileTab('places'); out.placesItems = document.querySelectorAll('#mobile-panel-inner .poi-thumb').length;
            mobileTab('transit'); out.transitLines = document.querySelectorAll('#mobile-panel-inner .transit-line').length;
            mobileTab('hotel'); out.creditItems = document.querySelectorAll('#mobile-panel-inner .hotel-credits li').length;
            mobileTab('map');
            return out;
        })()`);
        check(app.markers === app.pois, "segnaposto sulla mappa", app.markers + " su " + app.pois + " luoghi");
        check(app.clusters > 0 && app.clustered > 0, "luoghi vicini raggruppati", app.clusters + " cerchi con " + app.clustered + " luoghi, " + (app.startMarkers - app.clusters) + " foto singole");
        const unclustered = await evalJs(`(async () => { map.setView([40.849, 14.254], 16, { animate:false }); await new Promise(r => setTimeout(r, 800));
            return { clusters: document.querySelectorAll('.custom-marker.cluster').length, sansevero: !!poiLayer.getVisibleParent(poiMarkers.sansevero) && poiLayer.getVisibleParent(poiMarkers.sansevero) === poiMarkers.sansevero }; })()`);
        check(unclustered.clusters === 0 && unclustered.sansevero, "da vicino i luoghi sono separati", unclustered.clusters + " cerchi a zoom 16");
        await evalJs("void map.setView(HOTEL.coor, 14, { animate:false })");
        check(app.photos === app.credits && app.photosLoaded === app.photos, "foto dei segnaposto caricate", app.photosLoaded + " su " + app.credits);
        check(app.details === app.pois, "schede dei luoghi", app.details + " su " + app.pois);
        check(app.freePhotos === app.pois, "foto grandi delle schede da Wikimedia Commons", app.freePhotos + " su " + app.pois);
        check(app.langs === 4, "cambio lingua", app.langs + " su 4");
        check(app.placesItems === app.pois, "lista Luoghi su telefono", app.placesItems + " voci");
        check(app.transitLines > 0, "pannello Trasporti", app.transitLines + " linee");
        check(app.creditItems === app.credits, "crediti foto nella scheda Hotel", app.creditItems + " voci");
        // Carattere: su Linux Helvetica Neue non c'è, quindi deve arrivare Heros Web
        const font = await evalJs(`(async () => { await document.fonts.ready; const f = getComputedStyle(document.body).fontFamily;
            return { family: f, heros: document.fonts.check('16px "Heros Web"') && [...document.fonts].some(x => x.family.includes('Heros Web') && x.status === 'loaded') }; })()`);
        check(font.family.includes("Helvetica Neue") && font.heros, "carattere della guida", font.family);
        const { data } = await send("Page.captureScreenshot", { format: "png" }, page);
        const shot = join(tmpdir(), "guida-telefono.png");
        writeFileSync(shot, Buffer.from(data, "base64"));

        await open(BASE, 1280, 800, false);
        const desk = await evalJs("({ list: document.querySelectorAll('#poi-list .poi-item').length, pois: POI_DATA.length })");
        check(desk.list === desk.pois, "lista Luoghi su computer", desk.list + " voci");

        // Secondo hotel della catena (data-hotels.js): stesso codice, altro punto di partenza
        await open(BASE + "index.html?hotel=galleria", 390, 844, true);
        const other = await evalJs(`({ id: HOTEL_ID, header: document.querySelector('#mobile-header > div').textContent,
            at: map.distance(HOTEL.coor, HOTELS.galleria.coor), manifest: document.querySelector('link[rel=manifest]').getAttribute('href'),
            here: poiDistanceText(POI_DATA.find(p => p.id === 'galleria')), markers: poiLayer.getLayers().length, pois: POI_DATA.length })`);
        check(other.id === "galleria" && other.header.includes("Art Resort") && other.at < 1 && other.manifest === "manifest-galleria.json"
            && other.here.startsWith("L'hotel") && other.markers === other.pois - 1, "secondo hotel (?hotel=galleria)", other.header.trim());

        await open(BASE + "soul-art-hotel-guide.html", 1280, 800, false);
        const single = await evalJs("({ inline: typeof THUMBS_INLINE !== 'undefined', markers: poiLayer.getLayers().length, pois: POI_DATA.length })");
        check(single.inline && single.markers === single.pois, "file unico soul-art-hotel-guide.html", single.markers + " segnaposto");

        check(errors.length === 0, "nessun errore JavaScript", errors.slice(0, 3).join(" | "));
        console.log("Schermata telefono: " + shot);
        exitCode = results.every(Boolean) ? 0 : 1;
        console.log(exitCode === 0 ? "\nTUTTO OK" : "\nCI SONO PROBLEMI: controlla le righe NO");
    }
    ws.close();
} catch (err) {
    console.log("Prova interrotta: " + err.message);
} finally {
    chrome.kill(); server.kill();
    await sleep(500);
    try { rmSync(profile, { recursive: true, force: true }); } catch { /* Chrome può tenere bloccati dei file per un attimo */ }
}
process.exit(exitCode);
