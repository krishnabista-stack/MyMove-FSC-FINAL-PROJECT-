// MyMove30: small browser-only demo using HTML, CSS, and JavaScript.
const PROFILE_KEY = "mymove30-profile";
const PLAN_KEY = "mymove30-active-plan";
const COMPLETED_KEY = "mymove30-completed-days";

const plans = {
  abs: { name: "30-Day Abs & Core", focus: "Core strength", level: "Beginner", duration: 30, equipment: "No equipment", description: "Workout A, B, and C sessions with weekly progress and planned rest days." },
  full: { name: "30-Day Full Body Basics", focus: "Full body", level: "Beginner", duration: 30, equipment: "Chair optional", description: "Simple whole-body movements to build a steady routine." },
  arms: { name: "30-Day Arms & Shoulders", focus: "Arms", level: "Beginner", duration: 30, equipment: "Stable chair", description: "Gentle upper-body practice with bodyweight options." },
  legs: { name: "30-Day Legs & Glutes", focus: "Legs", level: "Beginner", duration: 30, equipment: "Stable stair or chair", description: "Build lower-body strength with beginner-friendly steps." },

};

const programs = {"abs":{"names":["Core basics","Core control","Core stability"],"moves":[["Crunches","Bicycle crunches","Leg raises","Plank"],["V-ups","Mountain climbers","Russian twists","Side plank (each side)"],["Reverse crunches","Flutter kicks","Plank shoulder taps","Heel touches","Hollow hold"]],"weeks":[[3,15,40],[4,20,45],[4,25,60],[5,30,75]],"calendar":"A B C A B C R A B C B C A R B C A B C A R A B C A B C R AB M","tips":"Rest 20–30 seconds between exercises and 60 seconds between rounds. Count each side for climbers, flutter kicks and taps, or do 30–45 seconds.","max":5},"legs":{"names":["Quads + Glutes","Glutes + Hamstrings","Power + Burn"],"moves":[["Squats","Reverse lunges","Glute bridges","Wall sit"],["Single-leg glute bridges (each leg)","Sumo squats","Donkey kicks (each leg)","Fire hydrants (each leg)"],["Jump squats","Bulgarian split squats (each leg)","Curtsy lunges (each leg)","Step-ups (each leg, stable stair)","Calf raises"]],"weeks":[[3,15,40],[4,20,45],[4,25,60],[5,30,75]],"calendar":"A B C R A B R C A R B C A R B C A B R C R A B C A B R C AB M","tips":"Full reps on each leg for single-leg exercises. Swap jumps for regular squats if needed. Stretch quads, hamstrings and glutes afterward.","max":5},"full":{"names":["Upper Body + Core","Lower Body","Full Body Burn"],"moves":[["Push-ups (knees if needed)","Tricep dips (stable chair)","Pike push-ups","Plank","Bicycle crunches"],["Squats","Reverse lunges","Glute bridges","Calf raises","Wall sit"],["Burpees","Mountain climbers","Jump squats","Plank shoulder taps","Superman hold"]],"weeks":[[3,"10-12",30],[3,15,40],[4,"15-20",50],["4-5","20-25",60]],"calendar":"A B C R A B R C A R B C R A B C R A B C R A B C R A B C R M","tips":"Warm up for 3–5 minutes and stretch afterward. Count each side for lunges, taps and climbers. Slow down burpees or swap jumps for squats.","max":3},"arms":{"names":["Push: Chest, Shoulders, Triceps","Shoulders + Arm Endurance","Burn Out"],"moves":[["Push-ups (knees if needed)","Pike push-ups","Diamond push-ups","Tricep dips (stable chair)"],["Arm circles (forward and backward)","Plank to downward dog","Plank shoulder taps","Wall handstand hold or pike hold","Shadow boxing"],["Decline push-ups (feet on stable chair)","Close-grip push-ups","Bear crawl","Reverse snow angels","Plank up-downs"]],"weeks":[[3,"8-10",30],[3,12,40],[4,15,50],["4-5","18-20",60]],"calendar":"A B R C A B R C A R B C R A B R C A B C R A B R C A B R C M","tips":"Warm up with arm circles and shoulder rolls for 3–5 minutes. Count each side for taps and up-downs. Use knee push-ups or a controlled lowering phase; stop if shoulder pain occurs.","max":3}};
const getJSON = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const saveJSON = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const profile = () => getJSON(PROFILE_KEY, null);
const currentPlanId = () => localStorage.getItem(PLAN_KEY);
const completedDays = () => getJSON(COMPLETED_KEY, []);
const safeText = value => String(value || "").replace(/[&<>\"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));

function initLogin() {
  if (profile()) { window.location.replace("dashboard.html"); return; }
  const form = document.querySelector("#login-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    if (!fullName) { document.querySelector("#login-message").textContent = "Please enter your full name."; return; }
    saveJSON(PROFILE_KEY, { fullName, email: String(data.get("email") || "").trim(), phone: String(data.get("phone") || "").trim() });
    window.location.href = "dashboard.html";
  });
}

function initShared() {
  const user = profile();
  if (!user) { window.location.replace("index.html"); return false; }
  document.querySelectorAll("#header-name").forEach(el => el.textContent = user.fullName.split(" ")[0]);
  document.querySelectorAll("#avatar-initial").forEach(el => el.textContent = user.fullName.trim().charAt(0).toUpperCase());
  document.querySelectorAll("#welcome-name").forEach(el => el.textContent = user.fullName.split(" ")[0]);
  document.querySelectorAll("[data-signout]").forEach(button => button.addEventListener("click", () => {
    localStorage.removeItem(PROFILE_KEY); window.location.href = "index.html";
  }));
  const menu = document.querySelector(".mobile-menu");
  menu?.addEventListener("click", () => {
    const nav = document.querySelector(".main-nav");
    const open = nav.classList.toggle("nav-open"); menu.setAttribute("aria-expanded", String(open));
  });
  const date = document.querySelector("#today-date");
  if (date) date.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "short", day: "numeric" }).format(new Date());
  return true;
}

function renderPlanSummary(target, planId) {
  const plan = plans[planId];
  const done = completedDays();
  const percent = Math.round(done.length / 30 * 100);
  target.innerHTML = `<div class="active-plan-row"><div class="plan-mark">${planId === "abs" ? "CORE" : "MOVE"}</div><div class="active-plan-copy"><span class="tag">${safeText(plan.focus)}</span><h3>${safeText(plan.name)}</h3><p>${done.length} of 30 days completed</p><div class="progress-track"><span style="width:${percent}%"></span></div></div><a class="secondary-button" href="progress.html">Open plan</a></div>`;
}

function initDashboard() {
  const planId = currentPlanId(), container = document.querySelector("#dashboard-plan");
  if (planId && plans[planId]) {
    document.querySelector("#dashboard-plan-title").textContent = "Keep your routine going";
    renderPlanSummary(container, planId);
  }
}

function initPlans() {
  const grid = document.querySelector("#plan-grid");
  const search = document.querySelector("#plan-search");
  const filter = document.querySelector("#focus-filter");
  const selected = new URLSearchParams(location.search).get("plan");
  const list = Object.entries(plans);
  function render() {
    const query = search.value.trim().toLowerCase(), focus = filter.value;
    const matches = list.filter(([, p]) => (!focus || p.focus === focus) && `${p.name} ${p.focus} ${p.description}`.toLowerCase().includes(query));
    grid.innerHTML = matches.length ? matches.map(([id, p]) => `<article class="plan-card ${id === "abs" ? "featured-plan" : ""}"><div class="plan-card-top"><span class="plan-mark">${id === "abs" ? "CORE" : "MOVE"}</span><span class="tag">${p.level}</span></div><p class="section-label">${p.focus}</p><h2>${p.name}</h2><p class="plan-description">${p.description}</p><div class="plan-meta"><span>30 days</span><span>${p.equipment}</span></div><button class="primary-button full-width" data-start-plan="${id}">${currentPlanId() === id ? "Continue this plan" : "Start this plan"}</button></article>`).join("") : `<div class="empty-state"><strong>No plans found</strong><p>Try another search or choose a different focus.</p></div>`;
    grid.querySelectorAll("[data-start-plan]").forEach(button => button.addEventListener("click", () => {
      if (currentPlanId() !== button.dataset.startPlan) saveJSON(COMPLETED_KEY, []);
      localStorage.setItem(PLAN_KEY, button.dataset.startPlan); location.href = "progress.html";
    }));
  }
  if (selected && plans[selected]) filter.value = plans[selected].focus;
  search.addEventListener("input", render); filter.addEventListener("change", render); render();
}

function initProgress() {
  const id = currentPlanId(), plan = plans[id], program = programs[id];
  if (!plan || !program) { document.querySelector("#no-plan").hidden = false; return; }
  document.querySelector("#progress-content").hidden = false;
  document.querySelector("#progress-title").textContent = plan.name;
  const calendar = program.calendar.split(" ");
  const panel = document.querySelector("#program-content");
  let selected = calendar.findIndex((_,i)=>!completedDays().includes(i+1))+1 || 30;
  function draw() {
    const done = completedDays(), progress = Math.round(done.length/30*100);
    document.querySelector("#completed-count").textContent = done.length+" / 30 days";
    document.querySelector("#progress-percent").textContent = progress+"%";
    document.querySelector("#progress-bar").style.width = progress+"%";
    const slot = calendar[selected-1], week = Math.min(3,Math.floor((selected-1)/7)), target = program.weeks[week];
    const codes = slot==="M" ? ["A","B","C"] : slot==="R" ? [] : slot.split("");
    const title = slot==="R" ? "Rest day" : slot==="M" ? "Optional Max Test" : "Workout "+codes.join(" + ");
    panel.innerHTML = '<h2>30-day calendar</h2><p>Select a day to see its workout.</p><div class="calendar-grid">'+calendar.map((s,i)=>'<button class="calendar-day '+(done.includes(i+1)?'finished ':'')+(selected===i+1?'selected':'')+'" data-select="'+(i+1)+'" aria-pressed="'+(selected===i+1)+'"><strong>'+ (i+1)+'</strong><span>'+ (s==="R"?"Rest":s==="M"?"Max":s==="AB"?"A+B":s)+'</span></button>').join("")+'</div><article class="session-card selected-session"><span class="tag">DAY '+selected+' · WEEK '+(week+1)+'</span><h2>'+title+'</h2>'+ (slot==="R" ? '<p>Rest and recover.</p>' : '<p><strong>'+ (slot==="M"?program.max:target[0])+' rounds · '+target[1]+' reps · '+target[2]+' sec holds</strong></p>'+codes.map(code=>'<h3>Workout '+code+' — '+program.names["ABC".indexOf(code)]+'</h3><ul>'+program.moves["ABC".indexOf(code)].map(move=>'<li>'+move+'</li>').join("")+'</ul>').join("")+(slot==="M"?'<p>Combine A, B and C. Take rest as needed; the test is optional.</p>':''))+'<button class="primary-button full-width" id="complete-day">'+(done.includes(selected)?"Undo completion":"Mark day complete")+'</button></article><details class="session-card"><summary>Workout guide and weekly intensity</summary><div class="session-grid">'+program.names.map((name,i)=>'<article><h3>Workout '+ "ABC"[i] +' — '+name+'</h3><ul>'+program.moves[i].map(move=>'<li>'+move+'</li>').join("")+'</ul></article>').join("")+'</div><div class="intensity-grid">'+program.weeks.map((w,i)=>'<article class="intensity-card"><strong>Week '+(i+1)+'</strong><p>'+w[0]+' rounds</p><p>'+w[1]+' reps</p><p>'+w[2]+' sec holds</p></article>').join("")+'</div><p>'+program.tips+'</p></details><p class="small-print">Adjust the targets to your ability and take breaks as needed. Stop if you feel pain or unwell.</p>';
    panel.querySelectorAll("[data-select]").forEach(btn=>btn.onclick=()=>{selected=Number(btn.dataset.select);draw();});
    panel.querySelector("#complete-day").onclick=()=>{saveJSON(COMPLETED_KEY,done.includes(selected)?done.filter(d=>d!==selected):[...done,selected]);draw();};
  }
  draw();
  document.querySelector("#reset-progress").onclick=()=>{if(confirm("Reset completed days?")){saveJSON(COMPLETED_KEY,[]);draw();}};
}
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (page === "login") initLogin();
  else if (initShared()) ({ dashboard: initDashboard, plans: initPlans, progress: initProgress }[page] || (() => {}))();
});
