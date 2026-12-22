// © 2026 Raffaele Vatiero – Tutti i diritti riservati / All rights reserved. Vedi LICENSE.
// ── Soul Art Hotel – POI DATA ───────────────────────────────────────────────
// POI_DATA · WIKI_PAGES · PHOTO_CREDITS · CATEGORIE

// ── POI DATA (multilingual) ───────────────────────────────────────────────────
const POI_DATA = [
    {
        id: "plebiscito", cat: "monument", coor: [40.8359, 14.2488],
        url: "https://palazzorealedinapoli.org/",
        nome: {
            en: "Royal Palace of Naples",
            it: "Palazzo Reale di Napoli",
            fr: "Palais Royal de Naples",
            es: "Palacio Real de Nápoles", de:"Königspalast von Neapel"
        },
        desc: {
            en: "The symbolic heart of Naples: its largest square, framed by the Basilica of San Francesco di Paola, opens directly onto the Royal Palace (1600) \u2014 residence of the Spanish viceroys and later the Bourbons. The eighteen royal apartments house extraordinary tapestries, paintings and period furniture. The square is free and unmissable at sunset; the Palace requires a ticket.",
            it: "Il cuore simbolico di Napoli: la piazza pi\u00F9 grande della citt\u00E0, incorniciata dalla Basilica di San Francesco di Paola, si apre direttamente sul Palazzo Reale (1600) \u2014 residenza dei vicer\u00E9 spagnoli e poi dei Borbone. I diciotto appartamenti reali conservano straordinari arazzi, dipinti e arredi d\u2019epoca. La piazza \u00E8 libera e imperdibile al tramonto; il Palazzo \u00E8 a pagamento.",
            fr: "Le c\u0153ur symbolique de Naples\u00A0: sa plus grande place, encadr\u00E9e par la Basilique de San Francesco di Paola, s\u2019ouvre directement sur le Palais Royal (1600) \u2014 r\u00E9sidence des vice-rois espagnols puis des Bourbons. Les dix-huit appartements royaux conservent tapisseries, peintures et meubles d\u2019\u00E9poque. La place est gratuite et incontournable au coucher du soleil\u00A0; le Palais est payant.",
            es: "El coraz\u00F3n simb\u00F3lico de N\u00E1poles: su plaza m\u00E1s grande, enmarcada por la Bas\u00EDlica de San Francisco de Paula, se abre directamente al Palacio Real (1600) \u2014 residencia de los virreyes espa\u00F1oles y luego de los Borbones. Los dieciocho apartamentos reales conservan tapices, pinturas y muebles de \u00E9poca. La plaza es gratuita e imprescindible al atardecer; el Palacio es de pago.", de:"Das symbolische Herz Neapels: Der größte Platz der Stadt, eingerahmt von der Basilika San Francesco di Paola, öffnet sich direkt zum Königspalast (1600) — Residenz der spanischen Vizekönige und später der Bourbonen. Die achtzehn königlichen Gemächer zeigen außergewöhnliche Wandteppiche, Gemälde und historische Möbel. Der Platz ist frei zugänglich und bei Sonnenuntergang ein Muss; für den Palast braucht man ein Ticket."
        },
        distanza: { en:"~15 min walk", it:"~15 min a piedi", fr:"~15 min \u00E0 pied", es:"~15 min a pie", de:"~15 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Piazza", it:"Piazza", fr:"Piazza", es:"Plaza", de:"Platz" }, ore:{ en:"Always open", it:"Sempre aperta", fr:"Toujours ouverte", es:"Siempre abierta", de:"Immer geöffnet" } },
                { giorni:{ en:"Palace: Thu \u2013 Tue", it:"Palazzo: Gio \u2013 Mar", fr:"Palais\u00A0: Jeu \u2013 Mar", es:"Palacio: Jue \u2013 Mar", de:"Palast: Do – Di" }, ore:"9:00 \u2013 20:00" },
                { giorni:{ en:"Palace: Wednesday", it:"Palazzo: Mercoled\u00EC", fr:"Palais\u00A0: Mercredi", es:"Palacio: Mi\u00E9rcoles", de:"Palast: Mittwoch" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Piazza (square)", it:"Piazza", fr:"Piazza", es:"Plaza", de:"Platz" }, prezzo:"Free" },
                { tipo:{ en:"Palace \u2013 full", it:"Palazzo \u2013 intero", fr:"Palais \u2013 plein", es:"Palacio \u2013 normal", de:"Palast – regulär" }, prezzo:"\u20AC10" },
                { tipo:{ en:"Palace \u2013 reduced", it:"Palazzo \u2013 ridotto", fr:"Palais \u2013 r\u00E9duit", es:"Palacio \u2013 reducido", de:"Palast – ermäßigt" }, prezzo:"\u20AC5" }
            ],
            note:{ en:"Palace free on the first Sunday of the month. Last entry 1h before closing.", it:"Palazzo gratuito la prima domenica del mese. Ultimo ingresso 1h prima della chiusura.", fr:"Palais gratuit le premier dimanche du mois. Derni\u00E8re entr\u00E9e 1h avant la fermeture.", es:"Palacio gratis el primer domingo del mes. \u00DAltima entrada 1h antes del cierre.", de:"Palast am ersten Sonntag im Monat kostenlos. Letzter Einlass 1 Std. vor Schließung." }
        }
    },
    {
        id: "castelovo", cat: "monument", coor: [40.828453680805055, 14.247582938971487],
        nome: { en:"Castel dell'Ovo", it:"Castel dell'Ovo", fr:"Castel dell'Ovo", es:"Castel dell'Ovo", de:"Castel dell'Ovo" },
        desc: {
            en: "Naples\u2019 oldest castle, perched on a small island by the sea. Legend has it that the poet Virgil hid a magic egg in its foundations. Breathtaking panoramic views over the gulf.",
            it: "Il castello pi\u00F9 antico di Napoli si erge su un isolotto sul mare. Secondo la leggenda, il poeta Virgilio nascose un uovo magico nelle sue fondamenta. Vista panoramica mozzafiato sul golfo.",
            fr: "Le plus ancien ch\u00E2teau de Naples, perch\u00E9 sur un \u00EElot face \u00E0 la mer. La l\u00E9gende dit que Virgile y cacha un \u0153uf magique dans ses fondations. Vue panoramique \u00E9poustouflante sur le golfe.",
            es: "El castillo m\u00E1s antiguo de N\u00E1poles, encaramado en un islote frente al mar. Seg\u00FAn la leyenda, el poeta Virgilio ocult\u00F3 un huevo m\u00E1gico en sus cimientos. Vistas panor\u00E1micas al golfo.", de:"Die älteste Burg Neapels, auf einer kleinen Insel im Meer gelegen. Der Legende nach versteckte der Dichter Vergil ein magisches Ei in ihren Fundamenten. Atemberaubender Blick über den Golf."
        },
        distanza: { en:"~25 min walk", it:"~25 min a piedi", fr:"~25 min \u00E0 pied", es:"~25 min a pie", de:"~25 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon \u2013 Sat", it:"Lun \u2013 Sab", fr:"Lun \u2013 Sam", es:"Lun \u2013 S\u00E1b", de:"Mo – Sa" }, ore:"9:00 \u2013 19:30" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:"9:00 \u2013 14:00" }
            ],
            biglietti: [{ tipo:{ en:"Admission", it:"Ingresso", fr:"Entr\u00E9e", es:"Entrada", de:"Eintritt" }, prezzo:"Free" }],
            note: { en:"Last entry 30 min before closing", it:"Ultimo ingresso 30 min prima della chiusura", fr:"Derni\u00E8re entr\u00E9e 30 min avant la fermeture", es:"\u00DAltima entrada 30 min antes del cierre", de:"Letzter Einlass 30 Min. vor Schließung" }
        }
    },
    {
        id: "angioino", cat: "monument", coor: [40.8384, 14.2525],
        nome: { en:"Maschio Angioino", it:"Maschio Angioino", fr:"Maschio Angioino", es:"Maschio Angioino", de:"Maschio Angioino" },
        desc: {
            en: "An imposing medieval fortress built in 1279, with five mighty cylindrical towers. Houses the Civic Museum with frescoes and sculptures from the Aragonese period.",
            it: "Imponente fortezza medievale costruita nel 1279, con cinque possenti torri cilindriche. Ospita il Museo Civico con affreschi e sculture di et\u00E0 aragonese.",
            fr: "Une imposante forteresse m\u00E9di\u00E9vale construite en 1279, avec cinq puissantes tours cylindriques. Abrite le Mus\u00E9e Civique avec fresques et sculptures de l\u2019\u00E9poque aragonaise.",
            es: "Una imponente fortaleza medieval construida en 1279, con cinco poderosas torres cilind\u00E9ricas. Alberga el Museo C\u00EDvico con frescos y esculturas de \u00E9poca aragonesa.", de:"Eine imposante mittelalterliche Festung von 1279 mit fünf mächtigen Rundtürmen. Sie beherbergt das Stadtmuseum mit Fresken und Skulpturen aus der aragonesischen Zeit."
        },
        distanza: { en:"~20 min walk", it:"~20 min a piedi", fr:"~20 min \u00E0 pied", es:"~20 min a pie", de:"~20 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon \u2013 Sat", it:"Lun \u2013 Sab", fr:"Lun \u2013 Sam", es:"Lun \u2013 S\u00E1b", de:"Mo – Sa" }, ore:"9:00 \u2013 18:00" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC6" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"R\u00E9duit", es:"Reducido", de:"Ermäßigt" }, prezzo:"\u20AC3" }
            ],
            note: { en:"Civic Museum included in the ticket", it:"Museo Civico incluso nel biglietto", fr:"Mus\u00E9e Civique inclus dans le billet", es:"Museo C\u00EDvico incluido en la entrada", de:"Stadtmuseum im Ticket enthalten" }
        }
    },
    {
        id: "galleria", cat: "monument", coor: [40.8386, 14.2494],
        nome: { en:"Galleria Umberto I", it:"Galleria Umberto I", fr:"Galerie Umberto I", es:"Galer\u00EDa Umberto I", de:"Galleria Umberto I" },
        desc: {
            en: "A cathedral of iron and glass built in 1890. The most elegant covered gallery in Southern Italy, with its cross-shaped dome inspired by the Galleria Vittorio Emanuele II in Milan.",
            it: "Una cattedrale di ferro e vetro realizzata nel 1890. La galleria coperta pi\u00F9 elegante del Sud Italia, con la sua cupola a crociera ispirata alla Galleria Vittorio Emanuele II di Milano.",
            fr: "Une cath\u00E9drale de fer et de verre construite en 1890. La galerie couverte la plus \u00E9l\u00E9gante du Sud de l\u2019Italie, avec sa coupole en croix inspir\u00E9e de la Galleria Vittorio Emanuele II \u00E0 Milan.",
            es: "Una catedral de hierro y vidrio construida en 1890. La galer\u00EDa cubierta m\u00E1s elegante del sur de Italia, con su c\u00FApula cruciforme inspirada en la Galleria Vittorio Emanuele II de Mil\u00E1n.", de:"Eine Kathedrale aus Eisen und Glas, erbaut 1890. Die eleganteste überdachte Passage Süditaliens, mit kreuzförmiger Kuppel nach dem Vorbild der Galleria Vittorio Emanuele II in Mailand."
        },
        distanza: { en:"~18 min walk", it:"~18 min a piedi", fr:"~18 min \u00E0 pied", es:"~18 min a pie", de:"~18 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "museo", cat: "museum", coor: [40.8534, 14.2505],
        url: "https://www.museoarcheologiconapoli.it/",
        nome: { en:"Museo Archeologico Nazionale", it:"Museo Archeologico Nazionale", fr:"Mus\u00E9e Arch\u00E9ologique National", es:"Museo Arqueol\u00F3gico Nacional", de:"Archäologisches Nationalmuseum" },
        desc: {
            en: "One of the world\u2019s most important museums for Greco-Roman antiquity. Houses treasures from Pompeii and Herculaneum: extraordinary mosaics, frescoes, the Farnese Collection and the famous Secret Cabinet.",
            it: "Uno dei pi\u00F9 importanti musei al mondo per l\u2019antichit\u00E0 greco-romana. Conserva i tesori di Pompei ed Ercolano: mosaici straordinari, affreschi, la Collezione Farnese e il celebre Gabinetto Segreto.",
            fr: "L\u2019un des mus\u00E9es les plus importants au monde pour l\u2019Antiquit\u00E9 gr\u00E9co-romaine. Il abrite les tr\u00E9sors de Pomp\u00E9i et d\u2019Herculanum : mosa\u00EFques, fresques, la Collection Farn\u00E8se et le Cabinet Secret.",
            es: "Uno de los museos m\u00E1s importantes del mundo para la antig\u00FCedad grecorromana. Alberga los tesoros de Pompeya y Herculano: mosaicos extraordinarios, frescos, la Colecci\u00F3n Farnesio y el famoso Gabinete Secreto.", de:"Eines der bedeutendsten Museen der Welt für die griechisch-römische Antike. Es zeigt Schätze aus Pompeji und Herculaneum: außergewöhnliche Mosaike, Fresken, die Sammlung Farnese und das berühmte Geheime Kabinett."
        },
        distanza: { en:"~10 min walk", it:"~10 min a piedi", fr:"~10 min \u00E0 pied", es:"~10 min a pie", de:"~10 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Wed \u2013 Mon", it:"Mer \u2013 Lun", fr:"Mer \u2013 Lun", es:"Mi\u00E9 \u2013 Lun", de:"Mi – Mo" }, ore:"9:00 \u2013 19:30" },
                { giorni:{ en:"Tuesday", it:"Marted\u00EC", fr:"Mardi", es:"Martes", de:"Dienstag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC15" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"R\u00E9duit", es:"Reducido", de:"Ermäßigt" }, prezzo:"\u20AC2" },
                { tipo:{ en:"Under 18 EU", it:"Under 18 UE", fr:"Moins de 18 ans UE", es:"Menores 18 UE", de:"Unter 18 (EU)" }, prezzo:"Free" }
            ],
            note: { en:"Free admission on the first Sunday of each month", it:"Gratuito la prima domenica del mese", fr:"Gratuit le premier dimanche du mois", es:"Entrada gratuita el primer domingo de cada mes", de:"Freier Eintritt am ersten Sonntag jedes Monats" }
        }
    },
    {
        id: "sansevero", cat: "museum", coor: [40.8494, 14.2549],
        url: "https://www.museosansevero.it/",
        nome: { en:"Cappella Sansevero & Cristo Velato", it:"Cappella Sansevero e Cristo Velato", fr:"Chapelle Sansevero & Christ Voil\u00E9", es:"Capilla Sansevero & Cristo Velado", de:"Cappella Sansevero & Verhüllter Christus" },
        desc: {
            en: "An absolute masterpiece of 18th-century Neapolitan art. Giuseppe Sanmartino\u2019s Veiled Christ is considered one of the most extraordinary marble sculptures ever created \u2014 the veil looks like real fabric.",
            it: "Un capolavoro assoluto dell\u2019arte napoletana del \u201800. Il Cristo Velato di Giuseppe Sanmartino \u00E8 considerato uno dei marmi pi\u00F9 straordinari mai scolpiti: il velo sembra vero tessuto.",
            fr: "Un chef-d\u2019\u0153uvre absolu de l\u2019art napolitain du XVIIIe si\u00E8cle. Le Christ Voil\u00E9 de Sanmartino est consid\u00E9r\u00E9 comme l\u2019une des sculptures en marbre les plus extraordinaires jamais cr\u00E9\u00E9es.",
            es: "Una obra maestra absoluta del arte napolitano del siglo XVIII. El Cristo Velado de Sanmartino es considerado una de las esculturas en m\u00E1rmol m\u00E1s extraordinarias jam\u00E1s creadas \u2014 el velo parece tejido real.", de:"Ein absolutes Meisterwerk der neapolitanischen Kunst des 18. Jahrhunderts. Giuseppe Sanmartinos Verhüllter Christus gilt als eine der außergewöhnlichsten Marmorskulpturen überhaupt — der Schleier wirkt wie echter Stoff."
        },
        distanza: { en:"~12 min walk", it:"~12 min a piedi", fr:"~12 min \u00E0 pied", es:"~12 min a pie", de:"~12 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Wed \u2013 Mon", it:"Mer \u2013 Lun", fr:"Mer \u2013 Lun", es:"Mi\u00E9 \u2013 Lun", de:"Mi – Mo" }, ore:"9:00 \u2013 19:00" },
                { giorni:{ en:"Tuesday", it:"Marted\u00EC", fr:"Mardi", es:"Martes", de:"Dienstag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC8" },
                { tipo:{ en:"Reduced (ages 6\u201325)", it:"Ridotto (6\u201325 anni)", fr:"R\u00E9duit (6\u201325 ans)", es:"Reducido (6\u201325 a\u00F1os)", de:"Ermäßigt (6–25 Jahre)" }, prezzo:"\u20AC5" }
            ],
            note: { en:"Online booking strongly recommended \u2014 often sold out", it:"Prenotazione online consigliata \u2014 spesso esaurito", fr:"R\u00E9servation en ligne fortement conseill\u00E9e \u2014 souvent complet", es:"Reserva online muy recomendada \u2014 a menudo agotado", de:"Online-Reservierung dringend empfohlen — oft ausverkauft" }
        }
    },
    {
        id: "sangregorio", cat: "monument", coor: [40.8502, 14.2578],
        nome: { en:"San Gregorio Armeno", it:"San Gregorio Armeno", fr:"San Gregorio Armeno", es:"San Gregorio Armeno", de:"San Gregorio Armeno" },
        desc: {
            en: "The famous street of shepherds and the Neapolitan nativity scene, busy all year round. Artisan workshops where sacred figures sit alongside satirical reproductions of contemporary celebrities.",
            it: "La celebre via dei pastori e del presepe napoletano, attiva tutto l\u2019anno. Botteghe artigiane dove figure sacre convivono con riproduzioni di personaggi contemporanei.",
            fr: "La c\u00E9l\u00E8bre rue des santons et de la cr\u00E8che napolitaine, anim\u00E9e toute l\u2019ann\u00E9e. Des ateliers artisanaux o\u00F9 les figures sacr\u00E9es voisinent avec des repr\u00E9sentations satiriques de c\u00E9l\u00E9brit\u00E9s.",
            es: "La famosa calle de los pastores y el bel\u00E9n napolitano, animada todo el a\u00F1o. Talleres artesanales donde las figuras sagradas conviven con reproducciones sat\u00EDricas de famosos contempor\u00E1neos.", de:"Die berühmte Gasse der Krippenfiguren und der neapolitanischen Weihnachtskrippe, das ganze Jahr über belebt. In den Werkstätten stehen Heiligenfiguren neben satirischen Figuren heutiger Prominenter."
        },
        distanza: { en:"~13 min walk", it:"~13 min a piedi", fr:"~13 min \u00E0 pied", es:"~13 min a pie", de:"~13 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "sotterranea", cat: "monument", coor: [40.8511, 14.2568],
        url: "https://www.napolisotterranea.org/",
        nome: { en:"Napoli Sotterranea", it:"Napoli Sotterranea", fr:"Naples Souterraine", es:"N\u00E1poles Subterr\u00E1nea", de:"Unterirdisches Neapel" },
        desc: {
            en: "A labyrinth of galleries, cisterns and tunnels carved into volcanic tuff, some dating back to the 4th century BC. A city beneath the city, also used as an air-raid shelter during World War II.",
            it: "Un labirinto di gallerie, cisterne e cunicoli scavati nel tufo vulcanico, alcuni risalenti al IV secolo a.C. Una citt\u00E0 sotto la citt\u00E0, usata come rifugio antiaereo nella Seconda Guerra Mondiale.",
            fr: "Un labyrinthe de galeries, citernes et tunnels creus\u00E9s dans le tuf volcanique, certains datant du IVe si\u00E8cle av. J.-C. Une ville sous la ville, utilis\u00E9e comme abri anti-a\u00E9rien pendant la Seconde Guerre mondiale.",
            es: "Un laberinto de galer\u00EDas, cisternas y t\u00FAneles excavados en la toba volc\u00E1nica, algunos del siglo IV a.C. Una ciudad bajo la ciudad, usada como refugio anticreo durante la Segunda Guerra Mundial.", de:"Ein Labyrinth aus Gängen, Zisternen und Tunneln im vulkanischen Tuffstein, teils aus dem 4. Jahrhundert v. Chr. Eine Stadt unter der Stadt, im Zweiten Weltkrieg auch als Luftschutzbunker genutzt."
        },
        distanza: { en:"~12 min walk", it:"~12 min a piedi", fr:"~12 min \u00E0 pied", es:"~12 min a pie", de:"~12 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los d\u00EDas", de:"Täglich" }, ore:"10:00 \u2013 18:00" }],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC10" },
                { tipo:{ en:"Reduced (under 10)", it:"Ridotto (under 10)", fr:"R\u00E9duit (moins de 10 ans)", es:"Reducido (menores 10)", de:"Ermäßigt (unter 10)" }, prezzo:"\u20AC8" }
            ],
            note: { en:"Guided tours every hour, ~80 min. Bring a jacket \u2014 constant 12\u00B0C", it:"Tour guidati ogni ora, ~80 min. Portare giacca \u2014 temperatura costante 12\u00B0C", fr:"Visites guid\u00E9es toutes les heures, ~80 min. Pr\u00E9voir une veste \u2014 temp\u00E9rature constante 12\u00B0C", es:"Visitas guiadas cada hora, ~80 min. Llevar chaqueta \u2014 temperatura constante 12\u00B0C", de:"Führungen stündlich, ~80 Min. Jacke mitnehmen — konstant 12 °C" }
        }
    },
    {
        id: "duomo", cat: "monument", coor: [40.852770097801915, 14.259266853001233],
        nome: { en:"Naples Cathedral", it:"Duomo di Napoli", fr:"Cath\u00E9drale de Naples", es:"Catedral de N\u00E1poles", de:"Dom von Neapel" },
        desc: {
            en: "The cathedral dedicated to San Gennaro, patron saint of Naples. Three times a year the miracle of the liquefaction of the saint\u2019s blood takes place here. The Treasury Chapel is a baroque masterpiece.",
            it: "La cattedrale dedicata a San Gennaro, patrono della citt\u00E0. Tre volte l\u2019anno si compie il miracolo della liquefazione del sangue del santo. La cappella del Tesoro \u00E8 un capolavoro barocco.",
            fr: "La cath\u00E9drale d\u00E9di\u00E9e \u00E0 San Gennaro, saint patron de Naples. Trois fois par an s\u2019y accomplit le miracle de la liqu\u00E9faction du sang du saint. La chapelle du Tr\u00E9sor est un chef-d\u2019\u0153uvre baroque.",
            es: "La catedral dedicada a San Jenaro, patr\u00F3n de N\u00E1poles. Tres veces al a\u00F1o se produce el milagro de la licuefacci\u00F3n de la sangre del santo. La capilla del Tesoro es una obra maestra barroca.", de:"Die Kathedrale des heiligen Januarius (San Gennaro), Schutzpatron Neapels. Dreimal im Jahr ereignet sich hier das Wunder der Blutverflüssigung des Heiligen. Die Schatzkapelle ist ein Meisterwerk des Barock."
        },
        distanza: { en:"~15 min walk", it:"~15 min a piedi", fr:"~15 min \u00E0 pied", es:"~15 min a pie", de:"~15 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon \u2013 Sat", it:"Lun \u2013 Sab", fr:"Lun \u2013 Sam", es:"Lun \u2013 S\u00E1b", de:"Mo – Sa" }, ore:"8:30 \u2013 13:00 / 14:30 \u2013 19:30" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:"8:00 \u2013 13:30" }
            ],
            biglietti: [
                { tipo:{ en:"Cathedral", it:"Cattedrale", fr:"Cath\u00E9drale", es:"Catedral", de:"Dom" }, prezzo:"Free" },
                { tipo:{ en:"Diocesan Museum", it:"Museo Diocesano", fr:"Mus\u00E9e Dioc\u00E9sain", es:"Museo Diocesano", de:"Diözesanmuseum" }, prezzo:"\u20AC3" }
            ],
            note: { en:"Tourist access limited during religious services", it:"Durante le funzioni l\u2019accesso turistico \u00E8 limitato", fr:"L\u2019acc\u00E8s touristique est limit\u00E9 pendant les offices", es:"El acceso tur\u00EDstico es limitado durante los oficios religiosos", de:"Besichtigung während der Gottesdienste eingeschränkt" }
        }
    },
    {
        id: "santelmo", cat: "nature", coor: [40.84457321478196, 14.238862910672024],
        nome: { en:"Castel Sant'Elmo", it:"Castel Sant'Elmo", fr:"Castel Sant'Elmo", es:"Castel Sant'Elmo", de:"Castel Sant'Elmo" },
        desc: {
            en: "A star-shaped 16th-century fortress perched on the Vomero hill. Offers the most complete panorama over Naples, Vesuvius and the gulf. Reachable by the Chiaia funicular.",
            it: "Fortezza stellare del \u201800 arroccata sulla collina del Vomero. Offre il panorama pi\u00F9 completo su Napoli, il Vesuvio e il golfo. Raggiungibile con la funicolare di Chiaia.",
            fr: "Une forteresse \u00E9toil\u00E9e du XVIe si\u00E8cle perch\u00E9e sur la colline du Vomero. Offre le panorama le plus complet sur Naples, le V\u00E9suve et le golfe. Accessible par le funiculaire de Chiaia.",
            es: "Una fortaleza estrellada del siglo XVI encaramada en la colina del Vomero. Ofrece el panorama m\u00E1s completo sobre N\u00E1poles, el Vesubio y el golfo. Accesible por el funicular de Chiaia.", de:"Eine sternförmige Festung aus dem 16. Jahrhundert auf dem Vomero-Hügel. Sie bietet das umfassendste Panorama über Neapel, den Vesuv und den Golf. Erreichbar mit der Standseilbahn von Chiaia."
        },
        distanza: { en:"~20 min by funicular", it:"~20 min in funicolare", fr:"~20 min en funiculaire", es:"~20 min en funicular", de:"~20 Min. mit der Standseilbahn" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Wed \u2013 Mon", it:"Mer \u2013 Lun", fr:"Mer \u2013 Lun", es:"Mi\u00E9 \u2013 Lun", de:"Mi – Mo" }, ore:"9:00 \u2013 19:30" },
                { giorni:{ en:"Tuesday", it:"Marted\u00EC", fr:"Mardi", es:"Martes", de:"Dienstag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC5" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"R\u00E9duit", es:"Reducido", de:"Ermäßigt" }, prezzo:"\u20AC2.50" },
                { tipo:{ en:"Under 18 EU", it:"Under 18 UE", fr:"Moins de 18 ans UE", es:"Menores 18 UE", de:"Unter 18 (EU)" }, prezzo:"Free" }
            ],
            note: { en:"Chiaia funicular: \u20AC1.30 (integrated with ANM ticket)", it:"Funicolare di Chiaia: \u20AC1,30 (integrata con biglietto ANM)", fr:"Funiculaire de Chiaia\u00A0: \u20AC1,30 (int\u00E9gr\u00E9 au billet ANM)", es:"Funicular de Chiaia: \u20AC1,30 (integrado en billete ANM)", de:"Standseilbahn Chiaia: 1,30 € (mit ANM-Ticket)" }
        }
    },
    {
        id: "beverello", cat: "transport", coor: [40.8384, 14.2550],
        nome: { en:"Molo Beverello", it:"Molo Beverello", fr:"Embarcad\u00E8re Beverello", es:"Muelle Beverello", de:"Molo Beverello" },
        desc: {
            en: "Naples\u2019 main port for hydrofoils and ferries to Capri, Ischia, Procida and the Amalfi Coast. Departures also for the Aeolian Islands and Sicily.",
            it: "Il porto principale di Napoli per aliscafi e traghetti verso Capri, Ischia, Procida e la Costiera Amalfitana. Partenze anche per le Eolie e la Sicilia.",
            fr: "Le principal port de Naples pour les hydroglisseurs et ferries vers Capri, Ischia, Procida et la C\u00F4te Amalfitaine. D\u00E9parts aussi pour les \u00CEles \u00C9oliennes et la Sicile.",
            es: "El principal puerto de N\u00E1poles para aliscafos y ferris hacia Capri, Isquia, P\u00F3cida y la Costa Amalfitana. Tambi\u00E9n salidas hacia las Islas Eolias y Sicilia.", de:"Neapels wichtigster Hafen für Tragflügelboote und Fähren nach Capri, Ischia, Procida und an die Amalfiküste. Auch Abfahrten zu den Liparischen Inseln und nach Sizilien."
        },
        distanza: { en:"~20 min walk", it:"~20 min a piedi", fr:"~20 min \u00E0 pied", es:"~20 min a pie", de:"~20 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los d\u00EDas", de:"Täglich" }, ore:"From 6:00" }],
            biglietti: [
                { tipo:{ en:"Capri (hydrofoil)", it:"Capri (aliscafo)", fr:"Capri (hydroglisseur)", es:"Capri (aliscafo)", de:"Capri (Tragflügelboot)" }, prezzo:"~\u20AC20" },
                { tipo:{ en:"Ischia (ferry)", it:"Ischia (traghetto)", fr:"Ischia (ferry)", es:"Isquia (ferry)", de:"Ischia (Fähre)" }, prezzo:"~\u20AC14" },
                { tipo:{ en:"Procida", it:"Procida", fr:"Procida", es:"P\u00F3cida", de:"Procida" }, prezzo:"~\u20AC13" }
            ],
            note: { en:"Prices vary by company & season. Book ahead in summer", it:"Prezzi variabili per compagnia e stagione. Prenotare in anticipo d\u2019estate", fr:"Prix variables selon la compagnie et la saison. R\u00E9server \u00E0 l\u2019avance en \u00E9t\u00E9", es:"Precios variables por compa\u00F1\u00EDa y temporada. Reservar con antelaci\u00F3n en verano", de:"Preise je nach Reederei und Saison. Im Sommer im Voraus buchen" }
        }
    },
    {
        id: "stazione", cat: "transport", coor: [40.8529, 14.2726],
        nome: { en:"Naples Central Station", it:"Stazione Napoli Centrale", fr:"Gare Centrale de Naples", es:"Estaci\u00F3n Central de N\u00E1poles", de:"Hauptbahnhof Neapel" },
        desc: {
            en: "The main railway hub: high-speed trains to Rome (1h 10m) and Milan. Also hub for the Circumvesuviana line to Pompeii, Herculaneum and Sorrento.",
            it: "Il principale hub ferroviario: Frecce per Roma (1h 10m) e Milano. Hub anche per la Circumvesuviana verso Pompei, Ercolano e Sorrento.",
            fr: "Le principal hub ferroviaire\u00A0: trains \u00E0 grande vitesse pour Rome (1h10) et Milan. Hub aussi pour la Circumvesuviana vers Pomp\u00E9i, Herculanum et Sorrente.",
            es: "El principal hub ferroviario: trenes de alta velocidad a Roma (1h 10m) y Mil\u00E1n. Tambi\u00E9n hub de la Circumvesuviana hacia Pompeya, Herculano y Sorrento.", de:"Der wichtigste Bahnknoten: Hochgeschwindigkeitszüge nach Rom (1 Std. 10) und Mailand. Auch Ausgangspunkt der Circumvesuviana nach Pompeji, Herculaneum und Sorrent."
        },
        distanza: { en:"~20 min walk", it:"~20 min a piedi", fr:"~20 min \u00E0 pied", es:"~20 min a pie", de:"~20 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los d\u00EDas", de:"Täglich" }, ore:{ en:"Open 24h", it:"Aperta 24h", fr:"Ouverte 24h/24", es:"Abierta 24h", de:"24 Std. geöffnet" } }],
            biglietti: [
                { tipo:{ en:"Rome (Frecciarossa)", it:"Roma (Frecciarossa)", fr:"Rome (Frecciarossa)", es:"Roma (Frecciarossa)", de:"Rom (Frecciarossa)" }, prezzo:"from \u20AC19" },
                { tipo:{ en:"Pompeii (Circumvesuv.)", it:"Pompei (Circumvesuv.)", fr:"Pomp\u00E9i (Circumvesuv.)", es:"Pompeya (Circumvesuv.)", de:"Pompeji (Circumvesuv.)" }, prezzo:"\u20AC2.80" },
                { tipo:{ en:"Sorrento (Circumvesuv.)", it:"Sorrento (Circumvesuv.)", fr:"Sorrente (Circumvesuv.)", es:"Sorrento (Circumvesuv.)", de:"Sorrent (Circumvesuv.)" }, prezzo:"\u20AC4.60" }
            ],
            note: { en:"Circumvesuviana: separate platforms on Piazza Garibaldi side", it:"Circumvesuviana: binari separati, lato piazza Garibaldi", fr:"Circumvesuviana\u00A0: quais s\u00E9par\u00E9s, c\u00F4t\u00E9 piazza Garibaldi", es:"Circumvesuviana: andenes separados, lado Piazza Garibaldi", de:"Circumvesuviana: eigene Gleise auf der Seite der Piazza Garibaldi" }
        }
    },
    {
        id: "lungomare", cat: "nature", coor: [40.8247, 14.2209],
        nome: { en:"Lungomare Caracciolo", it:"Lungomare Caracciolo", fr:"Promenade Caracciolo", es:"Paseo Mar\u00EDtimo Caracciolo", de:"Lungomare Caracciolo" },
        desc: {
            en: "The most beautiful seafront promenade in Southern Italy, with views of Vesuvius and the islands of the gulf. At sunset it bursts into colour. Perfect for a morning run or an evening aperitivo.",
            it: "La passeggiata a mare pi\u00F9 bella del Mezzogiorno, con vista sul Vesuvio e sulle isole del golfo. Al tramonto diventa un\u2019esplosione di colori. Perfetta per una corsa mattutina o un aperitivo serale.",
            fr: "La plus belle promenade maritime du sud de l\u2019Italie, avec vue sur le V\u00E9suve et les \u00EEles du golfe. Au coucher du soleil, c\u2019est une explosion de couleurs. Parfaite pour un jogging matinal ou un ap\u00E9ritif.",
            es: "El paseo mar\u00EDtimo m\u00E1s bello del sur de Italia, con vistas al Vesubio y las islas del golfo. Al atardecer es una explosi\u00F3n de colores. Perfecto para correr por la ma\u00F1ana o tomar un aperitivo al atardecer.", de:"Die schönste Uferpromenade Süditaliens, mit Blick auf den Vesuv und die Inseln des Golfs. Bei Sonnenuntergang leuchtet sie in allen Farben. Ideal zum Joggen am Morgen oder für einen Aperitivo am Abend."
        },
        distanza: { en:"~35 min walk", it:"~35 min a piedi", fr:"~35 min \u00E0 pied", es:"~35 min a pie", de:"~35 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "teatrosancarlo", cat: "museum", coor: [40.8376226617232, 14.249680712520334],
        url: "https://www.teatrosancarlo.it/",
        nome: { en:"Teatro San Carlo", it:"Teatro San Carlo", fr:"Théâtre San Carlo", es:"Teatro San Carlo", de:"Teatro San Carlo" },
        desc: {
            en: "One of the oldest and most prestigious opera houses in the world, built in 1737 — even older than La Scala in Milan. Its sumptuous auditorium seats over 1,300 spectators and is a UNESCO World Heritage Site.",
            it: "Uno dei teatri lirici più antichi e prestigiosi del mondo, costruito nel 1737 — persino più antico della Scala di Milano. Il suo sontuoso auditorium ospita oltre 1.300 spettatori ed è Patrimonio UNESCO.",
            fr: "L’un des opéras les plus anciens et prestigieux du monde, construit en 1737 — plus ancien que la Scala de Milan. Son somptueux auditorium accueille plus de 1 300 spectateurs et est classé au patrimoine UNESCO.",
            es: "Uno de los teatros de ópera más antiguos y prestigiosos del mundo, construido en 1737 — incluso más antiguo que La Scala de Milán. Su suntuoso auditorio acoge a más de 1.300 espectadores y es Patrimonio UNESCO.", de:"Eines der ältesten und renommiertesten Opernhäuser der Welt, erbaut 1737 — sogar älter als die Mailänder Scala. Der prachtvolle Saal bietet über 1.300 Plätze und gehört zum UNESCO-Welterbe."
        },
        distanza: { en:"~18 min walk", it:"~18 min a piedi", fr:"~18 min à pied", es:"~18 min a pie", de:"~18 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Tue – Sun", it:"Mar – Dom", fr:"Mar – Dim", es:"Mar – Dom", de:"Di – So" }, ore:"10:30 – 17:30" },
                { giorni:{ en:"Monday", it:"Lunedì", fr:"Lundi", es:"Lunes", de:"Montag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Fermé", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Tour (full)", it:"Tour (intero)", fr:"Visite (plein)", es:"Visita (normal)", de:"Führung (regulär)" }, prezzo:"€9" },
                { tipo:{ en:"Tour (reduced)", it:"Tour (ridotto)", fr:"Visite (réduit)", es:"Visita (reducido)", de:"Führung (ermäßigt)" }, prezzo:"€7" },
                { tipo:{ en:"Opera tickets", it:"Biglietti opera", fr:"Billets opéra", es:"Entradas ópera", de:"Opernkarten" }, prezzo:"from €30" }
            ],
            note: { en:"Book opera tickets well in advance on the official website", it:"Prenotare i biglietti dell’opera con largo anticipo sul sito ufficiale", fr:"Réserver les billets d’opéra longtemps à l’avance sur le site officiel", es:"Reserve entradas de ópera con mucha antelación en el sitio oficial", de:"Opernkarten frühzeitig auf der offiziellen Website buchen" }
        }
    },
    {
        id: "maradona", cat: "monument", coor: [40.8414159495332, 14.245237310587731],
        nome: { en:"Maradona Mural", it:"Murale di Maradona", fr:"Mural de Maradona", es:"Mural de Maradona", de:"Maradona-Wandbild" },
        desc: {
            en: "The iconic mural of Diego Armando Maradona in the Quartieri Spagnoli, a pilgrimage site for football fans from around the world. The legend who won two Serie A titles with Napoli (1987, 1990) is worshipped here as a deity.",
            it: "L’iconico murale di Diego Armando Maradona nei Quartieri Spagnoli, meta di pellegrinaggio per i tifosi di tutto il mondo. La leggenda che vincò due scudetti con il Napoli (1987, 1990) è venerata qui come una divinità.",
            fr: "Le célèbre mural de Diego Armando Maradona dans les Quartieri Spagnoli, lieu de pèlerinage pour les fans de football du monde entier. La légende qui remporta deux titres de Serie A avec Naples (1987, 1990) y est vénérée comme un dieu.",
            es: "El icónico mural de Diego Armando Maradona en los Quartieri Spagnoli, lugar de peregrinación para aficionados al fútbol de todo el mundo. La leyenda que ganó dos ligas con el Nápoles (1987, 1990) es venerada aquí como una deidad.", de:"Das berühmte Wandbild von Diego Armando Maradona in den Quartieri Spagnoli, Pilgerort für Fußballfans aus aller Welt. Die Legende, die mit Neapel zwei Meistertitel holte (1987, 1990), wird hier wie ein Heiliger verehrt."
        },
        distanza: { en:"~20 min walk", it:"~20 min a piedi", fr:"~20 min à pied", es:"~20 min a pie", de:"~20 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "fontanelle", cat: "museum", coor: [40.85878287417965, 14.238719368343455],
        nome: { en:"Fontanelle Cemetery", it:"Cimitero delle Fontanelle", fr:"Cimetière des Fontanelle", es:"Cementerio de las Fontanelle", de:"Fontanelle-Friedhof" },
        desc: {
            en: "A hypogeum carved into the tuff of the Materdei hill, housing the bones of around 40,000 victims of plague and famine. A place of deep popular devotion, where Neapolitans traditionally ‘adopted’ skulls of the anonymous dead.",
            it: "Un ipogeo scavato nel tufo della collina di Materdei, che custodisce le ossa di circa 40.000 vittime di peste e carestia. Luogo di profonda devozione popolare, dove i napoletani adottavano tradizionalmente i teschi dei morti anonimi.",
            fr: "Un hypogée creusé dans le tuf de la colline de Materdei, abritant les ossements d’environ 40 000 victimes de la peste et de la famine. Lieu de profonde dévotion populaire, où les Napolitains adoptaient traditionnellement les crânes des morts anonymes.",
            es: "Un hipógeo excavado en la toba de la colina de Materdei, que alberga los huesos de unas 40.000 víctimas de la peste y el hambre. Lugar de profunda devoción popular, donde los napolitanos adoptaban tradicionalmente los cráneos de los muertos anónimos.", de:"Ein in den Tuffstein des Materdei-Hügels gehauenes Hypogäum mit den Gebeinen von rund 40.000 Opfern von Pest und Hungersnot. Ein Ort tiefer Volksfrömmigkeit, an dem die Neapolitaner traditionell Schädel namenloser Toter „adoptierten“."
        },
        distanza: { en:"~18 min walk", it:"~18 min a piedi", fr:"~18 min à pied", es:"~18 min a pie", de:"~18 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los días", de:"Täglich" }, ore:"10:00 – 17:00" }],
            biglietti: [{ tipo:{ en:"Admission", it:"Ingresso", fr:"Entrée", es:"Entrada", de:"Eintritt" }, prezzo:"Free" }],
            note: { en:"Last entry 30 min before closing", it:"Ultimo ingresso 30 min prima della chiusura", fr:"Dernière entrée 30 min avant la fermeture", es:"Última entrada 30 min antes del cierre", de:"Letzter Einlass 30 Min. vor Schließung" }
        }
    },
    {
        id: "jago", cat: "museum", coor: [40.856483211135995, 14.255901024165945],
        nome: { en:"Museo Jago", it:"Museo di Jago", fr:"Musée Jago", es:"Museo Jago", de:"Museo Jago" },
        desc: {
            en: "A free museum dedicated to Jacopo Cardillo, known as Jago, a contemporary sculptor who has redefined hyperrealistic marble carving. His works — including the famous ‘The First Baby’ — are displayed in the deconsecrated church of Sant’Aspreno.",
            it: "Un museo gratuito dedicato a Jacopo Cardillo, detto Jago, scultore contemporaneo che ha ridefinito la scultura iperrealista in marmo. Le sue opere — tra cui il celebre ‘The First Baby’ — sono esposte nell’ex chiesa di Sant’Aspreno.",
            fr: "Un musée gratuit dédié à Jacopo Cardillo, dit Jago, sculpteur contemporain qui a redéfini la sculpture hyperraéliste en marbre. Ses œuvres — dont le célèbre ‘The First Baby’ — sont exposées dans l’église désacralisée de Sant’Aspreno.",
            es: "Un museo gratuito dedicado a Jacopo Cardillo, conocido como Jago, escultor contemporáneo que ha redefinido la escultura hipperrealista en mármol. Sus obras — incluido el famoso ‘The First Baby’ — se exponen en la iglesia desacralizada de Sant’Aspreno.", de:"Ein kostenloses Museum für Jacopo Cardillo, genannt Jago, einen zeitgenössischen Bildhauer, der die hyperrealistische Marmorskulptur neu erfunden hat. Seine Werke — darunter das berühmte „The First Baby“ — sind in der entweihten Kirche Sant’Aspreno ausgestellt."
        },
        distanza: { en:"~12 min walk", it:"~12 min a piedi", fr:"~12 min à pied", es:"~12 min a pie", de:"~12 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Thu – Mon", it:"Gio – Lun", fr:"Jeu – Lun", es:"Jue – Lun", de:"Do – Mo" }, ore:"10:00 – 20:00" },
                { giorni:{ en:"Tue – Wed", it:"Mar – Mer", fr:"Mar – Mer", es:"Mar – Mié", de:"Di – Mi" }, ore:{ en:"Closed", it:"Chiuso", fr:"Fermé", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [{ tipo:{ en:"Admission", it:"Ingresso", fr:"Entrée", es:"Entrada", de:"Eintritt" }, prezzo:"Free" }],
            note: { en:"One of the very few free contemporary art spaces in Naples", it:"Uno dei rari spazi d’arte contemporanea gratuiti a Napoli", fr:"L’un des rares espaces d’art contemporain gratuits de Naples", es:"Uno de los pocos espacios de arte contemporáneo gratuitos de Nápoles", de:"Einer der wenigen kostenlosen Orte für zeitgenössische Kunst in Neapel" }
        }
    },
    {
        id: "acqua", cat: "museum", coor: [40.850464769811744, 14.25456832649659],
        url: "https://www.lapismuseum.com/",
        nome: { en:"Museo dell’Acqua", it:"Museo dell’Acqua", fr:"Musée de l’Eau", es:"Museo del Agua", de:"Wassermuseum" },
        desc: {
            en: "A hidden gem inside a 19th-century water treatment plant. The museum traces Naples’ ancient water system, from Greek cisterns to the modern aqueduct, through original machinery, tunnels and evocative underground spaces.",
            it: "Una gemma nascosta all’interno di un impianto idrico ottocentesco. Il museo ripercorre il sistema idrico antico di Napoli, dalle cisterne greche all’acquedotto moderno, attraverso macchinari originali, gallerie e suggestivi spazi sotterranei.",
            fr: "Un joyau caché au sein d’une station de traitement des eaux du XIXe siècle. Le musée retrace le système hydraulique antique de Naples, des citernes grecques à l’aqueduc moderne, à travers machines originales, tunnels et espaces souterrains.",
            es: "Una joya oculta dentro de una planta de tratamiento de agua del siglo XIX. El museo recorre el antiguo sistema hídrico de Nápoles, desde las cisternas griegas hasta el acueducto moderno, a través de maquinaria original, túneles y espacios subterráneos.", de:"Ein verstecktes Juwel in einer Wasseraufbereitungsanlage aus dem 19. Jahrhundert. Das Museum erzählt die Geschichte der Wasserversorgung Neapels, von griechischen Zisternen bis zum modernen Aquädukt, mit originalen Maschinen, Tunneln und eindrucksvollen unterirdischen Räumen."
        },
        distanza: { en:"~15 min walk", it:"~15 min a piedi", fr:"~15 min à pied", es:"~15 min a pie", de:"~15 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Sat – Sun", it:"Sab – Dom", fr:"Sam – Dim", es:"Sáb – Dom", de:"Sa – So" }, ore:"10:00 – 13:00" }],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"€5" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"Réduit", es:"Reducido", de:"Ermäßigt" }, prezzo:"€3" }
            ],
            note: { en:"Guided tours on request on weekdays — call ahead", it:"Visite guidate su prenotazione nei giorni feriali — chiamare prima", fr:"Visites guidées sur demande en semaine — appeler à l’avance", es:"Visitas guiadas bajo petición entre semana — llamar antes", de:"Führungen werktags auf Anfrage — vorher anrufen" }
        }
    },
    {
        id: "santachiara", cat: "monument", coor: [40.84730350255232, 14.252659630051257],
        nome: { en:"Santa Chiara Basilica & Cloister", it:"Basilica e Chiostro di Santa Chiara", fr:"Basilique et Cloître de Santa Chiara", es:"Basílica y Claustro de Santa Chiara", de:"Basilika und Kreuzgang Santa Chiara" },
        desc: {
            en: "A jewel of Neapolitan Gothic architecture, built in the 14th century. The stunning cloister of the Clarisse nuns, decorated with colourful majolica tiles depicting scenes of everyday life, is one of the most charming corners of Naples.",
            it: "Un gioiello dell’architettura gotica napoletana, costruita nel XIV secolo. Il magnifico chiostro delle clarisse, decorato con vivaci mattonelle di maiolica raffiguranti scene di vita quotidiana, è uno degli angoli più incantevoli di Napoli.",
            fr: "Un joyau de l’architecture gothique napolitaine, construite au XIVe siècle. Le magnifique cloître des clarisses, décoré de carreaux de majolique colorés représentant des scènes de la vie quotidienne, est l’un des coins les plus charmants de Naples.",
            es: "Una joya de la arquitectura gótica napolitana, construida en el siglo XIV. El magnífico claustro de las clarisas, decorado con vistosos azulejos de mayólica que representan escenas de la vida cotidiana, es uno de los rincones más encantadores de Nápoles.", de:"Ein Juwel der neapolitanischen Gotik aus dem 14. Jahrhundert. Der herrliche Kreuzgang der Klarissen, geschmückt mit bunten Majolikafliesen voller Alltagsszenen, ist einer der zauberhaftesten Orte Neapels."
        },
        distanza: { en:"~10 min walk", it:"~10 min a piedi", fr:"~10 min à pied", es:"~10 min a pie", de:"~10 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon – Sat", it:"Lun – Sab", fr:"Lun – Sam", es:"Lun – Sáb", de:"Mo – Sa" }, ore:"9:30 – 17:30" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:"10:00 – 14:30" }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"€6" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"Réduit", es:"Reducido", de:"Ermäßigt" }, prezzo:"€4.50" }
            ],
            note: { en:"Museum and church included in the ticket", it:"Museo e chiesa inclusi nel biglietto", fr:"Musée et église inclus dans le billet", es:"Museo e iglesia incluidos en la entrada", de:"Museum und Kirche im Ticket enthalten" }
        }
    },
    {
        id: "gesunuovo", cat: "monument", coor: [40.8476102070297, 14.251990700524747],
        nome: { en:"Gesù Nuovo Church", it:"Chiesa del Gesù Nuovo", fr:"Église du Gesù Nuovo", es:"Iglesia del Gesú Nuevo", de:"Kirche Gesù Nuovo" },
        desc: {
            en: "An extraordinary Baroque church whose facade is covered in diamond-shaped piperno stone — a unique sight in world architecture. Inside, magnificent frescoes and the chapel of San Giuseppe Moscati, a doctor canonised in 1987.",
            it: "Una straordinaria chiesa barocca la cui facciata è rivestita di piperno a punta di diamante — un unicum nell’architettura mondiale. All’interno, magnifici affreschi e la cappella di San Giuseppe Moscati, medico canonizzato nel 1987.",
            fr: "Une extraordinaire église baroque dont la façade est revêtue de piperno en pointe de diamant — un unicum dans l’architecture mondiale. À l’intérieur, de magnifiques fresques et la chapelle de San Giuseppe Moscati, médecin canonnisé en 1987.",
            es: "Una extraordinaria iglesia barroca cuya fachada está revestida de piperno en punta de diamante — un único en la arquitectura mundial. En su interior, magnos frescos y la capilla de San Giuseppe Moscati, médico canonizado en 1987.", de:"Eine außergewöhnliche Barockkirche, deren Fassade mit diamantförmig behauenem Piperno-Stein verkleidet ist — einzigartig in der Weltarchitektur. Innen prächtige Fresken und die Kapelle des heiligen Giuseppe Moscati, eines 1987 heiliggesprochenen Arztes."
        },
        distanza: { en:"~10 min walk", it:"~10 min a piedi", fr:"~10 min à pied", es:"~10 min a pie", de:"~10 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon – Sat", it:"Lun – Sab", fr:"Lun – Sam", es:"Lun – Sáb", de:"Mo – Sa" }, ore:"7:00 – 13:00 / 16:00 – 20:00" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:"7:30 – 13:30 / 16:30 – 20:00" }
            ],
            biglietti: [{ tipo:{ en:"Admission", it:"Ingresso", fr:"Entrée", es:"Entrada", de:"Eintritt" }, prezzo:"Free" }],
            note: { en:"Access limited during religious services", it:"Accesso limitato durante le funzioni religiose", fr:"Accès limité pendant les offices religieux", es:"Acceso limitado durante los oficios religiosos", de:"Besichtigung während der Gottesdienste eingeschränkt" }
        }
    },
    {
        id: "tunnelborbonico", cat: "museum", coor: [40.83295939410339, 14.243427386383743],
        url: "https://www.galleriaborbonica.com/",
        nome: { en:"Bourbon Tunnel", it:"Tunnel Borbonico", fr:"Tunnel Bourbon", es:"Túnel Borbónico", de:"Bourbonischer Tunnel" },
        desc: {
            en: "A secret escape route built in 1853 by King Ferdinand II to connect the Royal Palace to the barracks. Rediscovered in 1999, it reveals a time capsule: WWII air-raid shelters, vintage cars, Vespa scooters and ancient cisterns.",
            it: "Un percorso di fuga segreto fatto costruire nel 1853 da re Ferdinando II per collegare il Palazzo Reale alle caserme. Riscoperto nel 1999, custodisce una capsula del tempo: rifugi antiaerei della Seconda Guerra Mondiale, auto d’epoca, Vespa e cisterne antiche.",
            fr: "Une voie de fuite secrète construite en 1853 par le roi Ferdinand II pour relier le Palais Royal aux casernes. Redécouvert en 1999, il recycle une capsule temporelle : abris anti-aériens de la Seconde Guerre mondiale, voitures d’époque, Vespa et citernes antiques.",
            es: "Una ruta de escape secreta construida en 1853 por el rey Fernando II para conectar el Palacio Real con los cuarteles. Redescubierto en 1999, alberga una cápsula del tiempo: refugios antiaéreos de la Segunda Guerra Mundial, coches de época, Vespa y cisternas antiguas.", de:"Ein geheimer Fluchtweg, 1853 von König Ferdinand II. angelegt, um den Königspalast mit der Kaserne zu verbinden. 1999 wiederentdeckt, ist er eine Zeitkapsel: Luftschutzräume aus dem Zweiten Weltkrieg, Oldtimer, Vespa-Roller und antike Zisternen."
        },
        distanza: { en:"~17 min walk", it:"~17 min a piedi", fr:"~17 min à pied", es:"~17 min a pie", de:"~17 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los días", de:"Täglich" }, ore:"10:00 – 17:00" }],
            biglietti: [
                { tipo:{ en:"Standard tour", it:"Tour standard", fr:"Visite standard", es:"Visita estándar", de:"Standardführung" }, prezzo:"€10" },
                { tipo:{ en:"Adventure tour", it:"Tour avventura", fr:"Visite aventure", es:"Visita aventura", de:"Abenteuerführung" }, prezzo:"€15" }
            ],
            note: { en:"Guided tours only — duration approx. 1h. Wear comfortable shoes", it:"Solo visite guidate — durata circa 1h. Indossare scarpe comode", fr:"Visites guidées uniquement — durée environ 1h. Porter des chaussures confortables", es:"Solo visitas guiadas — duración aprox. 1h. Usar calzado cómodo", de:"Nur mit Führung — Dauer ca. 1 Std. Bequeme Schuhe tragen" }
        }
    },
    {
        id: "capodimonte", cat: "museum", coor: [40.86716898102535, 14.251104579435037],
        url: "https://capodimonte.cultura.gov.it/",
        nome: { en:"Capodimonte Museum & Park", it:"Museo e Bosco di Capodimonte", fr:"Musée et Parc de Capodimonte", es:"Museo y Parque de Capodimonte", de:"Museum und Park Capodimonte" },
        desc: {
            en: "A Bourbon royal palace turned world-class art museum, housing masterpieces by Caravaggio, Titian, Raphael and El Greco. Surrounded by a vast 130-hectare park — the largest green lung in Naples — with panoramic views over the city.",
            it: "Una reggia borbonica trasformata in museo d’arte di livello mondiale, con capolavori di Caravaggio, Tiziano, Raffaello ed El Greco. Circondato da un vasto parco di 130 ettari — il più grande polmone verde di Napoli — con vista panoramica sulla città.",
            fr: "Un palais royal bourbon transformé en musée d’art de renommée mondiale, abritant des chefs-d’œuvre de Caravage, Titien, Raphaël et El Greco. Entouré d’un vaste parc de 130 hectares — le plus grand poumon vert de Naples — avec vue panoramique.",
            es: "Un palacio real borbónico convertido en museo de arte de clase mundial, con obras maestras de Caravaggio, Tiziano, Rafael y El Greco. Rodeado por un extenso parque de 130 hectáreas — el mayor pulmón verde de Nápoles — con vistas panorámicas.", de:"Ein bourbonischer Königspalast, heute ein Kunstmuseum von Weltrang mit Meisterwerken von Caravaggio, Tizian, Raffael und El Greco. Umgeben von einem 130 Hektar großen Park — der größten grünen Lunge Neapels — mit Blick über die Stadt."
        },
        distanza: { en:"~30 min by bus (C63)", it:"~30 min in autobus (C63)", fr:"~30 min en bus (C63)", es:"~30 min en autobus (C63)", de:"~30 Min. mit dem Bus (C63)" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Thu – Tue", it:"Gio – Mar", fr:"Jeu – Mar", es:"Jue – Mar", de:"Do – Di" }, ore:"9:00 – 19:30" },
                { giorni:{ en:"Wednesday", it:"Mercoledì", fr:"Mercredi", es:"Miércoles", de:"Mittwoch" }, ore:{ en:"Closed", it:"Chiuso", fr:"Fermé", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"€12" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"Réduit", es:"Reducido", de:"Ermäßigt" }, prezzo:"€2" },
                { tipo:{ en:"Park only", it:"Solo parco", fr:"Parc seulement", es:"Solo parque", de:"Nur Park" }, prezzo:"Free" }
            ],
            note: { en:"Free on the first Sunday of the month. Take bus C63 from P.za Cavour", it:"Gratuito la prima domenica del mese. Autobus C63 da P.za Cavour", fr:"Gratuit le premier dimanche du mois. Bus C63 depuis P. Cavour", es:"Gratis el primer domingo del mes. Autobus C63 desde P. Cavour", de:"Am ersten Sonntag im Monat kostenlos. Bus C63 ab P.za Cavour" }
        }
    },
    {
        id: "madre", cat: "museum", coor: [40.85526768020886, 14.258543599027554],
        url: "https://www.madrenapoli.it/",
        nome: { en:"MADRE Museum", it:"Museo Madre", fr:"Musée MADRE", es:"Museo MADRE", de:"Museum MADRE" },
        desc: {
            en: "The Museum of Contemporary Art Donnaregina (MADRE) is Naples’ leading contemporary art museum. Housed in a 19th-century palazzo, it features a permanent collection of international giants — Jeff Koons, Damien Hirst, Richard Serra — alongside rotating exhibitions.",
            it: "Il Museo d’Arte contemporanea Donna Regina (MADRE) è il principale museo d’arte contemporanea di Napoli. Ospitato in un palazzo ottocentesco, presenta una collezione permanente con grandi nomi internazionali — Jeff Koons, Damien Hirst, Richard Serra — e mostre temporanee.",
            fr: "Le Musée d’Art Contemporain Donnaregina (MADRE) est le principal musée d’art contemporain de Naples. Logis dans un palazzo du XIXe siècle, il présente une collection permanente avec des grands noms internationaux et des expositions temporaires.",
            es: "El Museo de Arte Contemporáneo Donnaregina (MADRE) es el principal museo de arte contemporáneo de Nápoles. Alojado en un palacio del siglo XIX, presenta una colección permanente con grandes nombres internacionales y exposiciones temporales.", de:"Das Museum für zeitgenössische Kunst Donnaregina (MADRE) ist Neapels wichtigstes Museum für Gegenwartskunst. In einem Palazzo aus dem 19. Jahrhundert zeigt es eine Sammlung internationaler Größen — Jeff Koons, Damien Hirst, Richard Serra — und wechselnde Ausstellungen."
        },
        distanza: { en:"~15 min walk", it:"~15 min a piedi", fr:"~15 min à pied", es:"~15 min a pie", de:"~15 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon, Wed – Sat", it:"Lun, Mer – Sab", fr:"Lun, Mer – Sam", es:"Lun, Mié – Sáb", de:"Mo, Mi – Sa" }, ore:"10:00 – 19:30" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:"10:00 – 20:00" },
                { giorni:{ en:"Tuesday", it:"Martedì", fr:"Mardi", es:"Martes", de:"Dienstag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Fermé", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"€8" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"Réduit", es:"Reducido", de:"Ermäßigt" }, prezzo:"€4" }
            ],
            note: { en:"Free on Monday afternoons", it:"Gratuito il lunedì pomeriggio", fr:"Gratuit le lundi après-midi", es:"Gratis los lunes por la tarde", de:"Montagnachmittag kostenlos" }
        }
    },
    {
        id: "sanmartino", cat: "nature", coor: [40.844199867634934, 14.240761914556685],
        nome: { en:"Castel Sant’Elmo & Piazza San Martino", it:"Castel Sant’Elmo e P.za San Martino", fr:"Castel Sant’Elmo & Place San Martino", es:"Castel Sant’Elmo y Plaza San Martino", de:"Castel Sant’Elmo & Piazza San Martino" },
        desc: {
            en: "The hilltop piazza between the star fortress and the Certosa di San Martino monastery offers the most iconic panorama of Naples. The Certosa museum houses remarkable Baroque art, Christmas cribs and a historic ship collection.",
            it: "La piazza in cima alla collina tra la fortezza stellata e la Certosa di San Martino offre il panorama più iconico su Napoli. Il museo della Certosa ospita notevole arte barocca, presepi storici e una collezione di imbarcazioni d’epoca.",
            fr: "La place au sommet de la colline entre la forteresse étoilée et la Certosa di San Martino offre le panorama le plus icônique de Naples. Le musée de la Certosa abrite un art baroque remarquable, des crèches historiques et une collection de navires.",
            es: "La plaza en la cima de la colina entre la fortaleza estrellada y la Certosa di San Martino ofrece el panorama más icónico de Nápoles. El museo de la Certosa alberga notable arte barroco, belenes históricos y una colección de embarcaciones.", de:"Der Platz auf dem Hügel zwischen der Sternfestung und dem Kloster Certosa di San Martino bietet das berühmteste Panorama Neapels. Das Museum der Certosa zeigt bedeutende Barockkunst, Weihnachtskrippen und eine historische Schiffssammlung."
        },
        distanza: { en:"~20 min by funicular", it:"~20 min in funicolare", fr:"~20 min en funiculaire", es:"~20 min en funicular", de:"~20 Min. mit der Standseilbahn" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Certosa: Thu – Tue", it:"Certosa: Gio – Mar", fr:"Certosa: Jeu – Mar", es:"Certosa: Jue – Mar", de:"Certosa: Do – Di" }, ore:"8:30 – 19:30" },
                { giorni:{ en:"Certosa: Wednesday", it:"Certosa: Mercoledì", fr:"Certosa: Mercredi", es:"Certosa: Miércoles", de:"Certosa: Mittwoch" }, ore:{ en:"Closed", it:"Chiuso", fr:"Fermé", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Certosa (full)", it:"Certosa (intero)", fr:"Certosa (plein)", es:"Certosa (normal)", de:"Certosa (regulär)" }, prezzo:"€6" },
                { tipo:{ en:"Castel Sant’Elmo", it:"Castel Sant’Elmo", fr:"Castel Sant’Elmo", es:"Castel Sant’Elmo", de:"Castel Sant’Elmo" }, prezzo:"€5" },
                { tipo:{ en:"Piazza (panorama)", it:"Piazza (panorama)", fr:"Place (panorama)", es:"Plaza (panorama)", de:"Platz (Aussicht)" }, prezzo:"Free" }
            ],
            note: { en:"Combined ticket Castel + Certosa: €8. Reach via Chiaia or Montesanto funicular", it:"Biglietto combinato Castel + Certosa: €8. Raggiungibile con funicolare di Chiaia o Montesanto", fr:"Billet combiné Castel + Certosa : €8. Accessible par le funiculaire de Chiaia ou Montesanto", es:"Entrada combinada Castel + Certosa: €8. Accesible en funicular de Chiaia o Montesanto", de:"Kombiticket Castel + Certosa: 8 €. Erreichbar mit der Standseilbahn Chiaia oder Montesanto" }
        }
    },
    {
        id: "spagnolo", cat: "monument", coor: [40.85686314801832, 14.254399327863053],
        nome: { en:"Palazzo dello Spagnolo", it:"Palazzo dello Spagnolo", fr:"Palazzo dello Spagnolo", es:"Palazzo dello Spagnolo", de:"Palazzo dello Spagnolo" },
        desc: {
            en: "A Baroque palace built in 1738 by the architect Ferdinando Sanfelice, famous for its breathtaking ‘star staircase’ (scala a ’naca) — a double-ramp external stairway with dramatic arched wings. A masterpiece of Neapolitan civil architecture.",
            it: "Un palazzo barocco costruito nel 1738 dall’architetto Ferdinando Sanfelice, famoso per la sua mozzafiato ‘scala a ’naca’ — una doppia rampa esterna con spettacolari ali arcuate. Un capolavoro dell’architettura civile napoletana.",
            fr: "Un palais baroque construit en 1738 par l’architecte Ferdinando Sanfelice, célèbre pour son impressionnant ‘escalier à naca’ — une double rampe extérieure avec des ailes arquées spectaculaires. Un chef-d’œuvre de l’architecture civile napolitaine.",
            es: "Un palacio barroco construido en 1738 por el arquitecto Ferdinando Sanfelice, famoso por su impresionante ‘escalera a naca’ — una doble rampa exterior con espectaculares alas arqueadas. Una obra maestra de la arquitectura civil napolitana.", de:"Ein Barockpalast, 1738 vom Architekten Ferdinando Sanfelice erbaut, berühmt für seine atemberaubende „Flügeltreppe“ (scala a ’naca) — eine doppelläufige Außentreppe mit dramatischen Bögen. Ein Meisterwerk neapolitanischer Profanarchitektur."
        },
        distanza: { en:"~15 min walk", it:"~15 min a piedi", fr:"~15 min à pied", es:"~15 min a pie", de:"~15 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "monteechia", cat: "nature", coor: [40.830966614123085, 14.248118799978041],
        nome: { en:"Monte Echia", it:"Monte Echia", fr:"Monte Echia", es:"Monte Echia", de:"Monte Echia" },
        desc: {
            en: "The oldest inhabited hill in Naples, where the Greek colony of Parthenope was founded in the 7th century BC. Today it offers one of the most spectacular and lesser-known panoramic terraces over the gulf, the Castel dell'Ovo and the Vesuvius.",
            it: "Il colle pi\u00F9 antico abitato di Napoli, dove nel VII secolo a.C. sorse la colonia greca di Partenope. Oggi offre una delle terrazze panoramiche pi\u00F9 spettacolari e meno conosciute sul golfo, su Castel dell\u2019Ovo e sul Vesuvio.",
            fr: "La colline la plus ancienne de Naples, o\u00F9 fut fond\u00E9e au VIIe si\u00E8cle av. J.-C. la colonie grecque de Parthenope. Elle offre aujourd\u2019hui l\u2019une des terrasses panoramiques les plus spectaculaires et m\u00E9connues sur le golfe, le Castel dell\u2019Ovo et le V\u00E9suve.",
            es: "La colina m\u00E1s antigua habitada de N\u00E1poles, donde en el siglo VII a.C. se fund\u00F3 la colonia griega de Partenope. Hoy ofrece una de las terrazas panor\u00E1micas m\u00E1s espectaculares y menos conocidas sobre el golfo, el Castel dell\u2019Ovo y el Vesubio.", de:"Der älteste bewohnte Hügel Neapels, wo im 7. Jahrhundert v. Chr. die griechische Kolonie Parthenope gegründet wurde. Heute eine der spektakulärsten und weniger bekannten Aussichtsterrassen über den Golf, das Castel dell'Ovo und den Vesuv."
        },
        distanza: { en:"~30 min walk", it:"~30 min a piedi", fr:"~30 min \u00E0 pied", es:"~30 min a pie", de:"~30 Min. zu Fuß" },
        sempreAperto: true
    },
    {
        id: "catacombegennaro", cat: "museum", coor: [40.86175, 14.24985],
        url: "https://www.catacombedinapoli.it/",
        nome: { en:"Catacombs of San Gennaro", it:"Catacombe di San Gennaro", fr:"Catacombes de San Gennaro", es:"Catacumbas de San Genaro", de:"Katakomben von San Gennaro" },
        desc: {
            en: "The largest and most important early Christian catacombs in Southern Italy, dating back to the 2nd century AD. Carved into the tuff of the Rione Sanit\u00E0 hill, they hold extraordinary frescoes, mosaics and tombs of bishops and martyrs. A guided tour lasting about 45 minutes reveals 2000 years of Neapolitan history underground.",
            it: "Le catacombe paleocristiane pi\u00F9 grandi e importanti del Sud Italia, risalenti al II secolo d.C. Scavate nel tufo della collina del Rione Sanit\u00E0, conservano straordinari affreschi, mosaici e tombe di vescovi e martiri. Una visita guidata di circa 45 minuti svela 2000 anni di storia napoletana sottoterra.",
            fr: "Les plus grandes et importantes catacombes pal\u00E9ochr\u00E9tiennes du sud de l\u2019Italie, datant du IIe si\u00E8cle apr. J.-C. Creus\u00E9es dans le tuf de la colline du Rione Sanit\u00E0, elles conservent d\u2019extraordinaires fresques, mosa\u00EFques et tombeaux d\u2019\u00E9v\u00EAques et de martyrs. Une visite guid\u00E9e d\u2019environ 45 min r\u00E9v\u00E8le 2000 ans d\u2019histoire napolitaine souterraine.",
            es: "Las catacumbas paleocristianas m\u00E1s grandes e importantes del sur de Italia, que datan del siglo II d.C. Excavadas en la toba de la colina del Rione Sanit\u00E0, conservan extraordinarios frescos, mosaicos y tumbas de obispos y m\u00E1rtires. Una visita guiada de unos 45 minutos revela 2000 a\u00F1os de historia napolitana bajo tierra.", de:"Die größten und bedeutendsten frühchristlichen Katakomben Süditaliens, aus dem 2. Jahrhundert n. Chr. In den Tuff des Hügels im Rione Sanità gehauen, bergen sie außergewöhnliche Fresken, Mosaike und Gräber von Bischöfen und Märtyrern. Eine etwa 45-minütige Führung zeigt 2000 Jahre neapolitanische Geschichte unter der Erde."
        },
        distanza: { en:"~25 min walk or Metro L1 \u2192 Materdei + 10 min walk", it:"~25 min a piedi o Metro L1 \u2192 Materdei + 10 min", fr:"~25 min \u00E0 pied ou M\u00E9tro L1 \u2192 Materdei + 10 min", es:"~25 min a pie o Metro L1 \u2192 Materdei + 10 min", de:"~25 Min. zu Fuß oder Metro L1 → Materdei + 10 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [{ giorni:{ en:"Every day", it:"Tutti i giorni", fr:"Tous les jours", es:"Todos los d\u00EDas", de:"Täglich" }, ore:"10:00 \u2013 17:00" }],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC9" },
                { tipo:{ en:"Reduced (ages 6\u201312)", it:"Ridotto (6\u201312 anni)", fr:"R\u00E9duit (6\u201312 ans)", es:"Reducido (6\u201312 a\u00F1os)", de:"Ermäßigt (6–12 Jahre)" }, prezzo:"\u20AC7" },
                { tipo:{ en:"Under 6", it:"Under 6", fr:"Moins de 6 ans", es:"Menores de 6", de:"Unter 6" }, prezzo:"Free" }
            ],
            note:{ en:"Guided tours only \u2014 depart every hour. Via Capodimonte 13, Rione Sanit\u00E0.", it:"Solo visite guidate \u2014 partenza ogni ora. Via Capodimonte 13, Rione Sanit\u00E0.", fr:"Visites guid\u00E9es uniquement \u2014 d\u00E9part toutes les heures. Via Capodimonte 13, Rione Sanit\u00E0.", es:"Solo visitas guiadas \u2014 salen cada hora. Via Capodimonte 13, Rione Sanit\u00E0.", de:"Nur mit Führung — jede Stunde. Via Capodimonte 13, Rione Sanità." }
        }
    },
    {
        id: "piomonte", cat: "museum", coor: [40.85098, 14.25786],
        url: "https://www.piomontedellamisericordia.it/",
        nome: { en:"Pio Monte della Misericordia", it:"Pio Monte della Misericordia", fr:"Pio Monte della Misericordia", es:"Pio Monte della Misericordia", de:"Pio Monte della Misericordia" },
        desc: {
            en: "A hidden gem of Naples: a small Baroque church that houses one of the most important paintings of the 17th century \u2014 Caravaggio's 'Seven Acts of Mercy' (1607), painted for this very chapel. The dramatic chiaroscuro and emotional intensity of this single canvas are breathtaking. The upper gallery also contains works by Luca Giordano and Jusepe de Ribera.",
            it: "Un gioiello nascosto di Napoli: una piccola chiesa barocca che custodisce uno dei dipinti pi\u00F9 importanti del Seicento \u2014 le 'Sette opere di Misericordia' di Caravaggio (1607), realizzate proprio per questa cappella. Il drammatico chiaroscuro e l'intensit\u00E0 emotiva di questa tela sono mozzafiato. La galleria superiore ospita anche opere di Luca Giordano e Jusepe de Ribera.",
            fr: "Un joyau cach\u00E9 de Naples : une petite \u00E9glise baroque qui abrite l'une des peintures les plus importantes du XVIIe si\u00E8cle \u2014 les 'Sept Actes de Mis\u00E9ricorde' du Caravage (1607), peintes pour cette chapelle m\u00EAme. Le dramatique clair-obscur et l'intensit\u00E9 \u00E9motionnelle de cette toile sont saisissants. La galerie sup\u00E9rieure conserve aussi des \u0153uvres de Luca Giordano et Jusepe de Ribera.",
            es: "Una joya oculta de N\u00E1poles: una peque\u00F1a iglesia barroca que alberga una de las pinturas m\u00E1s importantes del siglo XVII \u2014 las 'Siete Obras de Misericordia' de Caravaggio (1607), pintadas para esta misma capilla. El dram\u00E1tico claroscuro y la intensidad emocional de este lienzo son impresionantes. La galer\u00EDa superior tambi\u00E9n contiene obras de Luca Giordano y Jusepe de Ribera.", de:"Ein verstecktes Juwel Neapels: eine kleine Barockkirche mit einem der wichtigsten Gemälde des 17. Jahrhunderts — Caravaggios „Die sieben Werke der Barmherzigkeit“ (1607), eigens für diese Kapelle gemalt. Das dramatische Helldunkel und die Intensität dieses einen Bildes sind atemberaubend. In der oberen Galerie hängen außerdem Werke von Luca Giordano und Jusepe de Ribera."
        },
        distanza: { en:"~10 min walk", it:"~10 min a piedi", fr:"~10 min \u00E0 pied", es:"~10 min a pie", de:"~10 Min. zu Fuß" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Mon \u2013 Sat", it:"Lun \u2013 Sab", fr:"Lun \u2013 Sam", es:"Lun \u2013 S\u00E1b", de:"Mo – Sa" }, ore:"9:00 \u2013 14:30" },
                { giorni:{ en:"Sunday", it:"Domenica", fr:"Dimanche", es:"Domingo", de:"Sonntag" }, ore:{ en:"Closed", it:"Chiuso", fr:"Ferm\u00E9", es:"Cerrado", de:"Geschlossen" } }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC7" },
                { tipo:{ en:"Reduced", it:"Ridotto", fr:"R\u00E9duit", es:"Reducido", de:"Ermäßigt" }, prezzo:"\u20AC5" }
            ],
            note:{ en:"Via dei Tribunali 253 \u2014 in the heart of the historic centre, near the Duomo.", it:"Via dei Tribunali 253 \u2014 nel cuore del centro storico, vicino al Duomo.", fr:"Via dei Tribunali 253 \u2014 au c\u0153ur du centre historique, pr\u00E8s du D\u00F4me.", es:"Via dei Tribunali 253 \u2014 en el coraz\u00F3n del centro hist\u00F3rico, cerca del Duomo.", de:"Via dei Tribunali 253 — im Herzen der Altstadt, nahe dem Dom." }
        }
    },
    {
        id: "pompei", cat: "daytrip", catLabel: { en:"Ruins", it:"Scavi", fr:"Ruines", es:"Ruinas", de:"Ausgrabungen" }, coor: [40.74927, 14.48541], dirTo: [40.85314, 14.26879],
        url: "https://pompeiisites.org/",
        dirLabel: { en:"→ Napoli Centrale", it:"→ Napoli Centrale", fr:"→ Napoli Centrale", es:"→ Napoli Centrale", de:"→ Napoli Centrale" },
        travelTip: { en:"🚉 From Napoli Centrale take the Circumvesuviana (direction Sorrento) to 'Pompei Scavi – Villa dei Misteri' — about 35 min, €2.80 each way.", it:"🚉 Da Napoli Centrale prendi la Circumvesuviana (dir. Sorrento) fino a 'Pompei Scavi – Villa dei Misteri' — circa 35 min, €2,80 a/r.", fr:"🚉 Depuis Napoli Centrale, prenez la Circumvésuvienne (dir. Sorrento) jusqu'à 'Pompei Scavi – Villa dei Misteri' — environ 35 min, 2,80 € l'aller.", es:"🚉 Desde Napoli Centrale toma la Circumvesuviana (dir. Sorrento) hasta 'Pompei Scavi – Villa dei Misteri' — unos 35 min, 2,80 € ida.", de:"🚉 Ab Napoli Centrale mit der Circumvesuviana (Richtung Sorrento) bis „Pompei Scavi – Villa dei Misteri“ — etwa 35 Min., 2,80 € pro Fahrt." },
        nome: { en:"Pompeii", it:"Pompei", fr:"Pomp\u00E9i", es:"Pompeya", de:"Pompeji" },
        desc: {
            en: "The most famous archaeological site in the world: a Roman city frozen in time by the eruption of Mount Vesuvius in 79 AD. Walking through its streets, bakeries, temples and villas \u2014 with plaster casts of victims still in place \u2014 is an unforgettable experience. Allow at least 3 hours. Reachable by Circumvesuviana train from Napoli Centrale.",
            it: "Il sito archeologico pi\u00F9 famoso al mondo: una citt\u00E0 romana fermata nel tempo dall'eruzione del Vesuvio nel 79 d.C. Passeggiare tra le sue strade, le panetterie, i templi e le ville \u2014 con i calchi delle vittime ancora al loro posto \u2014 \u00E8 un'esperienza indimenticabile. Prevedete almeno 3 ore. Raggiungibile con la Circumvesuviana da Napoli Centrale.",
            fr: "Le site arch\u00E9ologique le plus c\u00E9l\u00E8bre au monde : une ville romaine fig\u00E9e dans le temps par l'\u00E9ruption du V\u00E9suve en 79 ap. J.-C. Se promener dans ses rues, boulangeries, temples et villas \u2014 avec les moulages des victimes encore en place \u2014 est une exp\u00E9rience inoubliable. Pr\u00E9voyez au moins 3 heures. Accessible en train Circumv\u00E9suvien depuis la Gare Centrale.",
            es: "El sitio arqueol\u00F3gico m\u00E1s famoso del mundo: una ciudad romana congelada en el tiempo por la erupci\u00F3n del Vesubio en el a\u00F1o 79 d.C. Pasear por sus calles, panader\u00EDas, templos y villas \u2014 con los moldes de yeso de las v\u00EDctimas a\u00FAn en su lugar \u2014 es una experiencia inolvidable. Reserva al menos 3 horas. Accesible en tren Circumvesuviana desde la Estaci\u00F3n Central.", de:"Die berühmteste Ausgrabungsstätte der Welt: eine römische Stadt, beim Ausbruch des Vesuvs 79 n. Chr. in der Zeit erstarrt. Ein Gang durch ihre Straßen, Bäckereien, Tempel und Villen — mit den Gipsabgüssen der Opfer an ihrem Platz — ist ein unvergessliches Erlebnis. Mindestens 3 Stunden einplanen. Erreichbar mit der Circumvesuviana ab Napoli Centrale."
        },
        distanza: { en:"~40 min by Circumvesuviana train from Napoli Centrale", it:"~40 min con Circumvesuviana da Napoli Centrale", fr:"~40 min en train Circumv\u00E9suvien depuis la Gare Centrale", es:"~40 min en tren Circumvesuviana desde la Estaci\u00F3n Central", de:"~40 Min. mit der Circumvesuviana ab Napoli Centrale" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Apr \u2013 Oct", it:"Apr \u2013 Ott", fr:"Avr \u2013 Oct", es:"Abr \u2013 Oct", de:"Apr – Okt" }, ore:"9:00 \u2013 19:00" },
                { giorni:{ en:"Nov \u2013 Mar", it:"Nov \u2013 Mar", fr:"Nov \u2013 Mar", es:"Nov \u2013 Mar", de:"Nov – Mär" }, ore:"9:00 \u2013 17:00" }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC16" },
                { tipo:{ en:"EU ages 18\u201325", it:"EU 18\u201325 anni", fr:"UE 18\u201325 ans", es:"UE 18\u201325 a\u00F1os", de:"EU 18–25 Jahre" }, prezzo:"\u20AC2" },
                { tipo:{ en:"Under 18 / Over 65 EU", it:"Under 18 / Over 65 UE", fr:"Moins 18 / Plus 65 UE", es:"Menos 18 / M\u00E1s 65 UE", de:"Unter 18 / über 65 (EU)" }, prezzo:"Free" }
            ],
            note:{ en:"Free on the first Sunday of the month. Train: Circumvesuviana to 'Pompei Scavi \u2013 Villa dei Misteri', \u20AC2.80 each way.", it:"Gratuito la prima domenica del mese. Treno: Circumvesuviana fino a 'Pompei Scavi \u2013 Villa dei Misteri', \u20AC2,80 a/r.", fr:"Gratuit le premier dimanche du mois. Train : Circumv\u00E9suvien jusqu'\u00E0 'Pompei Scavi \u2013 Villa dei Misteri', \u20AC2,80 l'aller.", es:"Gratis el primer domingo del mes. Tren: Circumvesuviana hasta 'Pompei Scavi \u2013 Villa dei Misteri', \u20AC2,80 ida.", de:"Am ersten Sonntag im Monat kostenlos. Zug: Circumvesuviana bis „Pompei Scavi – Villa dei Misteri“, 2,80 € pro Fahrt." }
        }
    },
    {
        id: "ercolano", cat: "daytrip", catLabel: { en:"Ruins", it:"Scavi", fr:"Ruines", es:"Ruinas", de:"Ausgrabungen" }, coor: [40.80560, 14.34820], dirTo: [40.85314, 14.26879],
        url: "https://ercolano.cultura.gov.it/",
        dirLabel: { en:"→ Napoli Centrale", it:"→ Napoli Centrale", fr:"→ Napoli Centrale", es:"→ Napoli Centrale", de:"→ Napoli Centrale" },
        travelTip: { en:"🚉 From Napoli Centrale take the Circumvesuviana (direction Sorrento) to 'Ercolano Scavi' — about 20 min, €2.50 each way.", it:"🚉 Da Napoli Centrale prendi la Circumvesuviana (dir. Sorrento) fino a 'Ercolano Scavi' — circa 20 min, €2,50 a/r.", fr:"🚉 Depuis Napoli Centrale, prenez la Circumvésuvienne (dir. Sorrento) jusqu'à 'Ercolano Scavi' — environ 20 min, 2,50 € l'aller.", es:"🚉 Desde Napoli Centrale toma la Circumvesuviana (dir. Sorrento) hasta 'Ercolano Scavi' — unos 20 min, 2,50 € ida.", de:"🚉 Ab Napoli Centrale mit der Circumvesuviana (Richtung Sorrento) bis „Ercolano Scavi“ — etwa 20 Min., 2,50 € pro Fahrt." },
        nome: { en:"Herculaneum", it:"Ercolano", fr:"Herculanum", es:"Herculano", de:"Herculaneum" },
        desc: {
            en: "Often overlooked in favour of Pompeii, Herculaneum was a wealthier Roman city and is far better preserved \u2014 wooden furniture, food, and even papyrus scrolls survived. Much smaller and less crowded, it can be explored in 2 hours. The site sits right in the modern town of Ercolano, just 20 minutes by train from Naples.",
            it: "Spesso trascurata a favore di Pompei, Ercolano era una citt\u00E0 romana pi\u00F9 ricca ed \u00E8 molto meglio conservata \u2014 sono sopravvissuti mobili in legno, cibo e persino rotoli di papiro. Molto pi\u00F9 piccola e meno affollata, si esplora in 2 ore. Il sito si trova nel centro della moderna Ercolano, a soli 20 minuti di treno da Napoli.",
            fr: "Souvent oubli\u00E9e au profit de Pomp\u00E9i, Herculanum \u00E9tait une ville romaine plus ais\u00E9e et est bien mieux conserv\u00E9e \u2014 mobilier en bois, nourriture et m\u00EAme des rouleaux de papyrus ont surv\u00E9cu. Beaucoup plus petite et moins fr\u00E9quent\u00E9e, elle se visite en 2 heures. Le site se trouve au c\u0153ur de la ville moderne d'Ercolano, \u00E0 seulement 20 minutes en train de Naples.",
            es: "A menudo ignorada en favor de Pompeya, Herculano era una ciudad romana m\u00E1s rica y est\u00E1 mucho mejor conservada \u2014 sobrevivieron muebles de madera, comida e incluso rollos de papiro. Mucho m\u00E1s peque\u00F1a y menos concurrida, se puede explorar en 2 horas. El yacimiento est\u00E1 en el centro de la moderna Ercolano, a solo 20 minutos en tren desde N\u00E1poles.", de:"Oft zugunsten Pompejis übersehen, war Herculaneum eine wohlhabendere Römerstadt und ist viel besser erhalten — Holzmöbel, Speisen und sogar Papyrusrollen haben überdauert. Viel kleiner und weniger überlaufen, in 2 Stunden zu besichtigen. Die Stätte liegt mitten im heutigen Ercolano, nur 20 Minuten mit dem Zug von Neapel."
        },
        distanza: { en:"~20 min by Circumvesuviana train from Napoli Centrale", it:"~20 min con Circumvesuviana da Napoli Centrale", fr:"~20 min en train Circumv\u00E9suvien depuis la Gare Centrale", es:"~20 min en tren Circumvesuviana desde la Estaci\u00F3n Central", de:"~20 Min. mit der Circumvesuviana ab Napoli Centrale" },
        sempreAperto: false,
        ticketInfo: {
            orari: [
                { giorni:{ en:"Apr \u2013 Oct", it:"Apr \u2013 Ott", fr:"Avr \u2013 Oct", es:"Abr \u2013 Oct", de:"Apr – Okt" }, ore:"9:00 \u2013 19:00" },
                { giorni:{ en:"Nov \u2013 Mar", it:"Nov \u2013 Mar", fr:"Nov \u2013 Mar", es:"Nov \u2013 Mar", de:"Nov – Mär" }, ore:"9:00 \u2013 17:00" }
            ],
            biglietti: [
                { tipo:{ en:"Full price", it:"Intero", fr:"Plein tarif", es:"Precio normal", de:"Regulär" }, prezzo:"\u20AC13" },
                { tipo:{ en:"EU ages 18\u201325", it:"EU 18\u201325 anni", fr:"UE 18\u201325 ans", es:"UE 18\u201325 a\u00F1os", de:"EU 18–25 Jahre" }, prezzo:"\u20AC2" },
                { tipo:{ en:"Under 18 / Over 65 EU", it:"Under 18 / Over 65 UE", fr:"Moins 18 / Plus 65 UE", es:"Menos 18 / M\u00E1s 65 UE", de:"Unter 18 / über 65 (EU)" }, prezzo:"Free" }
            ],
            note:{ en:"Free on the first Sunday of the month. Train: Circumvesuviana to 'Ercolano Scavi', \u20AC2.50 each way.", it:"Gratuito la prima domenica del mese. Treno: Circumvesuviana fino a 'Ercolano Scavi', \u20AC2,50 a/r.", fr:"Gratuit le premier dimanche du mois. Train : Circumv\u00E9suvien jusqu'\u00E0 'Ercolano Scavi', \u20AC2,50 l'aller.", es:"Gratis el primer domingo del mes. Tren: Circumvesuviana hasta 'Ercolano Scavi', \u20AC2,50 ida.", de:"Am ersten Sonntag im Monat kostenlos. Zug: Circumvesuviana bis „Ercolano Scavi“, 2,50 € pro Fahrt." }
        }
    },
    {
        id: "capri", cat: "daytrip", catLabel: { en:"Island", it:"Isola", fr:"\u00CEle", es:"Isla", de:"Insel" }, coor: [40.55008, 14.22907], dirTo: [40.83820, 14.25479],
        url: "https://www.traghetti-ischia.info/porti/capri",
        urlLabel: { en:"Ferry timetables", it:"Orari traghetti", fr:"Horaires des ferries", es:"Horarios de ferris", de:"Fährfahrpläne" },
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ From Molo Beverello: hydrofoil (~50 min, ~€20) or ferry (~80 min, ~€11). Book in advance in summer.", it:"⛴ Dal Molo Beverello: aliscafo (~50 min, ~€20) o traghetto (~80 min, ~€11). Prenota in anticipo in estate.", fr:"⛴ Depuis Molo Beverello : hydroglisseur (~50 min, ~20 €) ou ferry (~80 min, ~11 €). Réservez à l'avance en été.", es:"⛴ Desde Molo Beverello: aliscafo (~50 min, ~20 €) o ferry (~80 min, ~11 €). Reserve con antelación en verano.", de:"⛴ Ab Molo Beverello: Tragflügelboot (~50 Min., ~20 €) oder Fähre (~80 Min., ~11 €). Im Sommer im Voraus buchen." },
        nome: { en:"Capri", it:"Capri", fr:"Capri", es:"Capri", de:"Capri" },
        desc: {
            en: "The jewel of the Gulf of Naples: a glamorous island of dramatic cliffs, turquoise waters, the legendary Blue Grotto, the Gardens of Augustus and the ruins of Emperor Tiberius's Villa Jovis. Take the funicular up to Capri town for boutiques and views, or a bus to Anacapri for wilder scenery. Best visited on weekdays to avoid summer crowds.",
            it: "Il gioiello del Golfo di Napoli: un'isola affascinante di falesie drammatiche, acque turchesi, la leggendaria Grotta Azzurra, i Giardini di Augusto e le rovine della Villa Jovis dell'Imperatore Tiberio. Prendete la funicolare fino al centro di Capri per boutique e panorami, o un bus per Anacapri per paesaggi pi\u00F9 selvaggi. Meglio visitarla nei giorni feriali per evitare la calca estiva.",
            fr: "Le joyau du golfe de Naples : une \u00EEle glamour aux falaises spectaculaires, aux eaux turquoise, \u00E0 la l\u00E9gendaire Grotte Bleue, aux Jardins d'Auguste et aux ruines de la Villa Jovis de l'Empereur Tib\u00E8re. Prenez le funiculaire jusqu'au centre de Capri pour les boutiques et les panoramas, ou un bus vers Anacapri pour des paysages plus sauvages. Mieux vaut la visiter en semaine pour \u00E9viter les foules estivales.",
            es: "La joya del Golfo de N\u00E1poles: una glamorosa isla de acantilados dram\u00E1ticos, aguas turquesas, la legendaria Gruta Azul, los Jardines de Augusto y las ruinas de la Villa Jovis del Emperador Tiberio. Toma el funicular hasta el centro de Capri para las boutiques y las vistas, o un autob\u00FAs a Anacapri para paisajes m\u00E1s salvajes. Mejor visitarla entre semana para evitar las aglomeraciones veraniegas.", de:"Das Juwel des Golfs von Neapel: eine glamouröse Insel mit steilen Klippen, türkisfarbenem Wasser, der legendären Blauen Grotte, den Gärten des Augustus und den Ruinen der Villa Jovis des Kaisers Tiberius. Mit der Standseilbahn hinauf in den Ort Capri zu Boutiquen und Aussicht, oder mit dem Bus nach Anacapri für wildere Landschaft. Am besten werktags, um den Sommermassen auszuweichen."
        },
        distanza: { en:"~50 min by hydrofoil from Molo Beverello", it:"~50 min con aliscafo da Molo Beverello", fr:"~50 min en hydroglisseur depuis Molo Beverello", es:"~50 min en aliscafo desde Molo Beverello", de:"~50 Min. mit dem Tragflügelboot ab Molo Beverello" },
        sempreAperto: true,
        ticketInfo: {
            orari: [{ giorni:{ en:"All year", it:"Tutto l'anno", fr:"Toute l'ann\u00E9e", es:"Todo el a\u00F1o", de:"Ganzjährig" }, ore:{ en:"Several daily departures", it:"Diverse partenze giornaliere", fr:"Plusieurs d\u00E9parts quotidiens", es:"Varias salidas diarias", de:"Mehrere Abfahrten täglich" } }],
            biglietti: [
                { tipo:{ en:"Hydrofoil (aliscafo) one way", it:"Aliscafo andata", fr:"Hydroglisseur aller", es:"Aliscafo ida", de:"Tragflügelboot (aliscafo) einfach" }, prezzo:"~\u20AC22" },
                { tipo:{ en:"Ferry (traghetto) one way", it:"Traghetto andata", fr:"Ferry aller", es:"Ferry ida", de:"Fähre (traghetto) einfach" }, prezzo:"~\u20AC15" }
            ],
            note:{ en:"Departs from Molo Beverello (already on the map). Book in advance in summer. Ferry is slower (~80 min) but cheaper.", it:"Partenze da Molo Beverello (gi\u00E0 in mappa). Prenotate in anticipo d'estate. Il traghetto \u00E8 pi\u00F9 lento (~80 min) ma pi\u00F9 economico.", fr:"D\u00E9part depuis Molo Beverello (d\u00E9j\u00E0 sur la carte). R\u00E9servez \u00E0 l'avance en \u00E9t\u00E9. Le ferry est plus lent (~80 min) mais moins cher.", es:"Sale desde Molo Beverello (ya en el mapa). Reserva con antelaci\u00F3n en verano. El ferry es m\u00E1s lento (~80 min) pero m\u00E1s barato.", de:"Abfahrt am Molo Beverello (schon auf der Karte). Im Sommer im Voraus buchen. Die Fähre ist langsamer (~80 Min.), aber günstiger." }
        }
    },
    {
        id: "ischia", cat: "daytrip", catLabel: { en:"Island", it:"Isola", fr:"\u00CEle", es:"Isla", de:"Insel" }, coor: [40.73680, 13.90056], dirTo: [40.83820, 14.25479],
        url: "https://www.traghetti-ischia.info/",
        urlLabel: { en:"Ferry timetables", it:"Orari traghetti", fr:"Horaires des ferries", es:"Horarios de ferris", de:"Fährfahrpläne" },
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ From Molo Beverello: ferry (~90 min, ~€14) or hydrofoil (~50 min, ~€20). Also reachable from Pozzuoli (closer, cheaper).", it:"⛴ Dal Molo Beverello: traghetto (~90 min, ~€14) o aliscafo (~50 min, ~€20). Raggiungibile anche da Pozzuoli (più vicino, più economico).", fr:"⛴ Depuis Molo Beverello : ferry (~90 min, ~14 €) ou hydroglisseur (~50 min, ~20 €). Aussi depuis Pozzuoli (plus proche, moins cher).", es:"⛴ Desde Molo Beverello: ferry (~90 min, ~14 €) o aliscafo (~50 min, ~20 €). También accesible desde Pozzuoli.", de:"⛴ Ab Molo Beverello: Fähre (~90 Min., ~14 €) oder Tragflügelboot (~50 Min., ~20 €). Auch ab Pozzuoli erreichbar (näher, günstiger)." },
        nome: { en:"Ischia", it:"Ischia", fr:"Ischia", es:"Ischia", de:"Ischia" },
        desc: {
            en: "The largest island in the Gulf of Naples, known for its volcanic thermal spas, sandy beaches and the towering Aragonese Castle rising from a rocky islet. Less touristy than Capri, Ischia is perfect for a relaxing day of hot springs (terme), sea and local cuisine. The island has several thermal parks open to the public.",
            it: "La pi\u00F9 grande isola del Golfo di Napoli, famosa per le terme vulcaniche, le spiagge sabbiose e l'imponente Castello Aragonese che si erge da uno scoglio. Meno turistica di Capri, Ischia \u00E8 perfetta per una giornata rilassante tra terme, mare e cucina locale. L'isola dispone di diversi parchi termali aperti al pubblico.",
            fr: "La plus grande \u00EEle du golfe de Naples, connue pour ses thermes volcaniques, ses plages de sable et l'imposant Ch\u00E2teau Aragonais dress\u00E9 sur un \u00EElot rocheux. Moins touristique que Capri, Ischia est parfaite pour une journ\u00E9e relaxante entre sources thermales, mer et cuisine locale. L'\u00EEle poss\u00E8de plusieurs parcs thermaux ouverts au public.",
            es: "La isla m\u00E1s grande del Golfo de N\u00E1poles, conocida por sus spas termales volc\u00E1nicos, playas de arena y el imponente Castillo Aragon\u00E9s que se alza desde un islote rocoso. Menos tur\u00EDstica que Capri, Ischia es perfecta para un d\u00EDa relajante de aguas termales, mar y cocina local. La isla cuenta con varios parques termales abiertos al p\u00FAblico.", de:"Die größte Insel im Golf von Neapel, bekannt für ihre vulkanischen Thermalbäder, Sandstrände und das Castello Aragonese auf einem Felsen im Meer. Weniger touristisch als Capri und ideal für einen entspannten Tag mit heißen Quellen (terme), Meer und regionaler Küche. Mehrere Thermalparks sind öffentlich zugänglich."
        },
        distanza: { en:"~75 min by hydrofoil from Molo Beverello", it:"~75 min con aliscafo da Molo Beverello", fr:"~75 min en hydroglisseur depuis Molo Beverello", es:"~75 min en aliscafo desde Molo Beverello", de:"~75 Min. mit dem Tragflügelboot ab Molo Beverello" },
        sempreAperto: true,
        ticketInfo: {
            orari: [{ giorni:{ en:"All year", it:"Tutto l'anno", fr:"Toute l'ann\u00E9e", es:"Todo el a\u00F1o", de:"Ganzjährig" }, ore:{ en:"Several daily departures", it:"Diverse partenze giornaliere", fr:"Plusieurs d\u00E9parts quotidiens", es:"Varias salidas diarias", de:"Mehrere Abfahrten täglich" } }],
            biglietti: [
                { tipo:{ en:"Hydrofoil one way", it:"Aliscafo andata", fr:"Hydroglisseur aller", es:"Aliscafo ida", de:"Tragflügelboot (aliscafo) einfach" }, prezzo:"~\u20AC22" },
                { tipo:{ en:"Ferry one way", it:"Traghetto andata", fr:"Ferry aller", es:"Ferry ida", de:"Fähre (traghetto) einfach" }, prezzo:"~\u20AC14" }
            ],
            note:{ en:"Departs from Molo Beverello. Also reachable from Pozzuoli (closer, cheaper). Thermal parks: Giardini Poseidon, Negombo, Castiglione.", it:"Partenze da Molo Beverello. Raggiungibile anche da Pozzuoli (pi\u00F9 vicino, pi\u00F9 economico). Parchi termali: Giardini Poseidon, Negombo, Castiglione.", fr:"D\u00E9part de Molo Beverello. Accessible aussi depuis Pozzuoli (plus proche, moins cher). Parcs thermaux : Giardini Poseidon, Negombo, Castiglione.", es:"Sale desde Molo Beverello. Tambi\u00E9n accesible desde Pozzuoli (m\u00E1s cercano, m\u00E1s barato). Parques termales: Giardini Poseidon, Negombo, Castiglione.", de:"Abfahrt am Molo Beverello. Auch ab Pozzuoli erreichbar (näher, günstiger). Thermalparks: Giardini Poseidon, Negombo, Castiglione." }
        }
    },
    {
        id: "procida", cat: "daytrip", catLabel: { en:"Island", it:"Isola", fr:"\u00CEle", es:"Isla", de:"Insel" }, coor: [40.75817, 14.02820], dirTo: [40.83820, 14.25479],
        url: "https://www.traghetti-ischia.info/porti/procida",
        urlLabel: { en:"Ferry timetables", it:"Orari traghetti", fr:"Horaires des ferries", es:"Horarios de ferris", de:"Fährfahrpläne" },
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ From Molo Beverello: ferry (~70 min, ~€13) or hydrofoil (~35 min, ~€20). The most affordable island getaway from Naples.", it:"⛴ Dal Molo Beverello: traghetto (~70 min, ~€13) o aliscafo (~35 min, ~€20). L'isola più accessibile da Napoli.", fr:"⛴ Depuis Molo Beverello : ferry (~70 min, ~13 €) ou hydroglisseur (~35 min, ~20 €). L'île la plus abordable au départ de Naples.", es:"⛴ Desde Molo Beverello: ferry (~70 min, ~13 €) o aliscafo (~35 min, ~20 €). La escapada isleña más asequible desde Nápoles.", de:"⛴ Ab Molo Beverello: Fähre (~70 Min., ~13 €) oder Tragflügelboot (~35 Min., ~20 €). Der günstigste Inselausflug ab Neapel." },
        nome: { en:"Procida", it:"Procida", fr:"Procida", es:"Procida", de:"Procida" },
        desc: {
            en: "The smallest and most authentic island of the Gulf: a fishing village barely touched by mass tourism, with brightly coloured houses tumbling down to the sea at the iconic Marina Corricella. Italian Capital of Culture 2022. No cars in the old village. Procida is the antidote to crowded Capri \u2014 raw, beautiful and genuinely Neapolitan.",
            it: "La pi\u00F9 piccola e autentica isola del Golfo: un borgo di pescatori quasi intatto dal turismo di massa, con case variopinte che scendono al mare nella pittoresca Marina Corricella. Capitale Italiana della Cultura 2022. Niente auto nel borgo antico. Procida \u00E8 l'antidoto alla Capri affollata \u2014 autentica, bellissima e genuinamente napoletana.",
            fr: "La plus petite et la plus authentique \u00EEle du golfe : un village de p\u00EAcheurs \u00E0 peine touch\u00E9 par le tourisme de masse, avec ses maisons color\u00E9es qui d\u00E9gringolent jusqu'\u00E0 la mer \u00E0 la pittoresque Marina Corricella. Capitale italienne de la Culture 2022. Pas de voitures dans le vieux village. Procida est l'antidote \u00E0 une Capri bond\u00E9e \u2014 brute, belle et authentiquement napolitaine.",
            es: "La isla m\u00E1s peque\u00F1a y aut\u00E9ntica del Golfo: un pueblo pesquero apenas tocado por el turismo masivo, con casas de colores que descienden hasta el mar en la pintoresca Marina Corricella. Capital Italiana de la Cultura 2022. Sin coches en el casco antiguo. Procida es el ant\u00EDdoto a la abarrotada Capri \u2014 cruda, hermosa y genuinamente napolitana.", de:"Die kleinste und ursprünglichste Insel des Golfs: ein Fischerdorf, vom Massentourismus kaum berührt, mit bunten Häusern, die an der berühmten Marina Corricella zum Meer hinabstürzen. Italienische Kulturhauptstadt 2022. Keine Autos im alten Ortskern. Procida ist das Gegenmittel zum überfüllten Capri — rau, schön und echt neapolitanisch."
        },
        distanza: { en:"~35 min by hydrofoil from Molo Beverello", it:"~35 min con aliscafo da Molo Beverello", fr:"~35 min en hydroglisseur depuis Molo Beverello", es:"~35 min en aliscafo desde Molo Beverello", de:"~35 Min. mit dem Tragflügelboot ab Molo Beverello" },
        sempreAperto: true,
        ticketInfo: {
            orari: [{ giorni:{ en:"All year", it:"Tutto l'anno", fr:"Toute l'ann\u00E9e", es:"Todo el a\u00F1o", de:"Ganzjährig" }, ore:{ en:"Several daily departures", it:"Diverse partenze giornaliere", fr:"Plusieurs d\u00E9parts quotidiens", es:"Varias salidas diarias", de:"Mehrere Abfahrten täglich" } }],
            biglietti: [
                { tipo:{ en:"Hydrofoil one way", it:"Aliscafo andata", fr:"Hydroglisseur aller", es:"Aliscafo ida", de:"Tragflügelboot (aliscafo) einfach" }, prezzo:"~\u20AC15" },
                { tipo:{ en:"Ferry one way", it:"Traghetto andata", fr:"Ferry aller", es:"Ferry ida", de:"Fähre (traghetto) einfach" }, prezzo:"~\u20AC12" }
            ],
            note:{ en:"Departs from Molo Beverello. The most affordable island getaway from Naples.", it:"Partenze da Molo Beverello. La gita alle isole pi\u00F9 economica da Napoli.", fr:"D\u00E9part de Molo Beverello. L'escapade insulaire la plus abordable au d\u00E9part de Naples.", es:"Sale desde Molo Beverello. La escapada isle\u00F1a m\u00E1s asequible desde N\u00E1poles.", de:"Abfahrt am Molo Beverello. Der günstigste Inselausflug ab Neapel." }
        }
    },
    {
        id: "caserta", cat: "daytrip", catLabel: { en:"Royal Palace", it:"Reggia", fr:"Palais royal", es:"Palacio real", de:"Königspalast" }, coor: [41.07306, 14.32694], dirTo: [40.85314, 14.26879],
        url: "https://reggiadicaserta.cultura.gov.it/",
        dirLabel: { en:"→ Napoli Centrale", it:"→ Napoli Centrale", fr:"→ Napoli Centrale", es:"→ Napoli Centrale", de:"→ Napoli Centrale" },
        travelTip: { en:"🚆 From Napoli Centrale take a regional train to 'Caserta' (about 40 min): the palace is right opposite the station.", it:"🚆 Da Napoli Centrale prendi un treno regionale fino a 'Caserta' (circa 40 min): la Reggia è proprio di fronte alla stazione.", fr:"🚆 Depuis Napoli Centrale, prenez un train régional jusqu'à « Caserta » (environ 40 min) : le palais est juste en face de la gare.", es:"🚆 Desde Napoli Centrale toma un tren regional hasta 'Caserta' (unos 40 min): el palacio está justo enfrente de la estación.", de:"🚆 Ab Napoli Centrale mit dem Regionalzug nach „Caserta“ (etwa 40 Min.): Der Palast liegt direkt gegenüber dem Bahnhof." },
        nome: { en:"Royal Palace of Caserta", it:"Reggia di Caserta", fr:"Palais royal de Caserte", es:"Palacio Real de Caserta", de:"Königspalast von Caserta" },
        desc: {
            en: "The palace of the Bourbon kings of Naples, designed by Luigi Vanvitelli and one of the largest royal residences in the world: over 1,200 rooms, a monumental staircase and the royal apartments. Behind it, a 3 km park of fountains leads up to the great waterfall, and there is also the English Garden. UNESCO World Heritage Site. Allow at least half a day.",
            it: "Il palazzo dei re Borbone di Napoli, progettato da Luigi Vanvitelli e tra le residenze reali più grandi del mondo: oltre 1.200 stanze, lo scalone monumentale e gli appartamenti reali. Dietro, un parco di 3 km tra fontane sale fino alla grande cascata, e c'è anche il Giardino Inglese. Patrimonio UNESCO. Calcola almeno mezza giornata.",
            fr: "Le palais des rois Bourbons de Naples, conçu par Luigi Vanvitelli et l'une des plus grandes résidences royales au monde : plus de 1 200 pièces, un escalier monumental et les appartements royaux. Derrière, un parc de 3 km jalonné de fontaines monte jusqu'à la grande cascade, sans oublier le Jardin anglais. Patrimoine de l'UNESCO. Comptez au moins une demi-journée.",
            es: "El palacio de los reyes Borbones de Nápoles, proyectado por Luigi Vanvitelli y una de las residencias reales más grandes del mundo: más de 1.200 salas, la escalinata monumental y los apartamentos reales. Detrás, un parque de 3 km entre fuentes sube hasta la gran cascada, y también está el Jardín Inglés. Patrimonio de la UNESCO. Calcula al menos medio día.", de:"Der Palast der bourbonischen Könige von Neapel, entworfen von Luigi Vanvitelli und eine der größten Königsresidenzen der Welt: über 1.200 Räume, ein monumentales Treppenhaus und die königlichen Gemächer. Dahinter führt ein 3 km langer Park mit Brunnen hinauf zum großen Wasserfall; dazu kommt der Englische Garten. UNESCO-Welterbe. Mindestens einen halben Tag einplanen."
        },
        distanza: { en:"~40 min by train from Napoli Centrale", it:"~40 min in treno da Napoli Centrale", fr:"~40 min en train depuis Napoli Centrale", es:"~40 min en tren desde Napoli Centrale", de:"~40 Min. mit dem Zug ab Napoli Centrale" }
    },
    {
        id: "vesuvio", cat: "daytrip", catLabel: { en:"Volcano", it:"Vulcano", fr:"Volcan", es:"Volcán", de:"Vulkan" }, coor: [40.82131, 14.42607], dirTo: [40.85314, 14.26879],
        dirLabel: { en:"→ Napoli Centrale", it:"→ Napoli Centrale", fr:"→ Napoli Centrale", es:"→ Napoli Centrale", de:"→ Napoli Centrale" },
        travelTip: { en:"🚉 From Napoli Garibaldi (under Napoli Centrale) take the Circumvesuviana to 'Ercolano Scavi' (~20 min), then the shuttle bus up to the car park at about 1,000 m. From there, 30–40 min on foot to the crater. The crater path needs a ticket bought online in advance and closes in bad weather: ask at reception.", it:"🚉 Da Napoli Garibaldi (sotto Napoli Centrale) prendi la Circumvesuviana fino a 'Ercolano Scavi' (~20 min), poi la navetta fino al parcheggio a circa 1.000 m. Da lì 30–40 minuti a piedi fino al cratere. Per il sentiero del cratere serve un biglietto da comprare online prima, e con il maltempo chiude: chiedi alla reception.", fr:"🚉 Depuis Napoli Garibaldi (sous Napoli Centrale), prenez la Circumvésuvienne jusqu'à « Ercolano Scavi » (~20 min), puis la navette jusqu'au parking à environ 1 000 m. De là, 30 à 40 min à pied jusqu'au cratère. Le sentier du cratère demande un billet acheté en ligne à l'avance et ferme par mauvais temps : demandez à la réception.", es:"🚉 Desde Napoli Garibaldi (bajo Napoli Centrale) toma la Circumvesuviana hasta 'Ercolano Scavi' (~20 min) y luego el autobús lanzadera hasta el aparcamiento a unos 1.000 m. Desde allí, 30–40 min a pie hasta el cráter. El sendero del cráter requiere una entrada comprada online con antelación y cierra con mal tiempo: pregunta en recepción.", de:"🚉 Ab Napoli Garibaldi (unter Napoli Centrale) mit der Circumvesuviana bis „Ercolano Scavi“ (~20 Min.), dann mit dem Shuttlebus hinauf zum Parkplatz auf etwa 1.000 m. Von dort 30–40 Min. zu Fuß zum Krater. Für den Kraterweg braucht man ein vorab online gekauftes Ticket; bei schlechtem Wetter ist er geschlossen: an der Rezeption fragen." },
        nome: { en:"Mount Vesuvius", it:"Vesuvio", fr:"Vésuve", es:"Vesubio", de:"Vesuv" },
        desc: {
            en: "The volcano that buried Pompeii and Herculaneum in 79 AD, and the symbol of Naples. A short but steep gravel path climbs to the rim of the crater, 1,170 m up: on a clear day the view sweeps over the whole Gulf, from Capri to the Phlegraean Fields. Wear comfortable shoes and bring water.",
            it: "Il vulcano che nel 79 d.C. seppellì Pompei ed Ercolano, simbolo di Napoli. Un sentiero breve ma ripido, in terra battuta, sale fino al bordo del cratere a 1.170 m: con il cielo limpido la vista abbraccia tutto il Golfo, da Capri ai Campi Flegrei. Scarpe comode e acqua.",
            fr: "Le volcan qui ensevelit Pompéi et Herculanum en 79 apr. J.-C., symbole de Naples. Un sentier court mais raide, en terre battue, monte jusqu'au bord du cratère à 1 170 m : par temps clair, la vue embrasse tout le golfe, de Capri aux Champs Phlégréens. Chaussures confortables et eau conseillées.",
            es: "El volcán que en el 79 d. C. sepultó Pompeya y Herculano, símbolo de Nápoles. Un sendero corto pero empinado, de tierra, sube hasta el borde del cráter a 1.170 m: con el cielo despejado la vista abarca todo el Golfo, de Capri a los Campos Flégreos. Calzado cómodo y agua.", de:"Der Vulkan, der 79 n. Chr. Pompeji und Herculaneum verschüttete, und das Wahrzeichen Neapels. Ein kurzer, aber steiler Schotterweg führt zum Kraterrand auf 1.170 m: An klaren Tagen reicht der Blick über den ganzen Golf, von Capri bis zu den Phlegräischen Feldern. Bequeme Schuhe tragen und Wasser mitnehmen."
        },
        distanza: { en:"~1 h 15 by train, bus and on foot", it:"~1 h 15 tra treno, navetta e piedi", fr:"~1 h 15 en train, navette et à pied", es:"~1 h 15 entre tren, lanzadera y a pie", de:"~1 Std. 15 mit Zug, Bus und zu Fuß" }
    },
    {
        id: "sorrento", cat: "daytrip", catLabel: { en:"Sorrento Coast", it:"Costiera Sorrentina", fr:"Côte de Sorrente", es:"Costa de Sorrento", de:"Sorrentiner Küste" }, coor: [40.62630, 14.37580], dirTo: [40.83820, 14.25479],
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ From Molo Beverello: hydrofoil (~40 min). Or all year by train: Circumvesuviana from Napoli Garibaldi (under Napoli Centrale) to the terminus 'Sorrento' (~70 min).", it:"⛴ Dal Molo Beverello: aliscafo (~40 min). Oppure tutto l'anno in treno: Circumvesuviana da Napoli Garibaldi (sotto Napoli Centrale) fino al capolinea 'Sorrento' (~70 min).", fr:"⛴ Depuis Molo Beverello : hydroglisseur (~40 min). Ou toute l'année en train : Circumvésuvienne de Napoli Garibaldi (sous Napoli Centrale) jusqu'au terminus « Sorrento » (~70 min).", es:"⛴ Desde Molo Beverello: aliscafo (~40 min). O todo el año en tren: Circumvesuviana desde Napoli Garibaldi (bajo Napoli Centrale) hasta la última parada 'Sorrento' (~70 min).", de:"⛴ Ab Molo Beverello: Tragflügelboot (~40 Min.). Oder ganzjährig mit dem Zug: Circumvesuviana ab Napoli Garibaldi (unter Napoli Centrale) bis zur Endstation „Sorrento“ (~70 Min.)." },
        nome: { en:"Sorrento", it:"Sorrento", fr:"Sorrente", es:"Sorrento", de:"Sorrent" },
        desc: {
            en: "A town of lemon groves perched on cliffs above the sea, facing Vesuvius across the Gulf. Stroll from Piazza Tasso along Corso Italia and the lanes of the old centre, see the cloister of San Francesco and the Villa Comunale terrace, then go down to Marina Grande, the old fishing village. The gateway to the Amalfi Coast and Capri.",
            it: "Una cittadina di limoneti affacciata sul mare dall'alto delle scogliere, con il Vesuvio di fronte, dall'altra parte del Golfo. Da Piazza Tasso si passeggia per Corso Italia e i vicoli del centro storico, si visitano il chiostro di San Francesco e la terrazza della Villa Comunale, poi si scende a Marina Grande, l'antico borgo dei pescatori. Porta d'accesso alla Costiera Amalfitana e a Capri.",
            fr: "Une petite ville de citronniers perchée sur des falaises au-dessus de la mer, face au Vésuve de l'autre côté du golfe. Depuis la Piazza Tasso, on flâne le long du Corso Italia et dans les ruelles du centre historique, on visite le cloître de San Francesco et la terrasse de la Villa Comunale, puis on descend à Marina Grande, l'ancien village de pêcheurs. La porte d'entrée de la Côte amalfitaine et de Capri.",
            es: "Una pequeña ciudad de limoneros asomada al mar desde lo alto de los acantilados, con el Vesubio enfrente, al otro lado del Golfo. Desde Piazza Tasso se pasea por el Corso Italia y las callejuelas del centro histórico, se visitan el claustro de San Francesco y la terraza de la Villa Comunale, y luego se baja a Marina Grande, el antiguo pueblo de pescadores. Puerta de entrada a la Costa Amalfitana y a Capri.", de:"Eine Stadt der Zitronenhaine auf Klippen über dem Meer, mit Blick über den Golf auf den Vesuv. Von der Piazza Tasso über den Corso Italia und durch die Gassen der Altstadt bummeln, den Kreuzgang von San Francesco und die Terrasse der Villa Comunale besuchen und dann zur Marina Grande hinabsteigen, dem alten Fischerdorf. Das Tor zur Amalfiküste und nach Capri."
        },
        distanza: { en:"~40 min by hydrofoil from Molo Beverello", it:"~40 min in aliscafo da Molo Beverello", fr:"~40 min en hydroglisseur depuis Molo Beverello", es:"~40 min en aliscafo desde Molo Beverello", de:"~40 Min. mit dem Tragflügelboot ab Molo Beverello" }
    },
    {
        id: "positano", cat: "daytrip", catLabel: { en:"Amalfi Coast", it:"Costiera", fr:"Côte amalfitaine", es:"Costa Amalfitana", de:"Amalfiküste" }, coor: [40.62812, 14.48500], dirTo: [40.83820, 14.25479],
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ In spring and summer, ferries leave from Molo Beverello (about 1 h 30). All year: Circumvesuviana from Napoli Garibaldi to Sorrento (~70 min), then the SITA bus to Positano (~45 min).", it:"⛴ In primavera e d'estate partono traghetti dal Molo Beverello (circa 1 h 30). Tutto l'anno: Circumvesuviana da Napoli Garibaldi fino a Sorrento (~70 min), poi bus SITA per Positano (~45 min).", fr:"⛴ Au printemps et en été, des ferries partent du Molo Beverello (environ 1 h 30). Toute l'année : Circumvésuvienne de Napoli Garibaldi à Sorrente (~70 min), puis le bus SITA jusqu'à Positano (~45 min).", es:"⛴ En primavera y verano salen ferris desde Molo Beverello (aprox. 1 h 30). Todo el año: Circumvesuviana desde Napoli Garibaldi hasta Sorrento (~70 min) y luego el autobús SITA a Positano (~45 min).", de:"⛴ Im Frühling und Sommer fahren Fähren ab Molo Beverello (etwa 1 Std. 30). Ganzjährig: Circumvesuviana ab Napoli Garibaldi nach Sorrento (~70 Min.), dann SITA-Bus nach Positano (~45 Min.)." },
        nome: { en:"Positano", it:"Positano", fr:"Positano", es:"Positano", de:"Positano" },
        desc: {
            en: "The most photographed village of the Amalfi Coast: pastel houses stacked on the cliff down to the beach, lanes full of ceramics, linen and lemons, and the majolica dome of Santa Maria Assunta. Lots of steps: comfortable shoes are a must.",
            it: "Il paese più fotografato della Costiera Amalfitana: case color pastello aggrappate alla roccia fino alla spiaggia, vicoli pieni di ceramiche, lino e limoni, e la cupola di maioliche di Santa Maria Assunta. Tanti gradini: servono scarpe comode.",
            fr: "Le village le plus photographié de la Côte amalfitaine : maisons pastel accrochées à la falaise jusqu'à la plage, ruelles pleines de céramiques, de lin et de citrons, et la coupole de majolique de Santa Maria Assunta. Beaucoup de marches : chaussures confortables indispensables.",
            es: "El pueblo más fotografiado de la Costa Amalfitana: casas de colores pastel aferradas a la roca hasta la playa, callejuelas llenas de cerámica, lino y limones, y la cúpula de mayólica de Santa Maria Assunta. Muchos escalones: imprescindible calzado cómodo.", de:"Das meistfotografierte Dorf der Amalfiküste: pastellfarbene Häuser, die sich die Klippe hinab bis zum Strand stapeln, Gassen voller Keramik, Leinen und Zitronen und die Majolikakuppel von Santa Maria Assunta. Viele Stufen: bequeme Schuhe sind ein Muss."
        },
        distanza: { en:"~1 h 30 by ferry (spring–summer)", it:"~1 h 30 in traghetto (primavera–estate)", fr:"~1 h 30 en ferry (printemps–été)", es:"~1 h 30 en ferri (primavera–verano)", de:"~1 Std. 30 mit der Fähre (Frühling–Sommer)" }
    },
    {
        id: "amalfi", cat: "daytrip", catLabel: { en:"Amalfi Coast", it:"Costiera", fr:"Côte amalfitaine", es:"Costa Amalfitana", de:"Amalfiküste" }, coor: [40.63400, 14.60270], dirTo: [40.83820, 14.25479],
        dirLabel: { en:"→ Porto Beverello", it:"→ Porto Beverello", fr:"→ Porto Beverello", es:"→ Porto Beverello", de:"→ Porto Beverello" },
        travelTip: { en:"⛴ In spring and summer, ferries leave from Molo Beverello (about 2 h). All year: train from Napoli Centrale to Salerno (~40 min), then a ferry (in season) or the SITA bus to Amalfi (~1 h 15).", it:"⛴ In primavera e d'estate partono traghetti dal Molo Beverello (circa 2 h). Tutto l'anno: treno da Napoli Centrale a Salerno (~40 min), poi traghetto (in stagione) o bus SITA per Amalfi (~1 h 15).", fr:"⛴ Au printemps et en été, des ferries partent du Molo Beverello (environ 2 h). Toute l'année : train de Napoli Centrale à Salerne (~40 min), puis ferry (en saison) ou bus SITA jusqu'à Amalfi (~1 h 15).", es:"⛴ En primavera y verano salen ferris desde Molo Beverello (aprox. 2 h). Todo el año: tren desde Napoli Centrale a Salerno (~40 min) y luego ferri (en temporada) o autobús SITA a Amalfi (~1 h 15).", de:"⛴ Im Frühling und Sommer fahren Fähren ab Molo Beverello (etwa 2 Std.). Ganzjährig: Zug ab Napoli Centrale nach Salerno (~40 Min.), dann Fähre (in der Saison) oder SITA-Bus nach Amalfi (~1 Std. 15)." },
        nome: { en:"Amalfi", it:"Amalfi", fr:"Amalfi", es:"Amalfi", de:"Amalfi" },
        desc: {
            en: "Once a powerful maritime republic, today the heart of the coast that bears its name. The cathedral of Sant'Andrea towers over the piazza at the top of a grand staircase; all around are white houses, lemon groves and the old paper mills. From here boats and buses reach Ravello and the other villages.",
            it: "Un tempo potente repubblica marinara, oggi il cuore della costiera che porta il suo nome. Il Duomo di Sant'Andrea domina la piazza in cima a una grande scalinata; intorno case bianche, limoneti e le antiche cartiere. Da qui barche e bus portano a Ravello e agli altri paesi.",
            fr: "Ancienne puissante république maritime, aujourd'hui cœur de la côte qui porte son nom. La cathédrale Sant'Andrea domine la place au sommet d'un grand escalier ; tout autour, maisons blanches, citronniers et anciens moulins à papier. D'ici, bateaux et bus mènent à Ravello et aux autres villages.",
            es: "Antigua y poderosa república marinera, hoy corazón de la costa que lleva su nombre. La catedral de Sant'Andrea domina la plaza en lo alto de una gran escalinata; alrededor, casas blancas, limoneros y los antiguos molinos de papel. Desde aquí, barcos y autobuses llevan a Ravello y a los demás pueblos.", de:"Einst eine mächtige Seerepublik, heute das Herz der Küste, die ihren Namen trägt. Der Dom Sant'Andrea thront am Ende einer großen Freitreppe über dem Platz; ringsum weiße Häuser, Zitronenhaine und die alten Papiermühlen. Von hier fahren Boote und Busse nach Ravello und in die anderen Dörfer."
        },
        distanza: { en:"~2 h by ferry (spring–summer)", it:"~2 h in traghetto (primavera–estate)", fr:"~2 h en ferry (printemps–été)", es:"~2 h en ferri (primavera–verano)", de:"~2 Std. mit der Fähre (Frühling–Sommer)" }
    },
    {
        id: "anfiteatro", cat: "daytrip", catLabel: { en:"Phlegraean Fields", it:"Campi Flegrei", fr:"Champs Phl\u00E9gr\u00E9ens", es:"Campos Fl\u00E9greos", de:"Phlegräische Felder" }, coor: [40.82587, 14.12508], dirTo: [40.84773663565816, 14.244148539531599],
        dirLabel: { en:"→ Montesanto", it:"→ Montesanto", fr:"→ Montesanto", es:"→ Montesanto", de:"→ Montesanto" },
        travelTip: { en:"🚇 From Montesanto take Metro Line 2 to 'Pozzuoli' (~25 min), then a 5-minute walk uphill.", it:"🚇 Da Montesanto prendi la Metro Linea 2 fino a 'Pozzuoli' (~25 min), poi 5 minuti a piedi in salita.", fr:"🚇 Depuis Montesanto, prenez la ligne 2 du métro jusqu'à « Pozzuoli » (~25 min), puis 5 minutes à pied en montée.", es:"🚇 Desde Montesanto toma la Línea 2 del metro hasta 'Pozzuoli' (~25 min) y luego 5 minutos a pie cuesta arriba.", de:"🚇 Ab Montesanto mit der Metro Linie 2 bis „Pozzuoli“ (~25 Min.), dann 5 Minuten bergauf zu Fuß." },
        nome: { en:"Flavian Amphitheatre", it:"Anfiteatro Flavio", fr:"Amphithéâtre Flavien", es:"Anfiteatro Flavio", de:"Flavisches Amphitheater" },
        desc: {
            en: "The third-largest amphitheatre of the Roman world, built in Pozzuoli by the same emperors as the Colosseum. Its underground passages, where wild animals and the machinery for the shows were kept, are among the best preserved anywhere: you can walk through them.",
            it: "Il terzo anfiteatro più grande del mondo romano, costruito a Pozzuoli dagli stessi imperatori del Colosseo. I sotterranei, dove stavano le belve e le macchine per gli spettacoli, sono tra i meglio conservati in assoluto e si possono percorrere.",
            fr: "Le troisième plus grand amphithéâtre du monde romain, construit à Pouzzoles par les mêmes empereurs que le Colisée. Ses souterrains, où se trouvaient les fauves et les machines des spectacles, comptent parmi les mieux conservés et se visitent.",
            es: "El tercer anfiteatro más grande del mundo romano, construido en Pozzuoli por los mismos emperadores que el Coliseo. Sus subterráneos, donde estaban las fieras y las máquinas de los espectáculos, están entre los mejor conservados y se pueden recorrer.", de:"Das drittgrößte Amphitheater der römischen Welt, in Pozzuoli von denselben Kaisern erbaut wie das Kolosseum. Seine unterirdischen Gänge, in denen wilde Tiere und die Maschinen für die Spiele untergebracht waren, gehören zu den besterhaltenen überhaupt: Man kann durch sie hindurchgehen."
        },
        distanza: { en:"~25 min by Metro Line 2 from Montesanto", it:"~25 min con la Metro Linea 2 da Montesanto", fr:"~25 min en métro ligne 2 depuis Montesanto", es:"~25 min en metro Línea 2 desde Montesanto", de:"~25 Min. mit der Metro Linie 2 ab Montesanto" }
    },
    {
        id: "macellum", cat: "daytrip", catLabel: { en:"Phlegraean Fields", it:"Campi Flegrei", fr:"Champs Phl\u00E9gr\u00E9ens", es:"Campos Fl\u00E9greos", de:"Phlegräische Felder" }, coor: [40.82611, 14.12056], dirTo: [40.84773663565816, 14.244148539531599],
        dirLabel: { en:"→ Montesanto", it:"→ Montesanto", fr:"→ Montesanto", es:"→ Montesanto", de:"→ Montesanto" },
        travelTip: { en:"🚆 From Montesanto take the Cumana train to 'Pozzuoli' (~20 min): the temple is a 3-minute walk from the station, near the harbour.", it:"🚆 Da Montesanto prendi la Cumana fino a 'Pozzuoli' (~20 min): il tempio è a 3 minuti a piedi dalla stazione, vicino al porto.", fr:"🚆 Depuis Montesanto, prenez le train Cumana jusqu'à « Pozzuoli » (~20 min) : le temple est à 3 minutes à pied de la gare, près du port.", es:"🚆 Desde Montesanto toma el tren Cumana hasta 'Pozzuoli' (~20 min): el templo está a 3 minutos a pie de la estación, cerca del puerto.", de:"🚆 Ab Montesanto mit der Cumana bis „Pozzuoli“ (~20 Min.): Der Tempel liegt 3 Gehminuten vom Bahnhof, nahe dem Hafen." },
        nome: { en:"Temple of Serapis (Macellum)", it:"Tempio di Serapide (Macellum)", fr:"Temple de Sérapis (Macellum)", es:"Templo de Serapis (Macellum)", de:"Serapis-Tempel (Macellum)" },
        desc: {
            en: "The Roman market of Pozzuoli, long mistaken for a temple. Its three tall columns bear the marks of marine molluscs: proof that the ground here rises and sinks over the centuries (bradyseism). It can be seen from the street all around it.",
            it: "Il mercato romano di Pozzuoli, a lungo scambiato per un tempio. Le tre alte colonne portano i fori dei molluschi marini: la prova che qui il suolo si alza e si abbassa nei secoli (bradisismo). Si vede dalla strada tutt'intorno.",
            fr: "Le marché romain de Pouzzoles, longtemps pris pour un temple. Ses trois hautes colonnes portent les traces de mollusques marins : la preuve que le sol monte et descend au fil des siècles (bradyséisme). On le voit depuis la rue tout autour.",
            es: "El mercado romano de Pozzuoli, durante mucho tiempo confundido con un templo. Sus tres altas columnas tienen las marcas de moluscos marinos: la prueba de que aquí el suelo sube y baja con los siglos (bradisismo). Se ve desde la calle que lo rodea.", de:"Der römische Markt von Pozzuoli, lange für einen Tempel gehalten. Seine drei hohen Säulen tragen Spuren von Meeresmuscheln: der Beweis, dass sich der Boden hier im Lauf der Jahrhunderte hebt und senkt (Bradyseismos). Man sieht ihn von der Straße rundherum."
        },
        distanza: { en:"~20 min by Cumana train from Montesanto", it:"~20 min con la Cumana da Montesanto", fr:"~20 min en train Cumana depuis Montesanto", es:"~20 min en tren Cumana desde Montesanto", de:"~20 Min. mit der Cumana ab Montesanto" },
        sempreAperto: true
    },
    {
        id: "baia", cat: "daytrip", catLabel: { en:"Phlegraean Fields", it:"Campi Flegrei", fr:"Champs Phl\u00E9gr\u00E9ens", es:"Campos Fl\u00E9greos", de:"Phlegräische Felder" }, coor: [40.81670, 14.07080], dirTo: [40.84773663565816, 14.244148539531599],
        dirLabel: { en:"→ Montesanto", it:"→ Montesanto", fr:"→ Montesanto", es:"→ Montesanto", de:"→ Montesanto" },
        travelTip: { en:"🚆 From Montesanto take the Cumana train to 'Lucrino' (~30 min), then about 20 minutes on foot or a local bus.", it:"🚆 Da Montesanto prendi la Cumana fino a 'Lucrino' (~30 min), poi circa 20 minuti a piedi o un bus locale.", fr:"🚆 Depuis Montesanto, prenez le train Cumana jusqu'à « Lucrino » (~30 min), puis environ 20 minutes à pied ou un bus local.", es:"🚆 Desde Montesanto toma el tren Cumana hasta 'Lucrino' (~30 min) y luego unos 20 minutos a pie o un autobús local.", de:"🚆 Ab Montesanto mit der Cumana bis „Lucrino“ (~30 Min.), dann etwa 20 Minuten zu Fuß oder mit dem Ortsbus." },
        nome: { en:"Baia Archaeological Park", it:"Parco archeologico di Baia", fr:"Parc archéologique de Baïes", es:"Parque arqueológico de Baia", de:"Archäologischer Park Baia" },
        desc: {
            en: "Terraces of Roman baths and villas on the hillside above the bay, where emperors and patricians came on holiday. Part of ancient Baia now lies underwater: from the harbour, glass-bottom boats and diving trips show its mosaics and statues.",
            it: "Terrazze di terme e ville romane sulla collina sopra la baia, dove venivano in vacanza imperatori e patrizi. Una parte dell'antica Baia oggi è sott'acqua: dal porto partono barche con il fondo di vetro e immersioni per vederne mosaici e statue.",
            fr: "Des terrasses de thermes et de villas romaines sur la colline dominant la baie, où empereurs et patriciens venaient en villégiature. Une partie de l'antique Baïes est aujourd'hui sous l'eau : du port partent des bateaux à fond de verre et des plongées pour voir mosaïques et statues.",
            es: "Terrazas de termas y villas romanas en la colina sobre la bahía, donde veraneaban emperadores y patricios. Parte de la antigua Baia está hoy bajo el agua: desde el puerto salen barcos con fondo de cristal e inmersiones para ver sus mosaicos y estatuas.", de:"Terrassen mit römischen Thermen und Villen am Hang über der Bucht, wo Kaiser und Patrizier Urlaub machten. Ein Teil des antiken Baia liegt heute unter Wasser: Vom Hafen aus zeigen Glasbodenboote und Tauchgänge seine Mosaike und Statuen."
        },
        distanza: { en:"~50 min by Cumana train from Montesanto", it:"~50 min con la Cumana da Montesanto", fr:"~50 min en train Cumana depuis Montesanto", es:"~50 min en tren Cumana desde Montesanto", de:"~50 Min. mit der Cumana ab Montesanto" }
    },
    {
        id: "castellobaia", cat: "daytrip", catLabel: { en:"Phlegraean Fields", it:"Campi Flegrei", fr:"Champs Phl\u00E9gr\u00E9ens", es:"Campos Fl\u00E9greos", de:"Phlegräische Felder" }, coor: [40.80863, 14.08036], dirTo: [40.84773663565816, 14.244148539531599],
        dirLabel: { en:"→ Montesanto", it:"→ Montesanto", fr:"→ Montesanto", es:"→ Montesanto", de:"→ Montesanto" },
        travelTip: { en:"🚆 From Montesanto take the Cumana train to 'Fusaro' (~35 min), then a local bus or taxi to the castle.", it:"🚆 Da Montesanto prendi la Cumana fino a 'Fusaro' (~35 min), poi bus locale o taxi fino al castello.", fr:"🚆 Depuis Montesanto, prenez le train Cumana jusqu'à « Fusaro » (~35 min), puis un bus local ou un taxi jusqu'au château.", es:"🚆 Desde Montesanto toma el tren Cumana hasta 'Fusaro' (~35 min) y luego un autobús local o taxi hasta el castillo.", de:"🚆 Ab Montesanto mit der Cumana bis „Fusaro“ (~35 Min.), dann mit dem Ortsbus oder Taxi zur Burg." },
        nome: { en:"Castle of Baia", it:"Castello di Baia", fr:"Château de Baïes", es:"Castillo de Baia", de:"Burg von Baia" },
        desc: {
            en: "An Aragonese fortress on a headland over the Gulf of Pozzuoli. Inside is the Archaeological Museum of the Phlegraean Fields, with statues recovered from the sea at Baia, and from its terraces there is one of the finest views of the coast.",
            it: "Una fortezza aragonese su un promontorio sul golfo di Pozzuoli. Dentro c'è il Museo archeologico dei Campi Flegrei, con le statue recuperate dal mare di Baia, e dalle terrazze si ha una delle viste più belle della costa.",
            fr: "Une forteresse aragonaise sur un promontoire dominant le golfe de Pouzzoles. Elle abrite le Musée archéologique des Champs Phlégréens, avec les statues repêchées dans la mer de Baïes, et ses terrasses offrent l'une des plus belles vues de la côte.",
            es: "Una fortaleza aragonesa sobre un promontorio frente al golfo de Pozzuoli. Dentro está el Museo Arqueológico de los Campos Flégreos, con las estatuas recuperadas del mar de Baia, y desde sus terrazas se tiene una de las mejores vistas de la costa.", de:"Eine aragonesische Festung auf einem Vorgebirge über dem Golf von Pozzuoli. Darin das Archäologische Museum der Phlegräischen Felder mit Statuen, die bei Baia aus dem Meer geborgen wurden; von ihren Terrassen einer der schönsten Blicke auf die Küste."
        },
        distanza: { en:"~50 min by Cumana train and bus from Montesanto", it:"~50 min con Cumana e bus da Montesanto", fr:"~50 min en train Cumana et bus depuis Montesanto", es:"~50 min en tren Cumana y autobús desde Montesanto", de:"~50 Min. mit Cumana und Bus ab Montesanto" }
    },
    {
        id: "cuma", cat: "daytrip", catLabel: { en:"Phlegraean Fields", it:"Campi Flegrei", fr:"Champs Phl\u00E9gr\u00E9ens", es:"Campos Fl\u00E9greos", de:"Phlegräische Felder" }, coor: [40.84861, 14.05361], dirTo: [40.84773663565816, 14.244148539531599],
        dirLabel: { en:"→ Montesanto", it:"→ Montesanto", fr:"→ Montesanto", es:"→ Montesanto", de:"→ Montesanto" },
        travelTip: { en:"🚆 From Montesanto take the Cumana train to 'Fusaro' (~35 min), then a local bus or taxi to Cuma.", it:"🚆 Da Montesanto prendi la Cumana fino a 'Fusaro' (~35 min), poi bus locale o taxi fino a Cuma.", fr:"🚆 Depuis Montesanto, prenez le train Cumana jusqu'à « Fusaro » (~35 min), puis un bus local ou un taxi jusqu'à Cumes.", es:"🚆 Desde Montesanto toma el tren Cumana hasta 'Fusaro' (~35 min) y luego un autobús local o taxi hasta Cumas.", de:"🚆 Ab Montesanto mit der Cumana bis „Fusaro“ (~35 Min.), dann mit dem Ortsbus oder Taxi nach Cuma." },
        nome: { en:"Cumae and the Sibyl's Cave", it:"Cuma e l'Antro della Sibilla", fr:"Cumes et l'antre de la Sibylle", es:"Cumas y el Antro de la Sibila", de:"Cumae und die Grotte der Sibylle" },
        desc: {
            en: "The oldest Greek colony in mainland Italy, founded in the 8th century BC. A long trapezoidal tunnel carved into the tuff leads to the cave of the Sibyl, the prophetess sung by Virgil; above it, the acropolis among the pines looks out over the sea.",
            it: "La più antica colonia greca dell'Italia continentale, fondata nell'VIII secolo a.C. Una lunga galleria trapezoidale scavata nel tufo porta all'antro della Sibilla, la profetessa cantata da Virgilio; sopra, l'acropoli tra i pini guarda il mare.",
            fr: "La plus ancienne colonie grecque de l'Italie continentale, fondée au VIIIe siècle av. J.-C. Une longue galerie trapézoïdale creusée dans le tuf mène à l'antre de la Sibylle, la prophétesse chantée par Virgile ; au-dessus, l'acropole parmi les pins regarde la mer.",
            es: "La colonia griega más antigua de la Italia continental, fundada en el siglo VIII a. C. Una larga galería trapezoidal excavada en la toba lleva al antro de la Sibila, la profetisa cantada por Virgilio; encima, la acrópolis entre pinos mira al mar.", de:"Die älteste griechische Kolonie auf dem italienischen Festland, gegründet im 8. Jahrhundert v. Chr. Ein langer trapezförmiger Gang im Tuff führt zur Grotte der Sibylle, der von Vergil besungenen Seherin; darüber blickt die Akropolis zwischen Pinien aufs Meer."
        },
        distanza: { en:"~1 h by Cumana train and bus from Montesanto", it:"~1 h con Cumana e bus da Montesanto", fr:"~1 h en train Cumana et bus depuis Montesanto", es:"~1 h en tren Cumana y autobús desde Montesanto", de:"~1 Std. mit Cumana und Bus ab Montesanto" }
    }
];

const WIKI_PAGES = {
    "Royal Palace of Naples": "Royal_Palace_of_Naples",
    "Palazzo Reale di Napoli": "Royal_Palace_of_Naples",
    "Palais Royal de Naples": "Royal_Palace_of_Naples",
    "Palacio Real de Nápoles": "Royal_Palace_of_Naples",
    "Castel dell'Ovo": "Castel_dell'Ovo",
    "Maschio Angioino": "Castel_Nuovo",
    "Galleria Umberto I": "Galleria_Umberto_I",
    "Galerie Umberto I": "Galleria_Umberto_I",
    "Galer\u00EDa Umberto I": "Galleria_Umberto_I",
    "Museo Archeologico Nazionale": "National_Archaeological_Museum,_Naples",
    "Mus\u00E9e Arch\u00E9ologique National": "National_Archaeological_Museum,_Naples",
    "Museo Arqueol\u00F3gico Nacional": "National_Archaeological_Museum,_Naples",
    "Napoli Sotterranea": "Napoli_sotterranea",
    "Naples Souterraine": "Napoli_sotterranea",
    "N\u00E1poles Subterr\u00E1nea": "Napoli_sotterranea",
    "Naples Cathedral": "Naples_Cathedral",
    "Duomo di Napoli": "Naples_Cathedral",
    "Cath\u00E9drale de Naples": "Naples_Cathedral",
    "Catedral de N\u00E1poles": "Naples_Cathedral",
    "Castel Sant'Elmo": "Castel_Sant'Elmo",
    "Molo Beverello": "Port_of_Naples",
    "Embarcad\u00E8re Beverello": "Port_of_Naples",
    "Muelle Beverello": "Port_of_Naples",
    "Naples Central Station": "Naples_Central_Station",
    "Stazione Napoli Centrale": "Naples_Central_Station",
    "Gare Centrale de Naples": "Naples_Central_Station",
    "Estaci\u00F3n Central de N\u00E1poles": "Naples_Central_Station",
    "Teatro San Carlo": "Teatro_di_San_Carlo",
    "Th\u00E9\u00E2tre San Carlo": "Teatro_di_San_Carlo",
    "Fontanelle Cemetery": "Cimitero_delle_Fontanelle",
    "Cimitero delle Fontanelle": "Cimitero_delle_Fontanelle",
    "Cimeti\u00E8re des Fontanelle": "Cimitero_delle_Fontanelle",
    "Cementerio de las Fontanelle": "Cimitero_delle_Fontanelle",
    "Santa Chiara Basilica & Cloister": "Basilica_of_Santa_Chiara,_Naples",
    "Basilica e Chiostro di Santa Chiara": "Basilica_of_Santa_Chiara,_Naples",
    "Bourbon Tunnel": "Bourbon_Tunnel",
    "Tunnel Borbonico": "Bourbon_Tunnel",
    "Tunnel Bourbon": "Bourbon_Tunnel",
    "Capodimonte Museum & Park": "National_Museum_of_Capodimonte",
    "Museo e Bosco di Capodimonte": "National_Museum_of_Capodimonte",
    "MADRE Museum": "Madre_(museum)",
    "Museo Madre": "Madre_(museum)",
    "Palazzo dello Spagnolo": "Palazzo_dello_Spagnolo",
    "Catacombs of San Gennaro": "Catacombs_of_San_Gennaro",
    "Catacombe di San Gennaro": "Catacombs_of_San_Gennaro",
    "Catacombes de San Gennaro": "Catacombs_of_San_Gennaro",
    "Catacumbas de San Genaro": "Catacombs_of_San_Gennaro",
    "Cappella Sansevero & Cristo Velato": "Cappella_Sansevero",
    "Cappella Sansevero e Cristo Velato": "Cappella_Sansevero",
    "Chapelle Sansevero & Christ Voilé": "Cappella_Sansevero",
    "Capilla Sansevero & Cristo Velado": "Cappella_Sansevero",
    "Pio Monte della Misericordia": "Pio_Monte_della_Misericordia",
    "Pompeii": "Pompeii",
    "Pompei": "Pompeii",
    "Pompéi": "Pompeii",
    "Pompeya": "Pompeii",
    "Herculaneum": "Herculaneum",
    "Ercolano": "Herculaneum",
    "Herculanum": "Herculaneum",
    "Herculano": "Herculaneum",
    "Capri": "Capri",
    "Ischia": "Ischia",
    "Procida": "Procida",
    // POIs senza wiki precedente
    "Museo Jago": "Jago_(sculptor)",
    "Museo di Jago": "Jago_(sculptor)",
    "Musée Jago": "Jago_(sculptor)",
    "San Gregorio Armeno": "San_Gregorio_Armeno",
    "Gesù Nuovo Church": "Gesù_Nuovo",
    "Chiesa del Gesù Nuovo": "Gesù_Nuovo",
    "Église du Gesù Nuovo": "Gesù_Nuovo",
    "Iglesia del Gesú Nuevo": "Gesú_Nuevo",
    "Castel Sant’Elmo & Piazza San Martino": "Certosa_di_San_Martino",
    "Castel Sant’Elmo e P.za San Martino": "Certosa_di_San_Martino",
    "Castel Sant’Elmo & Place San Martino": "Certosa_di_San_Martino",
    "Castel Sant’Elmo y Plaza San Martino": "Certosa_di_San_Martino",
    "Monte Echia": "Monte_Echia"
};

// ── FOTO DEI SEGNAPOSTO ──────────────────────────────────────────────────────
// Miniature 96×96 in img/thumbs/<id>.jpg e foto grande della scheda (photo, 960 px),
// dalla stessa foto di Wikimedia Commons. Le licenze CC BY chiedono di citare autore e
// licenza: i crediti sono in fondo alla scheda Hotel.
// Un luogo senza voce qui mostra il disegno della sua categoria.
const PHOTO_CREDITS = {
    plebiscito: { author:"Ra Boe", license:"CC BY-SA 3.0 de", page:"https://commons.wikimedia.org/wiki/File:Napoli_2019_-Royal_Palace_-_San_Francesco_di_Paola-_by-RaBoe_074.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Napoli_2019_-Royal_Palace_-_San_Francesco_di_Paola-_by-RaBoe_074.jpg/960px-Napoli_2019_-Royal_Palace_-_San_Francesco_di_Paola-_by-RaBoe_074.jpg" },
    castelovo: { author:"Paestum", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Castel_dell%27_Ovo.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Castel_dell%27_Ovo.jpg/960px-Castel_dell%27_Ovo.jpg" },
    angioino: { author:"Little john", license:"Public domain", page:"https://commons.wikimedia.org/wiki/File:Municip.jpg",
        photo:"https://upload.wikimedia.org/wikipedia/commons/1/14/Municip.jpg" },
    galleria: { author:"Berthold Werner", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Inside_of_Galleria_Umberto_I_-_Naples_2013-05-16_14-11-46_1_DxO.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Inside_of_Galleria_Umberto_I_-_Naples_2013-05-16_14-11-46_1_DxO.jpg/960px-Inside_of_Galleria_Umberto_I_-_Naples_2013-05-16_14-11-46_1_DxO.jpg" },
    museo: { author:"Jeffmatt", license:"Public domain", page:"https://commons.wikimedia.org/wiki/File:Natmuseumnaples.jpg",
        photo:"https://upload.wikimedia.org/wikipedia/commons/9/91/Natmuseumnaples.jpg" },
    sansevero: { author:"David Sivyer", license:"CC BY-SA 2.0", page:"https://commons.wikimedia.org/wiki/File:Cristo_Velato_Volto.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/3/38/Cristo_Velato_Volto.jpg" },
    sangregorio: { author:"Armando Mancini", license:"CC BY-SA 2.0", page:"https://commons.wikimedia.org/wiki/File:Chiesa_di_San_Gregorio_Armeno.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Chiesa_di_San_Gregorio_Armeno.jpg/960px-Chiesa_di_San_Gregorio_Armeno.jpg" },
    sotterranea: { author:"Photo2023", license:"CC BY 4.0", page:"https://commons.wikimedia.org/wiki/File:Napoli_Sotterranea_1.jpg", licenseUrl:"https://creativecommons.org/licenses/by/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Napoli_Sotterranea_1.jpg/960px-Napoli_Sotterranea_1.jpg" },
    duomo: { author:"Marco Ober", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Naples_Cathedral_-_Duomo_di_Napoli,_Fa%C3%A7ade_(5315-Pan).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Naples_Cathedral_-_Duomo_di_Napoli%2C_Fa%C3%A7ade_%285315-Pan%29.jpg/960px-Naples_Cathedral_-_Duomo_di_Napoli%2C_Fa%C3%A7ade_%285315-Pan%29.jpg" },
    santelmo: { author:"Wolfgang Moroder", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Castel_Sant_Elmo_Napoli_lato_ingresso.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Castel_Sant_Elmo_Napoli_lato_ingresso.jpg/960px-Castel_Sant_Elmo_Napoli_lato_ingresso.jpg" },
    beverello: { author:"Mister No", license:"CC BY 3.0", page:"https://commons.wikimedia.org/wiki/File:Napoli_Beverello_-_panoramio_(1).jpg", licenseUrl:"https://creativecommons.org/licenses/by/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Napoli_Beverello_-_panoramio_%281%29.jpg/960px-Napoli_Beverello_-_panoramio_%281%29.jpg" },
    stazione: { author:"Mint0ri", license:"CC0", page:"https://commons.wikimedia.org/wiki/File:Napoli_Centrale_Station_-_Piazza_Garibaldi_Entrance_01.jpg", licenseUrl:"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Napoli_Centrale_Station_-_Piazza_Garibaldi_Entrance_01.jpg/960px-Napoli_Centrale_Station_-_Piazza_Garibaldi_Entrance_01.jpg" },
    lungomare: { author:"vick1111", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Napoli13.jpg", licenseUrl:"http://creativecommons.org/licenses/by-sa/3.0/",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Napoli13.jpg/960px-Napoli13.jpg" },
    teatrosancarlo: { author:"Diego Delso", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Teatro_de_San_Carlos,_N%C3%A1poles,_Italia,_2023-03-25,_DD_184-186_HDR.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Teatro_de_San_Carlos%2C_N%C3%A1poles%2C_Italia%2C_2023-03-25%2C_DD_184-186_HDR.jpg/960px-Teatro_de_San_Carlos%2C_N%C3%A1poles%2C_Italia%2C_2023-03-25%2C_DD_184-186_HDR.jpg" },
    maradona: { author:"Evvemoscia", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Placca_del_Largo_Diego_Armando_Maradona,_Napoli.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Placca_del_Largo_Diego_Armando_Maradona%2C_Napoli.jpg/960px-Placca_del_Largo_Diego_Armando_Maradona%2C_Napoli.jpg" },
    fontanelle: { author:"Dominik Matus", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Cimitero_delle_Fontanelle_-_DM_-_012.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Cimitero_delle_Fontanelle_-_DM_-_012.jpg/960px-Cimitero_delle_Fontanelle_-_DM_-_012.jpg" },
    jago: { author:"August Dominus", license:"CC0", page:"https://commons.wikimedia.org/wiki/File:Chiesa_di_Sant%27Aspreno_ai_Crociferi.jpg", licenseUrl:"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Chiesa_di_Sant%27Aspreno_ai_Crociferi.jpg/960px-Chiesa_di_Sant%27Aspreno_ai_Crociferi.jpg" },
    santachiara: { author:"José Luiz", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Tile_decorated_columns_-_Cloister_of_Santa_Chiara_-_Naples_-Italy_2015_(3).JPG", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Tile_decorated_columns_-_Cloister_of_Santa_Chiara_-_Naples_-Italy_2015_%283%29.JPG/960px-Tile_decorated_columns_-_Cloister_of_Santa_Chiara_-_Naples_-Italy_2015_%283%29.JPG" },
    gesunuovo: { author:"Berthold Werner", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Facciata_della_chiesa_del_Ges%C3%B9_Nuovo_(Napoli)_-_BW_2013-05-16.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Facciata_della_chiesa_del_Ges%C3%B9_Nuovo_%28Napoli%29_-_BW_2013-05-16.jpg/960px-Facciata_della_chiesa_del_Ges%C3%B9_Nuovo_%28Napoli%29_-_BW_2013-05-16.jpg" },
    tunnelborbonico: { author:"Associazione Culturale Borbonica Sotterranea", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Galleria_borbonica_-_War_refuge_(Naples).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Galleria_borbonica_-_War_refuge_%28Naples%29.jpg/960px-Galleria_borbonica_-_War_refuge_%28Naples%29.jpg" },
    capodimonte: { author:"IlSistemone", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:ReggiaCapodimonte.JPG", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/ReggiaCapodimonte.JPG/960px-ReggiaCapodimonte.JPG" },
    madre: { author:"Amedeo Benestante", license:"CC BY 4.0", page:"https://commons.wikimedia.org/wiki/File:Museo_Madre,.jpg", licenseUrl:"https://creativecommons.org/licenses/by/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Museo_Madre%2C.jpg/960px-Museo_Madre%2C.jpg" },
    sanmartino: { author:"Armando Mancini", license:"CC BY-SA 2.0", page:"https://commons.wikimedia.org/wiki/File:Napoli_-_Museo_e_Certosa_di_San_Martino5.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Napoli_-_Museo_e_Certosa_di_San_Martino5.jpg/960px-Napoli_-_Museo_e_Certosa_di_San_Martino5.jpg" },
    spagnolo: { author:"Silvio Gaudenti", license:"CC BY-SA 2.0", page:"https://commons.wikimedia.org/wiki/File:Palazzo_dello_Spagnuolo_(2).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Palazzo_dello_Spagnuolo_%282%29.jpg/960px-Palazzo_dello_Spagnuolo_%282%29.jpg" },
    monteechia: { author:"MentNFG", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Monte_Echia_25_001.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Monte_Echia_25_001.jpg/960px-Monte_Echia_25_001.jpg" },
    catacombegennaro: { author:"Dominik Matus", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Catacombe_di_San_Gennaro_021.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Catacombe_di_San_Gennaro_021.jpg/960px-Catacombe_di_San_Gennaro_021.jpg" },
    piomonte: { author:"Caravaggio", license:"Public domain", page:"https://commons.wikimedia.org/wiki/File:Caravaggio_-_Sette_opere_di_Misericordia_(1607,_Naples).jpg",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Caravaggio_-_Sette_opere_di_Misericordia_%281607%2C_Naples%29.jpg/960px-Caravaggio_-_Sette_opere_di_Misericordia_%281607%2C_Naples%29.jpg" },
    pompei: { author:"Commonists", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Forum_(Pompeii)_and_the_Vesuvio.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Forum_%28Pompeii%29_and_the_Vesuvio.jpg/960px-Forum_%28Pompeii%29_and_the_Vesuvio.jpg" },
    ercolano: { author:"Diego Delso", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Antigua_ciudad_de_Herculano,_Italia,_2023-03-27,_DD_135-138_PAN.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg/960px-Antigua_ciudad_de_Herculano%2C_Italia%2C_2023-03-27%2C_DD_135-138_PAN.jpg" },
    capri: { author:"Abxbay", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Faraglioni_in_Capri_15.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Faraglioni_in_Capri_15.jpg/960px-Faraglioni_in_Capri_15.jpg" },
    ischia: { author:"Dudva", license:"CC0", page:"https://commons.wikimedia.org/wiki/File:Castello_Aragonese_(Ischia).jpg", licenseUrl:"http://creativecommons.org/publicdomain/zero/1.0/deed.en",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Castello_Aragonese_%28Ischia%29.jpg/960px-Castello_Aragonese_%28Ischia%29.jpg" },
    procida: { author:"Ekrem Canli", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Corricella_2016,_Procida_(2).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Corricella_2016%2C_Procida_%282%29.jpg/960px-Corricella_2016%2C_Procida_%282%29.jpg" },
    acqua: { author:"Berthold Werner", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Napoli_BW_2013-05-16_11-51-52_DxO.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Napoli_BW_2013-05-16_11-51-52_DxO.jpg/960px-Napoli_BW_2013-05-16_11-51-52_DxO.jpg" },
    caserta: { author:"Carsten Steger", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Palace_of_Caserta_(view_from_the_south).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Aerial_image_of_the_Palace_of_Caserta_%28view_from_the_south%29.jpg/960px-Aerial_image_of_the_Palace_of_Caserta_%28view_from_the_south%29.jpg" },
    vesuvio: { author:"Ввласенко", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:The_harbor_of_Naples_and_Vesuvius_at_dawn._Italy.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/The_harbor_of_Naples_and_Vesuvius_at_dawn._Italy.jpg/960px-The_harbor_of_Naples_and_Vesuvius_at_dawn._Italy.jpg" },
    sorrento: { author:"Duesseljan", license:"CC0 1.0", page:"https://commons.wikimedia.org/wiki/File:Port_of_Sorrento.jpg", licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Port_of_Sorrento.jpg/960px-Port_of_Sorrento.jpg" },
    positano: { author:"Bernard Gagnon", license:"CC BY 4.0", page:"https://commons.wikimedia.org/wiki/File:Positano_(Italy)_04.jpg", licenseUrl:"https://creativecommons.org/licenses/by/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Positano_%28Italy%29_04.jpg/960px-Positano_%28Italy%29_04.jpg" },
    amalfi: { author:"Jorge Royan", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Amalfi_-_7450.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Amalfi_-_7450.jpg/960px-Amalfi_-_7450.jpg" },
    anfiteatro: { author:"ho visto nina volare from Italy", license:"CC BY-SA 2.0", page:"https://commons.wikimedia.org/wiki/File:Pozzuoli,_anfiteatro_Flavio_(17391941444).jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/2.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Pozzuoli%2C_anfiteatro_Flavio_%2817391941444%29.jpg/960px-Pozzuoli%2C_anfiteatro_Flavio_%2817391941444%29.jpg" },
    macellum: { author:"Vojtěch Dostál", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Macellum,_Pozzuoli.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Macellum%2C_Pozzuoli.jpg/960px-Macellum%2C_Pozzuoli.jpg" },
    baia: { author:"Lamberto Zannotti", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Bacoli_(NA)_Scavi_Terme_romane_2_Novembre_2013_-_panoramio.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Bacoli_%28NA%29_Scavi_Terme_romane_2_Novembre_2013_-_panoramio.jpg/960px-Bacoli_%28NA%29_Scavi_Terme_romane_2_Novembre_2013_-_panoramio.jpg" },
    castellobaia: { author:"Norbert Nagel", license:"CC BY-SA 3.0", page:"https://commons.wikimedia.org/wiki/File:Baia_Castello_-_Castello_di_Baia_-_Castello_Aragonese_-_near_Pozzuoli_-_Campania_-_Italy_-_July_11th_2013_-_01.jpg", licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Baia_Castello_-_Castello_di_Baia_-_Castello_Aragonese_-_near_Pozzuoli_-_Campania_-_Italy_-_July_11th_2013_-_01.jpg/960px-Baia_Castello_-_Castello_di_Baia_-_Castello_Aragonese_-_near_Pozzuoli_-_Campania_-_Italy_-_July_11th_2013_-_01.jpg" },
    cuma: { author:"DanieleDaniele1", license:"CC BY-SA 4.0", page:"https://commons.wikimedia.org/wiki/File:Cuma_-_Antro_della_Sibilla.JPG", licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0",
        photo:"https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Cuma_-_Antro_della_Sibilla.JPG/960px-Cuma_-_Antro_della_Sibilla.JPG" }
};

// icon: disegno 24\u00D724 a tratto, usato quando un luogo non ha la foto
const CATEGORIE = {
    monument: { color:"#C9A84C", emoji:"\u{1F3DB}\uFE0F", icon:'<path d="M3 11 12 4l9 7z"/><path d="M6 11v7M10 11v7M14 11v7M18 11v7M4 18h16M3 21h18"/>' },
    museum:   { color:"#7B6FA0", emoji:"\u{1F3A8}", icon:'<rect x="3" y="4" width="18" height="16" rx="1.5"/><path d="m4 17 5-5 4 4 2.5-2.5L20 18"/><circle cx="15.5" cy="8.5" r="1.5"/>' },
    transport:{ color:"#4A7BC4", emoji:"\u{1F6A2}", icon:'<path d="M2 20c2 1.3 3.5 1.3 5 0s3-1.3 5 0 3 1.3 5 0 3-1.3 5 0"/><path d="M4 16.5 3 12h18l-1.5 4.5"/><path d="M7 12V8h10v4"/><path d="M12 5v3"/>' },
    nature:   { color:"#5A9E6A", emoji:"\u{1F305}", icon:'<path d="M3 17h18M6 21h12"/><path d="M7 17a5 5 0 0 1 10 0"/><path d="M12 5v3M5.6 8.6l1.5 1.5M18.4 8.6l-1.5 1.5"/>' },
    daytrip:  { color:"#E07B54", emoji:"\u26F5", icon:'<path d="M3 17h18l-2.5 4h-13z"/><path d="M12 3v14"/><path d="M12 4l6 10h-6"/><path d="M11 7l-4.5 7H11"/>' }
};
