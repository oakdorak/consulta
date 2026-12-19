/* Calma y Palabras - MVP v1 (local-first) */
const ACTIVITIES = [
  {id:'a1',goal:'lenguaje',goalLabel:'Lenguaje',icon:'💬',title:'Nombra y señala',minutes:5,objective:'Ayudar a que el niño relacione palabra e imagen/objeto con modelado y espera.',materials:'Objetos o imágenes (juguete, vaso, pelota) o lo que haya en casa.',steps:['Muestra un objeto o imagen y nómbralo claro: "Pelota".','Espera 5 segundos en silencio para darle tiempo.','Si lo intenta (mirada, gesto, sonido, palabra), celébralo.','Repite con 3 objetos. Si no intenta, tú nombras y sigues sin presión.'],tip:'Celebra el intento, no la perfección. Esperar 5 segundos es poderoso.'},
  {id:'a2',goal:'lenguaje',goalLabel:'Lenguaje',icon:'👂',title:'Escucha y elige el sonido',minutes:5,objective:'Practicar discriminación auditiva (diferenciar sonidos/palabras parecidas).',materials:'Dos objetos/imagenes con sonidos parecidos (ej. bola/pola, casa/taza).',steps:['Pon dos imágenes frente al niño.','Di una palabra con claridad: "Bola".','Pide: "Muéstrame bola" (puedes señalar el modelo la primera vez).','Si acierta, celebra. Si no, repite el modelo despacio y sin regaño.'],tip:'Hazlo como juego. 5 rondas cortas son mejor que una larga.'},
  {id:'a3',goal:'lenguaje',goalLabel:'Lenguaje',icon:'🤲',title:'Quiero / Más',minutes:5,objective:'Practicar pedir de forma funcional (gesto, palabra o señal).',materials:'Snack, burbujas o un juguete que le guste.',steps:['Ofrece algo que le guste y haz una pausa antes de darlo.','Modela la palabra o señal: "Más" o "Quiero".','Espera 5 segundos cualquier intento (mirada, gesto, sonido).','Dale el objeto y nombra: "¡Más!" Celebra el intento.'],tip:'Usa momentos reales (comida, juego). La comunicación crece en rutinas.'},
  {id:'a4',goal:'lenguaje',goalLabel:'Lenguaje',icon:'📖',title:'Cuenta lo que ves',minutes:5,objective:'Ampliar vocabulario y comprensión con lectura compartida.',materials:'Un cuento ilustrado o una imagen.',steps:['Mira una imagen juntos. Nombra lo que ves: "Veo un perro".','Haz una pregunta simple: "¿Dónde está el perro?"','Espera y acepta cualquier respuesta (señalar también vale).','Amplía lo que diga: si dice "perro", tú dices "sí, perro grande".'],tip:'No es examen. Es conversación. Seguir su interés funciona mejor.'},
  {id:'a5',goal:'atencion',goalLabel:'Atención y rutinas',icon:'◷',title:'Primero / Después',minutes:5,objective:'Dar estructura clara para terminar una tarea corta con calma.',materials:'Una tarea corta y algo agradable después.',steps:['Muestra dos opciones: "Primero tarea, después jugar".','Pon el temporizador 3–5 minutos para la tarea.','Acompaña con calma, una instrucción a la vez.','Cuando termine, cumple el "después" y reconoce el esfuerzo.'],tip:'Cumplir el "después" construye confianza. Que sea corto y posible.'},
  {id:'a6',goal:'atencion',goalLabel:'Atención y rutinas',icon:'🟢',title:'Stop y Go',minutes:5,objective:'Practicar esperar, parar y seguir una señal (control inhibitorio).',materials:'Espacio para moverse (o manos sobre la mesa).',steps:['Explica: "Cuando digo GO, nos movemos. Cuando digo STOP, paramos".','Hazlo 5 veces con movimientos lentos.','Celebra cuando logre parar, aunque sea un poquito.','Prueba con una ronda más rápida solo si está disfrutando.'],tip:'Si se frustra, baja la velocidad. El juego debe sentirse seguro.'},
  {id:'a7',goal:'atencion',goalLabel:'Atención y rutinas',icon:'☝️',title:'Instrucción de 1 paso',minutes:3,objective:'Practicar seguir una instrucción clara y corta.',materials:'Objetos de casa.',steps:['Da una instrucción de un solo paso: "Dame el vaso".','Acompaña con señal/gesto si hace falta.','Espera 5 segundos.','Cuando lo haga, di exactamente qué logró: "Me diste el vaso".'],tip:'Una instrucción a la vez. Menos palabras = más claridad.'},
  {id:'a8',goal:'atencion',goalLabel:'Atención y rutinas',icon:'🪥',title:'Mis 3 pasos',minutes:5,objective:'Usar una rutina visual de 3 pasos para una actividad diaria.',materials:'Una rutina real (lavarse manos, guardar mochila, etc.).',steps:['Elige una rutina y di los 3 pasos: "1. Agua, 2. Jabón, 3. Secar".','Muestra cada paso mientras lo haces juntos.','Deja que intente el siguiente paso con poca ayuda.','Celebra completar la secuencia.'],tip:'La misma rutina, en el mismo orden, ayuda a que el cuerpo aprenda.'},
  {id:'a9',goal:'regulacion',goalLabel:'Emociones y calma',icon:'🙂',title:'Nombra la emoción',minutes:5,objective:'Reconocer y nombrar emociones básicas con ayuda de los monstruitos.',materials:'Caras dibujadas, emojis o el tablero de emociones. Opcional: usar el semáforo “¿Cómo estoy?”.',steps:['Muestra una cara/emoción: "Esta cara está triste".','Nombra la emoción y haz la cara juntos frente al espejo (opcional).','Puedes usar los monstruitos: Kiki (mucha energía/enojo), En medio (confundido/cambiando), Bouba (calma/tranquilo).','Pregunta suave: "¿Cuál se parece a ti?" Valida: "Está bien sentirse así. Yo te acompaño".'],tip:'Nombrar la emoción no la hace más grande; la hace más entendible. Los monstruitos ayudan a señalar sin tener que explicar todo.'},
  {id:'a10',goal:'regulacion',goalLabel:'Emociones y calma',icon:'🌬️',title:'Pausa de calma',minutes:3,objective:'Practicar respiración lenta para volver a la calma.',materials:'Ninguno. Opcional: peluche sobre la panza.',steps:['Siéntense cómodos. Pon una mano en la panza.','Inhala lento contando 1-2-3 (el círculo crece).','Exhala lento contando 1-2-3 (el círculo baja).','Repite 3 veces. Al final: "Ya estamos más tranquilos".'],tip:'Practíquenlo cuando estén calmados, para que esté disponible en momentos difíciles. Puedes usar el Jardín de calma de la app.'},
  {id:'a11',goal:'regulacion',goalLabel:'Emociones y calma',icon:'🌡️',title:'Termómetro de calma',minutes:3,objective:'Identificar qué tan intensa se siente una emoción con ayuda de los monstruitos.',materials:'Ninguno (o dibujar un termómetro de 1 a 5).',steps:['Pregunta: "¿Cómo se siente tu cuerpo?" Puedes usar los monstruitos: Kiki = mucha energía (5), En medio = cambiante (3), Bouba = calma (1).','Muestra con tus dedos o colores (verde-amarillo-rojo).','Si está alto (Kiki), ofrece una pausa: agua, respirar en el jardín, apretar almohada, rincón tranquilo.','Cuando baje, reconoce: "Bajó a calma/Bouba. Lo notaste".'],tip:'No se corrige la emoción. Se acompaña. Los monstruitos y el número ayudan a ponerle nombre.'},
  {id:'a12',goal:'regulacion',goalLabel:'Emociones y calma',icon:'📘',title:'Historia social corta',minutes:5,objective:'Preparar una situación difícil con pasos claros y calmados.',materials:'Ninguno.',steps:['Elige una situación: "Cuando me enojo..."','Di 4 pasos: "1. Me enojo. 2. Puedo parar. 3. Respiro 3 veces. 4. Pido ayuda".','Repítela en un momento tranquilo (no en medio del enojo).','Practiquen juntos la opción de calma.'],tip:'Las historias sociales se practican en calma para estar disponibles en crisis.'}
];

const CAA_ITEMS = [
  {label:'Quiero', icon:'🤲', say:'Quiero'},
  {label:'Más', icon:'➕', say:'Más'},
  {label:'No quiero', icon:'✋', say:'No quiero'},
  {label:'Ayuda', icon:'🆘', say:'Ayuda, por favor'},
  {label:'Baño', icon:'🚻', say:'Quiero ir al baño'},
  {label:'Agua', icon:'💧', say:'Quiero agua'},
  {label:'Comer', icon:'🍎', say:'Quiero comer'},
  {label:'Jugar', icon:'🧩', say:'Quiero jugar'},
  {label:'Descanso', icon:'🛋️', say:'Necesito un descanso'},
  {label:'Me siento...', icon:'💭', say:'Me siento', feelings:true}
];
const FEELINGS = [
  {label:'Feliz', icon:'🙂', say:'Me siento feliz'},
  {label:'Triste', icon:'😢', say:'Me siento triste'},
  {label:'Enojado', icon:'😠', say:'Me siento enojado'},
  {label:'Asustado', icon:'😨', say:'Me siento asustado'},
  {label:'Cansado', icon:'😴', say:'Me siento cansado'}
];

const ROUTINES = [
  {id:'tarea', title:'Tarea corta', first:'Tarea corta', firstIcon:'📚', then:'Jugar', thenIcon:'🧩', min:5},
  {id:'manana', title:'Mañana', first:'Desayunar y vestirme', firstIcon:'🌅', then:'Salir / jugar', thenIcon:'🎒', min:10},
  {id:'dormir', title:'Hora de dormir', first:'Baño y pijama', firstIcon:'🛁', then:'Cuento y dormir', thenIcon:'🌙', min:10},
  {id:'bano', title:'Lavarse manos', first:'Agua y jabón', firstIcon:'🧼', then:'Secar manos', thenIcon:'🧻', min:3}
];

const STATE_KEY = 'cyp_v1';
let state = loadState();
let currentFilter = 'todas';
let currentActivity = null;
let timer = {total:300, left:300, running:false, id:null};
let breath = {running:false, phase:'ready', count:0, id:null};

function loadState(){
  try{
    const s = JSON.parse(localStorage.getItem(STATE_KEY)) || defaultState();
    // compat: estados guardados antes de "checkins"
    if(!Array.isArray(s.checkins)) s.checkins = [];
    if(!s.profile) s.profile = {name:'',age:'',goals:[]};
    if(!s.settings) s.settings = {bigText:false,contrast:false,audio:true};
    if(!Array.isArray(s.progress)) s.progress = [];
    return s;
  }catch(e){ return defaultState(); }
}
function defaultState(){
  return {profile:{name:'',age:'',goals:[]},settings:{bigText:false,contrast:false,audio:true},progress:[],favorites:[],checkins:[]};
}
function saveState(){ localStorage.setItem(STATE_KEY, JSON.stringify(state)); }

function go(screen){
  // pause garden when leaving calm
  if(screen !== 'calm' && typeof pauseGarden === 'function' && garden && garden.running){ pauseGarden(); }
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  const el = document.getElementById('screen-'+screen);
  if(el) el.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.nav===screen || (screen==='activity'&&b.dataset.nav==='activities') || (screen==='routine'&&b.dataset.nav==='home') || (screen==='settings'&&b.dataset.nav==='home') || (screen==='noche'&&b.dataset.nav==='home') || (screen==='recursos'&&b.dataset.nav==='home') || (screen==='foco'&&b.dataset.nav==='home')));
  if(screen==='home') renderHome();
  if(screen==='activities') renderActivities();
  if(screen==='caa') renderCAA();
  if(screen==='routine') renderRoutine();
  if(screen==='calm') initGarden();
  if(screen==='settings') renderSettings();
  if(screen==='help') renderCheckinSummary();
  if(screen==='noche') renderNoche();
  if(screen==='foco') renderFocus();
  window.scrollTo({top:0,behavior:'smooth'});
  const main = document.getElementById('main'); if(main) main.focus({preventScroll:true});
}

function renderHome(){
  const name = state.profile.name ? `Hola, ${state.profile.name}.` : 'Hola.';
  document.getElementById('greetingText').textContent = name + ' Vamos paso a paso.';
  const goals = state.profile.goals||[];
  const sub = goals.length ? `Hoy podemos apoyar: ${goals.map(g=>({lenguaje:'lenguaje',atencion:'atención y rutinas',regulacion:'emociones y calma'}[g]||g)).join(', ')}.` : 'Elige una cosa pequeña. 5 minutos cuentan.';
  document.getElementById('greetingSub').textContent = sub;
  const today = getTodayActivity();
  document.getElementById('todayActivityName').textContent = today ? today.title : '3–7 minutos guiados';
  const list = document.getElementById('homeActivities');
  list.innerHTML = '';
  getSuggested(3).forEach(a=> list.appendChild(activityItem(a)));
}

function getSuggested(n){
  const goals = state.profile.goals||[];
  let pool = goals.length ? ACTIVITIES.filter(a=>goals.includes(a.goal)) : ACTIVITIES;
  if(pool.length < n) pool = ACTIVITIES;
  // rotate by day
  const day = Math.floor(Date.now()/86400000);
  const out = [];
  for(let i=0;i<pool.length && out.length<n;i++) out.push(pool[(day+i)%pool.length]);
  return out;
}
function getTodayActivity(){ return getSuggested(1)[0]; }
function openTodayActivity(){ const a=getTodayActivity(); if(a) openActivity(a.id); }

function activityItem(a){
  const btn = document.createElement('button');
  btn.className='activity-item';
  btn.onclick=()=>openActivity(a.id);
  const done = state.progress.some(p=>p.activityId===a.id && p.date===todayStr());
  btn.innerHTML = `<div class="act-badge ${a.goal}">${a.icon}</div><div><div class="act-name">${a.title}</div><div class="act-meta">${a.goalLabel} · ${a.minutes} min ${done? '· ✓ hecho hoy':''}</div></div>`;
  return btn;
}

function renderActivities(){
  const list = document.getElementById('activitiesList');
  list.innerHTML='';
  const items = currentFilter==='todas'?ACTIVITIES:ACTIVITIES.filter(a=>a.goal===currentFilter);
  items.forEach(a=>list.appendChild(activityItem(a)));
}
function setFilter(f, el){
  currentFilter=f;
  document.querySelectorAll('.chip[data-filter]').forEach(c=>c.classList.toggle('active', c.dataset.filter===f));
  renderActivities();
}

function openActivity(id){
  const a = ACTIVITIES.find(x=>x.id===id); if(!a) return;
  currentActivity=a;
  document.getElementById('actGoal').textContent = a.goalLabel;
  document.getElementById('actTitle').textContent = a.title;
  document.getElementById('actMeta').textContent = `${a.minutes} minutos · sin presión`;
  document.getElementById('actObjective').textContent = a.objective;
  document.getElementById('actMaterials').textContent = 'Materiales: ' + a.materials;
  const steps = document.getElementById('actSteps'); steps.innerHTML='';
  a.steps.forEach(s=>{ const li=document.createElement('li'); li.textContent=s; steps.appendChild(li); });
  document.getElementById('actTip').textContent = a.tip;
  const mg = document.getElementById('actMonsterGuide');
  if(mg) mg.style.display = (a.goal==='regulacion') ? 'block' : 'none';
  document.getElementById('doneMsg').textContent = '';
  go('activity');
}

function speakSteps(){
  if(!currentActivity) return;
  const text = `${currentActivity.title}. ${currentActivity.steps.map((s,i)=>`Paso ${i+1}. ${s}`).join(' ')}`;
  speak(text);
}
function speak(text){
  if(!state.settings.audio) return;
  if(!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang='es-MX'; u.rate=0.92; u.pitch=1;
  // try to pick a spanish voice
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v=>/es[-_]?MX/i.test(v.lang)) || voices.find(v=>/es/i.test(v.lang));
  if(v) u.voice=v;
  window.speechSynthesis.speak(u);
}

function markDone(){
  if(!currentActivity) return;
  const date = todayStr();
  if(!state.progress.some(p=>p.activityId===currentActivity.id && p.date===date)){
    state.progress.push({date,activityId:currentActivity.id,done:true});
    saveState();
  }
  document.getElementById('doneMsg').textContent = 'Guardado. Lo hicimos hoy. Un paso pequeño cuenta.';
  speak('Lo hicimos. Muy bien.');
}
function todayStr(){ const d=new Date(); return d.toISOString().slice(0,10); }

/* CAA */
function renderCAA(){
  const grid = document.getElementById('caaGrid'); grid.innerHTML='';
  CAA_ITEMS.forEach(item=>{
    const b=document.createElement('button'); b.className='caa-btn';
    b.innerHTML=`<span class="caa-icon">${item.icon}</span><span class="caa-label">${item.label}</span>`;
    b.onclick=()=>{
      showSay(item.say); speak(item.say);
      if(item.feelings){ document.getElementById('feelingsCard').style.display='block'; renderFeelings(); }
      else { document.getElementById('feelingsCard').style.display='none'; }
    };
    grid.appendChild(b);
  });
}
function renderFeelings(){
  const grid=document.getElementById('feelingsGrid'); grid.innerHTML='';
  FEELINGS.forEach(f=>{
    const b=document.createElement('button'); b.className='caa-btn';
    b.innerHTML=`<span class="caa-icon">${f.icon}</span><span class="caa-label">${f.label}</span>`;
    b.onclick=()=>{ showSay(f.say); speak(f.say); };
    grid.appendChild(b);
  });
}
function showSay(text){ document.getElementById('sayText').textContent = text; }
function speakSay(){ const t=document.getElementById('sayText').textContent; if(t) speak(t); }

/* ROUTINE */
let selectedRoutineId = 'tarea';
function renderRoutine(){
  const wrap=document.getElementById('routineChoices'); wrap.innerHTML='';
  ROUTINES.forEach(r=>{
    const b=document.createElement('button'); b.className='chip'+(r.id===selectedRoutineId?' active':''); b.textContent=r.title;
    b.onclick=()=>{ selectedRoutineId=r.id; document.querySelectorAll('.routine-choices .chip').forEach(c=>c.classList.remove('active')); b.classList.add('active'); selectRoutine(r); };
    wrap.appendChild(b);
  });
  const r = ROUTINES.find(x=>x.id===selectedRoutineId) || ROUTINES[0];
  selectRoutine(r);
  updateTimerUI();
}
function selectRoutine(r){
  document.getElementById('routineTitle').textContent = r.title;
  document.getElementById('ftFirst').textContent = r.first;
  document.getElementById('ftFirstIcon').textContent = r.firstIcon;
  document.getElementById('ftThen').textContent = r.then;
  document.getElementById('ftThenIcon').textContent = r.thenIcon;
  setTimer(r.min);
}
function setTimer(min){
  timer.total=min*60; timer.left=timer.total; timer.running=false; clearInterval(timer.id);
  document.getElementById('timerToggle').textContent='Iniciar';
  document.querySelectorAll('.timer-controls .chip').forEach(c=>c.classList.toggle('active', c.textContent===min+' min'));
  document.getElementById('timerMsg').textContent='';
  updateTimerUI();
}
function updateTimerUI(){
  const m=Math.floor(timer.left/60); const s=timer.left%60;
  document.getElementById('timerDisplay').textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  const pct = timer.total? ((timer.total-timer.left)/timer.total)*100 : 0;
  document.getElementById('timerFill').style.width = pct+'%';
}
function toggleTimer(){
  if(timer.running){ timer.running=false; clearInterval(timer.id); document.getElementById('timerToggle').textContent='Continuar'; return; }
  if(timer.left<=0) timer.left=timer.total;
  timer.running=true; document.getElementById('timerToggle').textContent='Pausa';
  timer.id=setInterval(()=>{
    timer.left--; updateTimerUI();
    if(timer.left<=0){ clearInterval(timer.id); timer.running=false; document.getElementById('timerToggle').textContent='Iniciar'; document.getElementById('timerMsg').textContent='Tiempo terminado. Lo hiciste. Ahora toca el "después".'; speak('Tiempo terminado. Lo hiciste.'); }
  },1000);
}
function resetTimer(){ timer.running=false; clearInterval(timer.id); timer.left=timer.total; document.getElementById('timerToggle').textContent='Iniciar'; document.getElementById('timerMsg').textContent=''; updateTimerUI(); }

/* UNA COSA A LA VEZ (FOCO) */
const FOCUS_TASKS = [
  'Guardar los juguetes',
  'Poner la mochila',
  'Dibujar un rato',
  'Leer un cuento',
  'Lavarse los dientes',
  'Armar algo',
  'Beber agua',
  'Respirar suave'
];
let focusTimer = {total:180, left:180, running:false, id:null, task:'Una cosa a la vez'};

function renderFocus(){
  const wrap = document.getElementById('focusChoices'); if(!wrap) return;
  wrap.innerHTML='';
  FOCUS_TASKS.forEach(t=>{
    const b=document.createElement('button');
    b.className='chip'+(t===focusTimer.task?' active':'');
    b.textContent=t;
    b.onclick=()=>{ focusTimer.task=t; document.getElementById('focusCustom').value=''; document.querySelectorAll('.focus-choices .chip').forEach(c=>c.classList.toggle('active', c.textContent===t)); document.getElementById('focusTaskLabel').textContent=t; };
    wrap.appendChild(b);
  });
  document.getElementById('focusTaskLabel').textContent = focusTimer.task || 'Una cosa a la vez';
  updateFocusUI();
}
function useCustomFocus(){
  const v = (document.getElementById('focusCustom').value||'').trim();
  if(!v) return;
  focusTimer.task = v;
  document.querySelectorAll('.focus-choices .chip').forEach(c=>c.classList.remove('active'));
  document.getElementById('focusTaskLabel').textContent = v;
}
function setFocusTimer(min){
  focusTimer.total=min*60; focusTimer.left=focusTimer.total; focusTimer.running=false; clearInterval(focusTimer.id);
  document.getElementById('focusToggle').textContent='Empezar';
  document.querySelectorAll('#screen-foco .timer-controls .chip').forEach(c=>c.classList.toggle('active', c.textContent===min+' min'));
  document.getElementById('focusMsg').textContent='';
  updateFocusUI();
}
function updateFocusUI(){
  const m=Math.floor(focusTimer.left/60); const s=focusTimer.left%60;
  const d=document.getElementById('focusDisplay'); if(d) d.textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  const pct = focusTimer.total? ((focusTimer.total-focusTimer.left)/focusTimer.total)*100 : 0;
  const f=document.getElementById('focusFill'); if(f) f.style.width = pct+'%';
}
function toggleFocusTimer(){
  if(focusTimer.running){ focusTimer.running=false; clearInterval(focusTimer.id); document.getElementById('focusToggle').textContent='Continuar'; document.getElementById('focusMsg').textContent='Pausa. Está bien parar un momento.'; return; }
  if(focusTimer.left<=0) focusTimer.left=focusTimer.total;
  focusTimer.running=true; document.getElementById('focusToggle').textContent='Pausa';
  document.getElementById('focusMsg').textContent='Solo esta cosa por ahora: ' + (focusTimer.task||'una cosa a la vez') + '.';
  focusTimer.id=setInterval(()=>{
    focusTimer.left--; updateFocusUI();
    if(focusTimer.left<=0){
      clearInterval(focusTimer.id); focusTimer.running=false;
      document.getElementById('focusToggle').textContent='Empezar';
      const msg = 'Tiempo terminado. Lo hiciste. Una cosa a la vez fue suficiente.';
      document.getElementById('focusMsg').textContent = msg;
      speak('Tiempo terminado. Lo hiciste. Muy bien.');
      recordCheckin('foco', 'calma', 'Una cosa a la vez completada');
    }
  },1000);
}
function resetFocusTimer(){
  focusTimer.running=false; clearInterval(focusTimer.id); focusTimer.left=focusTimer.total;
  document.getElementById('focusToggle').textContent='Iniciar';
  document.getElementById('focusMsg').textContent='';
  updateFocusUI();
}

/* RUTINA DE NOCHE */
const NIGHT_STORIES = [
  'Una nube suave se mueve despacio por el cielo. Va lento, muy lento. Debajo, todo está tranquilo. Tu cuerpo puede descansar. Tu respiración es suave. Poco a poco, todo se calma.',
  'Una tortuguita camina despacio hacia su casa. Paso a paso. No hay prisa. Llega a su cama, se acomoda y cierra los ojos. Todo está bien. Es hora de descansar.',
  'Imagina una luz tibia, como una mantita. Cubre tus pies, tus piernas, tu pancita, tus brazos. Estás seguro. Estás a salvo. Puedes descansar.'
];

function renderNoche(){
  document.getElementById('nightMsg').textContent = '';
  const st = document.getElementById('nightStoryText');
  if(st){ st.style.display='none'; st.textContent=''; }
}

function nightStepDone(n, el){
  if(el){ el.classList.toggle('active'); el.textContent = el.classList.contains('active') ? '✓ Listo' : 'Listo'; }
  const done = [1,2,3,4,5].filter(i=>{ const b=document.getElementById('nightStep'+i); return b && b.classList.contains('active'); }).length;
  const msg = document.getElementById('nightMsg');
  if(msg){
    if(done===5) msg.textContent = 'Listo. Hiciste tu rutina de noche. Buen descanso.';
    else if(done>0) msg.textContent = `Vas ${done} de 5 pasos. A tu ritmo.`;
    else msg.textContent = '';
  }
  if(done===5) speak('Listo. Buen descanso.');
}

function goRoutinePreset(id){
  selectedRoutineId = id;
  go('routine');
}

function startNightBreath(){
  // preparar jardín en modo pre-sueño y duración suave
  pauseGarden();
  garden.mode = 'presueno';
  garden.inhaleSec = 4;
  garden.exhaleSec = 6;
  garden.duration = 180;
  garden.left = 180;
  garden.phase = 'ready';
  garden.onlyView = false;
  garden.guide = true;
  document.querySelectorAll('[data-gmode]').forEach(c=>c.classList.toggle('active', c.dataset.gmode==='presueno'));
  document.querySelectorAll('[data-gdur]').forEach(c=>c.classList.toggle('active', Number(c.dataset.gdur)===180));
  const step = document.getElementById('nightStep3');
  if(step){ step.classList.add('active'); step.textContent='✓ Listo'; }
  go('calm');
  const msg = document.getElementById('gardenMsg');
  if(msg) msg.textContent = 'Modo pre-sueño listo (4-6). Cuando quieras, toca Empezar.';
  setGuideText('Listo','Pre-sueño: exhala más largo');
  updateGardenUI();
}

function playNightStory(){
  const pick = NIGHT_STORIES[Math.floor(Math.random()*NIGHT_STORIES.length)];
  const el = document.getElementById('nightStoryText');
  if(el){ el.style.display='block'; el.textContent = pick; }
  speak(pick);
}

/* GARDEN / BREATH */
let garden = {running:false, phase:'ready', duration:180, left:180, tId:null, guide:true, sound:false, rain:false, onlyView:false, raf:null, ctx:null, dpr:1, w:0, h:0, critters:[], calm:0.55, breath:0, lastTs:0, cycleId:null, soundOn:false, mode:'pretarea', inhaleSec:4, exhaleSec:4};
let audioCtx = null, padGain = null, padOscs = [];

function initGarden(){
  const c = document.getElementById('gardenCanvas');
  if(!c) return;
  garden.ctx = c.getContext('2d');
  resizeGarden();
  if(!garden.critters.length) makeCritters();
  if(!garden.raf) gardenLoop(0);
  updateGardenUI();
}
function resizeGarden(){
  const c = document.getElementById('gardenCanvas'); if(!c) return;
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio||1));
  const rect = c.getBoundingClientRect();
  const w = Math.floor(rect.width*dpr), h = Math.floor(rect.height*dpr);
  if(c.width!==w || c.height!==h){ c.width=w; c.height=h; }
  garden.dpr=dpr; garden.w=w; garden.h=h;
}
function makeCritters(){
  const W = 800, H = 420;
  const colors = [
    {body:'#b8d8c4', belly:'#e7f4ec', name:'moss'},
    {body:'#a9cce0', belly:'#e6f2f8', name:'sky'},
    {body:'#d8c9e8', belly:'#f3eef8', name:'lila'},
    {body:'#e6d7a8', belly:'#fbf6e3', name:'sand'},
    {body:'#c9dfb8', belly:'#eef7e6', name:'leaf'},
    {body:'#d9c2cf', belly:'#f8f0f4', name:'rose'}
  ];
  garden.critters = colors.map((c,i)=>({
    x: W*(0.15 + 0.7*(i/(colors.length-1))),
    y: H*(0.45 + 0.18*Math.sin(i*1.3)),
    r: 26 + (i%3)*6,
    baseR: 26 + (i%3)*6,
    vx:(Math.random()-.5)*0.25, vy:(Math.random()-.5)*0.18,
    phase: Math.random()*Math.PI*2,
    color:c,
    blink:0, nextBlink: 60+Math.random()*180
  }));
}

function gardenLoop(ts){
  garden.raf = requestAnimationFrame(gardenLoop);
  const c = document.getElementById('gardenCanvas'); if(!c || !garden.ctx) return;
  resizeGarden();
  const ctx = garden.ctx, W=garden.w, H=garden.h;
  const dt = Math.min(0.05, (ts-(garden.lastTs||ts))/1000); garden.lastTs=ts;
  // calm target: rises during exhale/running, drifts down gently when idle
  let targetCalm = garden.running ? (garden.phase==='exhale' ? 0.85 : 0.62) : 0.45;
  if(garden.onlyView && garden.running) targetCalm = 0.72;
  garden.calm += (targetCalm - garden.calm) * Math.min(1, dt*0.6);
  // breath visual
  const btarget = garden.phase==='inhale' ? 1 : (garden.phase==='exhale' ? 0 : 0.2);
  garden.breath += (btarget - garden.breath) * Math.min(1, dt*0.8);

  // background
  const g = ctx.createLinearGradient(0,0,0,H);
  const calm = garden.calm;
  g.addColorStop(0, mix('#d9ece8','#cfe3f0', calm));
  g.addColorStop(0.6, mix('#dcebdd','#d7e8da', calm));
  g.addColorStop(1, mix('#c9d8c0','#bdd2b5', calm));
  ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

  // soft sun/glow
  const glow = ctx.createRadialGradient(W*0.75, H*0.25, 10, W*0.75, H*0.25, W*0.35);
  glow.addColorStop(0, 'rgba(255,250,225,'+(0.35+calm*0.2)+')');
  glow.addColorStop(1, 'rgba(255,250,225,0)');
  ctx.fillStyle=glow; ctx.fillRect(0,0,W,H);

  // ground hills
  drawHill(ctx,W,H, H*0.72, H*0.18, '#b9cfad', 0);
  drawHill(ctx,W,H, H*0.80, H*0.14, '#a8c29b', 1);
  drawHill(ctx,W,H, H*0.88, H*0.10, '#96b489', 2);

  // critters
  const t = ts*0.001;
  garden.critters.forEach((cr,i)=>{
    // movement: slower when calm
    const speed = 0.18 + (1-garden.calm)*0.25;
    const drift = garden.running ? speed : 0.10;
    cr.x += Math.sin(t*0.35*drift + cr.phase) * 0.35 * (0.4+drift);
    cr.y += Math.cos(t*0.28*drift + cr.phase*1.3) * 0.18 * (0.4+drift);
    // gentle bounds
    const pad = cr.r+30;
    if(cr.x < pad) cr.x += 0.3; if(cr.x > W-pad) cr.x -= 0.3;
    if(cr.y < H*0.35) cr.y += 0.2; if(cr.y > H*0.82) cr.y -= 0.2;
    // breathe size
    const breathScale = 1 + garden.breath*0.10;
    const calmScale = 0.96 + garden.calm*0.06;
    cr.r = cr.baseR * breathScale * calmScale;
    // blink
    cr.nextBlink -= 1;
    if(cr.nextBlink <= 0){ cr.blink = 8; cr.nextBlink = 140 + Math.random()*220; }
    if(cr.blink>0) cr.blink--;
    drawCritter(ctx, cr, t, i);
  });

  // small floating dots (spores) - fewer when very calm
  const dotCount = 10;
  ctx.fillStyle = 'rgba(255,255,255,'+(0.18+ (1-garden.calm)*0.08)+')';
  for(let i=0;i<dotCount;i++){
    const dx = (W*(i/dotCount) + t*8*(0.5 + (1-garden.calm)) + i*40) % W;
    const dy = H*0.18 + Math.sin(t*0.4+i)*H*0.12 + (i%3)*18;
    ctx.beginPath(); ctx.arc(dx,dy,2.5,0,Math.PI*2); ctx.fill();
  }
}
function drawHill(ctx,W,H,base,amp,color,seed){
  ctx.fillStyle=color; ctx.beginPath(); ctx.moveTo(0,H);
  for(let x=0;x<=W;x+=20){
    const y = base - Math.sin(x*0.008 + seed*1.4)*amp - Math.sin(x*0.018+seed)*amp*0.4;
    ctx.lineTo(x,y);
  }
  ctx.lineTo(W,H); ctx.closePath(); ctx.fill();
}
function drawCritter(ctx, cr, t, i){
  const x=cr.x, y=cr.y, r=cr.r;
  // body
  ctx.fillStyle = cr.color.body;
  blob(ctx,x,y,r, cr.phase + t*0.2);
  ctx.fill();
  // belly
  ctx.fillStyle = cr.color.belly;
  blob(ctx,x, y+r*0.12, r*0.62, cr.phase + t*0.2 + 0.5);
  ctx.fill();
  // eyes
  const eyeY = y - r*0.12;
  const eyeX = r*0.28;
  const blink = cr.blink>2;
  ctx.fillStyle = '#3a4a42';
  if(blink){
    ctx.lineWidth = 2; ctx.strokeStyle='#3a4a42';
    ctx.beginPath(); ctx.moveTo(x-eyeX-4,eyeY); ctx.lineTo(x-eyeX+4,eyeY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+eyeX-4,eyeY); ctx.lineTo(x+eyeX+4,eyeY); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.arc(x-eyeX,eyeY,2.6,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(x+eyeX,eyeY,2.6,0,Math.PI*2); ctx.fill();
  }
  // small mouth
  ctx.strokeStyle = '#4a5a52'; ctx.lineWidth=1.6; ctx.lineCap='round';
  ctx.beginPath(); ctx.arc(x, y+r*0.18, 4, 0.1*Math.PI, 0.9*Math.PI); ctx.stroke();
}
function blob(ctx,x,y,r,ph){
  ctx.beginPath();
  const pts=8;
  for(let i=0;i<=pts;i++){
    const a = (i/pts)*Math.PI*2;
    const wob = 1 + Math.sin(a*3+ph)*0.04 + Math.cos(a*2+ph*0.8)*0.03;
    const px = x + Math.cos(a)*r*wob;
    const py = y + Math.sin(a)*r*wob*0.88;
    if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  }
  ctx.closePath();
}
function mix(a,b,t){ // hex colors
  const pa=parseInt(a.slice(1),16), pb=parseInt(b.slice(1),16);
  const ar=(pa>>16)&255, ag=(pa>>8)&255, ab=pa&255;
  const br=(pb>>16)&255, bg=(pb>>8)&255, bb=pb&255;
  const rr=Math.round(ar+(br-ar)*t), rg=Math.round(ag+(bg-ag)*t), rb=Math.round(ab+(bb-ab)*t);
  return '#'+[rr,rg,rb].map(v=>v.toString(16).padStart(2,'0')).join('');
}

function setGardenDuration(sec, el){
  garden.duration=sec; garden.left=sec;
  if(!garden.running) { clearTimeout(garden.cycleId); garden.phase='ready'; }
  document.querySelectorAll('[data-gdur]').forEach(c=>c.classList.toggle('active', Number(c.dataset.gdur)===sec));
  updateGardenUI();
}
function updateGardenUI(){
  const m=Math.floor(garden.left/60), s=garden.left%60;
  const pill=document.getElementById('gardenTimerPill'); if(pill) pill.textContent = m+':'+String(s).padStart(2,'0');
  const btn=document.getElementById('breathBtn'); if(btn) btn.textContent = garden.running ? 'Pausa' : (garden.phase==='ready'||garden.phase==='done' ? 'Empezar' : 'Continuar');
  const guide=document.getElementById('breathGuide'); if(guide) guide.classList.toggle('hidden', !garden.guide);
  const gbtn=document.getElementById('btnGuideToggle'); if(gbtn){ gbtn.textContent='Guía: '+(garden.guide?'sí':'no'); gbtn.classList.toggle('active', garden.guide); }
  const sbtn=document.getElementById('btnSoundToggle'); if(sbtn){ sbtn.textContent='Pad Lydian: '+(garden.sound?'sí':'no'); sbtn.classList.toggle('active', garden.sound); }
  const rbtn=document.getElementById('btnRainToggle'); if(rbtn){ rbtn.textContent='Lluvia: '+(garden.rain?'sí':'no'); rbtn.classList.toggle('active', garden.rain); }
  const vbtn=document.getElementById('btnGardenView'); if(vbtn){ vbtn.textContent = garden.onlyView ? 'Con guía' : 'Solo ver'; vbtn.classList.toggle('active', garden.onlyView); }
  const hint=document.getElementById('modeHint'); if(hint){ hint.textContent = garden.mode==='presueno' ? 'Pre-sueño: exhala más largo para bajar activación (4-6).' : 'Pre-tarea: respiración balanceada para enfocarte con calma (4-4).'; }
}
function toggleGuide(){ garden.guide=!garden.guide; updateGardenUI(); }
function toggleGardenOnly(){
  garden.onlyView=!garden.onlyView;
  if(garden.onlyView){ garden.guide=false; clearTimeout(garden.cycleId); setGuideText('Mira','Solo observa el jardín'); document.getElementById('breathCircle').className='breath-circle'; }
  else { garden.guide=true; if(garden.running){ garden.phase='ready'; runBreathPhase(); } else { setGuideText('Listo','Toca “Empezar”'); } }
  updateGardenUI();
}
function setGardenMode(mode, el){
  garden.mode = mode;
  if(mode==='presueno'){ garden.inhaleSec=4; garden.exhaleSec=6; }
  else { garden.inhaleSec=4; garden.exhaleSec=4; }
  document.querySelectorAll('[data-gmode]').forEach(c=>c.classList.toggle('active', c.dataset.gmode===mode));
  // if running, restart cycle gently at next inhale
  if(garden.running && !garden.onlyView){ clearTimeout(garden.cycleId); garden.phase='ready'; runBreathPhase(); }
  updateGardenUI();
}
function toggleGardenSound(){
  garden.sound=!garden.sound;
  if(garden.sound) startPad(); else stopPad();
  updateGardenUI();
}
let rainGain=null, rainSource=null;
function toggleRain(){
  garden.rain=!garden.rain;
  if(garden.rain) startRain(); else stopRain();
  updateGardenUI();
}
function startRain(){
  if(!garden.rain || rainGain) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
    if(!audioCtx) audioCtx = new AC();
    if(audioCtx.state==='suspended') audioCtx.resume().catch(()=>{});
    // create soft noise buffer
    const len = audioCtx.sampleRate * 2;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    // pink-ish noise
    let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
    for(let i=0;i<len;i++){
      const white = Math.random()*2-1;
      b0 = 0.99886*b0 + white*0.0555179;
      b1 = 0.99332*b1 + white*0.0750759;
      b2 = 0.96900*b2 + white*0.1538520;
      b3 = 0.86650*b3 + white*0.3104856;
      b4 = 0.55000*b4 + white*0.5329522;
      b5 = -0.7616*b5 - white*0.0168980;
      const pink = (b0+b1+b2+b3+b4+b5+b6 + white*0.5362) * 0.08;
      b6 = white*0.115926;
      data[i]=pink;
    }
    rainSource = audioCtx.createBufferSource();
    rainSource.buffer = buf; rainSource.loop = true;
    const lp = audioCtx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1800;
    const hp = audioCtx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=120;
    rainGain = audioCtx.createGain(); rainGain.gain.value=0.0001;
    rainSource.connect(hp); hp.connect(lp); lp.connect(rainGain); rainGain.connect(audioCtx.destination);
    rainSource.start();
    rainGain.gain.setTargetAtTime(0.18, audioCtx.currentTime, 1.5);
  }catch(e){ /* no audio */ }
}
function stopRain(){
  try{
    if(rainGain && audioCtx){
      rainGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.3);
      const oldG=rainGain, oldS=rainSource; rainGain=null; rainSource=null;
      setTimeout(()=>{ try{ oldS.stop(); oldG.disconnect(); }catch(e){} }, 1200);
    }
  }catch(e){ rainGain=null; rainSource=null; }
}
function toggleBreath(){
  if(garden.running){ pauseGarden(); return; }
  startGarden();
}
function startGarden(){
  if(garden.phase==='done'){ garden.left=garden.duration; garden.phase='ready'; }
  garden.running=true;
  document.getElementById('gardenMsg').textContent='';
  document.getElementById('gardenCheckin').style.display='none';
  if(garden.sound) startPad();
  if(garden.rain) startRain();
  if(garden.left<=0) garden.left=garden.duration;
  // start countdown
  clearInterval(garden.tId);
  garden.tId = setInterval(()=>{
    if(!garden.running) return;
    garden.left = Math.max(0, garden.left-1);
    updateGardenUI();
    if(garden.left<=0){ finishGarden(); }
  }, 1000);
  if(garden.onlyView){ setGuideText('Mira','Solo observa el jardín'); }
  else { runBreathPhase(); }
  updateGardenUI();
}
function pauseGarden(){
  garden.running=false; clearInterval(garden.tId); clearTimeout(garden.cycleId);
  stopPad(); stopRain();
  setGuideText('Pausa','Cuando quieras, seguimos');
  const bc=document.getElementById('breathCircle'); bc.className='breath-circle'; bc.style.transition='';
  updateGardenUI();
}
function resetGarden(){
  pauseGarden();
  garden.left=garden.duration; garden.phase='ready'; garden.calm=0.55; garden.breath=0;
  setGuideText('Listo','Toca “Empezar”');
  document.getElementById('breathCount').textContent='';
  document.getElementById('gardenMsg').textContent='';
  document.getElementById('gardenCheckin').style.display='none';
  updateGardenUI();
}
function finishGarden(){
  garden.running=false; clearInterval(garden.tId); clearTimeout(garden.cycleId);
  garden.phase='done'; garden.left=0;
  stopPad(); stopRain();
  setGuideText('Bien','Lo hiciste a tu ritmo');
  const bc2=document.getElementById('breathCircle'); bc2.className='breath-circle'; bc2.style.transition='';
  const msg=document.getElementById('gardenMsg');
  msg.textContent='Pausa completa. ¿Cómo se siente tu cuerpo? Cuando quieras, puedes ir a tu rutina.';
  speak('Muy bien. Pausa completa.');
  document.getElementById('gardenCheckin').style.display='block';
  updateGardenUI();
}
function setGuideText(main, sub){
  const t=document.getElementById('breathText'); if(t) t.textContent=main;
  const s=document.getElementById('breathSub'); if(s) s.textContent=sub;
}
function runBreathPhase(){
  if(!garden.running || garden.onlyView) return;
  const circle=document.getElementById('breathCircle');
  const inS = garden.inhaleSec || 4;
  const outS = garden.exhaleSec || 4;
  const count = (n)=> Array.from({length:n},(_,i)=>i+1).join('  ');
  if(garden.phase==='ready' || garden.phase==='exhale' || garden.phase==='pause'){
    garden.phase='inhale';
    circle.style.transition = `transform ${inS}s ease-in-out, background-color ${inS}s ease`;
    circle.className='breath-circle grow';
    setGuideText('Inhala','despacio... '+count(inS));
    garden.cycleId = setTimeout(()=>{ if(garden.running) runBreathPhase(); }, inS*1000);
  } else if(garden.phase==='inhale'){
    garden.phase='exhale';
    circle.style.transition = `transform ${outS}s ease-in-out, background-color ${outS}s ease`;
    circle.className='breath-circle shrink';
    setGuideText('Exhala','suave... '+count(outS));
    garden.cycleId = setTimeout(()=>{ if(garden.running) { garden.phase='pause'; runBreathPhase(); } }, outS*1000);
  }
}
/* Sound (gentle C Lydian pad, opt-in) */
function startPad(){
  if(!garden.sound || padGain) return;
  try{
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
    if(!audioCtx) audioCtx = new AC();
    if(audioCtx.state==='suspended') { try{ audioCtx.resume(); }catch(e){} }
    padGain = audioCtx.createGain(); padGain.gain.value = 0.0001;
    padGain.connect(audioCtx.destination);
    const freqs = [130.81, 164.81, 196.00, 246.94, 293.66, 369.99]; // C3 E3 G3 B3 D4 F#4 (C Lydian)
    padOscs = freqs.map((f,i)=>{
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type='sine'; o.frequency.value=f;
      g.gain.value = 0.055 / (1 + i*0.25); // suave pero audible
      o.connect(g); g.connect(padGain); o.start();
      return {o,g};
    });
    // slow fade in
    padGain.gain.setTargetAtTime(0.7, audioCtx.currentTime, 1.2);
  }catch(e){ /* no audio */ }
}
function stopPad(){
  try{
    if(padGain && audioCtx){
      padGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.3);
      const old = padGain, oldOscs = padOscs; padGain=null; padOscs=[];
      setTimeout(()=>{ try{ oldOscs.forEach(x=>x.o.stop()); old.disconnect(); }catch(e){} }, 1200);
    }
  }catch(e){ padGain=null; padOscs=[]; }
}
function recordCheckin(moment, kind, label){
  if(!Array.isArray(state.checkins)) state.checkins=[];
  state.checkins.push({date:todayStr(), ts:Date.now(), moment, kind, label: label||kind});
  // keep last 120
  if(state.checkins.length>120) state.checkins = state.checkins.slice(-120);
  saveState();
}

function pickCheckinBefore(kind, label){
  document.querySelectorAll('[data-before]').forEach(b=>b.classList.toggle('selected', b.dataset.before===kind));
  const msgs={alto:'Gracias por notarlo. Vamos a ir suave, a tu ritmo.', medio:'Gracias por notarlo. Vamos paso a paso.', calma:'Qué bueno notarlo. Vamos a cuidar esa calma.'};
  const el = document.getElementById('checkinBeforeMsg');
  if(el) el.textContent = (msgs[kind] || 'Gracias por notarlo.') + ' (Guardado en este dispositivo.)';
  recordCheckin('antes', kind, label);
  speak(msgs[kind] || 'Gracias por notarlo.');
}

function pickCheckin(kind, label){
  document.querySelectorAll('[data-after]').forEach(b=>b.classList.toggle('selected', b.dataset.after===kind));
  const msgs={alto:'Gracias por notarlo. Está bien sentir mucha energía. Podemos ir suave.', medio:'Gracias. Estar en medio también está bien.', calma:'Qué bonito. Llevamos esta calma con nosotros.'};
  document.getElementById('checkinMsg').textContent = msgs[kind] || 'Gracias por notarlo.';
  recordCheckin('despues', kind, label);
  speak(msgs[kind]);
}

function sayPause(text){ document.getElementById('pauseMsg').textContent = text; speak(text); }

/* ESTADO / SEMAFORO */
function pickEstado(kind){
  const btns = document.querySelectorAll('.estado-btn');
  const map = {alto:0, medio:1, calma:2, nose:-1};
  btns.forEach((b,i)=>b.classList.toggle('selected', i===map[kind]));
  const res = document.getElementById('estadoResult');
  const title = document.getElementById('estadoResultTitle');
  const text = document.getElementById('estadoResultText');
  const helps = document.getElementById('estadoHelps');
  const after = document.getElementById('estadoAfter');
  res.style.display='block';

  const data = {
    alto: {
      title:'Kiki / Con mucha energía',
      text:'Veo que tu cuerpo está con mucha energía. Gracias por avisar. Está bien. Podemos elegir una ayuda.',
      after:'Cuando baje un poco, puedes volver a elegir cómo te sientes.',
      options:[
        {icon:'◌', label:'Respirar en el jardín', desc:'Pausa suave 1–3 min', action:"go('calm')"},
        {icon:'🛋️', label:'Rincón tranquilo', desc:'Un momento en calma', action:"sayEstado('Ir a un rincón tranquilo por un momento. Estoy aquí contigo.')"},
        {icon:'🛏️', label:'Apretar almohada', desc:'Fuerte, luego suave', action:"sayEstado('Apretar una almohada. Fuerte... y luego suave.')"},
        {icon:'💧', label:'Tomar agua', desc:'Un sorbo lento', action:"sayEstado('Tomar agua. Un sorbo lento.')"},
      ]
    },
    medio: {
      title:'En medio',
      text:'Veo que estás en medio. Gracias por avisar. Podemos elegir un paso pequeño y claro.',
      after:'Un paso a la vez es suficiente.',
      options:[
        {icon:'◎', label:'Una cosa a la vez', desc:'Un paso corto, sin presión', action:"go('foco')"},
        {icon:'◷', label:'Primero / Después', desc:'Un paso claro', action:"go('routine')"},
        {icon:'◌', label:'Pausa corta en el jardín', desc:'1 minuto para volver', action:"go('calm')"},
        {icon:'▣', label:'Usar tablero para comunicar', desc:'Decir lo que necesito', action:"go('caa')"},
      ]
    },
    calma: {
      title:'Bouba / Calma',
      text:'Qué bueno notarlo. Tu cuerpo está en calma. Puedes elegir algo suave o seguir así.',
      after:'Llevar esta calma también está bien.',
      options:[
        {icon:'✦', label:'Hacer una actividad', desc:'Corta y suave', action:"go('activities')"},
        {icon:'◷', label:'Hacer una rutina', desc:'Primero / Después', action:"go('routine')"},
        {icon:'▣', label:'Tablero para comunicar', desc:'Compartir cómo me siento', action:"go('caa')"},
      ]
    },
    nose: {
      title:'Está bien no saber',
      text:'No hace falta saberlo ahora. Podemos probar una pausa suave o simplemente seguir.',
      after:'Puedes volver cuando quieras.',
      options:[
        {icon:'◌', label:'Pausa suave en el jardín', desc:'Solo mirar o respirar', action:"go('calm')"},
        {icon:'💧', label:'Tomar agua', desc:'Un sorbo lento', action:"sayEstado('Tomar agua. Un sorbo lento.')"},
        {icon:'🏠', label:'Rincón tranquilo', desc:'Un momento', action:"sayEstado('Ir a un rincón tranquilo por un momento.')"},
      ]
    }
  };
  const d = data[kind] || data.nose;
  title.textContent = d.title;
  text.textContent = d.text;
  after.textContent = d.after;
  helps.innerHTML = '';
  d.options.forEach(o=>{
    const b = document.createElement('button');
    b.className='help-opt';
    b.innerHTML = `<span>${o.icon}</span><div>${o.label}<small>${o.desc}</small></div>`;
    b.onclick = ()=>{ eval(o.action); };
    helps.appendChild(b);
  });
  speak(d.text);
  recordCheckin('estado', kind, d.title);
  const count = (state.checkins||[]).filter(c=>c.date===todayStr() && c.moment==='estado').length;
  after.textContent = d.after + (count ? ` (Registrado en este dispositivo.)` : '');
  res.scrollIntoView({behavior:'smooth', block:'nearest'});
}
function sayEstado(text){
  document.getElementById('estadoAfter').textContent = text;
  speak(text);
}

/* SETTINGS *//* SETTINGS */
function renderSettings(){
  document.getElementById('setName').value = state.profile.name||'';
  document.getElementById('setAge').value = state.profile.age||'';
  document.getElementById('g_lenguaje').checked = (state.profile.goals||[]).includes('lenguaje');
  document.getElementById('g_atencion').checked = (state.profile.goals||[]).includes('atencion');
  document.getElementById('g_regulacion').checked = (state.profile.goals||[]).includes('regulacion');
  document.getElementById('setBigText').checked = !!state.settings.bigText;
  document.getElementById('setContrast').checked = !!state.settings.contrast;
  document.getElementById('setAudio').checked = state.settings.audio!==false;
}
function saveSettings(){
  state.profile.name = document.getElementById('setName').value.trim();
  state.profile.age = document.getElementById('setAge').value;
  const goals=[]; if(document.getElementById('g_lenguaje').checked) goals.push('lenguaje');
  if(document.getElementById('g_atencion').checked) goals.push('atencion');
  if(document.getElementById('g_regulacion').checked) goals.push('regulacion');
  state.profile.goals=goals;
  state.settings.bigText = document.getElementById('setBigText').checked;
  state.settings.contrast = document.getElementById('setContrast').checked;
  state.settings.audio = document.getElementById('setAudio').checked;
  saveState(); applyA11y(); renderHome();
  document.getElementById('settingsMsg').textContent = 'Guardado en este dispositivo.';
}
function applyA11y(){
  document.body.classList.toggle('big-text', !!state.settings.bigText);
  document.body.classList.toggle('high-contrast', !!state.settings.contrast);
}
function clearData(){
  if(!confirm('¿Borrar perfil y progreso guardado en este dispositivo?')) return;
  localStorage.removeItem(STATE_KEY); state=defaultState(); applyA11y(); renderSettings(); renderHome();
  document.getElementById('settingsMsg').textContent = 'Datos borrados de este dispositivo.';
}

function clearCheckins(){
  if(!confirm('¿Borrar el registro de estados guardado en este dispositivo?')) return;
  state.checkins = [];
  saveState();
  renderCheckinSummary();
}

function renderCheckinSummary(){
  const el = document.getElementById('checkinSummary');
  if(!el) return;
  const items = (state.checkins||[]).slice().reverse();
  if(!items.length){
    el.innerHTML = '<p class="muted small">Aún no hay registros. Cuando uses "¿Cómo estoy?" o la pausa del jardín, podrás ver aquí un resumen suave.</p>';
    return;
  }
  const last7 = items.filter(c=>{ const d=new Date(c.ts||Date.now()); return (Date.now()-d.getTime()) < 7*86400000; });
  const counts = {alto:0, medio:0, calma:0, nose:0};
  last7.forEach(c=>{ counts[c.kind] = (counts[c.kind]||0)+1; });
  const label = {alto:'Con energía (Kiki)', medio:'En medio', calma:'Calma (Bouba)', nose:'No sé'};
  const recent = items.slice(0,5).map(c=>{
    const when = new Date(c.ts||Date.now());
    const hh = String(when.getHours()).padStart(2,'0')+':'+String(when.getMinutes()).padStart(2,'0');
    const mom = {antes:'antes de pausa', despues:'después de pausa', estado:'¿Cómo estoy?'}[c.moment] || c.moment;
    return `<li><span class="reg-dot ${c.kind}"></span><span>${c.date} ${hh} · ${mom}: <strong>${label[c.kind]||c.kind}</strong></span></li>`;
  }).join('');
  el.innerHTML = `
    <div class="reg-stats">
      <div class="reg-stat"><div class="reg-num">${last7.length}</div><div class="reg-lbl">registros (7 días)</div></div>
      <div class="reg-stat"><div class="reg-num">${counts.calma||0}</div><div class="reg-lbl">calma</div></div>
      <div class="reg-stat"><div class="reg-num">${counts.medio||0}</div><div class="reg-lbl">en medio</div></div>
      <div class="reg-stat"><div class="reg-num">${counts.alto||0}</div><div class="reg-lbl">mucha energía</div></div>
    </div>
    <p class="muted small" style="margin:10px 0 6px"><strong>Últimos registros</strong></p>
    <ul class="reg-list">${recent}</ul>
    <p class="muted small" style="margin-top:10px">Esto no es diagnóstico. Solo ayuda a notar patrones con cariño.</p>`;
}

/* INIT */
function init(){
  applyA11y();
  renderHome();
  // load voices
  if('speechSynthesis' in window) window.speechSynthesis.getVoices();
  // service worker
  if('serviceWorker' in navigator){ navigator.serviceWorker.register('./sw.js').catch(()=>{}); }
}
window.addEventListener('load', init);
