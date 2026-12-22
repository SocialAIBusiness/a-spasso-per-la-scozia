const SCOTLAND_PLACES = [
  { id: "edi", nameIt: "Edimburgo (Centro / Aeroporto)", nameEn: "Edinburgh (City / Airport)", lat: 55.9533, lon: -3.1883, visitHrs: 4.0, roadFactor: 1.28, avgKmh: 65 },
  { id: "mus", nameIt: "Musselburgh (East Lothian)",     nameEn: "Musselburgh (East Lothian)",  lat: 55.9416, lon: -3.0583, visitHrs: 1.5, roadFactor: 1.22, avgKmh: 36 },
  { id: "sqf", nameIt: "South Queensferry (Forth Bridges)", nameEn: "South Queensferry (Bridges)", lat: 55.9906, lon: -3.3983, visitHrs: 1.5, roadFactor: 1.25, avgKmh: 42 },
  { id: "ros", nameIt: "Rosslyn Chapel (Roslin)",        nameEn: "Rosslyn Chapel (Roslin)",     lat: 55.8554, lon: -3.1601, visitHrs: 1.5, roadFactor: 1.25, avgKmh: 38 },
  { id: "lin", nameIt: "Linlithgow Palace",              nameEn: "Linlithgow Palace",           lat: 55.9772, lon: -3.6012, visitHrs: 1.5, roadFactor: 1.25, avgKmh: 52 },
  { id: "dbr", nameIt: "Dunbar & Castello",              nameEn: "Dunbar & Castle",             lat: 56.0020, lon: -2.5162, visitHrs: 2.0, roadFactor: 1.22, avgKmh: 62 },
  { id: "fal", nameIt: "Falkirk (Kelpies & Ruota)",      nameEn: "Falkirk (Kelpies & Wheel)",  lat: 56.0019, lon: -3.7839, visitHrs: 1.5, roadFactor: 1.25, avgKmh: 68 },
  { id: "cul", nameIt: "Culross (Villaggio Storico)",    nameEn: "Culross (Historic Village)",   lat: 56.0558, lon: -3.6305, visitHrs: 1.5, roadFactor: 1.25, avgKmh: 64 },
  { id: "sti", nameIt: "Stirling (Castello & Wallace)",   nameEn: "Stirling (Castle & Wallace)",  lat: 56.1165, lon: -3.9369, visitHrs: 2.5, roadFactor: 1.25, avgKmh: 68 },
  { id: "sta", nameIt: "St Andrews (Golf & Rovine)",     nameEn: "St Andrews (Golf & Ruins)",    lat: 56.3398, lon: -2.7967, visitHrs: 2.5, roadFactor: 1.32, avgKmh: 62 },
  { id: "dun_city", nameIt: "Dundee (V&A & Discovery)",  nameEn: "Dundee (V&A & Discovery)",     lat: 56.4620, lon: -2.9707, visitHrs: 2.5, roadFactor: 1.38, avgKmh: 66 },
  { id: "per", nameIt: "Perth & Scone Palace",           nameEn: "Perth & Scone Palace",         lat: 56.3950, lon: -3.4308, visitHrs: 2.0, roadFactor: 1.25, avgKmh: 70 },
  { id: "pit", nameIt: "Pitlochry & Dunkeld",            nameEn: "Pitlochry & Dunkeld",          lat: 56.7056, lon: -3.7332, visitHrs: 2.0, roadFactor: 1.24, avgKmh: 70 },
  { id: "avi", nameIt: "Aviemore & Cairngorms",          nameEn: "Aviemore & Cairngorms",        lat: 57.1950, lon: -3.8292, visitHrs: 3.0, roadFactor: 1.25, avgKmh: 68 },
  { id: "bra", nameIt: "Braemar & Castello Balmoral",    nameEn: "Braemar & Balmoral Castle",    lat: 57.0063, lon: -3.3976, visitHrs: 2.5, roadFactor: 1.35, avgKmh: 54 },
  { id: "abe", nameIt: "Aberdeen & Castello Dunnottar",  nameEn: "Aberdeen & Dunnottar Castle",  lat: 57.1497, lon: -2.0943, visitHrs: 3.0, roadFactor: 1.26, avgKmh: 68 },
  { id: "lom", nameIt: "Loch Lomond & Luss",             nameEn: "Loch Lomond & Luss",           lat: 56.0772, lon: -4.6401, visitHrs: 2.0, roadFactor: 1.30, avgKmh: 60 },
  { id: "inv_arg", nameIt: "Inveraray & Loch Fyne",      nameEn: "Inveraray & Loch Fyne",        lat: 56.2307, lon: -5.0725, visitHrs: 2.0, roadFactor: 1.35, avgKmh: 56 },
  { id: "oba", nameIt: "Oban (Porta delle Ebridi)",      nameEn: "Oban (Gateway to the Isles)",  lat: 56.4153, lon: -5.4710, visitHrs: 2.5, roadFactor: 1.36, avgKmh: 54 },
  { id: "gle", nameIt: "Glencoe (Valle delle Highlands)",nameEn: "Glencoe (Highlands Valley)",   lat: 56.6826, lon: -5.1023, visitHrs: 2.5, roadFactor: 1.34, avgKmh: 56 },
  { id: "fwi", nameIt: "Fort William & Glenfinnan",      nameEn: "Fort William & Glenfinnan",    lat: 56.8198, lon: -5.1052, visitHrs: 2.5, roadFactor: 1.34, avgKmh: 54 },
  { id: "mal", nameIt: "Mallaig (Traghetto per Skye)",   nameEn: "Mallaig (Ferry to Skye)",      lat: 57.0056, lon: -5.8292, visitHrs: 1.5, roadFactor: 1.38, avgKmh: 50 },
  { id: "inv", nameIt: "Inverness & Loch Ness",          nameEn: "Inverness & Loch Ness",        lat: 57.4778, lon: -4.2247, visitHrs: 3.0, roadFactor: 1.28, avgKmh: 64 },
  { id: "eil", nameIt: "Castello di Eilean Donan",       nameEn: "Eilean Donan Castle",          lat: 57.2740, lon: -5.5161, visitHrs: 1.5, roadFactor: 1.36, avgKmh: 52 },
  { id: "sky", nameIt: "Isola di Skye (Portree / Quiraing)", nameEn: "Isle of Skye (Portree)",   lat: 57.4125, lon: -6.1960, visitHrs: 4.5, roadFactor: 1.40, avgKmh: 48 },
  { id: "app", nameIt: "Applecross & Bealach na Bà",     nameEn: "Applecross & Bealach na Ba",   lat: 57.4326, lon: -5.8118, visitHrs: 2.0, roadFactor: 1.48, avgKmh: 42 },
  { id: "ull", nameIt: "Ullapool (North Coast 500)",     nameEn: "Ullapool (North Coast 500)",   lat: 57.8954, lon: -5.1613, visitHrs: 2.0, roadFactor: 1.38, avgKmh: 52 },
  { id: "dun", nameIt: "Durness & Smoo Cave (NC500)",    nameEn: "Durness & Smoo Cave (NC500)",  lat: 58.5678, lon: -4.7485, visitHrs: 2.5, roadFactor: 1.44, avgKmh: 46 },
  { id: "jog", nameIt: "John o' Groats & Thurso",        nameEn: "John o' Groats & Thurso",      lat: 58.6373, lon: -3.0689, visitHrs: 2.0, roadFactor: 1.35, avgKmh: 58 },
  { id: "nbe", nameIt: "North Berwick & Castello Tantallon", nameEn: "North Berwick & Tantallon", lat: 56.0581, lon: -2.7176, visitHrs: 2.5, roadFactor: 1.25, avgKmh: 62 },
  { id: "sab", nameIt: "St Abbs & Eyemouth (Borders)",   nameEn: "St Abbs & Eyemouth",           lat: 55.8975, lon: -2.1311, visitHrs: 2.0, roadFactor: 1.28, avgKmh: 62 },
  { id: "mel", nameIt: "Melrose & Abbotsford (Borders)", nameEn: "Melrose & Abbotsford",         lat: 55.5986, lon: -2.7204, visitHrs: 2.5, roadFactor: 1.28, avgKmh: 60 },
  { id: "gla", nameIt: "Glasgow (Musei & Murales)",      nameEn: "Glasgow (Museums & Murals)",   lat: 55.8642, lon: -4.2518, visitHrs: 3.5, roadFactor: 1.20, avgKmh: 74 }
];

const DEFAULT_CHECKLIST = [
  { id: "c1",  catIt: "🛂 Documenti & Pagamenti", catEn: "🛂 Documents & Payments", it: "Passaporto valido (la carta d'identità NON è valida)", en: "Valid Passport (EU ID card is NOT valid)" },
  { id: "c2",  catIt: "🛂 Documenti & Pagamenti", catEn: "🛂 Documents & Payments", it: "Autorizzazione UK ETA approvata prima della partenza", en: "Approved UK ETA before departure" },
  { id: "c3",  catIt: "🛂 Documenti & Pagamenti", catEn: "🛂 Documents & Payments", it: "Biglietto aereo / Carta d'imbarco (check-in effettuato)", en: "Flight ticket / Boarding pass (checked in)" },
  { id: "c4",  catIt: "🛂 Documenti & Pagamenti", catEn: "🛂 Documents & Payments", it: "Carta Contactless e Apple Pay / Google Wallet attivi sul telefono", en: "Contactless Card & Apple Pay / Google Wallet ready" },
  { id: "c5",  catIt: "🛂 Documenti & Pagamenti", catEn: "🛂 Documents & Payments", it: "Patente di guida fisica (se noleggi un'auto)", en: "Physical driving license (if renting a car)" },

  { id: "c6",  catIt: "🪥 Igiene & Farmaci",      catEn: "🪥 Hygiene & Meds",       it: "Spazzolino da denti", en: "Toothbrush" },
  { id: "c7",  catIt: "🪥 Igiene & Farmaci",      catEn: "🪥 Hygiene & Meds",       it: "Spazzola / pettine", en: "Hairbrush / comb" },
  { id: "c8",  catIt: "🪥 Igiene & Farmaci",      catEn: "🪥 Hygiene & Meds",       it: "Farmaci personali (con eventuale ricetta medica)", en: "Personal medications (with prescription if needed)" },

  { id: "c9",  catIt: "🧥 Abbigliamento Base",    catEn: "🧥 Base Clothing",        it: "Giacca guscio antivento e antipioggia con cappuccio", en: "Windproof & waterproof hooded jacket" },
  { id: "c10", catIt: "🧥 Abbigliamento Base",    catEn: "🧥 Base Clothing",        it: "Scarpe impermeabili con suola antiscivolo", en: "Waterproof walking shoes with good grip" },
  { id: "c11", catIt: "🧥 Abbigliamento Base",    catEn: "🧥 Base Clothing",        it: "Abbigliamento a cipolla (pile / felpa + t-shirt)", en: "Layering clothes (fleece/sweater + t-shirts)" },

  { id: "c12", catIt: "☀️ Solo Estate / Primavera", catEn: "☀️ Summer / Spring",    it: "Spray anti-midges (moscerini delle Highlands)", en: "Anti-midge repellent spray (for the Highlands)" },
  { id: "c13", catIt: "☀️ Solo Estate / Primavera", catEn: "☀️ Summer / Spring",    it: "Occhiali da sole e foulard leggero per il vento", en: "Sunglasses & light wind scarf" },

  { id: "c14", catIt: "❄️ Solo Autunno / Inverno", catEn: "❄️ Autumn / Winter",     it: "Cappello caldo, guanti e sciarpa antivento", en: "Warm hat, gloves & windproof scarf" },
  { id: "c15", catIt: "❄️ Solo Autunno / Inverno", catEn: "❄️ Autumn / Winter",     it: "Maglia intima termica e calze pesanti", en: "Thermal base layer & warm socks" },

  { id: "c16", catIt: "🔌 Tech & Accessori",      catEn: "🔌 Tech & Accessories",   it: "Adattatore presa UK (Tipo G)", en: "UK Type-G power adapter" },
  { id: "c17", catIt: "🔌 Tech & Accessori",      catEn: "🔌 Tech & Accessories",   it: "Powerbank + Zainetto giornaliero resistente alla pioggia", en: "Powerbank + water-resistant daypack" }
];

const GUIDES_AND_BOOKS = [
  {
    type: "guide",
    titleIt: "📘 Scozia. Emozioni oltre le mappe",
    titleEn: "📘 Scotland. Emotions Beyond Maps (Italian Edition)",
    descIt: "Guida autentica per anime in viaggio: itinerari on the road, trekking, mezzi pubblici, consigli pratici e diario di bordo (272 pagine).",
    descEn: "Authentic travel guide with on-the-road itineraries, trekking, public transport tips & travel log.",
    btnIt: "🛒 Vedi su Amazon →",
    btnEn: "🛒 View on Amazon →",
    url: "https://link.amazon"
  },
  {
    type: "guide",
    titleIt: "📘 A spasso per la Scozia: Scozia on the road",
    titleEn: "📘 A spasso per la Scozia: Highlands On The Road (Italian)",
    descIt: "Alla scoperta delle Highlands con tempi reali, castelli, leggende, pub tipici e 70+ pagine di diario di viaggio (sostiene lo Scottish Wildlife Trust).",
    descEn: "Discover the Highlands with real driving times, castles, legends, local pubs & integrated travel journal.",
    btnIt: "🛒 Vedi su Amazon →",
    btnEn: "🛒 View on Amazon →",
    url: "https://link.amazon"
  },
  {
    type: "guide",
    titleIt: "📘 A spasso per la Scozia - NC500",
    titleEn: "📘 A spasso per la Scozia - NC500 Road Trip (Italian)",
    descIt: "Itinerario in 5 tappe lungo la North Coast 500 per auto, van e camper: strade single track, aree sosta, consigli pratici e diario di viaggio.",
    descEn: "5-stage North Coast 500 road trip guide for cars, vans & motorhomes with single-track tips & journal.",
    btnIt: "🛒 Vedi su Amazon →",
    btnEn: "🛒 View on Amazon →",
    url: "https://link.amazon"
  },
  {
    type: "novel",
    titleIt: "📖 Romanzo: Cruden Bay — Una storia scritta nel vento",
    titleEn: "📖 Novel: Cruden Bay — A Story Written in the Wind (Italian)",
    descIt: "Un romanzo intimo e delicato di rinascita tra castelli in rovina, il vento del nord e memorie custodite lungo la costa scozzese.",
    descEn: "An intimate story of rebirth set amidst ruined castles and the northern wind on the Scottish coast.",
    btnIt: "📚 Scopri il Romanzo su Amazon →",
    btnEn: "📚 View Novel on Amazon →",
    url: "https://link.amazon"
  },
  {
    type: "novel",
    titleIt: "📖 Romanzo: Haar — Tra leggende e fantasmi",
    titleEn: "📖 Novel: Haar — Legends & Ghosts of Scotland (Italian)",
    descIt: "Il viaggio in Scozia di Ludovico Marini tra Highlands selvagge, la nebbia dell'haar, folklore celtico, misteri e castelli.",
    descEn: "Ludovico Marini's journey through the wild Highlands, haar mist, Celtic folklore and haunted castles.",
    btnIt: "📚 Scopri il Romanzo su Amazon →",
    btnEn: "📚 View Novel on Amazon →",
    url: "https://link.amazon"
  }
];
