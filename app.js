{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* gear geometry */
const gearPath=(cx,cy,ro,ri,n,tw)=>{
  let d='';const step=Math.PI*2/n;
  for(let k=0;k<n;k++){
    const a=k*step, h=step*tw/2, h2=h*.7;
    const pts=[[ri,a-step/2+0.0001],[ri,a-h],[ro,a-h2],[ro,a+h2],[ri,a+h]];
    pts.forEach(([r,t],j)=>{const x=(cx+r*Math.cos(t)).toFixed(2),y=(cy+r*Math.sin(t)).toFixed(2);d+=(k===0&&j===0?'M':'L')+x+' '+y});
  }
  return d+'Z';
};
$('#gear').setAttribute('d',gearPath(280,236,130,113,16,.5));
$('#gearmark').setAttribute('d',gearPath(16,16,14,11,8,.5));
$('#holes').innerHTML=[0,1,2,3,4,5].map(i=>{const t=i*Math.PI/3+Math.PI/6;return `<circle class="dr thin" pathLength="1" style="--d:${1.2+i*.08}s;--t:.9s" cx="${(280+76*Math.cos(t)).toFixed(1)}" cy="${(236+76*Math.sin(t)).toFixed(1)}" r="15"/>`}).join('');

/* content */
const ic={
 mech:`<path d="${gearPath(16,16,13,10,8,.5)}"/><circle cx="16" cy="16" r="4"/>`,
 civil:'<path d="M3 24h26M6 24l5-9 5 9 5-9 5 9M11 15h10"/>',
 elec:'<path d="M4 16h6l2-5 3 10 3-10 2 5h8"/>',
 chem:'<path d="M16 4l10 6v12l-10 6-10-6V10z"/><circle cx="16" cy="16" r="4.5"/>',
 mat:'<path d="M6 10l10-6 10 6-10 6zM6 10v12l10 6V16M26 10v12l-10 6"/>',
 ind:'<path d="M4 27V14l7 4v-4l7 4v-4l7 4V6h3v21z"/>',
 inter:'<circle cx="12" cy="13" r="7"/><circle cx="20" cy="13" r="7"/><circle cx="16" cy="20" r="7"/>'
};
const fields=[
 ['mech','Mechanical engineering','Design, thermofluids, manufacturing and machines'],
 ['civil','Civil engineering','Structures, materials, water and transport'],
 ['elec','Electrical and electronic','Power, electronics, control and communication'],
 ['chem','Chemical engineering','Processes, reactions and separation'],
 ['mat','Materials engineering','Metals, polymers, composites and their behaviour'],
 ['ind','Industrial engineering','Production systems, quality and operations'],
 ['inter','Interdisciplinary studies','Research that draws on more than one field']
];
$('#fields').innerHTML=fields.map(([k,t,d],i)=>`<li class="rv" style="--i:${i%3}"><svg viewBox="0 0 32 32" aria-hidden="true">${ic[k]}</svg><div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

const why=[
 ['Timely decisions','Manuscripts are assessed efficiently and authors hear back promptly.'],
 ['Wide reach','Published work is shared widely so it finds readers around the world.'],
 ['Indexing','The journal aims for indexing in reputable databases and repositories.'],
 ['Open access','Every accepted paper is free to read, download and cite.']
];
$('#why').innerHTML=why.map(([t,d],i)=>`<div class="rv" style="--i:${i}"><span class="ln"></span><h3>${t}</h3><p>${d}</p></div>`).join('');

const steps=[
 ['Prepare','Write your paper with the article template and follow the guidelines.',''],
 ['Submit','Send your manuscript, title page and signed declaration through the online form or by email.',''],
 ['Assessment','The editors check fit and quality before review.','₦7,500'],
 ['Peer review','Independent reviewers assess your work and you revise if asked.',''],
 ['Publication','Accepted papers are typeset and published open access.','₦30,000']
];
$('#steps').insertAdjacentHTML('beforeend',steps.map(([t,d,f])=>`<li><h3>${t}</h3><p>${d}</p>${f?`<span class="fee">${f}</span>`:''}</li>`).join(''));

const AAU='Ambrose Alli University, Ekpoma',UB='University of Benin',FU='Federal University of Petroleum Resources, Effurun';
const board=[
 ['Engr. Prof. F. Anyasi',AAU],['Engr. Prof. O. Obodeh',AAU],['Engr. Prof. O. Ighodolo',AAU],['Engr. Prof. O. O. Odia',AAU],
 ['Engr. Prof. V. O. Akpaida',AAU],['Engr. Prof. S. Ogbeide',AAU],['Engr. Prof. M. S. Okundamya',AAU],
 ['Engr. Prof. N. N. Ehigiamusoe',AAU],['Engr. Dr. O. S. Igbudu',AAU],['Engr. Prof. A. S. Adavbiele',AAU],['Engr. Prof. A. O. Osahenvemwen',AAU],
 ['Prof. A. O. Elakhe',AAU],['Engr. Dr. P. N. Ogbeifun',UB],['Engr. Prof. Solomon Iyeke',''],['Engr. Prof. Roland Okiemute Ogirigbo',UB],
 ['Engr. Prof. Festus Ifeanyi Ashiedu',FU],['Prof. Olusegun David Samuel',FU],['Engr. Dr. S. O. Jimoh',AAU],['Engr. Prof. Ikponmwosa Oghogho',''],
 ['Engr. Prof. Abdulkadir Baba Hassan','University of Abuja'],['Engr. Dr. Henry Amhenrior','Edo State University']
];
$('#board').innerHTML=board.map(([n,a])=>`<li><span class="n">${n}</span><span class="r${a?'':' tbc'}">${a||'Affiliation to be confirmed'}</span></li>`).join('');

const areas=['Energy and environmental issues','Materials for sustainable energy','Green energy and climate change','Engineering management and industrial engineering','Artificial intelligence and robotics','Civil and structural engineering','Agricultural and bio-resources engineering','Computing and software development','Mechanical and mechatronics engineering','Urban development and regional planning','Electronics and telecommunications','Power system development','Water resources planning and management','Environmental and water resources','Natural resource exploration and exploitation'];
$('#areas').innerHTML=areas.map(a=>`<li>${a}</li>`).join('');

const types=[
 ['Research article','Original theoretical, computational, experimental, design, fabrication or performance-evaluation research.'],
 ['Review article','A critical, structured synthesis of published work that identifies patterns, disagreements, gaps and future directions.'],
 ['Short communication','A concise report of a focused, timely finding or technical development, backed by adequate evidence.'],
 ['Engineering case study','A documented engineering application, implementation, failure analysis, process improvement or field experience.']
];
$('#types').innerHTML=types.map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');

const abs=[['Aim','The main purpose, research question or engineering objective.'],['Methods','The design, materials, equipment, procedure and main analysis method.'],['Results','The most important findings, with key values where meaningful.'],['Conclusion','The main conclusion the results support, and why it matters for engineering.']];
$('#abs').innerHTML=abs.map(([t,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('');

/* files are hosted in Google Drive, view links that anyone can open */
const files=[
 ['DOCX','Manuscript template','Format your manuscript with this Word template.','https://drive.google.com/file/d/1IA4IRn-pWtaabrg20-lXLFunOTfQNHdX/view'],
 ['DOCX','Author declaration and submission checklist','Complete, sign and send it with your manuscript.','https://drive.google.com/file/d/1vwsHKGStrk7zXfbvXyGV3gTcxhE4FPdn/view'],
 ['DOCX','Author guidelines','The full guide to preparing and submitting your paper.','https://drive.google.com/file/d/1jlmn_ewX936zJYtuhJMaZNYjDMrQQp97/view'],
 ['DOCX','Editorial and publication ethics policy','The standards for authors, reviewers and editors.','https://drive.google.com/file/d/1fE8APAR5VtM7ZYEY1FaqBZIR8mXIYoau/view'],
 ['DOCX','Peer-review assessment form','Evaluation form for double-blind manuscript peer review.','https://drive.google.com/file/d/1DFiroAUvQVSfJogbVX30LhSVD91Kb_5q/view']
];
$('#files').innerHTML=files.map(([t,n,d,u])=>`<li class="rv"><span class="ftype">${t}</span><div><h3>${n}</h3><p>${d}</p></div>${u?`<a class="dl" href="${u}" target="_blank" rel="noopener">Download</a>`:`<button class="dl" type="button" data-file="${n}">Download</button>`}</li>`).join('');

const ethics=[
 ['Core principles','Integrity, accuracy and transparency in research and publication; fair, confidential and independent assessment; respect for authorship, intellectual property and research participants; and correction of the record when errors or misconduct are established.'],
 ['Responsibilities of authors','Submit original work that is not under consideration elsewhere, make sure every listed author contributed and approved the final version, present data accurately, cite sources properly and disclose funding, competing interests and any use of AI tools.'],
 ['Plagiarism and similarity','The similarity benchmark for published articles is 15%. Editors read the matched text before deciding whether there is a concern. Unattributed copying, duplicate publication and undisclosed reuse of earlier work are not accepted.'],
 ['Generative AI','Manuscripts with an AI involvement score of up to 25% may be considered. Authors must name any AI tool they used and what for, check everything it produced and stay fully responsible for the work. AI tools cannot be listed as authors.'],
 ['Editorial independence','Editors judge manuscripts on scholarly merit, relevance, validity, originality, clarity and ethics, declare their own conflicts of interest and keep submissions and review reports confidential.'],
 ['Peer review','JAESIR uses double-blind peer review. Reviewers accept only work within their competence, give objective and constructive comments, declare conflicts and never share or use unpublished material.'],
 ['Conflicts of interest','Authors, reviewers and editors disclose any financial, professional, personal or institutional relationship that could influence, or appear to influence, their judgement.'],
 ['Research ethics','Research involving people, animals, personal data, confidential records or hazardous procedures must state its ethics approval, consent or exemption. The journal may ask for evidence.'],
 ['Authorship','Authors are people who made a substantial contribution, helped draft or revise the paper, approved the final version and accept responsibility for it. Changes to authorship after submission need written agreement from everyone affected.'],
 ['Complaints and appeals','Send complaints and appeals in writing to the editorial office with supporting evidence. Where an editor is involved, the matter goes to an independent faculty authority.'],
 ['Corrections and retractions','Material errors in published articles lead to a correction, an expression of concern or a retraction, explained openly. Authors may ask in writing to withdraw a paper before publication.']
];
$('#ethics').innerHTML=ethics.map(([t,d],i)=>`<details${i===0?' open':''}><summary>${t}<i></i></summary><div class="acc-body"><div><p>${d}</p></div></div></details>`).join('');

/* submission form: posts to FormSubmit, which emails the journal */
const fm=$('#form'),LIVE=/vercel\.app$|jaesir/i.test(location.hostname)&&!/claude/i.test(location.hostname);
$('#area').insertAdjacentHTML('beforeend',areas.concat('Other').map(a=>`<option>${a}</option>`).join(''));
const words=t=>(t.trim().match(/\S+/g)||[]).length;
const ab=$('#abstract'),wc=$('#wc'),err=$('#err');
ab.addEventListener('input',()=>{const n=words(ab.value);wc.textContent=`${n} of 150 to 300 words`;wc.className=n&&(n<150||n>300)?'warn':''});
const sizeAll=()=>{let b=0;$$('.drop input',fm).forEach(i=>{for(const f of i.files)b+=f.size});const mb=b/1048576;$('#bar').style.transform=`scaleX(${Math.min(mb/4,1)})`;$('#bar').classList.toggle('over',mb>4);$('#size').textContent=`${mb.toFixed(1)} MB of 4 MB used`;return mb};
$$('.drop input',fm).forEach(i=>i.addEventListener('change',()=>{const l=i.closest('.drop'),f=i.files[0];l.classList.toggle('has',!!f);l.classList.remove('bad');l.querySelector('span').textContent=f?f.name:(i.required?'Required':'Optional');sizeAll()}));
$$('.drop',fm).forEach(d=>{['dragenter','dragover'].forEach(e=>d.addEventListener(e,()=>d.classList.add('over')));['dragleave','drop'].forEach(e=>d.addEventListener(e,()=>d.classList.remove('over')))});
fm.addEventListener('input',e=>{const w=e.target.closest('.f,.check');if(w&&e.target.checkValidity())w.classList.remove('bad')});
fm.addEventListener('submit',e=>{
  err.textContent='';
  $$('.bad',fm).forEach(x=>x.classList.remove('bad'));
  const bad=[...fm.querySelectorAll('input,select,textarea')].filter(x=>x.name&&x.name[0]!=='_'&&!x.checkValidity());
  bad.forEach(x=>(x.closest('.f,.drop,.check')||x).classList.add('bad'));
  const n=words(ab.value),k=$('#kw').value.split(';').map(x=>x.trim()).filter(Boolean).length;
  let msg=bad.length?'Please fill in the highlighted fields.':'';
  if(!msg&&(n<150||n>300))msg=`The abstract should be 150 to 300 words. It has ${n} now.`;
  if(!msg&&(k<4||k>6))msg=`Please give 4 to 6 keywords separated by semicolons. There are ${k} now.`;
  if(!msg&&sizeAll()>4)msg='The files add up to more than 4 MB. Please make them smaller, or send them by email to jesafet@aauekpoma.edu.ng.';
  if(msg){e.preventDefault();err.textContent=msg;(fm.querySelector('.bad')||err).scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});return}
  if(!LIVE){e.preventDefault();err.textContent='This preview can’t send files. On the live site, the form sends everything to the journal’s email.';return}
  e.preventDefault();
  const g=$('#go');g.disabled=true;g.textContent='Sending…';
  const fail=m=>{g.disabled=false;g.textContent='Submit manuscript';err.textContent=m||'Your manuscript could not be sent just now. Please try again, or email it to jesafet@aauekpoma.edu.ng.';err.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};
  const hp=fm.querySelector('[name=_honey]');if(hp)hp.value='';
  fetch('/api/submit',{method:'POST',body:new FormData(fm)}).then(r=>r.json().catch(()=>({})).then(d=>{
    if(!r.ok||!d.ok)return fail(d.error);
    fm.reset();$$('.drop',fm).forEach(l=>{l.classList.remove('has');const i=l.querySelector('input');l.querySelector('span').textContent=i.required?'Required':'Optional'});sizeAll();
    g.disabled=false;g.textContent='Submit manuscript';
    history.pushState(null,'','#submitted');show('submitted');
  })).catch(()=>fail());
});
document.addEventListener('click',e=>{const a=e.target.closest('[data-scroll]');if(a){e.preventDefault();$('#'+a.dataset.scroll).scrollIntoView({behavior:reduce?'auto':'smooth'})}});

/* toast */
const toast=$('.toast');let tt;
const say=m=>{toast.textContent=m;toast.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('show'),3200)};
document.addEventListener('click',e=>{const b=e.target.closest('button.dl');if(b)say(`The ${b.dataset.file.toLowerCase()} will be ready to download soon.`)});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);if(en.target.id==='steps')lightSteps(en.target)}}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
const lightSteps=ol=>$$('li',ol).forEach((li,i)=>setTimeout(()=>li.classList.add('lit'),reduce?0:250+i*320));
const watch=v=>$$('.rv:not(.in)',v).forEach(el=>io.observe(el));

/* nav indicator */
const nav=$('nav'),ind=$('.ind');
const moveInd=()=>{const a=$('nav a[aria-current]');if(!a){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.width=(a.offsetWidth-24)+'px';ind.style.transform=`translateX(${a.offsetLeft+12}px)`};
addEventListener('resize',moveInd);

/* router */
const names={home:'JAESIR',submit:'Submit a manuscript',submitted:'Submission sent',about:'About',board:'Editorial board',authors:'For authors',templates:'Templates',issues:'Issues',ethics:'Ethics',contact:'Contact'};
let cur=null;
const swap=(v,to)=>{
  $$('.view').forEach(el=>el.hidden=el.dataset.view!==v);
  $$('[data-go]').forEach(a=>{if(a.dataset.go===v&&v!=='home'&&!a.classList.contains('cta'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=v==='home'?'JAESIR journal website':names[v]+', JAESIR';
  const t=to&&document.getElementById(to);
  if(t)t.scrollIntoView();else scrollTo(0,0);
  moveInd();watch($(`.view[data-view="${v}"]`));
};
const show=(v,to)=>{
  if(!names[v])v='home';
  if(v===cur&&!to)return;
  const first=cur===null;cur=v;
  if(!first&&!reduce&&document.startViewTransition)document.startViewTransition(()=>swap(v,to));
  else swap(v,to);
};
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-go]');if(!a)return;
  e.preventDefault();closeMenu();
  const v=a.dataset.go,to=a.dataset.to;
  if(location.hash!=='#'+v)history.pushState(null,'','#'+v);
  if(v===cur&&to){const t=document.getElementById(to);t&&t.scrollIntoView({behavior:reduce?'auto':'smooth'});return}
  show(v,to);
});
addEventListener('hashchange',()=>show(location.hash.slice(1)));
addEventListener('popstate',()=>show(location.hash.slice(1)));

/* menu */
const hdr=$('#hdr'),mb=$('.menu'),bd=document.body;
const closeMenu=()=>{bd.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.setAttribute('aria-label','Open menu')};
mb.addEventListener('click',()=>{const o=bd.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Open menu')});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>8),{passive:true});

show(location.hash.slice(1));
requestAnimationFrame(()=>{document.body.classList.add('go');moveInd()});
document.fonts&&document.fonts.ready.then(moveInd);
}
