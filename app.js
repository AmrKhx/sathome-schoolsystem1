// ══ DATA ══
let currentRole='student';
let currentUser={name:'Ahmed Hassan',email:''};
let notifOpen=false;

const NAVS={
  student:[
    {id:'dashboard',label:'Dashboard',icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'},
    {id:'courses',label:'My Courses',icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'},
    {id:'practice',label:'Practice Tests',icon:'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2'},
    {id:'progress',label:'Score Progress',icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'},
    {id:'schedule',label:'Schedule',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
    {id:'profile',label:'My Profile',icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
  ],
  instructor:[
    {id:'dashboard',label:'Dashboard',icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'},
    {id:'instructor',label:'My Students',icon:'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z'},
    {id:'courses',label:'My Lessons',icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'},
    {id:'schedule',label:'Schedule',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
    {id:'progress',label:'Student Scores',icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'},
    {id:'profile',label:'My Profile',icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
  ],
  parent:[
    {id:'parent',label:'Overview',icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'},
    {id:'progress',label:'Score Reports',icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'},
    {id:'schedule',label:'Schedule',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
    {id:'profile',label:'My Profile',icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'},
  ],
  admin:[
    {id:'dashboard',label:'Dashboard',icon:'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'},
    {id:'admin',label:'Admin Panel',icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'},
    {id:'courses',label:'Courses',icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253'},
    {id:'schedule',label:'Schedule',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'},
    {id:'profile',label:'Settings',icon:'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z'},
  ]
};

const DASH_STATS={
  student:[
    {n:'1320',l:'SAT Score',icon:'M13 10V3L4 14h7v7l9-11h-7z',c:'var(--red)',b:'var(--red-light)',badge:'+80',bt:'up'},
    {n:'12',l:'Lessons Done',icon:'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',c:'var(--blue)',b:'var(--blue-light)',badge:'+2',bt:'up'},
    {n:'38h',l:'Study Time',icon:'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',c:'var(--gold)',b:'var(--gold-light)',badge:'streak',bt:'neu'},
    {n:'248',l:'Questions Done',icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',c:'var(--green)',b:'var(--green-light)',badge:'78%',bt:'up'}
  ],
  instructor:[
    {n:'312',l:'My Students',icon:'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',c:'var(--blue)',b:'var(--blue-light)',badge:'+5',bt:'up'},
    {n:'4.9★',l:'Rating',icon:'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z',c:'var(--gold)',b:'var(--gold-light)',badge:'top',bt:'neu'},
    {n:'14',l:'Active Lessons',icon:'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',c:'var(--green)',b:'var(--green-light)',badge:'+1',bt:'up'},
    {n:'3',l:'Sessions Left',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',c:'var(--blue)',b:'var(--blue-light)',badge:'this wk',bt:'neu'}
  ],
  parent:[
    {n:'1',l:'Children Enrolled',icon:'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',c:'var(--blue)',b:'var(--blue-light)',badge:'active',bt:'up'},
    {n:'1320',l:"Ahmed's Score",icon:'M13 10V3L4 14h7v7l9-11h-7z',c:'var(--red)',b:'var(--red-light)',badge:'+80',bt:'up'},
    {n:'Apr 5',l:'Next Mock Test',icon:'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',c:'var(--gold)',b:'var(--gold-light)',badge:'soon',bt:'neu'},
    {n:'38h',l:'Study Hours',icon:'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',c:'var(--green)',b:'var(--green-light)',badge:'↑',bt:'up'}
  ],
  admin:[
    {n:'2,418',l:'Students',icon:'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',c:'var(--blue)',b:'var(--blue-light)',badge:'+12',bt:'up'},
    {n:'62',l:'Instructors',icon:'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',c:'var(--green)',b:'var(--green-light)',badge:'+3',bt:'up'},
    {n:'EGP 284k',l:'Monthly Revenue',icon:'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',c:'var(--gold)',b:'var(--gold-light)',badge:'+8%',bt:'up'},
    {n:'1,382',l:'Avg Platform Score',icon:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',c:'var(--red)',b:'var(--red-light)',badge:'↑',bt:'up'}
  ]
};

// ══ FLOATING DOTS (auth left) ══
const dotsEl=document.getElementById('al-dots');
for(let i=0;i<12;i++){
  const d=document.createElement('div');d.className='al-dot';
  const s=Math.random()*16+6;
  d.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*100}%;bottom:-${s}px;animation-duration:${Math.random()*12+8}s;animation-delay:${Math.random()*-14}s;`;
  dotsEl.appendChild(d);
}

// ══ ROLE SELECTION ══
function setRole(role,el){
  currentRole=role;
  document.querySelectorAll('.role-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('course-field').style.display=role==='student'?'block':'none';
}

// ══ AUTH TABS ══
function switchAuthTab(tab){
  document.querySelectorAll('.auth-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.form-pane').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.auth-tab')[tab==='in'?0:1].classList.add('active');
  document.getElementById('pane-'+tab).classList.add('active');
  document.getElementById('ac-title').textContent=tab==='in'?'Welcome Back':'Create Account';
  document.getElementById('ac-sub').textContent=tab==='in'?'Choose your role and sign in':'Register for SAT Home';
}

// ══ PASSWORD ══
function togglePw(id,btn){const i=document.getElementById(id);i.type=i.type==='password'?'text':'password'}

// ══ LOADING ══
function setLoading(btnId,lblId,spinId,on){
  document.getElementById(btnId).disabled=on;
  document.getElementById(lblId).style.display=on?'none':'block';
  document.getElementById(spinId).style.display=on?'block':'none';
}

// ══ SIGN IN ══
function doSignIn(){
  const email=document.getElementById('in-email').value.trim();
  const pass=document.getElementById('in-pass').value;
  const msg=document.getElementById('in-msg');msg.className='msg';
  if(!email||!pass){msg.className='msg err';msg.textContent='Please fill in all fields.';return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){msg.className='msg err';msg.textContent='Please enter a valid email.';return}
  setLoading('btn-in','in-lbl','in-spin',true);
  const name=email.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
  currentUser={name,email,role:currentRole};
  setTimeout(()=>{setLoading('btn-in','in-lbl','in-spin',false);bootApp()},1500);
}

// ══ REGISTER ══
function doRegister(){
  const fn=document.getElementById('up-fn').value.trim();
  const ln=document.getElementById('up-ln').value.trim();
  const email=document.getElementById('up-email').value.trim();
  const pw=document.getElementById('up-pw').value;
  const msg=document.getElementById('up-msg');msg.className='msg';
  if(!fn||!ln||!email||!pw){msg.className='msg err';msg.textContent='Please fill in all fields.';return}
  if(pw.length<8){msg.className='msg err';msg.textContent='Password must be 8+ characters.';return}
  setLoading('btn-up','up-lbl','up-spin',true);
  currentUser={name:fn+' '+ln,email,role:currentRole};
  setTimeout(()=>{setLoading('btn-up','up-lbl','up-spin',false);bootApp()},1700);
}

// ══ BOOT APP ══
function bootApp(){
  const name=currentUser.name;
  const initials=name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  const roleLabels={student:'SAT Advanced Student',instructor:'Math Instructor',parent:'Parent / Guardian',admin:'Platform Administrator'};

  // Personalize
  document.getElementById('uc-av').textContent=initials;
  document.getElementById('ph-avatar').textContent=initials;
  document.getElementById('uc-name').textContent=name;
  document.getElementById('ws-name').textContent=name.split(' ')[0];
  document.getElementById('ph-name').textContent=name;
  document.getElementById('uc-role-txt').textContent=roleLabels[currentRole];
  document.getElementById('sb-role-badge').textContent=currentRole.charAt(0).toUpperCase()+currentRole.slice(1);

  const sb=document.getElementById('tb-score-badge');
  if(currentRole==='admin'){sb.style.display='none'}
  else if(currentRole==='parent'){sb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px;height:13px"><path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg> 1 Child'}
  else{sb.style.display='flex'}

  buildNav(currentRole);
  buildStats(currentRole);
  buildStudentsTable();
  buildScoreHistory();
  buildCalendar();
  buildScoreChart();

  const now=new Date();
  document.getElementById('tb-date').textContent=now.toLocaleDateString('en-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  setInterval(()=>{document.getElementById('tb-time').textContent=new Date().toLocaleTimeString('en-EG',{hour:'2-digit',minute:'2-digit'})},1000);

  navigate(NAVS[currentRole][0].id);
  document.getElementById('auth-layer').classList.add('hidden');
  document.getElementById('app-layer').classList.add('visible');
  showToast('👋 Welcome, '+name.split(' ')[0]+'!');
}

// ══ BUILD NAV ══
function buildNav(role){
  const c=document.getElementById('nav-container');c.innerHTML='';
  const items=NAVS[role];const half=Math.ceil(items.length/2);
  const secs={student:['Main','Learning'],instructor:['Main','Teaching'],parent:['Main'],admin:['Main','Management']};
  const s=secs[role]||['Menu'];
  c.innerHTML='<div class="sb-section">'+s[0]+'</div>';
  items.slice(0,half).forEach(item=>{
    c.innerHTML+=`<div class="nav-item" onclick="navigate('${item.id}',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}"/></svg>${item.label}</div>`;
  });
  if(items.length>half){
    c.innerHTML+='<div class="sb-section">'+(s[1]||'More')+'</div>';
    items.slice(half).forEach(item=>{
      c.innerHTML+=`<div class="nav-item" onclick="navigate('${item.id}',this)"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="${item.icon}"/></svg>${item.label}</div>`;
    });
  }
}

// ══ NAVIGATE ══
function navigate(id,el){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const sc=document.getElementById('screen-'+id);if(sc)sc.classList.add('active');
  if(el)el.classList.add('active');
  else document.querySelectorAll('.nav-item').forEach(n=>{if(n.textContent.trim()===getLbl(id))n.classList.add('active')});
  document.getElementById('tb-title').textContent=getLbl(id);
  document.getElementById('content-area').scrollTop=0;
}
function getLbl(id){for(const r of Object.values(NAVS))for(const i of r)if(i.id===id)return i.label;return id}

// ══ STATS ══
function buildStats(role){
  const stats=DASH_STATS[role]||DASH_STATS.student;
  document.getElementById('dash-stats').innerHTML=stats.map(s=>`
    <div class="stat-c">
      <div class="sc-top">
        <div class="sc-icon" style="background:${s.b}"><svg viewBox="0 0 24 24" fill="none" stroke="${s.c}" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="${s.icon}"/></svg></div>
        <span class="sc-badge ${s.bt}">${s.badge}</span>
      </div>
      <h3>${s.n}</h3><p>${s.l}</p>
    </div>`).join('');
}

// ══ STUDENTS TABLE ══
function buildStudentsTable(){
  const students=[
    {n:'Ahmed Hassan',e:'ahmed@example.com',course:'Advanced',score:1320,prog:72,status:'Active'},
    {n:'Layla Ibrahim',e:'layla@example.com',course:'Advanced',score:1410,prog:85,status:'Active'},
    {n:'Omar Saleh',e:'omar@example.com',course:'Elite 1550+',score:1520,prog:91,status:'Active'},
    {n:'Mariam Fathy',e:'mariam@example.com',course:'Foundation',score:1080,prog:30,status:'Inactive'},
    {n:'Youssef Ali',e:'youssef@example.com',course:'Intermediate',score:1240,prog:55,status:'Active'},
    {n:'Sara Mostafa',e:'sara@example.com',course:'Advanced',score:1380,prog:68,status:'Active'},
  ];
  document.getElementById('students-tbody').innerHTML=students.map(s=>`
    <tr>
      <td><div class="td-flex"><div class="td-av">${s.n.split(' ').map(x=>x[0]).join('')}</div><div><div style="font-weight:600">${s.n}</div><div style="font-size:.7rem;color:var(--text3)">${s.e}</div></div></div></td>
      <td>${s.course}</td>
      <td style="font-family:'Playfair Display',serif;font-weight:700;color:var(--blue)">${s.score}</td>
      <td><div style="min-width:80px"><div class="pb"><div class="pb-fill" style="width:${s.prog}%;background:linear-gradient(90deg,var(--blue),var(--sky))"></div></div><div style="font-size:.65rem;color:var(--text3);margin-top:2px">${s.prog}%</div></div></td>
      <td><span class="tag ${s.status==='Active'?'done':'pending'}">${s.status}</span></td>
      <td><div style="display:flex;gap:6px"><button class="action-btn ab-blue" onclick="showToast('👁 Viewing ${s.n}')">View</button><button class="action-btn ab-red" onclick="showToast('✏️ Edit ${s.n}')">Edit</button></div></td>
    </tr>`).join('');
}

// ══ SCORE HISTORY ══
function buildScoreHistory(){
  const history=[
    {date:'Mar 24, 2026',name:'Mock Test #2',score:1320,change:'+60',pos:true,w:82},
    {date:'Feb 15, 2026',name:'Mock Test #1',score:1260,change:'+20',pos:true,w:75},
    {date:'Jan 28, 2026',name:'Diagnostic Test',score:1240,change:'baseline',pos:false,w:72},
  ];
  document.getElementById('score-history').innerHTML=history.map(h=>`
    <div class="score-history-item">
      <div class="shi-date">${h.date}</div>
      <div style="flex:1;font-size:.82rem;font-weight:500;padding:0 12px;color:var(--text)">${h.name}</div>
      <div class="shi-bar-wrap" style="flex:2"><div class="pb"><div class="pb-fill" style="width:${h.w}%;background:linear-gradient(90deg,var(--blue),var(--sky))"></div></div></div>
      <div class="shi-score">${h.score}</div>
      <div class="shi-change ${h.pos?'pos':''}">${h.change}</div>
    </div>`).join('');
}

// ══ CALENDAR ══
function buildCalendar(){
  const g=document.getElementById('cal-grid');
  const days=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  const events=[2,5,6,8,12,15,20,22,28];
  let html=days.map(d=>`<div class="cal-head">${d}</div>`).join('');
  for(let i=0;i<3;i++)html+=`<div class="cal-day empty"></div>`;
  for(let d=1;d<=30;d++){
    const isToday=d===1;
    const hasEv=events.includes(d);
    html+=`<div class="cal-day ${isToday?'today':''} ${hasEv?'has-event':''}" onclick="showToast('📅 Apr ${d}, 2026')">${d}</div>`;
  }
  g.innerHTML=html;
}

// ══ SCORE CHART ══
function buildScoreChart(){
  const svg=document.getElementById('score-chart');
  const data=[1100,1160,1200,1240,1260,1320];
  const labels=['Oct','Nov','Dec','Jan','Feb','Mar'];
  const w=svg.clientWidth||480;const h=140;
  const min=1050,max=1400,pad=28;
  const xs=data.map((_,i)=>pad+(i/(data.length-1))*(w-2*pad));
  const ys=data.map(v=>h-pad-(v-min)/(max-min)*(h-2*pad));
  const poly=xs.map((x,i)=>`${x},${ys[i]}`).join(' ');
  const area=`${xs[0]},${h} `+xs.map((x,i)=>`${x},${ys[i]}`).join(' ')+` ${xs[xs.length-1]},${h}`;
  let html=`<defs><linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2B8DD6" stop-opacity=".15"/><stop offset="100%" stop-color="#2B8DD6" stop-opacity="0"/></linearGradient></defs>`;
  html+=`<polygon points="${area}" fill="url(#cg2)"/>`;
  html+=`<polyline points="${poly}" fill="none" stroke="#2B8DD6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  data.forEach((v,i)=>{
    html+=`<circle cx="${xs[i]}" cy="${ys[i]}" r="4" fill="#2B8DD6" stroke="#fff" stroke-width="2"/>`;
    html+=`<text x="${xs[i]}" y="${h-3}" text-anchor="middle" fill="var(--text3)" font-size="10" font-family="Sora">${labels[i]}</text>`;
    if(i===data.length-1)html+=`<text x="${xs[i]}" y="${ys[i]-10}" text-anchor="middle" fill="#2B8DD6" font-size="11" font-weight="700" font-family="Sora">${v}</text>`;
  });
  svg.innerHTML=html;
}

// ══ ADMIN TABS ══
function setAdminTab(id,el){
  document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.admin-sub').forEach(s=>s.classList.remove('active'));
  el.classList.add('active');document.getElementById('atab-'+id).classList.add('active');
}

// ══ NOTIFICATIONS ══
function toggleNotif(){
  notifOpen=!notifOpen;
  document.getElementById('notif-panel').classList.toggle('open',notifOpen);
}
document.addEventListener('click',e=>{if(!document.getElementById('notif-btn').contains(e.target)){notifOpen=false;document.getElementById('notif-panel').classList.remove('open')}});

// ══ LOGOUT ══
function doLogout(){
  if(!confirm('Sign out of SAT Home?'))return;
  document.getElementById('app-layer').classList.remove('visible');
  document.getElementById('auth-layer').classList.remove('hidden');
  document.getElementById('in-email').value='';document.getElementById('in-pass').value='';
  document.getElementById('in-msg').className='msg';
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById('screen-dashboard').classList.add('active');
}

// ══ TOAST ══
let tt;
function showToast(msg){
  const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2800);
}

// ══ ENTER KEY ══
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return;
  if(!document.getElementById('auth-layer').classList.contains('hidden')){
    if(document.getElementById('pane-in').classList.contains('active'))doSignIn();
    else doRegister();
  }
});

document.getElementById('tb-date').textContent=new Date().toLocaleDateString('en-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
