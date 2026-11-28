// FROM MINI DOC PAGE 5 — MASTER MAP, VERBATIM
const movements = [
  ["I","THE BODY SPEAKS","body, regulation, mental health, grounding, movement."],
  ["II","THE LOOP","stress, interpretation, feedback, habits, fear and recovery."],
  ["III","THE SIGNAL","signal, noise, sensation, meaning, information."],
  ["IV","THE SUBCONSCIOUS","dreams, waking states, memory, imagery and the hidden layer."],
  ["V","THE LIVING EARTH","birds, animals, land, water, plants, weather and ecological observation."],
  ["VI","THE NETWORK","collective consciousness, family, community, internet and shared memory."],
  ["VII","THE HUMAN CHAIN","history, population, generations, identity and continuity."],
  ["VIII","EVOLUTION","adaptation, survival, suffering, love, birth, death and transformation."],
  ["IX","REVERSE ENGINEERING","Pico, hardware, firmware, sensors, code, interfaces and control."],
  ["X","THE AI MIRROR","AI, machine intelligence, memory, agency and the future."],
  ["XI","THE SPIRITUAL SYSTEM","God, scripture, prayer, spirit, soul, faith and meaning."],
  ["XII","THE INTUITIVE SYSTEM","intuition, pattern recognition, trust, choice and ambiguity."],
  ["XIII","EARTH / SPACE","Earth, planets, space, radiation, signals, shielding and scale."],
  ["XIV","THE SOURCE","source, purpose, responsibility, future intelligence and return."]
];
const grid = document.getElementById("movementGrid");
if (grid) {
  grid.innerHTML = movements.map((m)=>`<a class="movement-card" href="#archive"><span class="num">${m[0]} / 14</span><span class="arrow">↗</span><h3>${m[1]}</h3><p>${m[2]}</p></a>`).join("");
}

// FROM MINI DOC PAGE 1 — 11 THEMES, VERBATIM ORDER
// Descriptions are ONLY the Movement lines from Page 5 that match each theme.
const pillars = [
  { id:"mind", title:"Mind", tag:"Page 1 Theme 01", desc:"Dreams, waking states, memory, imagery and the hidden layer. Signal, noise, sensation, meaning, information.", color:"#8b5cf6", movements:"IV • III" },
  { id:"mental-health", title:"Mental Health", tag:"Page 1 Theme 02", desc:"Body, regulation, mental health, grounding, movement. Stress, interpretation, feedback, habits, fear and recovery.", color:"#22c55e", movements:"I • II" },
  { id:"collective", title:"Collective Consciousness", tag:"Page 1 Theme 03", desc:"Collective consciousness, family, community, internet and shared memory. No mind exists in complete isolation.", color:"#06b6d4", movements:"VI" },
  { id:"evolution", title:"Evolution", tag:"Page 1 Theme 04", desc:"Adaptation, survival, suffering, love, birth, death and transformation.", color:"#f59e0b", movements:"VIII" },
  { id:"reverse", title:"Reverse Engineering", tag:"Page 1 Theme 05", desc:"Pico, hardware, firmware, sensors, code, interfaces and control.", color:"#ef4444", movements:"IX" },
  { id:"ai", title:"AI", tag:"Page 1 Theme 06", desc:"AI, machine intelligence, memory, agency and the future. A living journal alongside AI.", color:"#a3e635", movements:"X" },
  { id:"cosmos", title:"Cosmos", tag:"Page 1 Theme 07", desc:"Earth, planets, space, radiation, signals, shielding and scale.", color:"#3b82f6", movements:"XIII" },
  { id:"history", title:"History", tag:"Page 1 Theme 08", desc:"History, population, generations, identity and continuity.", color:"#eab308", movements:"VII" },
  { id:"population", title:"Population", tag:"Page 1 Theme 09", desc:"History, population, generations, identity and continuity.", color:"#f97316", movements:"VII" },
  { id:"community", title:"Community", tag:"Page 1 Theme 10", desc:"Collective consciousness, family, community, internet and shared memory.", color:"#ec4899", movements:"VI" },
  { id:"spirituality", title:"Spirituality", tag:"Page 1 Theme 11", desc:"God, scripture, prayer, spirit, soul, faith and meaning. Intuition, pattern recognition, trust, choice and ambiguity.", color:"#facc15", movements:"XI • XII" },
];
const pillarGrid = document.getElementById("pillarGrid");
if (pillarGrid) {
  pillarGrid.innerHTML = pillars.map((p,i)=>`<a class="pillar-card" href="pillars/${p.id}.html" style="--pillar:${p.color}"><span class="pillar-num">0${i+1} / 11</span><span class="pillar-tag">${p.tag}</span><h3>${p.title}</h3><p>${p.desc}</p><span class="pillar-meta">MOVEMENTS ${p.movements} →</span></a>`).join("");
}

// MENU — YOUR ORIGINAL LOGIC, MADE SAFE
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
if (toggle && nav) {
  toggle.addEventListener("click",()=>{
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded","false");
    toggle.textContent="☰";
  }));
}

// PILLAR PAGE HELPER — USES SAME PILLARS ARRAY ABOVE
const hero = document.getElementById("pillarHero");
if (hero && window.PILLAR_ID) {
  const p = pillars.find(x => x.id === window.PILLAR_ID);
  if (p) {
    hero.innerHTML = `<span class="pillar-tag" style="color:${p.color}">${p.tag}</span><h1>${p.title}</h1><p>${p.desc}</p><span class="pillar-meta">FROM MOVEMENTS ${p.movements}</span>`;
    hero.style.setProperty("--pillar", p.color);
  }
}
