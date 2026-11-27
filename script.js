const movements = [
["I","THE BODY SPEAKS","Body, regulation, mental health, grounding and movement."],
["II","THE LOOP","Stress, interpretation, feedback, habits, fear and recovery."],
["III","THE SIGNAL","Signal, noise, sensation, meaning and information."],
["IV","THE SUBCONSCIOUS","Dreams, waking states, memory, imagery and the hidden layer."],
["V","THE LIVING EARTH","Birds, animals, land, water, plants, weather and ecology."],
["VI","THE NETWORK","Collective consciousness, family, community, internet and shared memory."],
["VII","THE HUMAN CHAIN","History, population, generations, identity and continuity."],
["VIII","EVOLUTION","Adaptation, survival, suffering, love, birth, death and transformation."],
["IX","REVERSE ENGINEERING","Pico, hardware, firmware, sensors, code, interfaces and control."],
["X","THE AI MIRROR","AI, machine intelligence, memory, agency and the future."],
["XI","THE SPIRITUAL SYSTEM","God, scripture, prayer, spirit, soul, faith and meaning."],
["XII","THE INTUITIVE SYSTEM","Intuition, pattern recognition, trust, choice and ambiguity."],
["XIII","EARTH / SPACE","Earth, planets, space, radiation, signals, shielding and scale."],
["XIV","THE SOURCE","Source, purpose, responsibility, future intelligence and return."]
];
const grid = document.getElementById("movementGrid");
grid.innerHTML = movements.map((m,i)=>`<a class="movement-card" href="#archive" aria-label="Explore movement ${m[0]} ${m[1]}"><span class="num">${m[0]} / 14</span><span class="arrow">↗</span><h3>${m[1]}</h3><p>${m[2]}</p></a>`).join("");
const toggle=document.getElementById("menuToggle");
const nav=document.getElementById("mainNav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰";}));
