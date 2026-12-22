let lang = "it", currentTab = "checklist", currOrder = "GBP_FIRST";
let checkedIds = JSON.parse(localStorage.getItem("scot_chk_v2") || "[]");
let customItems = JSON.parse(localStorage.getItem("scot_custom_v2") || "[]");
let tripDays = JSON.parse(localStorage.getItem("scot_days_v2") || '[["edi","sti","gle"]]');

function toggleLang() {
  lang = lang === "it" ? "en" : "it";
  const labels = {
    checklist: lang === "it" ? "Valigia" : "Packing",
    itinerary: lang === "it" ? "Itinerario" : "Itinerary",
    docs:      lang === "it" ? "ETA & Soldi" : "ETA & Money",
    transport: lang === "it" ? "Muoversi" : "Travel",
    attractions: lang === "it" ? "Attrazioni" : "Attractions",
    tips:      lang === "it" ? "Consigli" : "Tips",
    places:    lang === "it" ? "SOS/Info" : "SOS/Info"
  };
  Object.entries(labels).forEach(([k, v]) => { document.getElementById(`nav-lbl-${k}`).textContent = v; });
  renderTab();
}

function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  renderTab();
}

function toggleCheck(id) {
  checkedIds = checkedIds.includes(id) ? checkedIds.filter(x => x !== id) : [...checkedIds, id];
  localStorage.setItem("scot_chk_v2", JSON.stringify(checkedIds));
  renderTab();
}

function resetChecks() {
  checkedIds = [];
  localStorage.setItem("scot_chk_v2", "[]");
  renderTab();
}

function addCustomCheck() {
  const inp = document.getElementById("new-chk-inp");
  const val = (inp && inp.value || "").trim();
  if (!val) return;
  customItems.push({ id: "u_" + Date.now(), catIt: "✨ Extra Personali", catEn: "✨ Personal Extras", it: val, en: val });
  localStorage.setItem("scot_custom_v2", JSON.stringify(customItems));
  renderTab();
}

function haversineKm(a, b) {
  const R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLon = (b.lon - a.lon) * Math.PI / 180;
  const s = Math.sin(dLat/2)**2 + Math.cos(a.lat*Math.PI/180)*Math.cos(b.lat*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

function saveDays() { localStorage.setItem("scot_days_v2", JSON.stringify(tripDays)); renderTab(); }
function addDay() {
  const lastDay = tripDays[tripDays.length - 1];
  tripDays.push([lastDay && lastDay.length ? lastDay[lastDay.length - 1] : "edi"]);
  saveDays();
}
function removeDay(dIdx) { tripDays.splice(dIdx, 1); saveDays(); }
function addStopToDay(dIdx) {
  const sel = document.getElementById(`sel-day-${dIdx}`);
  if (sel) { tripDays[dIdx].push(sel.value); saveDays(); }
}
let geoCache = JSON.parse(localStorage.getItem("scot_geo_cache") || "{}");
async function addCustomStopToDay(dIdx) {
  const inp = document.getElementById(`custom-stop-${dIdx}`);
  const val = (inp && inp.value || "").trim();
  if (!val) return;
  const low = val.toLowerCase();
  const known = SCOTLAND_PLACES.find(p => p.nameIt.toLowerCase().includes(low) || p.nameEn.toLowerCase().includes(low));
  if (!known && !geoCache[low]) {
    try {
      const res = await fetch(`https://openstreetmap.org{encodeURIComponent(val + ", Scotland, UK")}`);
      const data = await res.json();
      if (data && data[0]) {
        geoCache[low] = { lat: parseFloat(data[0].lat), lon: parseFloat(data[0].lon) };
        localStorage.setItem("scot_geo_cache", JSON.stringify(geoCache));
      }
    } catch (e) {}
  }
  tripDays[dIdx].push("custom:" + val);
  saveDays();
}
function resolvePlace(id) {
  if (typeof id === "string" && id.startsWith("custom:")) {
    const label = id.slice(7);
    const low = label.toLowerCase();
    const matched = SCOTLAND_PLACES.find(p =>
      p.nameIt.toLowerCase().includes(low) || p.nameEn.toLowerCase().includes(low) ||
      low.includes(p.nameIt.split(" (")[0].toLowerCase()) || low.includes(p.nameEn.split(" (")[0].toLowerCase())
    );
    if (matched) return { ...matched, nameIt: "📍 " + label, nameEn: "📍 " + label };
    if (geoCache[low]) return { id, nameIt: "📍 " + label, nameEn: "📍 " + label, lat: geoCache[low].lat, lon: geoCache[low].lon, visitHrs: 1.5, roadFactor: 1.26, avgKmh: 48 };
    return { id, nameIt: "📍 " + label, nameEn: "📍 " + label, lat: null, lon: null, visitHrs: 2.0, roadFactor: 1.32, avgKmh: 55, isCustom: true };
  }
  return SCOTLAND_PLACES.find(x => x.id === id) || SCOTLAND_PLACES[0];
}
function removeStopFromDay(dIdx, sIdx) { tripDays[dIdx].splice(sIdx, 1); saveDays(); }

function swapCurrencyOrder() {
  currOrder = currOrder === "GBP_FIRST" ? "EUR_FIRST" : "GBP_FIRST";
  renderTab();
}
function calcCurrency(src) {
  const gbp = document.getElementById("gbp-inp"), eur = document.getElementById("eur-inp");
  if (!gbp || !eur) return;
  if (src === "gbp") eur.value = gbp.value ? (parseFloat(gbp.value) * 1.18).toFixed(2) : "";
  else gbp.value = eur.value ? (parseFloat(eur.value) / 1.18).toFixed(2) : "";
}

function exportItineraryImage() {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = Math.max(900, 380 + tripDays.length * 190);
  const g = c.getContext("2d");
  g.fillStyle = "#f2f5f4"; g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = "#0f3833"; g.fillRect(0, 0, c.width, 130);
  g.fillStyle = "#fcd34d"; g.font = "bold 36px sans-serif"; g.fillText("🏔️ A SPASSO PER LA SCOZIA", 55, 62);
  g.fillStyle = "#fefae0"; g.font = "24px sans-serif"; g.fillText(lang === "it" ? "Programma & Fattibilità Strade Scozzesi" : "Scotland Itinerary & Road Feasibility", 55, 102);

  let y = 195;
  tripDays.forEach((dayStops, dIdx) => {
    let dayKm = 0, dayHrs = 0;
    for (let i = 0; i < dayStops.length - 1; i++) {
      const a = SCOTLAND_PLACES.find(x => x.id === dayStops[i]) || SCOTLAND_PLACES[0];
      const b = SCOTLAND_PLACES.find(x => x.id === dayStops[i + 1]) || SCOTLAND_PLACES[0];
      const km = Math.round(haversineKm(a, b) * Math.max(a.roadFactor, b.roadFactor));
      dayKm += km; dayHrs += km / Math.min(a.avgKmh, b.avgKmh);
    }
    const dh = Math.floor(dayHrs), dm = Math.round((dayHrs - dh) * 60);
    const badge = dayHrs > 5.5 ? "🔴" : (dayHrs > 3.5 ? "🟡" : "🟢");
    const names = dayStops.map(id => resolvePlace(id)[lang === "it" ? "nameIt" : "nameEn"].split(" (")[0]).join(" → ");
    g.fillStyle = "#faf7f0"; g.fillRect(45, y - 35, 990, 145);
    g.strokeStyle = "#6b21a8"; g.lineWidth = 3; g.strokeRect(45, y - 35, 990, 145);
    g.fillStyle = "#0f3833"; g.font = "bold 28px sans-serif";
    g.fillText(`${badge} ${lang === "it" ? "Giorno" : "Day"} ${dIdx + 1} — ${dh}h ${dm}m ${lang === "it" ? "di guida" : "driving"} (~${dayKm} km)`, 70, y + 10);
    g.fillStyle = "#374151"; g.font = "23px sans-serif";
    g.fillText(names.slice(0, 62), 70, y + 58);
    y += 175;
  });
  const a = document.createElement("a");
  a.download = "Itinerario-Scozia.png";
  a.href = c.toDataURL("image/png");
  a.click();
}

function renderTab() {
  const main = document.getElementById("app-content");
  if (currentTab === "checklist") {
    const all = [...DEFAULT_CHECKLIST, ...customItems];
    const done = all.filter(i => checkedIds.includes(i.id)).length;
    const pct = Math.round((done / Math.max(1, all.length)) * 100);
    let html = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;">
      <h2 style="border:none;margin:0;padding:0;">✅ ${lang === "it" ? "Checklist Valigia" : "Packing Checklist"}</h2>
      ${done > 0 ? `<button onclick="resetChecks()" style="background:#e6dec8;border:none;color:#1c2520;padding:5px 10px;border-radius:8px;font-size:0.75rem;font-weight:700;cursor:pointer;">${lang === "it" ? "Azzera" : "Reset"}</button>` : ""}</div>
      <p style="margin-top:6px;">${lang === "it" ? `Pronti: ${done} su ${all.length} (${pct}%)` : `Ready: ${done} of ${all.length} (${pct}%)`}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;
    [...new Set(all.map(i => lang === "it" ? i.catIt : i.catEn))].forEach(c => {
      html += `<div class="card"><h2>${c}</h2>`;
      all.filter(i => (lang === "it" ? i.catIt : i.catEn) === c).forEach(item => {
        const isDone = checkedIds.includes(item.id);
        html += `<label class="chk-row"><input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleCheck('${item.id}')">
          <span class="${isDone ? "chk-done" : ""}">${lang === "it" ? item.it : item.en}</span></label>`;
      });
      html += `</div>`;
    });
    html += `<div class="card"><input id="new-chk-inp" class="input-box" placeholder="${lang === "it" ? "Aggiungi voce..." : "Add item..."}">
      <button class="btn-primary" onclick="addCustomCheck()">+ ${lang === "it" ? "Aggiungi alla Checklist" : "Add to Checklist"}</button></div>`;
    main.innerHTML = html;
  }
  else if (currentTab === "itinerary") {
    const opts = SCOTLAND_PLACES.map(p => `<option value="${p.id}">${lang === "it" ? p.nameIt : p.nameEn}</option>`).join("");
    let grandKm = 0, grandDriveHrs = 0, summaryLines = "", daysHtml = "";
    tripDays.forEach((dayStops, dIdx) => {
      let dayKm = 0, dayHrs = 0, dayVisit = 0, stopsList = "";
      dayStops.forEach((id, sIdx) => {
        const p = resolvePlace(id);
        dayVisit += p.visitHrs;
        stopsList += `<div class="stop-pill"><div><strong>${sIdx + 1}. ${lang === "it" ? p.nameIt : p.nameEn}</strong><div style="font-size:0.76rem;color:#57534e;">⏱ ~${p.visitHrs}h</div></div>
          <button onclick="removeStopFromDay(${dIdx},${sIdx})" style="background:#dc2626;border:none;color:#fff;padding:4px 9px;border-radius:8px;font-weight:800;cursor:pointer;">✕</button></div>`;
        if (sIdx < dayStops.length - 1) {
          const nextP = resolvePlace(dayStops[sIdx + 1]);
          if (p.lat && nextP.lat) {
            const km = Math.round(haversineKm(p, nextP) * Math.max(p.roadFactor, nextP.roadFactor));
            const hrs = km / Math.min(p.avgKmh, nextP.avgKmh);
            dayKm += km; dayHrs += hrs;
            const hI = Math.floor(hrs), mI = Math.round((hrs - hI) * 60);
            stopsList += `<div class="leg-info">🚗 ~${km} km • <strong>${hI}h ${mI}m</strong></div>`;
          } else {
            const estKm = 75, estHrs = 1.25;
            dayKm += estKm; dayHrs += estHrs;
            stopsList += `<div class="leg-info">🚗 ~${estKm} km • <strong>1h 15m</strong> (${lang === "it" ? "stima strada locale" : "local road est."})</div>`;
          }
        }
      });
      grandKm += dayKm; grandDriveHrs += dayHrs;
      const dh = Math.floor(dayHrs), dm = Math.round((dayHrs - dh) * 60);
      const effectiveVisit = dayStops.length > 1 ? Math.max(0, dayVisit - (resolvePlace(dayStops[0]).visitHrs * 0.75)) : dayVisit;
      const totalDayLoad = dayHrs + effectiveVisit;
      let badge = "🟢", vCls = "verdict-ok", vTxt = lang === "it" ? "Giornata ben bilanciata e fattibile" : "Well-balanced & feasible day";
      if (dayHrs > 5.0 || totalDayLoad > 10.5) {
        badge = "🔴"; vCls = "verdict-bad";
        vTxt = lang === "it" ? `Troppo carico in un solo giorno (${totalDayLoad.toFixed(1)}h totali tra guida e visite)! Riduci le tappe o dividi su 2 giorni.` : `Too packed for one day (${totalDayLoad.toFixed(1)}h total)! Split across 2 days.`;
      } else if (dayHrs > 3.2 || totalDayLoad > 8.0) {
        badge = "🟡"; vCls = "verdict-warn";
        vTxt = lang === "it" ? `Giornata intensa (${totalDayLoad.toFixed(1)}h tra auto e visite): parti presto al mattino.` : `Full day (${totalDayLoad.toFixed(1)}h total): start early.`;
      }
      const namesRow = dayStops.map(id => resolvePlace(id)[lang === "it" ? "nameIt" : "nameEn"].split(" (")[0]).join(" → ");
      summaryLines += `<div style="margin-bottom:6px;">${badge} <strong>${lang === "it" ? "Giorno" : "Day"} ${dIdx + 1}:</strong> ${namesRow || "-"} <span style="color:#a7f3d0;font-weight:700;">(${dh}h ${dm}m • ${dayKm} km)</span></div>`;
      const verdictBox = dayStops.length >= 2
        ? `<div class="${vCls}" style="margin-top:10px;">${badge} <strong>${dh}h ${dm}m</strong> ${lang === "it" ? "guida" : "drive"} (~${dayKm} km) + <strong>${effectiveVisit.toFixed(1)}h</strong> ${lang === "it" ? "visite" : "visits"} — ${vTxt}</div>`
        : `<div class="leg-info" style="margin-top:8px;">📍 ${lang === "it" ? "Partenza impostata: aggiungi almeno un'altra tappa qui sopra per calcolare ore e fattibilità." : "Start set: add another stop above to calculate driving time & feasibility."}</div>`;
      daysHtml += `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h2 style="border:none;margin:0;padding:0;">📅 ${lang === "it" ? "Giorno" : "Day"} ${dIdx + 1}</h2>
        ${tripDays.length > 1 ? `<button onclick="removeDay(${dIdx})" style="background:#e6dec8;border:none;color:#374151;padding:4px 8px;border-radius:6px;font-size:0.75rem;cursor:pointer;">✕</button>` : ""}</div>
        ${stopsList}<select id="sel-day-${dIdx}" class="select-box">${opts}</select>
        <button class="btn-outline" onclick="addStopToDay(${dIdx})">+ ${lang === "it" ? "Aggiungi Tappa" : "Add Stop"}</button><div style="display:flex;gap:6px;margin-top:8px;">
  <input id="custom-stop-${dIdx}" class="input-box" style="margin:0;" placeholder="${lang === "it" ? "Oppure scrivi tappa libera..." : "Or type custom stop..."}">
  <button onclick="addCustomStopToDay(${dIdx})" style="background:#4e2a84;color:#fff;border:none;border-radius:12px;padding:0 14px;font-weight:800;cursor:pointer;white-space:nowrap;">+ ${lang === "it" ? "Aggiungi" : "Add"}</button>
</div>${verdictBox}</div>`;
    });
    const gh = Math.floor(grandDriveHrs), gm = Math.round((grandDriveHrs - gh) * 60);
    main.innerHTML = `<div class="card"><h2>🗺️ ${lang === "it" ? "Pianifica il Tuo Viaggio" : "Plan Your Trip"}</h2>
      <p>${lang === "it" ? "Aggiungi giorni e tappe: vedi subito ore reali sulle strade scozzesi e scarica il programma." : "Add days & stops to check real Scottish road times and export."}</p>
      <button class="btn-primary" onclick="addDay()">+ ${lang === "it" ? "Aggiungi Giorno" : "Add Day"} ${tripDays.length + 1}</button></div>
      ${daysHtml}<div class="card"><h2>📋 ${lang === "it" ? "Riepilogo Completo" : "Full Trip Summary"}</h2>
      <div style="font-size:0.86rem;line-height:1.5;margin-bottom:10px;">${summaryLines}</div>
      <div class="verdict-ok">🚗 <strong>${lang === "it" ? "Totale guida:" : "Total driving:"}</strong> ${gh}h ${gm}m (~${grandKm} km)</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <button class="btn-primary" onclick="exportItineraryImage()">📸 ${lang === "it" ? "Salva Immagine" : "Save Image"}</button>
        <button class="btn-outline" onclick="window.print()">📄 ${lang === "it" ? "Salva PDF" : "Save PDF"}</button>
      </div></div>`;
  }
  else if (currentTab === "docs") {
    const etaUrl = "https://" + "www.gov.uk/eta/apply";
    main.innerHTML = `<div class="card"><h2>🛂 UK ETA (Electronic Travel Authorisation)</h2>
      <p>${lang === "it" ? "Obbligatorio prima della partenza (£20, dura 2 anni). Richiedilo sul sito ufficiale GOV.UK:" : "Mandatory before departure (£20, valid 2 years). Apply on GOV.UK:"}</p>
      <a href="${etaUrl}" target="_blank" class="btn-primary">🔗 ${lang === "it" ? "Richiedi UK ETA su GOV.UK →" : "Apply for UK ETA →"}</a></div>
      <div class="card"><h2>💳 Carte Consigliate & SIM / eSIM</h2>
      <p>${lang === "it" ? "• <strong>Carte senza commissioni:</strong> <strong>Revolut</strong> e <strong>Wise</strong> (oltre a carte contactless e Apple Pay / Google Wallet).<br>• <strong>SIM / eSIM:</strong> <strong>Airalo</strong>, <strong>Holafly</strong>, <strong>giffgaff</strong> e <strong>Saily</strong> (per telefoni compatibili con eSIM)." : "• <strong>Cards:</strong> <strong>Revolut</strong> & <strong>Wise</strong>.<br>• <strong>SIM / eSIM:</strong> <strong>Airalo</strong>, <strong>Holafly</strong>, <strong>giffgaff</strong> & <strong>Saily</strong>."}</p></div>`;
  } else if (currentTab === "transport") {
    const busApp = "https://" + "https://lothianbuses.com";
    const busSite = "https://" + "https://lothianbuses.com";
    const scotrailUrl = "https://" + "www.scotrail.co.uk";
    const citylinkUrl = "https://" + "www.citylink.co.uk";
    main.innerHTML = `<div class="card"><h2>🚌 Edimburgo: Lothian Buses & Tram</h2>
      <p>${lang === "it" ? "• <strong>Pagamento diretto sul bus:</strong> Appoggia carta contactless / Apple Pay / Google Wallet salendo: valido per <strong>biglietto singolo</strong>, <strong>giornaliero automatico (Daily Cap)</strong> e <strong>biglietto famiglia</strong>.<br>• Scarica l'app ufficiale per orari e fermate in tempo reale:" : "• <strong>Pay on the bus:</strong> Tap contactless card / Apple Pay / Google Wallet for single, daily cap, or family tickets."}</p>
      <a href="${busApp}" target="_blank" class="btn-primary">📲 ${lang === "it" ? "Scarica App Lothian Buses (Orari & Fermate) →" : "Download Lothian Buses App →"}</a>
      <a href="${busSite}" target="_blank" class="btn-outline">🎟️ ${lang === "it" ? "Tariffe, Airlink Aeroporto & Biglietti →" : "Fares, Airlink & Tickets →"}</a></div>
      <div class="card thistle"><h2>🚗 Noleggio Auto in Scozia (Sconto 10%)</h2>
      <p>${lang === "it"
        ? "Con <strong>Celtic Legend</strong> (agenzia scozzese storica a conduzione familiare, zero costi nascosti) hai il <strong>10% di sconto</strong> inserendo nella richiesta del preventivo il codice:<br><strong style=\"color:#c4b5fd;font-size:0.98rem;\">Nel cuore della Scozia</strong>"
        : "With <strong>Celtic Legend</strong> (trusted family-run Scottish car hire), get <strong>10% off</strong> by entering this code in your quote request:<br><strong style=\"color:#c4b5fd;font-size:0.98rem;\">Nel cuore della Scozia</strong>"}</p>
      <button class="btn-outline" onclick="navigator.clipboard.writeText('Nel cuore della Scozia'); this.textContent='✅ Codice Copiato!'">📋 ${lang === "it" ? "Copia Codice: Nel cuore della Scozia" : "Copy Code: Nel cuore della Scozia"}</button>
      <a href="https://www.celticlegend.co.uk/" target="_blank" class="btn-primary">🚗 ${lang === "it" ? "Richiedi Preventivo su Celtic Legend →" : "Get a Quote on Celtic Legend →"}</a></div>
      
      <div class="card thistle"><h2>🚆 Treni & Pullman in tutta la Scozia</h2>
      <p>${lang === "it" ? "Per spostarti tra Edimburgo, Glasgow, Stirling, Inverness e le Highlands senza noleggiare l'auto:" : "Travel across Scotland by train or coach without renting a car:"}</p>
      <a href="${scotrailUrl}" target="_blank" class="btn-outline">🚆 ScotRail (Treni Scozia) →</a>
      <a href="${citylinkUrl}" target="_blank" class="btn-outline">🚌 Scottish Citylink (Pullman Highlands) →</a>
      <a href="https://ember.to" target="_blank" class="btn-outline">⚡ Ember (Pullman Elettrici Scozia) →</a>
      <a href="https://megabus.com" target="_blank" class="btn-outline">🚌 Megabus UK (Pullman Low-Cost) →</a></div>
`;
  } else if (currentTab === "attractions") {
    main.innerHTML = `<div class="card"><h2>🏰 ${lang === "it" ? "Prenotazione Attrazioni & Castelli" : "Book Scottish Attractions & Castles"}</h2>
      <p>${lang === "it" ? "In Scozia molte attrazioni (come il Castello di Edimburgo, il Palazzo di Holyroodhouse, il treno a vapore Jacobite e le distillerie) vanno prenotate in anticipo per trovare posto e risparmiare." : "Book top Scottish castles, tours and distilleries in advance to secure entry."}</p></div>
      <div class="card thistle"><h2>🎟️ ${lang === "it" ? "Link Ufficiali & Tour Consigliati" : "Official Tickets & Recommended Tours"}</h2>
      <p>${lang === "it" ? "Sezione pronta per inserire tutti i tuoi link diretti per prenotare castelli, tour nelle Highlands ed esperienze a Edimburgo!" : "Ready for your direct booking links for castles & Highlands tours!"}</p></div>`;
  } else if (currentTab === "tips") {
    const guidesHtml = GUIDES_AND_BOOKS.filter(b => b.type === "guide").map(b => `
      <div class="card">
        <h2>${lang === "it" ? b.titleIt : b.titleEn}</h2>
        <p>${lang === "it" ? b.descIt : b.descEn}</p>
        <a href="${b.url}" target="_blank" class="btn-primary">${lang === "it" ? b.btnIt : b.btnEn}</a>
      </div>`).join("");

    const novelsHtml = GUIDES_AND_BOOKS.filter(b => b.type === "novel").map(b => `
      <div class="card thistle">
        <h2>${lang === "it" ? b.titleIt : b.titleEn}</h2>
        <p>${lang === "it" ? b.descIt : b.descEn}</p>
        <a href="${b.url}" target="_blank" class="btn-outline">${lang === "it" ? b.btnIt : b.btnEn}</a>
      </div>`).join("");

    main.innerHTML = `
      <div class="card thistle">
        <h2>💡 ${lang === "it" ? "Consigli Pratici per la Scozia" : "Practical Tips for Scotland"}</h2>
        <p>${lang === "it" ? "Trucchi da local, adattatori, orari, pagamenti e segreti per vivere la Scozia senza imprevisti." : "Local tricks, adapters, opening hours & insider advice."}</p>
        <button class="btn-primary" onclick="switchTab('insider_tips')">💡 ${lang === "it" ? "Apri Pagina Consigli Utili (Tips) →" : "Open Practical Tips Page →"}</button>
      </div>
      <div class="card"><h2>🧭 ${lang === "it" ? "Le Guide Ufficiali — Nadia Iemmola" : "Official Travel Guides — Nadia Iemmola"}</h2>
        <p>${lang === "it" ? "Tutta la Scozia raccontata da chi ci vive: itinerari reali, segreti locali e pagine di diario per il tuo viaggio." : "Scotland told by a local resident in Edinburgh: real itineraries & insider tips."}</p></div>
      ${guidesHtml}
      <div class="card thistle"><h2>✨ ${lang === "it" ? "Romanzi Ambientati in Scozia" : "Novels Set in Scotland"}</h2>
        <p>${lang === "it" ? "Lasciati trasportare dalle atmosfere delle Highlands, dei castelli sul mare e delle leggende scozzesi." : "Immerse yourself in the Highlands atmosphere and Scottish legends."}</p></div>
      ${novelsHtml}`;

  } else if (currentTab === "insider_tips") {
    main.innerHTML = `
      <div class="card thistle">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <h2 style="border:none;margin:0;padding:0;">💡 ${lang === "it" ? "Consigli Utili (Tips)" : "Practical Insider Tips"}</h2>
          <button onclick="switchTab('tips')" style="background:#133b34;border:1px solid #9d71d4;color:#f0f5f3;padding:5px 10px;border-radius:8px;font-size:0.75rem;font-weight:700;cursor:pointer;">← ${lang === "it" ? "Libri" : "Books"}</button>
        </div>
        <p>${lang === "it" ? "Tutti i consigli pratici raccolti da chi vive a Edimburgo e viaggia on the road in Scozia." : "All practical tips from living in Edinburgh & travelling across Scotland."}</p>
      </div>
      <div class="card">
        <h2>🔌 ${lang === "it" ? "Adattatori Presa UK (Tipo G)" : "UK Power Adapters (Type G)"}</h2>
        <p>${lang === "it" ? "Non serve spendere tanto prima di partire: in Scozia li trovi facilmente a pochissime sterline da <strong>Home Bargains</strong>, <strong>Poundland</strong> o nei grandi supermercati." : "No need to buy expensive adapters before flying: find them for a few pounds at Home Bargains or supermarkets."}</p>
      </div>
      <div class="card">
        <h2>🚰 ${lang === "it" ? "Acqua del Rubinetto (Tap Water)" : "Scottish Tap Water"}</h2>
        <p>${lang === "it" ? "L'acqua del rubinetto in Scozia è tra le più pure e buone d'Europa: porta una borraccia riutilizzabile e chiedi tranquillamente <em>Tap Water</em> gratuita al ristorante o al pub!" : "Scottish tap water is delicious and completely safe—bring a refillable bottle and ask for free tap water in pubs!"}</p>
      </div>
      <div class="card">
        <h2>🍽️ ${lang === "it" ? "Orari Cene & Prenotazioni" : "Dinner Times & Bookings"}</h2>
        <p>${lang === "it" ? "Fuori dalle grandi città (e spesso anche nei pub di Edimburgo) le cucine chiudono presto, tra le <strong>20:30 e le 21:00</strong>. Nei weekend e in alta stagione conviene prenotare sempre." : "Pub kitchens often close early between 8:30 and 9:00 PM—book ahead on weekends!"}</p>
      </div>`;
  } else if (currentTab === "places") {
    const gbpB = `<div><span class="curr-lbl">🇬🇧 ${lang === "it" ? "Sterline Britanniche (GBP £)" : "British Pounds (GBP £)"}</span><input type="number" id="gbp-inp" class="input-box" placeholder="0.00" oninput="calcCurrency('gbp')"></div>`;
    const eurB = `<div><span class="curr-lbl">🇪🇺 ${lang === "it" ? "Euro (EUR €)" : "Euros (EUR €)"}</span><input type="number" id="eur-inp" class="input-box" placeholder="0.00" oninput="calcCurrency('eur')"></div>`;
    const swp = `<div style="text-align:center;margin:2px 0 8px;"><button onclick="swapCurrencyOrder()" style="background:#1b4332;color:#fefae0;border:none;padding:6px 16px;border-radius:99px;font-weight:800;font-size:0.85rem;cursor:pointer;">⇅ ${lang === "it" ? "Inverti Valute" : "Swap Currencies"}</button></div>`;
    const conv = currOrder === "GBP_FIRST" ? (gbpB + swp + eurB) : (eurB + swp + gbpB);
    main.innerHTML = `<div class="card"><h2>💱 ${lang === "it" ? "Convertitore Valuta £ ⇄ €" : "Currency Converter £ ⇄ €"}</h2>
      <p>${lang === "it" ? "100% offline (cambio indicativo 1 £ ≈ 1.18 €):" : "100% offline (£1 ≈ €1.18):"}</p>${conv}</div>
      <div class="card"><h2>🆘 ${lang === "it" ? "Emergenze UK & Consolato Edimburgo" : "UK Emergencies & Consulate"}</h2>
      <p>• <strong>999:</strong> ${lang === "it" ? "Emergenze gravi (Polizia, Ambulanza, Pompieri)" : "Emergency Services"}<br>• <strong>111:</strong> ${lang === "it" ? "Guardia Medica / NHS" : "NHS Medical Advice"}<br>• <strong>101:</strong> ${lang === "it" ? "Polizia non urgente" : "Non-emergency Police"}<br>• <strong>Consolato d'Italia:</strong> 20-22 E London St, Edinburgh EH7 4BQ — Tel: 0131 226 3631</p></div>`;
  }
}
renderTab();
