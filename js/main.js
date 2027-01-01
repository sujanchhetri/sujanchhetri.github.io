{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait=ms=>new Promise(r=>setTimeout(r,still?0:ms));

// [when, title, detail, status, % done, short name on the hero delta]
const road=[
 ['Now','Home server "delta"','Ubuntu Server, Docker and CasaOS, Tailscale, external storage','run',100,'Home server'],
 ['Now','Uptime monitoring (site-status)','Checks 8 of my sites every 15 minutes with GitHub Actions: uptime, response times, SSL expiry and incidents','run',100,'Uptime monitoring'],
 ['Months 1–2','Mini company network','Windows Server, AD DS, DNS/DHCP, Group Policy','next',10,'Company network'],
 ['Months 1–2','PowerShell onboarding script','Bulk user creation, OUs and groups from a CSV. Script drafted, testing in the AD lab next','next',30,'PowerShell script'],
 ['Months 3–4','Microsoft 365 tenant','Entra ID, Exchange Online, MFA and Conditional Access','plan',0,'Microsoft 365'],
 ['Months 3–4','Intune device management','Enrolment, compliance policies and app deployment','plan',0,'Intune'],
 ['Months 5–6','Backup and recovery drill','Scheduled backups, a test restore and a written runbook','plan',0,'Backup drill'],
 ['Months 5–6','Azure mini environment','VNets, VMs, RBAC and cost controls','plan',0,'Azure']
];
const lab={run:'Running',next:'Up next',plan:'Planned'};
document.getElementById('road').innerHTML=road.map(([w,t,d,s,p],i)=>`<div class="ph" id="road-${i}"><div class="when">${w}</div><div><h3>${t}</h3><p>${d}</p><div class="track"><i style="--w:${p}%;width:${p}%"></i></div></div><span class="pill ${s}">${lab[s]}</span></div>`).join('');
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

// river delta: one river leaves the portrait and splits into a channel per roadmap project.
// Water fills each channel to that project's % done, so editing `road` above redraws it.
const cv=document.getElementById('river'),cx=cv.getContext('2d'),hero=cv.parentElement;
const mouths=document.getElementById('mouths'),ava=document.querySelector('.ava');
mouths.innerHTML=road.map(([,,,s,p,n],i)=>`<li style="--r:${(.35+.65*Math.sin(Math.PI*(i+1.6)/(road.length+1.6))).toFixed(3)}"><a href="#road-${i}"${p?' class="wet"':''}>${n}<span>${s==='run'?lab[s]:p?p+'% done':lab[s]}</span></a></li>`).join('');
const STRANDS=8,STEPS=90,WATER=['#58a6ff','#6cc4e8','#8fe3d6'],EARTH='#a65f3c';
let W=0,H=0,channels=[],hot=-1,heroOn=true,raf=0,t0=0,fadeY=0;
const ease=k=>k*k*(3-2*k);
function layout(){
  const o=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=o.width;H=o.height;
  cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
  const a=ava.getBoundingClientRect(),b=mouths.getBoundingClientRect(),N=road.length,mid=(N-1)/2;
  const stacked=b.top>a.bottom;   // one column: the river enters above the list instead of leaving the portrait
  const S=stacked?{x:b.left-o.left+34,y:b.top-o.top-14}:{x:a.left-o.left+a.width/2,y:a.top-o.top+a.height/2};
  fadeY=stacked?S.y:0;
  const trunk=stacked?0:b.left-o.left-S.x-30;
  channels=[...mouths.children].map((li,i)=>{
    const r=li.firstElementChild.getBoundingClientRect(),M={x:r.left-o.left-8,y:r.top-o.top+r.height/2};
    const lane=i-mid,split=stacked?.04:trunk/(M.x-S.x)+.03*(mid-Math.abs(lane));   // outer channels leave the river first
    const lines=Array.from({length:STRANDS},(_,s)=>{
      const k=s-(STRANDS-1)/2,pts=[];
      for(let n=0;n<=STEPS;n++){
        const u=n/STEPS,f=Math.max(0,(u-split)/(1-split)),e=ease(f),free=Math.sin(Math.PI*f);
        const pitch=(1+1.5*free*(1+.5*Math.sin(f*9+i*2))+1.1*f**4)*(stacked?.8:1);
        const lanes=(lane*STRANDS*(stacked?.8:1))*(1-e);
        const wob=free*((stacked?9:17)*Math.sin(f*8+i*1.7)+2.6*Math.sin(f*15+s*1.3+i))+(stacked?0:f**6*k*1.6);
        if(stacked){   // falls down the left side, then bends right into each label
          const y=S.y+(M.y-S.y)*(1-(1-u)**1.9),x=S.x+(M.x-S.x)*ease(u)**1.25;
          pts.push([x-(lanes+k*pitch)*(1-e)*1,y+(k*pitch)*e+wob*.45]);
        }else{
          const X=u*(M.x-S.x),near=(1-e)*Math.min(1,u*5),breathe=1+.28*Math.sin(X/62)*near;   // bends, swells and braids
          const river=(Math.sin(X/78)*15+Math.sin(X/31+(lane*STRANDS+k)*.55)*3.2)*near;
          pts.push([S.x+X,S.y+(M.y-S.y)*e+(lanes+k*pitch)*breathe+wob+river]);
        }
      }
      return pts;
    });
    return{lines,split:split+(1-split)*.16,p:road[i][4]/100};   // progress counts from where the channel is clear of the river
  });
}
function trace(pts,end){
  const n=end*STEPS,m=Math.floor(n);cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);
  for(let q=1;q<=m;q++)cx.lineTo(pts[q][0],pts[q][1]);
  if(m<STEPS){const a=pts[m],b=pts[m+1],g=n-m;cx.lineTo(a[0]+(b[0]-a[0])*g,a[1]+(b[1]-a[1])*g)}
  cx.stroke();
}
function paint(now){
  cx.clearRect(0,0,W,H);cx.lineCap='round';
  const rise=still?1:1-(1-Math.min(1,(now-t0)/3200))**3;
  channels.forEach((c,i)=>{
    const on=hot<0||hot===i,reach=c.split+(1-c.split)*c.p;
    c.lines.forEach((pts,s)=>{
      cx.setLineDash([]);cx.lineWidth=1;cx.strokeStyle=EARTH;cx.globalAlpha=on?(hot===i?1:.72):.2;trace(pts,1-.012*((s*3)%5));
      const end=Math.max(0,Math.min(rise,reach-.012*(c.p<1?(s*5)%7:(s*3)%5)));   // ragged waterline
      cx.lineWidth=1.5;cx.strokeStyle=WATER[(s+i)%3];cx.globalAlpha=(on?.95:.25)*(.45+.55*((s*3+i*5)%8)/7);trace(pts,end);
      if(still)return;
      cx.setLineDash([9,90+(s*29+i*13)%47]);cx.lineDashOffset=-now*.045-(s*61.8+i*97.3)%137;cx.strokeStyle='#f0fbff';cx.globalAlpha=on?.9:.2;trace(pts,end);
    });
  });
  cx.globalAlpha=1;
  if(fadeY){const g=cx.createLinearGradient(0,fadeY,0,fadeY+46);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');cx.globalCompositeOperation='destination-out';cx.fillStyle=g;cx.fillRect(0,fadeY-4,W,50);cx.globalCompositeOperation='source-over'}
}
function flow(now){t0=t0||now;paint(now);raf=!still&&heroOn?requestAnimationFrame(flow):0}
const repaint=()=>{layout();if(!raf)paint(performance.now())};
const riverRO=new ResizeObserver(repaint);[hero,mouths,ava].forEach(el=>riverRO.observe(el));
new IntersectionObserver(([e])=>{heroOn=e.isIntersecting;if(heroOn&&!raf)raf=requestAnimationFrame(flow)}).observe(hero);
const heat=i=>{hot=i;if(!raf)paint(performance.now())};
[...mouths.children].forEach((li,i)=>{const a=li.firstElementChild;a.addEventListener('pointerenter',()=>heat(i));a.addEventListener('pointerleave',()=>heat(-1));a.addEventListener('focus',()=>heat(i));a.addEventListener('blur',()=>heat(-1))});

/* ---------- scripts viewer ---------- */
const REPO='https://github.com/sujanchhetri/sujanchhetri.github.io/blob/main/';
const HOST='https://sujan.najusdigital.com/';
const onHost=u=>String(u||'').replace(/^https:\/\/sujanchhetri\.github\.io\//i,HOST);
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
/* ---------- in-site windows ---------- */
const winsEl=document.getElementById('wins'),dockEl=document.getElementById('dock');
const wins=new Map();let zTop=100,cascade=0;
const mobile=()=>matchMedia('(max-width:700px)').matches;
function focusWin(w){wins.forEach(x=>x.el.classList.remove('focus'));w.el.style.zIndex=++zTop;w.el.classList.add('focus')}
function openWin(url,title){
  const key=url.replace(/#.*$/,'');
  if(wins.has(key)){const w=wins.get(key);restoreWin(w);return}
  const el=document.createElement('div');el.className='win';el.setAttribute('role','dialog');el.setAttribute('aria-label',title+' window');
  const vw=innerWidth,vh=innerHeight,W=Math.min(1100,vw*.82),H=Math.min(760,vh*.8),off=(cascade++%5)*28;
  Object.assign(el.style,{left:Math.max(8,(vw-W)/2+off)+'px',top:Math.max(8,(vh-H)/2+off-10)+'px',width:W+'px',height:H+'px'});
  el.innerHTML=`<div class="wbar"><div class="lights"><button type="button" class="x" aria-label="Close ${esc(title)}"><span>×</span></button><button type="button" class="m" aria-label="Minimise ${esc(title)}"><span>−</span></button><button type="button" class="z" aria-label="Maximise ${esc(title)}"><span>+</span></button></div><div class="wtitle"><b>${esc(title)}</b><i>${esc(url.replace(/^https:\/\//,''))}</i></div><a class="wnew" href="${esc(url)}" target="_blank" rel="noopener">Open in new tab ↗</a></div><div class="wbody"><div class="load">Loading ${esc(title)}…</div><iframe title="${esc(title)}" src="${esc(url)}" loading="eager"></iframe></div><div class="wres" aria-hidden="true"></div>`;
  winsEl.appendChild(el);
  const w={el,key,title,chip:null};wins.set(key,w);focusWin(w);
  const fr=el.querySelector('iframe');fr.addEventListener('load',()=>{const l=el.querySelector('.load');if(l)l.remove()});
  el.addEventListener('pointerdown',()=>focusWin(w));
  el.querySelector('.x').onclick=()=>closeWin(w);
  el.querySelector('.m').onclick=()=>minWin(w);
  el.querySelector('.z').onclick=()=>el.classList.toggle('max');
  el.querySelector('.wbar').addEventListener('dblclick',e=>{if(!e.target.closest('button,a'))el.classList.toggle('max')});
  // drag by the title bar
  const bar=el.querySelector('.wbar');
  bar.addEventListener('pointerdown',e=>{
    if(e.target.closest('button,a')||mobile()||el.classList.contains('max'))return;
    const sx=e.clientX,sy=e.clientY,ox=el.offsetLeft,oy=el.offsetTop;el.classList.add('drag');bar.setPointerCapture(e.pointerId);
    const mv=ev=>{el.style.left=Math.min(innerWidth-160,Math.max(0,ox+ev.clientX-sx))+'px';el.style.top=Math.min(innerHeight-42,Math.max(0,oy+ev.clientY-sy))+'px'};
    const up=()=>{el.classList.remove('drag');bar.removeEventListener('pointermove',mv);bar.removeEventListener('pointerup',up)};
    bar.addEventListener('pointermove',mv);bar.addEventListener('pointerup',up);
  });
  // resize from the corner
  const rs=el.querySelector('.wres');
  rs.addEventListener('pointerdown',e=>{
    e.preventDefault();const sx=e.clientX,sy=e.clientY,ow=el.offsetWidth,oh=el.offsetHeight;el.classList.add('drag');rs.setPointerCapture(e.pointerId);
    const mv=ev=>{el.style.width=Math.max(320,ow+ev.clientX-sx)+'px';el.style.height=Math.max(220,oh+ev.clientY-sy)+'px'};
    const up=()=>{el.classList.remove('drag');rs.removeEventListener('pointermove',mv);rs.removeEventListener('pointerup',up)};
    rs.addEventListener('pointermove',mv);rs.addEventListener('pointerup',up);
  });
  el.querySelector('.x').focus({preventScroll:true});
  carPause('win');
}
function minWin(w){
  w.el.classList.add('min');w.el.classList.remove('focus');
  if(!w.chip){w.chip=document.createElement('button');w.chip.type='button';w.chip.textContent=w.title;w.chip.setAttribute('aria-label','Restore '+w.title);w.chip.onclick=()=>restoreWin(w);dockEl.appendChild(w.chip)}
  w.chip.focus({preventScroll:true});winsChanged();
}
function restoreWin(w){w.el.classList.remove('min');if(w.chip){w.chip.remove();w.chip=null}focusWin(w);w.el.querySelector('.x').focus({preventScroll:true});carPause('win')}
function closeWin(w){w.el.remove();if(w.chip)w.chip.remove();wins.delete(w.key);winsChanged()}
function winsChanged(){if(![...wins.values()].some(w=>!w.el.classList.contains('min')))carResume('win')}
addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  const open=[...wins.values()].filter(w=>!w.el.classList.contains('min')).sort((a,b)=>b.el.style.zIndex-a.el.style.zIndex);
  if(open[0]){e.preventDefault();closeWin(open[0])}
});
// any link marked data-win opens in a window (Ctrl/Cmd/middle-click still opens a real tab)
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-win]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
  e.preventDefault();openWin(a.href,a.dataset.win);
});

/* ---------- sysadmin series: auto-rotating showcase ---------- */
const BLURBS={
 'site-status':{kick:'Uptime monitoring',text:'A status page for my own websites. A GitHub Actions workflow checks every site every 15 minutes, records response time and SSL expiry, and rebuilds the page from that history.',pts:['90-day uptime bars and 48-hour response-time charts for each site','SSL countdowns that turn amber, then red, as expiry gets close','An incident log built automatically from failed checks','Auto-refresh with pause, filters and sorting']},
 'sysadmin-toolkit':{kick:'Everyday tools',text:'Ten small sysadmin tools on one page. Everything runs in the browser, so nothing you type is sent anywhere.',pts:['Subnet, chmod and byte-size calculators','Cron explainer with the next six run times','Base64, URL and hex encoder, plus a JWT reader','SHA hashes, passwords and UUIDs generated locally']},
 'outage-timeline':{kick:'Incident history',text:'Famous internet and IT outages on one animated incident-room timeline: what broke, why, and what sysadmins should learn from it.',pts:['29 incidents from 2012 to 2026, each with its root cause and source','Root-cause chart and duration bars on a log scale','Filter by category: config, DNS/BGP, deploys, capacity, security','On-call bingo and a shareable card for each outage']},
 'self-hosting-atlas':{kick:'Homelab planning',text:'A searchable guide to 40 popular self-hosted apps, with official hardware figures, compose snippets from the docs, and a build-your-stack planner.',pts:['Media, photos, files, DNS, security, monitoring and more','RAM and CPU only where the project officially states them','Planner checks your picks against a Pi, an old laptop or a mini PC','Writes a combined docker-compose.yml for your stack']},
 'linux-command-trainer':{kick:'Linux practice',text:'An interactive trainer for 80 everyday Linux commands, grouped by the problem you are solving, with an animated CRT terminal.',pts:['12 real scenarios, from "disk is full" to "network not working"','Real output captured on Ubuntu 24.04, plus a danger level for each command','Quiz that accepts flags in any order','Progress rings and a printable cheat sheet']},
 'ports-protocols-explorer':{kick:'Coming soon',text:'The last site in the series.',pts:[]}
};
const car=document.getElementById('car'),cview=document.getElementById('cview'),cdots=document.getElementById('cdots'),cplay=document.getElementById('cplay');
const seriesEl=document.getElementById('seriesList');
const DUR=7000;let slides=[],cur=0,timer=null;const holds=new Set();
const siteUrl=r=>/^https:\/\//.test(r.homepage||'')?onHost(r.homepage):HOST+r.name+'/';
function slideHTML(r){
  const b=BLURBS[r.name]||{kick:'Sysadmin series',text:r.description||'',pts:[]},u=siteUrl(r),n=esc(r.name);
  return `<div class="feat slide" data-name="${n}"><a class="shot" href="${esc(u)}" data-win="${n}"><img src="${esc(u)}assets/preview-desktop.png" alt="${n} preview" loading="lazy"><span class="livepill"><span class="dot"></span>Live</span></a>
  <div class="ftxt"><p class="kick">${esc(b.kick)}</p><h3>${n}</h3><p>${esc(b.text||r.description||'')}</p>${b.pts.length?`<ul class="ticks">${b.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
  <div class="btns"><a class="btn p" href="${esc(u)}" data-win="${n}">Open ${n}</a><a class="btn" href="https://github.com/sujanchhetri/${n}">Code</a></div></div></div>`;
}
function renderSeries(list){
  const live=list.filter(r=>r.live);
  if(live.length){
    cview.innerHTML=live.map(slideHTML).join('');
    // fall back to the copy in this repo, then to a plain label, if a preview image is missing
    cview.querySelectorAll('.shot img').forEach(img=>img.addEventListener('error',()=>{
      const nm=img.closest('.slide').dataset.name;
      if(nm==='site-status'&&!img.dataset.f){img.dataset.f=1;img.src='img/site-status.jpg';return}
      img.replaceWith(Object.assign(document.createElement('div'),{className:'ph',textContent:nm}));
    },{once:false}));
    slides=[...cview.children];
    cdots.innerHTML=live.map((r,i)=>`<button type="button" role="tab" aria-label="${esc(r.name)}" aria-selected="${i===0}"></button>`).join('');
  }
  seriesEl.innerHTML=list.map((r,i)=>{const li=live.indexOf(r);return r.live
    ?`<a class="sv live" href="${esc(siteUrl(r))}" data-win="${esc(r.name)}" data-i="${li}"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${esc(r.name)}</b><small>● Live · open</small><span class="bar"></span></a>`
    :`<a class="sv soon" href="https://github.com/sujanchhetri/${esc(r.name)}"><span class="n">${String(i+1).padStart(2,'0')}</span><b>${esc(r.name)}</b><small>Coming soon</small></a>`}).join('');
  seriesEl.querySelectorAll('.sv.live').forEach(a=>{a.addEventListener('mouseenter',()=>carGo(+a.dataset.i,true));a.addEventListener('focus',()=>carGo(+a.dataset.i,true))});
  cur=Math.min(cur,Math.max(0,slides.length-1));carShow(cur);
}
function carShow(i){
  if(!slides.length)return;
  slides.forEach((s,j)=>{s.classList.toggle('on',j===i);s.classList.toggle('out',j!==i&&j===cur&&j!==i)});
  [...cdots.children].forEach((d,j)=>d.setAttribute('aria-selected',j===i));
  seriesEl.querySelectorAll('.sv.live').forEach(a=>{const on=+a.dataset.i===i;a.classList.toggle('sel',on);a.classList.remove('run');if(on&&carRunning()){void a.offsetWidth;a.classList.add('run')}});
  cur=i;
}
const carRunning=()=>!holds.size&&slides.length>1;
function carGo(i,user){if(!slides.length)return;carShow((i+slides.length)%slides.length);if(user)carRestart()}
function carRestart(){clearInterval(timer);timer=null;if(carRunning()){timer=setInterval(()=>carGo(cur+1),DUR)}carShow(cur)}
function carPause(why){holds.add(why);carRestart()}
function carResume(why){holds.delete(why);carRestart()}
document.getElementById('cprev').onclick=()=>carGo(cur-1,true);
document.getElementById('cnext').onclick=()=>carGo(cur+1,true);
cdots.addEventListener('click',e=>{const b=e.target.closest('button');if(b)carGo([...cdots.children].indexOf(b),true)});
cplay.onclick=()=>{const paused=cplay.getAttribute('aria-pressed')==='true';cplay.setAttribute('aria-pressed',!paused);cplay.setAttribute('aria-label',paused?'Pause slideshow':'Play slideshow');paused?carResume('user'):carPause('user')};
car.addEventListener('mouseenter',()=>carPause('hover'));car.addEventListener('mouseleave',()=>carResume('hover'));
car.addEventListener('focusin',()=>carPause('focus'));car.addEventListener('focusout',e=>{if(!car.contains(e.relatedTarget))carResume('focus')});
car.addEventListener('keydown',e=>{if(e.key==='ArrowRight')carGo(cur+1,true);if(e.key==='ArrowLeft')carGo(cur-1,true)});
document.addEventListener('visibilitychange',()=>document.hidden?carPause('hidden'):carResume('hidden'));
if(still)carPause('motion');
const carIO=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?carResume('offscreen'):carPause('offscreen')),{threshold:.25});carIO.observe(car);
renderSeries(['site-status','sysadmin-toolkit','outage-timeline','self-hosting-atlas','linux-command-trainer','ports-protocols-explorer'].map((n,i)=>({name:n,live:i<5})));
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
        <div class="acts">${r.homepage?`<a class="live" href="${esc(safe(onHost(r.homepage)))}"${onHost(r.homepage).startsWith(HOST)?` data-win="${esc(r.name)}"`:''}>Live site</a>`:''}<a href="${esc(safe(r.url))}">Code</a></div></div>`};
    pjEl.innerHTML=d.projects.slice(0,8).map(card).join('')+(keep?keep.outerHTML:'');
    const pu=document.getElementById('pjupd');if(pu)pu.textContent='Last checked '+new Date(d.updated).toLocaleDateString('en-AU',{day:'numeric',month:'short'})+'.';
    pjEl.querySelectorAll('.card').forEach((c,i)=>{c.style.transitionDelay=(i*0.07)+'s';c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')})});
  }
}).catch(()=>{document.getElementById('activity').hidden=true});
}
