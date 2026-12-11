const KEY='awos_v5_data';
const defaults=[
{id:'cupping',name:'Cupping Focus',desc:'Wrist containment and cup strength.',exercises:[['Wrist Curls',4,8,90],['Pronation-Cupping Combo',3,10,90],['Static Cup Hold',3,20,90]]},
{id:'side',name:'Side Pressure',desc:'Controlled side-pressure strength work.',exercises:[['Side Pressure Isometric',3,10,120],['Internal Rotation',3,12,90],['Table Side Pressure Drill',3,8,90]]},
{id:'pronation',name:'Pronation & Back Pressure',desc:'Build hand control and pulling strength.',exercises:[['Pronation',4,8,90],['Back Pressure',4,8,120],['Rising',3,10,90]]},
{id:'finger',name:'Finger & Grip',desc:'Finger containment and grip endurance.',exercises:[['Finger Curls',3,12,60],['Finger Walks',3,10,60],['Grip Hold',3,20,60]]},
{id:'recovery',name:'Recovery / Blood Flow',desc:'Light movement and technique practice.',exercises:[['Light Wrist Rotation',2,20,30],['Forearm Mobility',2,30,30],['Technique Practice',3,60,30]]}
];
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{workouts:defaults,history:[]}}catch{return{workouts:defaults,history:[]}}}
let data=load();if(!data.workouts?.length)data.workouts=defaults;
function save(){localStorage.setItem(KEY,JSON.stringify(data))}
let active=null, timerId=null, remaining=0;
const $=id=>document.getElementById(id);
function renderLibrary(){
$('workout-count').textContent=`${data.workouts.length} SESSIONS`;
$('workout-list').innerHTML=data.workouts.map(w=>`<article class="workout-card"><div><h3>${esc(w.name)}</h3><p>${esc(w.desc||'Custom workout')} · ${(w.exercises||[]).length} exercises</p></div><button class="red-btn" data-start="${esc(w.id)}">SELECT</button></article>`).join('')||'<p class="muted">No workouts yet. Ask your admin to add one.</p>';
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('workout-list').addEventListener('click',e=>{let b=e.target.closest('[data-start]');if(b)startWorkout(b.dataset.start)});
function startWorkout(id){let w=data.workouts.find(x=>x.id===id);if(!w)return;active={id:w.id,name:w.name,started:Date.now(),exercises:(w.exercises||[]).map((x,i)=>({name:x[0],sets:x[1]||3,reps:x[2]||8,rest:x[3]||90,done:false}))};$('session-title').textContent=w.name;$('session-panel').hidden=false;renderExercises();$('session-panel').scrollIntoView({behavior:'smooth'})}
function renderExercises(){$('exercise-list').innerHTML=active.exercises.map((x,i)=>`<div class="exercise"><div><strong>${esc(x.name)}</strong><small>Exercise ${i+1}</small></div><label>SETS<input type="number" min="1" max="20" value="${x.sets}" data-field="sets" data-i="${i}"></label><label>REPS<input type="number" min="1" max="100" value="${x.reps}" data-field="reps" data-i="${i}"></label><label>REST SEC<input type="number" min="5" max="900" value="${x.rest}" data-field="rest" data-i="${i}"></label><input aria-label="Completed" type="checkbox" ${x.done?'checked':''} data-field="done" data-i="${i}"></div>`).join('')}
$('exercise-list').addEventListener('change',e=>{let i=Number(e.target.dataset.i),f=e.target.dataset.field;if(!f||!active)return;active.exercises[i][f]=f==='done'?e.target.checked:Math.max(1,Number(e.target.value)||1)});
function stopTimer(){if(timerId)clearInterval(timerId);timerId=null}
function showTimer(){$('timer').textContent=`${String(Math.floor(remaining/60)).padStart(2,'0')}:${String(remaining%60).padStart(2,'0')}`}
$('start-timer').onclick=()=>{stopTimer();remaining=Math.max(1,Number($('rest-seconds').value)||90);showTimer();timerId=setInterval(()=>{remaining--;showTimer();if(remaining<=0){stopTimer();$('timer').textContent='DONE';if('vibrate'in navigator)navigator.vibrate([200,100,200])}},1000)};
$('reset-timer').onclick=()=>{stopTimer();remaining=0;$('timer').textContent='00:00'};
$('end-session').onclick=()=>{if(confirm('End this session without saving it?')){active=null;stopTimer();$('session-panel').hidden=true}};
$('finish-workout').onclick=()=>{if(!active)return;data.history.unshift({name:active.name,date:new Date().toISOString(),duration:Math.max(1,Math.round((Date.now()-active.started)/60000)),completed:active.exercises.filter(x=>x.done).length,total:active.exercises.length});save();active=null;stopTimer();$('session-panel').hidden=true;renderHistory();renderStats();alert('Workout saved to your training history.')};
function renderStats(){let total=data.history.length,mins=data.history.reduce((a,x)=>a+(x.duration||0),0),done=data.history.reduce((a,x)=>a+(x.completed||0),0);$('stats').innerHTML=`<div class="stat"><b>${total}</b><span>WORKOUTS LOGGED</span></div><div class="stat"><b>${mins}</b><span>TRAINING MINUTES</span></div><div class="stat"><b>${done}</b><span>EXERCISES COMPLETED</span></div>`}
function renderHistory(){$('history').innerHTML=data.history.slice(0,12).map(x=>`<div class="history-row"><div><b>${esc(x.name)}</b><br><small>${new Date(x.date).toLocaleString()}</small></div><div>${x.completed||0}/${x.total||0} done<br><small>${x.duration||0} min</small></div></div>`).join('')||'<p class="muted">Your completed sessions will appear here.</p>'}
function exportData(){let blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='arm-wrestling-os-backup.json';a.click();URL.revokeObjectURL(a.href)}
$('export-data').onclick=exportData;renderLibrary();renderStats();renderHistory();
