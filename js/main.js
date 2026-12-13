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
 ['Months 1–2','Mini company network','Windows Server, AD DS, DNS/DHCP, Group Policy','next',10],
 ['Months 1–2','PowerShell onboarding script','Bulk user creation, groups and licence assignment from a CSV','plan',0],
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
tags('using',['Linux','Ubuntu Server','Docker','CasaOS','Tailscale','Odoo ERP','Microsoft 365 apps','Asset management','WordPress','PHP','JavaScript','Node.js','Git']);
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
}
