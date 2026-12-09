const tasks=[
 ["☀️","Morning skincare","Cleanse, moisturise and apply SPF."],
 ["💧","Hydration break","Have water and take a short break."],
 ["🏃","Move your body","Choose a walk, stretch, sport or workout you enjoy."],
 ["🌙","Evening reset","Gently cleanse, moisturise and wind down."]
];
const defaults={checks:[false,false,false,false],goal:"Overall glow-up",level:"Beginner",skin:"Combination",hair:"Wavy",name:""};
let state={...defaults,...JSON.parse(localStorage.getItem("glowup-state")||"{}")};
let tab="Today";
const app=document.querySelector("#app");
const save=()=>localStorage.setItem("glowup-state",JSON.stringify(state));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function pillGroup(key,items){return `<div>${items.map(x=>`<button class="pill ${state[key]===x?"selected":""}" data-set="${key}" data-value="${esc(x)}">${esc(x)}</button>`).join("")}</div>`}
function card(title,body){return `<section class="card"><div class="cardtitle">${title}</div><div class="bodycopy">${body}</div></section>`}
function today(){let n=state.checks.filter(Boolean).length,p=Math.round(n/4*100);return `
<h1>Your glow-up starts here.</h1><p class="sub">A little progress, consistently.</p>
<section class="card"><div class="row"><span class="eyebrow">TODAY'S CHECK-IN</span><b class="percent">${p}%</b></div><div class="track"><div class="fill" style="width:${p}%"></div></div><div class="muted">${n} of 4 habits completed</div></section>
<h2>Daily checklist</h2>${tasks.map((t,i)=>`<section class="card task" data-task="${i}"><span class="emoji">${t[0]}</span><div class="taskcopy"><div class="tasktitle" style="${state.checks[i]?"text-decoration:line-through;color:#899084":""}">${t[1]}</div><div class="muted">${t[2]}</div></div><span class="check ${state.checks[i]?"done":""}">${state.checks[i]?"✓":""}</span></section>`).join("")}
<button class="primary secondary" id="reset">Reset today's checklist</button><p class="note">Healthy habits, not perfection. Rest days count too.</p>`}
function discover(){return `<h1>Explore your glow-up.</h1><p class="sub">Simple ideas for feeling good in your own skin.</p>
${card("🧴 Skin basics","A gentle cleanser, moisturiser and broad-spectrum SPF 30+ are a simple starting point. Introduce new products one at a time.")}
${card("💇 Hair care","Choose shampoo, conditioner and styling products for your hair texture. Avoid excessive heat and tight styles.")}
${card("👟 Personal style","Try outfits that feel comfortable and express your personality. Fit and confidence matter more than trends.")}
${card("🧠 Confidence & wellbeing","Prioritise sleep, supportive friendships, hobbies and realistic goals. Your worth is not a score or measurement.")}
${card("🏋️ Movement","Pick enjoyable movement: walking, dancing, cycling, sport or mobility.") }
<p class="note">General wellbeing information only. For persistent skin or health concerns, ask a qualified professional.</p>`}
function routine(){return `<h1>Your routine builder</h1><p class="sub">Build a realistic plan that fits your life.</p><h2>Main goal</h2>${pillGroup("goal",["Overall glow-up","Better skincare","Hair & style","Fitness & strength","Confidence"])}<h2>Experience level</h2>${pillGroup("level",["Beginner","Intermediate","Advanced"])}
<section class="card"><div class="cardtitle">Your starter plan</div><p class="bodycopy">Focus: ${esc(state.goal)} · ${esc(state.level)}</p><hr style="border:0;border-top:1px solid #333a32;margin:14px 0">
<div class="bodycopy">1. Morning: wash or rinse your face, moisturise and use SPF.<br><br>2. Daytime: eat regular balanced meals, hydrate and get some movement.<br><br>3. Evening: clean up, prepare for tomorrow and aim for a consistent bedtime.<br><br>4. Weekly: reflect on what feels helpful and adjust one habit at a time.</div></section>
<p class="note">A flexible starter routine, not a medical or personalised AI assessment.</p>`}
function progress(){let n=state.checks.filter(Boolean).length,p=Math.round(n/4*100);return `<h1>Your progress</h1><p class="sub">Your check-ins stay on this device.</p><section class="card"><div class="eyebrow">TODAY'S HABITS</div><div class="percent" style="font-size:42px;margin-top:10px">${n}/4</div><div class="muted">completed today (${p}%)</div><div class="track"><div class="fill" style="width:${p}%"></div></div></section>${card("A healthier way to measure progress","Notice how your energy, confidence, consistency and wellbeing change. Avoid comparing your appearance to other people or chasing a numerical attractiveness score.")}`}
function profile(){return `<h1>Your profile</h1><p class="sub">Preferences are saved on this device.</p><section class="card"><label class="field">Name (optional)</label><input class="input" id="name" placeholder="What should we call you?" value="${esc(state.name)}"><label class="field">Skin type</label>${pillGroup("skin",["Oily","Dry","Combination","Normal","Sensitive","Not sure"])}<label class="field">Hair type</label>${pillGroup("hair",["Straight","Wavy","Curly","Coily","Not sure"])}</section>${card("Privacy first","This version does not upload photos, run facial recognition or send your profile to a server. Your preferences and checklist are stored in this browser on this device.")}`}
function render(){document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===tab));app.innerHTML=({Today:today,Discover:discover,Routine:routine,Progress:progress,Profile:profile}[tab])();app.querySelectorAll("[data-task]").forEach(el=>el.onclick=()=>{let i=+el.dataset.task;state.checks[i]=!state.checks[i];save();render()});app.querySelectorAll("[data-set]").forEach(el=>el.onclick=()=>{state[el.dataset.set]=el.dataset.value;save();render()});const reset=app.querySelector("#reset");if(reset)reset.onclick=()=>{if(confirm("Reset today's checklist?")){state.checks=[false,false,false,false];save();render()}};const name=app.querySelector("#name");if(name)name.oninput=()=>{state.name=name.value;save()}}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()});
render();
if("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
