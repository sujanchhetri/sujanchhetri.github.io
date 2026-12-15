{
const P='<span class="g">sujan</span><span class="m">@</span><span class="g">delta</span><span class="m">:</span><span class="b">~</span><span class="m">$ </span>';
const steps=[
 ['whoami','<span>Sujan Chhetri</span><span class="m"> · IT Support → SysAdmin · Darwin, NT</span>'],
 ['cat skills.json','{\n  <span class="k">"running"</span>:  [<span class="s">"Ubuntu Server", "Docker", "Tailscale", "Odoo ERP"</span>],\n  <span class="k">"learning"</span>: [<span class="s">"Windows Server", "Active Directory",\n               "PowerShell", "M365", "Intune", "Azure"</span>]\n}'],
 ['ls ~/homelab','<span class="b">ad-lab/  ps-onboarding/  m365-tenant/  intune/  backup-drill/  azure/</span>'],
 ['systemctl status sujan','<span class="g">●</span> active (learning)  <span class="y">●</span> next: MD-102 → AZ-104  <span class="v">●</span> uptime: ∞']
];
const tty=document.getElementById('tty');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let html='';
const draw=(extra)=>{tty.innerHTML=html+extra};
const wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));
async function run(){
  for(const [cmd,out] of steps){
    for(let i=0;i<=cmd.length;i++){draw(P+cmd.slice(0,i)+'<span class="cur"></span>');await wait(i?55+Math.random()*50:400)}
    html+=P+cmd+'\n'+out+'\n';draw('');await wait(450);
  }
  draw(P+'<span class="cur"></span>');
}
run();

const road=[
 ['Now','Home server "delta"','Ubuntu Server, Docker and CasaOS, Tailscale, external storage','run',100],
 ['Now','Uptime monitoring (site-status)','Checks 8 of my sites every 15 minutes with GitHub Actions: uptime, response times, SSL expiry and incidents','run',100],
 ['Months 1–2','Mini company network','Windows Server, AD DS, DNS/DHCP, Group Policy','next',10],
 ['Months 1–2','PowerShell onboarding script','Bulk user creation, OUs and groups from a CSV. Script drafted, testing in the AD lab next','next',30],
 ['Months 3–4','Microsoft 365 tenant','Entra ID, Exchange Online, MFA and Conditional Access','plan',0],
 ['Months 3–4','Intune device management','Enrolment, compliance policies and app deployment','plan',0],
 ['Months 5–6','Backup and recovery drill','Scheduled backups, a test restore and a written runbook','plan',0],
 ['Months 5–6','Azure mini environment','VNets, VMs, RBAC and cost controls','plan',0]
];
const lab={run:'Running',next:'Up next',plan:'Planned'};
document.getElementById('road').innerHTML=road.map(([w,t,d,s,p])=>`<div class="ph"><div class="when">${w}</div><div><h3>${t}</h3><p>${d}</p><div class="track"><i style="--w:${p}%;width:${p}%"></i></div></div><span class="pill ${s}">${lab[s]}</span></div>`).join('');
const certs=[['Google IT Support','ok'],['Microsoft IT Support Specialist','ok'],['ITIL 4 Foundation','ok'],['MD-102 · next','nx'],['AZ-104 · planned','pl']];
document.getElementById('certs').innerHTML+=certs.map(([n,c])=>`<span class="chip ${c}">${n}</span>`).join('');
const tags=(id,a)=>document.getElementById(id).innerHTML=a.map(t=>`<span>${t}</span>`).join('');
tags('using',['Linux','Ubuntu Server','Docker','CasaOS','Tailscale','GitHub Actions','Rust','TypeScript','Odoo ERP','Microsoft 365 apps','Asset management','WordPress','PHP','JavaScript','Node.js','Git']);
tags('learning',['Windows Server','Active Directory','Group Policy','PowerShell','Entra ID','Intune','Exchange Online','Azure','Networking']);
const pj=[
 ['Najus Digital','WordPress sites, plugins and themes for small-business clients.','https://najusdigital.com','WordPress','#21759b',''],
 ['nepal-dynasties','A timeline of Nepal\'s dynasties and rulers, styled in the colours of the national flag.','https://github.com/sujanchhetri/nepal-dynasties','HTML','#e34c26',''],
 ['blog-engine','A blogging platform API built with Node.js, Express and MongoDB.','https://github.com/sujanchhetri/blog-engine','JavaScript','#f1e05a','★ 20'],
 ['Recognito','A chatbot web app using Socket.io and the Web Speech recognition API.','https://github.com/sujanchhetri/Recognito','JavaScript','#f1e05a','★ 8'],
 ['NodeAuthenticationwithPassport.js','Node.js authentication with Passport.js.','https://github.com/sujanchhetri/NodeAuthenticationwithPassport.js','JavaScript','#f1e05a','★ 8'],
 ['bitchain','A MERN app that demonstrates how a blockchain network works.','https://github.com/sujanchhetri/bitchain','JavaScript','#f1e05a','★ 3']
];
document.getElementById('pj').innerHTML=pj.map(([n,d,u,l,c,s])=>`<a class="card" href="${u}"><h3>${n}</h3><p>${d}</p><div class="meta"><span><i style="background:${c}"></i>${l}</span>${s?`<span>${s}</span>`:''}</div></a>`).join('');

/* ---------- animation layer ---------- */
document.documentElement.classList.add('js');

// staggered children
document.querySelectorAll('.rv').forEach(sec=>[...sec.querySelectorAll('.ph,.card,.job,.chip')].forEach((el,i)=>el.style.transitionDelay=(i*0.07)+'s'));

// scroll reveal (content stays visible if IntersectionObserver is missing)
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12}):null;
document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('on'));

// count-up stats
const nums=document.querySelectorAll('[data-n]');
const countIO=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;countIO.unobserve(e.target);
  const el=e.target,end=+el.dataset.n,t0=performance.now(),dur=still?0:1400;
  const tick=t=>{const k=dur?Math.min(1,(t-t0)/dur):1;el.textContent=Math.round(end*(1-(1-k)**3));if(k<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}),{threshold:.5});
nums.forEach(n=>{n.textContent='0';countIO.observe(n)});

// rotating role
const roles=['IT Support','SysAdmin in training','Homelab builder','PowerShell learner','WordPress developer'];
const roleEl=document.getElementById('role');
(async()=>{if(still)return;let r=0;await wait(2500);
  for(;;){const cur=roles[r],nxt=roles[(r+1)%roles.length];
    for(let i=cur.length;i>=0;i--){roleEl.textContent=cur.slice(0,i);await wait(35)}
    for(let i=0;i<=nxt.length;i++){roleEl.textContent=nxt.slice(0,i);await wait(70)}
    r=(r+1)%roles.length;await wait(2200)}})();

// skills ribbon
const ribbon=['Windows Server','Active Directory','PowerShell','Linux','Docker','Tailscale','Microsoft 365','Entra ID','Intune','Azure','Group Policy','Odoo ERP','Bash','Git','DNS','DHCP','Networking','Backups'];
document.getElementById('marq').innerHTML=[...ribbon,...ribbon].map(t=>`<span>${t}</span>`).join('');

// scroll progress
const prog=document.getElementById('prog');
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});

// card spotlight follows the cursor
document.querySelectorAll('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));

// network background: drifting nodes that link up, and lean towards the pointer
const cv=document.getElementById('net'),cx=cv.getContext('2d');
let W=0,H=0,pts=[],mouse={x:-999,y:-999};
const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const n=Math.round(Math.min(90,W*H/14000));pts=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,c:['#58a6ff','#d2a8ff','#3fb950'][Math.random()*3|0]}))};
const netRO=new ResizeObserver(size);netRO.observe(cv);
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top}});
cv.parentElement.addEventListener('pointerleave',()=>mouse={x:-999,y:-999});
const frame=()=>{
  cx.clearRect(0,0,W,H);
  for(const p of pts){
    const dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.hypot(dx,dy);
    if(d<160){p.vx+=dx/d*.012;p.vy+=dy/d*.012}
    p.vx*=.995;p.vy*=.995;p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  }
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
    const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
    if(d<130){cx.strokeStyle=`rgba(88,166,255,${(1-d/130)*.35})`;cx.lineWidth=1;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}
  }
  for(const p of pts){cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,1.8,0,7);cx.fill()}
  if(!still)requestAnimationFrame(frame);
};
requestAnimationFrame(frame);

/* ---------- scripts viewer ---------- */
const REPO='https://github.com/sujanchhetri/sujanchhetri.github.io/blob/main/';
const files=[
 {name:'New-LabUsers.ps1',lang:'ps',path:'scripts/lab/New-LabUsers.ps1',desc:'PowerShell · bulk-creates AD users, OUs and groups from a CSV, with -WhatIf and logging'},
 {name:'delta-backup.sh',lang:'sh',path:'scripts/lab/delta-backup.sh',desc:'Bash · nightly snapshot backup for delta, with container health checks and retention'},
 {name:'stats.py',lang:'py',path:'scripts/stats.py',desc:'Python · runs in GitHub Actions every night to refresh the stats on this page'},
 {name:'users.csv',lang:'csv',path:'scripts/lab/users.csv',desc:'Sample input for New-LabUsers.ps1 (made-up lab users)'}
];
const esc=t=>t.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KW={
 ps:'if|else|elseif|foreach|for|while|function|param|return|try|catch|finally|continue|break|in',
 sh:'if|then|else|fi|for|do|done|while|in|case|esac|function|local|exit|set|read',
 py:'import|from|def|return|if|else|elif|for|while|in|and|or|not|with|as|raise|try|except|None|True|False|class'
};
function hl(code,lang){
  if(lang==='csv')return code.split('\n').map((l,i)=>`<span class="l">${i?esc(l):'<span class="c-key">'+esc(l)+'</span>'}</span>`).join('');
  const parts=[
    lang==='ps'?'(<#[\\s\\S]*?#>|#.*)':lang==='py'?'("""[\\s\\S]*?"""|#.*)':'(#.*)',
    '("(?:[^"\\\\]|\\\\.)*"|\'[^\']*\')',
    lang==='py'?'(\\b__\\w+__\\b)':'(\\$\\{?[\\w:]+\\}?|\\$\\(|\\$_)',
    '\\b('+KW[lang]+')\\b',
    lang==='ps'?'(\\b[A-Z][a-z]+-[A-Za-z]+\\b)':lang==='sh'?'(\\b(?:rsync|docker|mountpoint|mkdir|ln|du|df|awk|ls|sort|head|rm|tee|date|echo|cut)\\b)':'(\\b(?:print|open|json|os|urllib|sum|round|Counter)\\b)',
    '(\\b\\d+\\b)',
    lang==='ps'?'(-[A-Za-z]+\\b)':'(\\bfalse\\b)'
  ];
  const re=new RegExp(parts.join('|'),'g'),cls=['c-com','c-str','c-var','c-key','c-cmd','c-num','c-par'];
  let out='',last=0,m;
  while((m=re.exec(code))){
    if(!m[0]){re.lastIndex++;continue}
    out+=esc(code.slice(last,m.index));
    const k=m.slice(1).findIndex(x=>x!==undefined);
    out+=k<0?esc(m[0]):m[0].split('\n').map(x=>`<span class="${cls[k]}">${esc(x)}</span>`).join('\n');
    last=re.lastIndex;
  }
  out+=esc(code.slice(last));
  return out.split('\n').map(l=>`<span class="l">${l}</span>`).join('');
}
const tabsEl=document.getElementById('tabs'),srcEl=document.getElementById('src'),descEl=document.getElementById('cdesc'),rawEl=document.getElementById('raw');
let curCode='';
tabsEl.innerHTML=files.map((f,i)=>`<button type="button" role="tab" id="tab-${i}" aria-selected="${!i}">${f.name}</button>`).join('');
async function show(i){
  const f=files[i];
  tabsEl.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-selected',i===j));
  descEl.textContent=f.desc;rawEl.href=REPO+f.path;
  try{const r=await fetch(f.path);if(!r.ok)throw 0;curCode=(await r.text()).replace(/\s+$/,'');srcEl.innerHTML=hl(curCode,f.lang)}
  catch{curCode='';srcEl.innerHTML=`<span class="l">Open <a href="${REPO+f.path}">${f.name}</a> on GitHub to read it.</span>`}
}
tabsEl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.id.split('-')[1])});
tabsEl.addEventListener('keydown',e=>{if(!/Arrow(Left|Right)/.test(e.key))return;const bs=[...tabsEl.querySelectorAll('button')],i=bs.findIndex(b=>b.getAttribute('aria-selected')==='true'),n=(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;show(n);bs[n].focus()});
document.getElementById('copy').addEventListener('click',async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(curCode);b.textContent='Copied'}catch{b.textContent='Select and copy'}setTimeout(()=>b.textContent='Copy',1600)});
show(0);

/* ---------- live GitHub stats ---------- */
function spark(weeks){
  const svg=document.getElementById('spark'),W=svg.clientWidth||600,H=Math.max(200,svg.clientHeight||200),P=8;
  const v=weeks.map(w=>w.count),max=Math.max(4,...v),n=v.length;
  const X=i=>P+i*(W-2*P)/(n-1),Y=c=>H-24-(c/max)*(H-40);
  let d=`M${X(0)},${Y(v[0])}`;
  for(let i=1;i<n;i++){const xm=(X(i-1)+X(i))/2;d+=` C${xm},${Y(v[i-1])} ${xm},${Y(v[i])} ${X(i)},${Y(v[i])}`}
  const months=[];let prev='';weeks.forEach((w,i)=>{const m=new Date(w.week+'T00:00:00').toLocaleString('en',{month:'short'});if(m!==prev&&i<n-2){months.push(`<text x="${X(i)}" y="${H-4}" fill="#8b949e" font-size="12">${m}</text>`);prev=m}});
  const best=v.indexOf(Math.max(...v));
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
  svg.innerHTML=`<defs><linearGradient id="sl" x1="0" x2="1"><stop offset="0" stop-color="#58a6ff"/><stop offset=".5" stop-color="#d2a8ff"/><stop offset="1" stop-color="#3fb950"/></linearGradient><linearGradient id="sa" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1f6feb" stop-opacity=".4"/><stop offset="1" stop-color="#1f6feb" stop-opacity="0"/></linearGradient></defs>
   <path class="ar" d="${d} L${X(n-1)},${H-24} L${X(0)},${H-24}Z" fill="url(#sa)"/>
   <path class="ln" pathLength="1" d="${d}" fill="none" stroke="url(#sl)" stroke-width="3" stroke-linecap="round"/>
   ${v[best]?`<circle cx="${X(best)}" cy="${Y(v[best])}" r="5" fill="#0d1117" stroke="#3fb950" stroke-width="2.5"/>`:''}${months.join('')}`;
}
const seriesEl=document.getElementById('seriesList');
const renderSeries=list=>{seriesEl.innerHTML=list.map((r,i)=>r.live
  ?`<a class="sv live" href="${esc(/^https:\/\//.test(r.homepage)?r.homepage:r.url)}"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${esc(r.name)}</b><small>● Live</small></a>`
  :`<a class="sv soon" href="${esc(r.url)}"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${esc(r.name)}</b><small>Coming soon</small></a>`).join('')};
renderSeries([['site-status',1],['sysadmin-toolkit'],['outage-timeline'],['self-hosting-atlas'],['linux-command-trainer'],['ports-protocols-explorer']].map(([n,l])=>({name:n,live:!!l,url:'https://github.com/sujanchhetri/'+n,homepage:'https://sujanchhetri.github.io/'+n+'/'})));
let stats=null;
const sparkRO=new ResizeObserver(()=>stats&&spark(stats.weeks));
fetch('data/stats.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
  stats=d;sparkRO.observe(document.getElementById('spark'));
  if(Array.isArray(d.series)&&d.series.length)renderSeries(d.series);
  document.getElementById('ctot').textContent=Number(d.contributions).toLocaleString();
  const up=new Date(d.updated);document.getElementById('upd').textContent='Last updated '+up.toLocaleDateString('en-AU',{day:'numeric',month:'short',year:'numeric'})+'.';
  const map={'GitHub repositories':d.repos,'stars on my projects':d.stars};
  document.querySelectorAll('.st div').forEach(x=>{const k=x.querySelector('span').textContent;if(k in map){const b=x.querySelector('b');b.dataset.n=map[k];setTimeout(()=>b.textContent=map[k],1600)}});
  const L=document.getElementById('langs');
  L.innerHTML=d.languages.map(l=>`<div class="lg"><span>${esc(l.name)}</span><em>${Number(l.pct)}%</em><div><i data-w="${Number(l.pct)}" style="background:${/^#[0-9a-f]{3,8}$/i.test(l.color)?l.color:'#8b949e'}"></i></div></div>`).join('');
  const langIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){L.querySelectorAll('i').forEach(i=>i.style.width=Math.max(2,i.dataset.w)+'%');langIO.disconnect()}}),{threshold:.3});langIO.observe(L);
  if(Array.isArray(d.projects)&&d.projects.length){
    const pjEl=document.getElementById('pj'),keep=pjEl.querySelector('.card');   // Najus Digital card is kept at the end
    const safe=u=>/^https:\/\//.test(u)?u:'#';
    const ago=t=>{const days=Math.floor((Date.now()-new Date(t+'T00:00:00'))/864e5);return days<1?'today':days<31?days+'d ago':days<365?Math.round(days/30)+'mo ago':Math.round(days/365)+'y ago'};
    const card=r=>{
      const fresh=(Date.now()-new Date(r.pushed+'T00:00:00'))/864e5<7;
      const col=/^#[0-9a-f]{3,8}$/i.test(r.color)?r.color:'#8b949e';
      return `<div class="card pc"><div class="top"><h3>${esc(r.name)}</h3>${r.pinned?'<span class="pin">Pinned</span>':fresh?'<span class="new">New</span>':''}</div>
        <p${r.description?'':' class="empty"'}>${esc(r.description||'Description coming soon.')}</p>
        <div class="meta">${r.language?`<span><i style="background:${col}"></i>${esc(r.language)}</span>`:''}${r.stars?`<span>★ ${Number(r.stars)}</span>`:''}<span>updated ${ago(r.pushed)}</span></div>
        <div class="acts">${r.homepage?`<a class="live" href="${esc(safe(r.homepage))}">Live site</a>`:''}<a href="${esc(safe(r.url))}">Code</a></div></div>`};
    pjEl.innerHTML=d.projects.slice(0,8).map(card).join('')+(keep?keep.outerHTML:'');
    const pu=document.getElementById('pjupd');if(pu)pu.textContent='Last checked '+new Date(d.updated).toLocaleDateString('en-AU',{day:'numeric',month:'short'})+'.';
    pjEl.querySelectorAll('.card').forEach((c,i)=>{c.style.transitionDelay=(i*0.07)+'s';c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});
  }
}).catch(()=>{document.getElementById('activity').hidden=true});
}
