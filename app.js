(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let D={},tab='pk',ed=null,PD={};
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fx=u=>{u=(u||'').trim();if(/dropbox\.com/.test(u)){u=u.replace(/[?&]dl=\d/,'');u+=(u.includes('?')?'&':'?')+'raw=1'}return u};
const tx=e=>e.dataset.en||e.textContent,sx=e=>e.getAttribute('data-sw')||'';
const msg=t=>{const m=$('#ams');m.textContent=t;clearTimeout(msg.t);msg.t=setTimeout(()=>m.textContent='',3000)};
const CL=window.CLOUD||null;
const ld=()=>{try{D=JSON.parse(localStorage.getItem(CL?'tt-c':'tt-d'))||{}}catch(x){D={}}};
const sv=()=>{try{const o=Object.assign({},D);if(CL){delete o.inq;delete o.bk}const j=JSON.stringify(o);if(CL&&j.length>900000){msg('Data kubwa mno: tumia viungo (links) za picha na video');return 0}localStorage.setItem(CL?'tt-c':'tt-d',j);if(CL)CL.save(o).then(()=>msg('Imehifadhiwa kwenye cloud ✓')).catch(e=>msg('Imeshindwa kuhifadhi cloud: '+(e.code||'kosa')));return 1}catch(x){msg('Hifadhi imejaa: tumia viungo (links) badala ya picha za simu');return 0}};
const LG=()=>L(document.documentElement.lang);
const fd=d=>d&&d.toDate?d.toDate().toLocaleString():d&&d.seconds?new Date(d.seconds*1000).toLocaleString():String(d||'');
const money=n=>(+n||0).toLocaleString('en-US');
/* Auth adapter: DEMO only. Real version = Firebase Authentication + Firestore Rules */
const AuthD={ok:()=>{try{return sessionStorage.getItem('tt-adm')=='1'}catch(x){return 0}},
 login:(e,p)=>{const g=false;if(g)try{sessionStorage.setItem('tt-adm','1')}catch(x){}return g},
 logout:()=>{try{sessionStorage.removeItem('tt-adm')}catch(x){}}};
let CU=null;const isAd=u=>!!u&&(u.email||'').toLowerCase()==CL.admin;
const Auth=CL?{ok:()=>isAd(CU),login:()=>0,logout:()=>{CU=null;CL.logout()}}:AuthD;
/* seeds + public renderers */
const vis=(id,on)=>{const s=document.getElementById(id);if(s)s.hidden=!on;$$('a[href="#'+id+'"]').forEach(l=>{if(!l.closest('#'+id)&&!l.closest('#ad'))l.style.display=on?'':'none'})};
const seedPk=()=>$$('.pk .it').map(a=>{const m=a.querySelector('.meta');return{n:a.querySelector('h3').textContent,m:tx(m),ms:sx(m),p:+a.dataset.p,i:a.querySelector('.pimg').getAttribute('src'),v:'',d:[...a.querySelectorAll('li')].map(l=>[tx(l),sx(l)])}});
const seedCp=()=>$$('.rail .cc').map(a=>{const s=tx(a.querySelector('small')).match(/^(.+) · From \$([\d,]+)/)||[];return{n:a.querySelector('h3').textContent,l:s[1]||'',p:+(s[2]||'0').replace(/,/g,''),i:a.querySelector('img.bg').getAttribute('src')}});
const rPk=()=>{if(!D.pk)return;$('.pk').innerHTML=D.pk.map(x=>`<article class="it" data-p="${+x.p||0}">${x.i?`<img loading="lazy" class="pimg" src="${E(fx(x.i))}" alt="${E(x.n)}">`:''}<h3>${E(x.n)}</h3><div class="meta"${x.ms?` data-sw="${E(x.ms)}"`:''}>${E(x.m)}</div>${x.v?`<a class="meta" href="${E(x.v)}" target="_blank" rel="noopener">▶ Video</a>`:''}<div class="price" data-sw="Kuanzia $${money(x.p)}">From $${money(x.p)}</div><details><summary data-sw="Ratiba ya siku kwa siku">Day by day</summary><ul>${x.d.map(d=>`<li${d[1]?` data-sw="${E(d[1])}"`:''}>${E(d[0])}</li>`).join('')}</ul></details><a class="btn inv" href="#contact" data-pk="${E(x.n)}" data-sw="Omba bei">Request quote</a></article>`).join('');
 ['cp','bkp'].forEach(id=>{const s=document.getElementById(id);if(s)s.innerHTML=D.pk.map(x=>`<option>${E(x.n)}</option>`).join('')+'<option>Custom trip</option>'});
 $$('.pk [data-pk]').forEach(b=>b.addEventListener('click',()=>{['cp','bkp'].forEach(id=>{const s=document.getElementById(id);if(s)s.value=b.dataset.pk})}));LG()};
const rCp=()=>{vis('camps',(D.cp||[]).length);if(!D.cp)return;$('.rail').innerHTML=D.cp.map(c=>`<a class="cc" href="#contact" style="--g:linear-gradient(#d99a4a,#4a2a14)">${c.i?`<img loading="lazy" class="bg" src="${E(fx(c.i))}" alt="${E(c.n)}">`:''}<h3>${E(c.n)}</h3><small data-sw="${E(c.l)} · Kuanzia $${money(c.p)} kwa usiku">${E(c.l)} · From $${money(c.p)} / night</small></a>`).join('');LG()};
const rH=()=>$$('.slide .ph').forEach((im,k)=>{const u=(D.hero||[])[k];im.src=u?fx(u):im.dataset.o;const f=(D.hf||[])[k];im.style.objectPosition=(f==null?im.dataset.p:f)+'% 50%'});
const aw=()=>{if(!D.wa&&!(D.cfg&&D.cfg.n))return;const w=$('.walink');if(D.wa){NUM=D.wa;w.textContent='WhatsApp +'+NUM}const h=wa('Hello '+((D.cfg&&D.cfg.n)||'Upeo Safaris')+", I'd like to plan a trip.");$('#wa').href=h;w.href=h};
window.addInq=t=>{if(CL){CL.inq(t).catch(()=>setTimeout(()=>CL.inq(t).catch(e=>console.warn('Inquiry not saved',e&&e.code)),3000));return}D.inq=D.inq||[];D.inq.unshift({t:t,d:new Date().toLocaleString()});sv()};
/* admin UI */
const v=id=>$('#'+id).value.trim(),gi=id=>PD[id]||v(id);
const F=(l,id,x,t)=>`<label for="${id}">${l}</label><input id="${id}" type="${t||'text'}" value="${E(x)}">`;
const IF=(l,id,u,pv)=>{u=u||'';const d=u.startsWith('data:');if(d)PD[id]=u;return `<label for="${id}">${l}</label><div class="ir"><input id="${id}" data-im="1" placeholder="Bandika kiungo (Cloudinary / Dropbox)" value="${d?'(picha kutoka simu)':E(u)}"><label class="btn up">Chagua picha<input type="file" accept="image/*" data-f="${id}" hidden></label></div><img class="pv" id="pv_${id}" src="${E(u?(d?u:fx(u)):(pv||''))}" alt="">`};
const row=(img,t,s,i)=>`<div class="ai"><img src="${E(fx(img))}" alt=""><div><b>${E(t)}</b><br><small>${E(s)}</small></div><span><button class="btn" data-a="e" data-i="${i}">Hariri</button><button class="btn dg" data-a="d" data-i="${i}">Futa</button></span></div>`;
const btns=`<div class="ir"><button class="btn fill" data-a="s">Hifadhi</button><button class="btn" data-a="x">Ghairi</button></div>`;
const V={};
V.pk=()=>{if(!D.pk)D.pk=seedPk();let h='<div class="hd"><h2>Safari</h2><button class="btn fill" data-a="new">+ Ongeza</button></div>';
 if(ed!==null){const o=ed>=0?D.pk[ed]:{n:'',m:'',p:'',i:'',v:'',d:[]};h+=`<div class="af"><b>${ed>=0?'Hariri safari':'Safari mpya'}</b>${F('Jina','f_n',o.n)}${F('Muda (mf. 6 days from Arusha)','f_m',o.m)}${F('Bei ya kuanzia (USD)','f_p',o.p,'number')}${IF('Picha','f_i',o.i)}${F('Video ya YouTube (hiari)','f_v',o.v)}<label for="f_d">Ratiba (mstari mmoja kwa kila siku)</label><textarea id="f_d" rows="6">${E(o.d.map(d=>d[0]).join('\n'))}</textarea>${btns}</div>`}
 return h+D.pk.map((x,i)=>row(x.i,x.n,'$'+money(x.p)+' · '+x.m,i)).join('')};
V.cp=()=>{if(!D.cp)D.cp=seedCp();let h='<div class="hd"><h2>Makambi</h2><button class="btn fill" data-a="new">+ Ongeza</button></div><p class="n">Sehemu ya makambi inaonekana kwenye tovuti pale unapoongeza kambi halisi.</p>';
 if(ed!==null){const o=ed>=0?D.cp[ed]:{n:'',l:'',p:'',i:''};h+=`<div class="af"><b>${ed>=0?'Hariri kambi':'Kambi mpya'}</b>${F('Jina','f_n',o.n)}${F('Eneo (mf. Serengeti)','f_l',o.l)}${F('Bei kwa usiku (USD)','f_p',o.p,'number')}${IF('Picha','f_i',o.i)}${btns}</div>`}
 return h+D.cp.map((x,i)=>row(x.i,x.n,x.l+' · $'+money(x.p)+'/usiku',i)).join('')};

const BS=[['received','Imepokelewa'],['confirmed','Imethibitishwa'],['paid','Imelipwa'],['completed','Imekamilika'],['cancelled','Imeghairiwa']];
V.bk=()=>`<h2>Bookings</h2><p class="n">Booking zote kutoka fomu ya "Book your safari". Badilisha hali hapa; mteja anaiona kwa namba ya kumbukumbu.</p>`+((D.bk||[]).map((b,i)=>`<div class="ai"><div><b>${E(b.ref)}</b> · ${E(fd(b.d))}<br><b>${E(b.pk)}</b> · ${E(b.dt)} · wageni ${E(b.g)}<br>${E(b.n)} · <a href="tel:${E(b.ph)}">${E(b.ph)}</a>${b.em?' · '+E(b.em):''}<br>${b.ac?'Malazi: '+E(b.ac)+'<br>':''}${b.ex?'Ziada: '+E(b.ex)+'<br>':''}${b.m?E(b.m):''}</div><div class="bs"><select data-bs="${i}">${BS.map(s=>`<option value="${s[0]}"${s[0]==b.s?' selected':''}>${s[1]}</option>`).join('')}</select><button class="btn dg" data-a="db" data-i="${i}">Futa</button></div></div>`).join('')||'<p>Hakuna booking bado.</p>');
V.iq=()=>`<h2>Maombi ya wageni</h2><p class="n">Kila mgeni akibonyeza "Send on WhatsApp", ombi linahifadhiwa hapa pia.</p>`+((D.inq||[]).map((q,i)=>`<div class="ai"><div><b>${E(fd(q.d))}</b><br>${E(q.t)}</div><button class="btn dg" data-a="di" data-i="${i}">Futa</button></div>`).join('')||'<p>Hakuna maombi bado.</p>');


/* login animation: simba na tembo */
const ELE='<g id="ele" fill="#241409"><g class="lA"><rect x="-50" y="-46" width="16" height="46" rx="6"/><rect x="22" y="-46" width="16" height="46" rx="6"/></g><g class="lB"><rect x="-26" y="-46" width="16" height="46" rx="6"/><rect x="48" y="-46" width="16" height="46" rx="6"/></g><ellipse cx="0" cy="-76" rx="78" ry="44"/><path d="M-76 -96q-12 22-6 48" fill="none" stroke="#241409" stroke-width="4" stroke-linecap="round"/><circle cx="74" cy="-86" r="30"/><ellipse class="ear" cx="54" cy="-84" rx="19" ry="31" fill="#32200f"/><path class="tk" d="M96 -94C120 -80 122 -40 108 -12" fill="none" stroke="#241409" stroke-width="13" stroke-linecap="round"/><path d="M92 -72q16 14 26 6" fill="none" stroke="#e8dcc0" stroke-width="3.5" stroke-linecap="round"/></g>';
const BU=new Map();const blobU=d=>{if(BU.has(d))return BU.get(d);try{const m=d.match(/^data:([^;,]*)(;base64)?,([\s\S]*)$/);if(!m||!m[2])return d;const b=atob(m[3]),n=b.length,a=new Uint8Array(n);for(let i=0;i<n;i++)a[i]=b.charCodeAt(i);const o=URL.createObjectURL(new Blob([a],{type:m[1]||'application/octet-stream'}));BU.set(d,o);return o}catch(x){return d}};
window.ttFB=el=>{const h=el.closest&&el.closest('.sc');if(!h)return;const p=h.parentNode;h.outerHTML=scn({m:'def',s:(D.an||{}).s});if(p&&p.id=='anpv')msg('Faili hili halichezi kwenye kivinjari hiki: ya kawaida imewekwa')};
const playL=()=>$$('#lgs video,#anpv video').forEach(v=>{v.muted=true;const p=v.play();p&&p.then&&p.then(()=>v.classList.add('rd')).catch(()=>{})});
const scn=a=>{a=a||D.an||{};const sp={p:1.7,k:1,h:.7}[a.s]||1,u=a.u||'';let h='',c='';
 if(a.m=='off'){}
 else if(a.m=='url'&&u){const x=E(u.startsWith('data:')?blobU(u):fx(u));c=' cu';h=/\.(mp4|webm)(\?|$)|^data:video/i.test(u)?['am','fg'].map(k=>`<video class="${k}" src="${x}" muted autoplay loop playsinline preload="auto" disablepictureinpicture onloadeddata="this.muted=true;this.play();this.classList.add('rd')" oncanplay="this.classList.add('rd')" onerror="ttFB(this)"></video>`).join(''):['am','fg'].map(k=>`<img class="${k}" src="${x}" alt="" onload="this.classList.add('rd')" onerror="ttFB(this)">`).join('')}
 else{let g='',m='';for(let x=-20;x<830;x+=11)g+=`M${x} 450L${x+4} ${408+Math.round(Math.sin(x*1.7)*14)}L${x+9} 450`;
  for(let k=0;k<14;k++)m+=`<circle class="mt" cx="${(k*61+40)%780}" cy="${300+(k*37)%90}" r="${1+(k%3)*.6}" fill="#ffd48a" style="animation-delay:-${k*.9}s"/>`;
  h=`<svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs><radialGradient id="sg"><stop offset="0" stop-color="#ffd48a"/><stop offset=".45" stop-color="#e89a3c" stop-opacity=".55"/><stop offset="1" stop-color="#e89a3c" stop-opacity="0"/></radialGradient>${ELE}</defs>
<circle class="sun" cx="560" cy="290" r="120" fill="url(#sg)"/><circle cx="560" cy="290" r="32" fill="#ffe2a8"/>
<path d="M-800 334Q-300 300 120 326T480 318T900 328T1600 322V900H-800Z" fill="#3a2214"/>
<g fill="none" stroke="#1d0f08" stroke-width="5" stroke-linecap="round"><path d="M698 345C700 305 690 285 676 266M700 305C710 285 722 272 736 262"/></g><path fill="#1d0f08" d="M610 262C640 240 700 236 740 244C780 240 810 256 826 266C790 276 720 272 690 274C660 280 630 274 610 262Z"/>
<g transform="translate(0 352)"><g class="el"><use href="#ele"/><use href="#ele" transform="translate(-150 0) scale(.55)"/></g></g>
<path d="M-800 358Q200 346 400 356T1600 352V900H-800Z" fill="#150b06"/>
<g transform="translate(20 62)"><path d="M60 322Q84 290 128 286L262 284Q300 294 312 322Z" fill="#170c06"/>
<g class="tl" fill="#0d0703"><path d="M118 282C84 284 70 258 82 232" fill="none" stroke="#0d0703" stroke-width="6" stroke-linecap="round"/><circle cx="82" cy="230" r="8"/></g>
<g fill="#0d0703"><path d="M112 286C98 246 128 222 176 220L222 226C244 236 246 266 238 286Z"/><rect x="214" y="246" width="22" height="42" rx="9"/></g>
<g class="mn" fill="#2a190d"><ellipse cx="214" cy="212" rx="44" ry="42"/><circle cx="192" cy="190" r="16"/><circle cx="218" cy="176" r="17"/><circle cx="188" cy="226" r="16"/><circle cx="206" cy="246" r="14"/></g>
<g fill="#0d0703"><ellipse cx="238" cy="206" rx="20" ry="17"/><rect x="244" y="204" width="28" height="15" rx="7"/><path d="M226 192l-4-12 12 7z"/></g><circle class="ey" cx="246" cy="201" r="1.8" fill="#ffd48a"/></g>
<path class="gr" d="${g}" fill="#0a0603"/>${m}</svg>`}
 return `<div class="sc${c}" style="--sp:${sp}">${h}</div>`};
const paintL=()=>{$('#lgs').innerHTML=scn()};
const sel=(x,y)=>x==y?' selected':'';
V.an=()=>{const a=D.an||{m:'def',u:'',s:'k'};if((a.u||'').startsWith('data:'))PD.an_u=a.u;const du=(a.u||'').startsWith('data:');
 return `<h2>Animation ya Login</h2><p class="n">Simba na tembo huonekana nyuma ya ukurasa wa login. Tumia ya kawaida, weka yako mwenyewe (GIF, WebP, SVG, PNG, MP4, WebM), au izime.</p><label for="an_m">Aina</label><select id="an_m"><option value="def"${sel(a.m,'def')}>Simba na Tembo (ya kawaida)</option><option value="url"${sel(a.m,'url')}>Yangu mwenyewe</option><option value="off"${sel(a.m,'off')}>Zima animation</option></select><label for="an_u">Kiungo cha animation yako (Cloudinary / Dropbox)</label><div class="ir"><input id="an_u" type="text" placeholder="https://..." value="${du?'(faili kutoka simu)':E(a.u||'')}"><label class="btn up">Chagua faili<input type="file" accept="image/gif,image/webp,image/svg+xml,image/png,video/mp4,video/webm" data-af="1" hidden></label></div><p class="n">Faili la simu: chini ya 1.5MB. Kubwa zaidi, tumia kiungo.</p><label for="an_s">Kasi</label><select id="an_s"><option value="p"${sel(a.s,'p')}>Polepole</option><option value="k"${sel(a.s||'k','k')}>Kawaida</option><option value="h"${sel(a.s,'h')}>Haraka</option></select><div class="scp" id="anpv">${scn(a)}</div><button class="btn fill" data-a="s">Hifadhi</button> <button class="btn" data-a="ar">Rudisha ya kawaida</button>`};
const anv=()=>({m:$('#an_m').value,u:PD.an_u||$('#an_u').value.trim(),s:$('#an_s').value});
const pvA=()=>{const p=$('#anpv');if(p){p.innerHTML=scn(anv());playL()}};
$('#ac').addEventListener('input',e=>{if(e.target.id=='an_u')delete PD.an_u;if((e.target.id||'').startsWith('an_'))pvA()});
$('#ac').addEventListener('change',e=>{const t=e.target;if((t.id||'').startsWith('an_'))pvA();if(!t.dataset.af||!t.files[0])return;const f=t.files[0];if(f.size>1.5e6)return msg('Faili ni kubwa: tumia kiungo');const r=new FileReader();r.onload=()=>{let d=r.result;const ex=(f.name.match(/\.(mp4|webm|gif|webp|svg|png)$/i)||[])[1];if(ex)d=d.replace(/^data:[^;,]*/,'data:'+{mp4:'video/mp4',webm:'video/webm',gif:'image/gif',webp:'image/webp',svg:'image/svg+xml',png:'image/png'}[ex.toLowerCase()]);PD.an_u=d;$('#an_u').value='(faili kutoka simu)';$('#an_m').value='url';pvA()};r.readAsDataURL(f)});

/* ===== Content engine: texts, regions, reviews, hero, business settings ===== */
const ELS=()=>$$('[data-sw]').filter(e=>!e.closest('.pk,.rail,.reg,.rev,#vf,#vg,#ad,#lg,#vm'));
const key=e=>e.dataset.o||(e.dataset.o=tx(e));
const GL=[['#menu','Menyu'],['#hd','Header'],['#top','Hero'],['#how','Jinsi inavyofanya kazi'],['#regions','Maeneo (kichwa)'],['#camps','Makambi (kichwa)'],['#packages','Safari (kichwa)'],['.stay','Kwa nini sisi'],['#reviews','Maoni (kichwa)'],['#contact','Wasiliana na fomu'],['footer','Footer']];
const grp=e=>{const g=GL.find(a=>e.closest(a[0]));return g?g[1]:'Utangulizi na mengineyo'};
const applyTx=()=>{ELS().forEach(e=>{const c=(D.tx||{})[key(e)];e.dataset.en=c?c.en:e.dataset.o;const x=c?c.sw:e.dataset.os;if(x)e.setAttribute('data-sw',x)});LG()};
const TXF=(e,id,l)=>{const o=key(e),c=(D.tx||{})[o]||{en:o,sw:e.dataset.os||''};return `<label for="${id}e">${l} · English</label><input type="text" id="${id}e" value="${E(c.en)}"><label for="${id}s">${l} · Kiswahili</label><input type="text" id="${id}s" value="${E(c.sw)}">`};
const TXS=(e,id)=>{const o=key(e),en=v(id+'e'),sw=v(id+'s');D.tx=D.tx||{};if(!en||(en==o&&sw==(e.dataset.os||'')))delete D.tx[o];else D.tx[o]={en,sw}};
/* regions */
const seedRg=()=>$$('.reg .rg').map(a=>{const p=a.querySelector('p'),m=a.querySelector('img.bg');return{n:a.querySelector('h3').textContent,d:tx(p),ds:sx(p),i:m.getAttribute('src'),st:a.getAttribute('style'),x:parseFloat(m.style.objectPosition)||50}});
const rRg=()=>{if(!D.rg)return;$('.reg').innerHTML=D.rg.map(r=>`<a class="rg" href="#packages" style="${E(r.st||'--g:linear-gradient(#d99a4a,#4a2a14)')}">${r.i?`<img loading="lazy" class="bg" src="${E(fx(r.i))}" alt="${E(r.n)}" style="object-position:${+r.x||50}% 50%">`:''}<h3>${E(r.n)}</h3><p${r.ds?` data-sw="${E(r.ds)}"`:''}>${E(r.d)}</p></a>`).join('');LG()};
V.rg=()=>{if(!D.rg)D.rg=seedRg();let h='<div class="hd"><h2>Maeneo</h2><button class="btn fill" data-a="new">+ Ongeza</button></div>';
 if(ed!==null){const o=ed>=0?D.rg[ed]:{n:'',d:'',i:'',x:50};h+=`<div class="af"><b>${ed>=0?'Hariri eneo':'Eneo jipya'}</b>${F('Jina (mf. Northern Circuit)','f_n',o.n)}${F('Maelezo mafupi','f_d',o.d)}${IF('Picha','f_i',o.i)}${F('Focus ya picha (0-100)','f_x',o.x,'number')}${btns}</div>`}
 return h+D.rg.map((x,i)=>row(x.i,x.n,x.d,i)).join('')};
/* reviews */
const seedRv=()=>$$('.rev blockquote').map(b=>{const p=b.querySelector('p'),s=tx(b.querySelector('small')).split(/,\s*/);return{n:s[0]||'',c:s.slice(1).join(', '),r:(b.querySelector('.st').textContent.match(/★/g)||[]).length,t:tx(p),ts:sx(p),ph:'',on:1}});
const okRv=x=>x.on!==0&&!/^sample review/i.test(x.t||'');
const rRv=()=>{vis('reviews',(D.rv||[]).filter(okRv).length);if(!D.rv)return;$('.rev').innerHTML=D.rv.filter(okRv).map(x=>{const nm=`<small>${E(x.n)}${x.c?', '+E(x.c):''}</small>`;return `<blockquote><div class="st">${'★'.repeat(x.r)}${'☆'.repeat(5-x.r)}</div><p${x.ts?` data-sw="${E(x.ts)}"`:''}>${E(x.t)}</p>${x.ph?`<div class="rw"><img class="rp" src="${E(fx(x.ph))}" alt="">${nm}</div>`:nm}</blockquote>`}).join('');LG()};
V.rv=()=>{if(!D.rv)D.rv=seedRv();let h='<div class="hd"><h2>Maoni ya wageni</h2><button class="btn fill" data-a="new">+ Ongeza</button></div><p class="n">Sehemu ya maoni inaonekana kwenye tovuti pale unapoongeza maoni halisi ya wateja wako.</p>';
 if(ed!==null){const o=ed>=0?D.rv[ed]:{n:'',c:'',r:5,t:'',ph:'',on:1};h+=`<div class="af"><b>${ed>=0?'Hariri maoni':'Maoni mapya'}</b>${F('Jina la mgeni','f_n',o.n)}${F('Nchi','f_c',o.c)}${F('Nyota (1-5)','f_r',o.r,'number')}<label for="f_t">Maoni</label><textarea id="f_t" rows="4">${E(o.t)}</textarea>${IF('Picha ya mgeni (hiari)','f_i',o.ph)}<label class="ck"><input type="checkbox" id="f_on"${o.on!==0?' checked':''}> Onyesha kwenye tovuti</label>${btns}</div>`}
 return h+D.rv.map((x,i)=>row(x.ph||PX,x.n+(x.c?', '+x.c:'')+(x.on===0?' (imefichwa)':''),'★'.repeat(x.r)+' '+x.t.slice(0,70),i)).join('')};
/* hero: image + focus + texts */
const HN=['Serengeti','Kilimanjaro','Zanzibar','Ngorongoro'];
const capEls=k=>{const c=$$('.slide')[k];return[c.querySelector('h1'),c.querySelector('.cap p'),c.querySelector('.cap a')]};
V.hr=()=>{const im=$$('.slide .ph');return `<h2>Hero</h2><p class="n">Picha, maandishi na "focus" (sehemu ya picha inayobaki kuonekana kwenye simu).</p>`+HN.map((t,k)=>`<div class="af"><b>Slide ${k+1} · ${t}</b>${IF('Picha','h'+k,(D.hero||[])[k],im[k].dataset.o)}<label for="hf${k}">Focus ya picha: kushoto ⟷ kulia</label><input id="hf${k}" type="range" min="0" max="100" value="${(D.hf||[])[k]??im[k].dataset.p}">${capEls(k).map((e,j)=>TXF(e,'hx'+k+j,['Kichwa','Maelezo','Kitufe'][j])).join('')}</div>`).join('')+'<button class="btn fill" data-a="s">Hifadhi</button>'};
/* free texts */
let TG='';
V.tx=()=>{const els=ELS(),gs=[...new Set(els.map(grp))];if(!TG||!gs.includes(TG))TG=gs[0];
 return `<h2>Maandishi</h2><p class="n">Hariri maandishi yoyote ya tovuti kwa English na Kiswahili. Lugha nyingine (Kijerumani n.k.) zinabaki kama zilivyo ikiwa English haijabadilika; ukibadilisha English, zitaonyesha English.</p><label for="tg">Sehemu</label><select id="tg">${gs.map(g=>`<option${g==TG?' selected':''}>${E(g)}</option>`).join('')}</select>`+els.filter(e=>grp(e)==TG).map((e,n)=>{const o=key(e),c=(D.tx||{})[o]||{en:o,sw:e.dataset.os||''};return `<div class="af"><label for="t_e${n}">English</label><textarea id="t_e${n}" rows="2">${E(c.en)}</textarea><label for="t_s${n}">Kiswahili</label><textarea id="t_s${n}" rows="2">${E(c.sw)}</textarea></div>`}).join('')+'<div class="ir"><button class="btn fill" data-a="s">Hifadhi</button><button class="btn dg" data-a="trs">Rudisha za awali</button></div>'};
/* business settings */
const MAIL=()=>$('#contact a[href^="mailto:"]');
V.st=()=>{const c=D.cfg||{};return `<h2>Mipangilio</h2>${F('Jina la biashara','f_bn',c.n||document.title.split(' – ')[0])}${F('Barua pepe ya mawasiliano','f_em',c.e||(MAIL()?MAIL().textContent:''))}${F('Namba ya WhatsApp (na msimbo wa nchi, mf. 255727579676)','f_w',D.wa||NUM)}${F('Instagram (kiungo)','f_ig',c.ig||'')}${F('Facebook (kiungo)','f_fb',c.fb||'')}${F('TikTok (kiungo)','f_tt',c.tt||'')}${F('YouTube (kiungo)','f_yt',c.yt||'')}${F('Leseni / uthibitisho (mf. TALA No. 0000), hiari','f_lic',c.lic||'')}<br><button class="btn fill" data-a="s">Hifadhi</button><hr>${CL?'<p class="n"><b>Firebase ✓</b> Data inahifadhiwa kwenye cloud na wageni wote wanaiona. Tumia viungo (Cloudinary, Dropbox, YouTube) kwa picha na video.</p>':'<p class="n"><b>DEMO:</b> data inabaki kwenye kivinjari hiki tu, na login ni ya mfano.</p><button class="btn dg" data-a="rs">Futa data ya demo</button>'}`};
const ac=()=>{const c=D.cfg;if(!c)return;const f=$('footer .wrap');
 if(c.n){$('.logo').textContent=c.n.replace(/\s*Tanzania$/i,'');document.title=c.n+' – '+document.title.split(' – ').slice(1).join(' – ');if(f&&f.firstChild)f.firstChild.textContent='© '+new Date().getFullYear()+' '+c.n}
 const m=MAIL();if(m&&c.e){m.href='mailto:'+c.e;m.textContent=c.e}
 if(f){let so=$('#soc');if(!so){so=document.createElement('div');so.id='soc';f.appendChild(so)}let li=$('#lic');if(!li){li=document.createElement('div');li.id='lic';f.appendChild(li)}li.textContent=c.lic||'';
  so.innerHTML=[['ig','Instagram'],['fb','Facebook'],['tt','TikTok'],['yt','YouTube']].filter(x=>c[x[0]]).map(x=>`<a href="${E(c[x[0]])}" target="_blank" rel="noopener">${x[1]}</a>`).join('')}};
const T=[['pk','Safari'],['cp','Makambi'],['rg','Maeneo'],['vd','Video'],['hr','Hero'],['rv','Maoni'],['tx','Maandishi'],['an','Animation'],['bk','Bookings'],['iq','Maombi'],['st','Mipangilio']];
const draw=()=>{$('#tb').innerHTML=T.map(t=>`<button class="tb${t[0]==tab?' on':''}" data-t="${t[0]}">${t[1]}${t[0]=='bk'&&(D.bk||[]).some(x=>x.s=='received')?' ('+D.bk.filter(x=>x.s=='received').length+')':''}${t[0]=='iq'&&(D.inq||[]).length?' ('+D.inq.length+')':''}</button>`).join('');$('#ac').innerHTML=V[tab]();if(tab=='an')playL()};
const arm=b=>{if(b.dataset.k)return 1;b.dataset.k=1;const o=b.textContent;b.textContent='Thibitisha?';setTimeout(()=>{b.dataset.k='';b.textContent=o},3000)};
const save=()=>{
 if(tab=='pk'){const o=ed>=0?D.pk[ed]:{d:[]},n=v('f_n'),m=v('f_m');if(!n)return msg('Weka jina la safari');
  const ln=$('#f_d').value.split('\n').map(s=>s.trim()).filter(Boolean);
  const it={n,m,ms:ed>=0&&o.m==m?o.ms:'',p:+v('f_p')||0,i:gi('f_i'),v:v('f_v'),d:ln.map((t,k)=>[t,o.d[k]&&o.d[k][0]==t?o.d[k][1]:''])};
  if(ed>=0)D.pk[ed]=it;else D.pk.push(it);if(sv()){rPk();ed=null;msg('Imehifadhiwa ✓')}}
 else if(tab=='cp'){const n=v('f_n');if(!n)return msg('Weka jina la kambi');const it={n,l:v('f_l'),p:+v('f_p')||0,i:gi('f_i')};
  if(ed>=0)D.cp[ed]=it;else D.cp.push(it);if(sv()){rCp();ed=null;msg('Imehifadhiwa ✓')}}
 else if(tab=='vd'){const n=v('f_n'),u=gi('f_u');if(!n)return msg('Weka jina la video');if(!u||u.startsWith('(faili'))return msg('Weka kiungo au chagua faili');const it={n,p:v('f_p'),u,i:gi('f_i')};if(ed>=0)D.vd[ed]=it;else D.vd.push(it);if(sv()){rV();ed=null;msg('Imehifadhiwa ✓')}}
 else if(tab=='hr'){D.hero=[0,1,2,3].map(k=>gi('h'+k));D.hf=[0,1,2,3].map(k=>+v('hf'+k));[0,1,2,3].forEach(k=>capEls(k).forEach((e,j)=>TXS(e,'hx'+k+j)));if(sv()){rH();applyTx();msg('Imehifadhiwa ✓')}}
 else if(tab=='rg'){const n=v('f_n');if(!n)return msg('Weka jina la eneo');const o=ed>=0?D.rg[ed]:{},dd=v('f_d'),it={n,d:dd,ds:ed>=0&&o.d==dd?o.ds:'',i:gi('f_i'),st:o.st||'',x:+v('f_x')||50};if(ed>=0)D.rg[ed]=it;else D.rg.push(it);if(sv()){rRg();ed=null;msg('Imehifadhiwa ✓')}}
 else if(tab=='rv'){const t=$('#f_t').value.trim();if(!t)return msg('Andika maoni');const o=ed>=0?D.rv[ed]:{},it={n:v('f_n'),c:v('f_c'),r:Math.min(5,Math.max(1,Math.round(+v('f_r')||5))),t,ts:ed>=0&&o.t==t?o.ts:'',ph:gi('f_i'),on:$('#f_on').checked?1:0};if(ed>=0)D.rv[ed]=it;else D.rv.push(it);if(sv()){rRv();ed=null;msg('Imehifadhiwa ✓')}}
 else if(tab=='tx'){ELS().filter(e=>grp(e)==TG).forEach((e,n)=>{const o=key(e),en=$('#t_e'+n).value.trim(),sw=$('#t_s'+n).value.trim();D.tx=D.tx||{};if(!en||(en==o&&sw==(e.dataset.os||'')))delete D.tx[o];else D.tx[o]={en,sw}});if(sv()){applyTx();msg('Imehifadhiwa ✓')}}
 else if(tab=='an'){const a=anv();if(a.m=='url'&&!a.u)return msg('Weka kiungo au chagua faili');D.an=a;if(sv()){paintL();msg('Imehifadhiwa ✓')}}
 else if(tab=='st'){const w=v('f_w').replace(/\D/g,'');if(w.length<9)return msg('Namba si sahihi (mf. 255727579676)');const em=v('f_em');if(em&&!/^\S+@\S+\.\S+$/.test(em))return msg('Barua pepe si sahihi');D.wa=w;D.cfg={n:v('f_bn'),e:em,ig:v('f_ig'),fb:v('f_fb'),tt:v('f_tt'),yt:v('f_yt'),lic:v('f_lic')};if(sv()){aw();ac();msg('Imehifadhiwa ✓')}}
};
const rz=(f,cb)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,900/im.width),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(f)};
const loadIq=()=>CL.listInq().then(a=>{D.inq=a;draw()}).catch(()=>msg('Imeshindwa kupakia maombi'));
const loadBk=()=>CL.listBk().then(a=>{D.bk=a;draw()}).catch(()=>msg('Imeshindwa kupakia bookings'));
const showA=()=>{$('#lg').classList.remove('on');$('#ad').classList.add('on');draw();if(CL){loadIq();loadBk()}};
const openA=()=>{document.body.style.overflow='hidden';if(Auth.ok())showA();else{setM('a');$('#lg').classList.add('on');playL();$('#le').focus()}};
const closeA=()=>{$('#lg').classList.remove('on');$('#ad').classList.remove('on');document.body.style.overflow='';if(location.hash=='#admin')location.hash='top'};
let LM='u',RG=0;
const setM=(m,r)=>{RG=r?1:0;$('#lh').textContent=RG?t('rg'):t('w');$('#ln').hidden=$('#lnl').hidden=!RG;$('#ln').required=!!RG;$('#ls').textContent=RG?t('ca'):t('si');$('#lr').textContent=RG?t('ha'):t('na');$('#lm').textContent='';$('#lp').autocomplete=RG?'new-password':'current-password';$('#lp').type='password';$('#lpv').textContent=t('sh');$('#lpv').setAttribute('aria-pressed',false)};
$('#lr').onclick=()=>setM('u',!RG);
$('#lpv').onclick=()=>{const p=$('#lp'),h=p.type=='password';p.type=h?'text':'password';$('#lpv').textContent=h?t('hd'):t('sh');$('#lpv').setAttribute('aria-pressed',h)};
/* DEMO user accounts. Real version = Firebase Authentication */
const US=()=>{try{return JSON.parse(localStorage.getItem('tt-u'))||{}}catch(x){return{}}};
const hs=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('tt:'+t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
const cu=()=>{try{return JSON.parse(sessionStorage.getItem('tt-usr'))}catch(x){return null}};
const paintU=()=>{const u=cu(),b=$('#ub');const ad=Auth.ok();b.textContent=ad?'👤 Admin':u?'👤 '+u.n.split(' ')[0]:'👤';b.title=ad?'Admin':u?t('sx'):t('si');if(u&&$('#cn')&&!$('#cn').value)$('#cn').value=u.n};
const LT={u:'User|Mtumiaji|Nutzer|Utilisateur|Utente|用户|Usuario|Utilizador',w:'Welcome|Karibu|Willkommen|Bienvenue|Benvenuto|欢迎|Bienvenido|Bem-vindo',rg:'Register|Jisajili|Registrieren|Inscription|Registrati|注册|Registro|Registo',n:'Your name|Jina lako|Ihr Name|Votre nom|Il tuo nome|您的姓名|Tu nombre|O seu nome',e:'Email|Barua pepe|E-Mail|E-mail|Email|电子邮件|Correo electrónico|E-mail',p:'Password|Nenosiri|Passwort|Mot de passe|Password|密码|Contraseña|Palavra-passe',sh:'Show|Onyesha|Zeigen|Afficher|Mostra|显示|Mostrar|Mostrar',hd:'Hide|Ficha|Verbergen|Masquer|Nascondi|隐藏|Ocultar|Ocultar',si:'Sign in|Ingia|Anmelden|Se connecter|Accedi|登录|Iniciar sesión|Entrar',ca:'Create account|Fungua akaunti|Konto erstellen|Créer un compte|Crea account|创建账户|Crear cuenta|Criar conta',na:'No account? Register|Huna akaunti? Jisajili|Noch kein Konto? Registrieren|Pas de compte ? Inscrivez-vous|Non hai un account? Registrati|没有账户？注册|¿Sin cuenta? Regístrate|Sem conta? Registe-se',ha:'Already have an account? Sign in|Tayari una akaunti? Ingia|Schon ein Konto? Anmelden|Déjà un compte ? Connectez-vous|Hai già un account? Accedi|已有账户？登录|¿Ya tienes cuenta? Inicia sesión|Já tem conta? Entre',cl:'Close|Funga|Schließen|Fermer|Chiudi|关闭|Cerrar|Fechar',sx:'Sign out|Toka|Abmelden|Se déconnecter|Esci|退出|Cerrar sesión|Sair',e1:'Invalid email.|Barua pepe si sahihi.|Ungültige E-Mail.|E-mail invalide.|Email non valida.|邮箱无效。|Correo no válido.|E-mail inválido.',e2:'Password must be at least 6 characters.|Nenosiri liwe na herufi 6 au zaidi.|Das Passwort braucht mindestens 6 Zeichen.|Le mot de passe doit contenir au moins 6 caractères.|La password deve avere almeno 6 caratteri.|密码至少需要6个字符。|La contraseña debe tener al menos 6 caracteres.|A palavra-passe deve ter pelo menos 6 caracteres.',e3:'This email already has an account.|Barua pepe hii tayari ina akaunti.|Diese E-Mail hat bereits ein Konto.|Cet e-mail a déjà un compte.|Questa email ha già un account.|该邮箱已注册。|Este correo ya tiene cuenta.|Este e-mail já tem conta.',e4:'Wrong email or password.|Barua pepe au nenosiri si sahihi.|E-Mail oder Passwort falsch.|E-mail ou mot de passe incorrect.|Email o password errati.|邮箱或密码错误。|Correo o contraseña incorrectos.|E-mail ou palavra-passe incorretos.',e5:'Could not save.|Imeshindwa kuhifadhi.|Speichern fehlgeschlagen.|Échec de l’enregistrement.|Salvataggio non riuscito.|保存失败。|No se pudo guardar.|Não foi possível guardar.'};
LT.vt='Watch Tanzania|Tazama Tanzania|Tansania erleben|Découvrir la Tanzanie|Scopri la Tanzania|观看坦桑尼亚|Descubre Tanzania|Descubra a Tanzânia';LT.vs='Short films from the places you will visit.|Video fupi za maeneo utakayotembelea.|Kurzfilme von den Orten, die Sie besuchen werden.|Courts films des lieux que vous allez visiter.|Brevi filmati dei luoghi che visiterai.|您将游览之地的短片。|Cortometrajes de los lugares que visitarás.|Curtas dos lugares que vai visitar.';LT.al='All|Zote|Alle|Tous|Tutti|全部|Todos|Todos';LT.shr='Share on WhatsApp|Shiriki WhatsApp|Auf WhatsApp teilen|Partager sur WhatsApp|Condividi su WhatsApp|通过WhatsApp分享|Compartir en WhatsApp|Partilhar no WhatsApp';LT.pl='Play|Cheza|Abspielen|Lire|Riproduci|播放|Reproducir|Reproduzir';
LT.dt='Date|Tarehe|Datum|Date|Data|日期|Fecha|Data';LT.td='Today|Leo|Heute|Aujourd’hui|Oggi|今天|Hoy|Hoje';LT.cr='Clear|Futa|Löschen|Effacer|Cancella|清除|Borrar|Limpar';let ttDD=()=>{};
const t=k=>LT[k].split('|')[Math.max(0,['en','sw','de','fr','it','zh','es','pt'].indexOf(document.documentElement.lang))];
const paintLT=()=>{$('[for=ln]').textContent=t('n');$('[for=le]').textContent=t('e');$('[for=lp]').textContent=t('p');$('#lx').textContent=t('cl');setM(0,RG);paintU();lpaint();ttDD();rV()};
const L0=window.L;window.L=function(l){L0(l);paintLT()};
const sl_=document.getElementById('lsel'),lw=document.createElement('div');lw.className='lm';
lw.innerHTML='<button type="button" class="lb" aria-haspopup="listbox" aria-expanded="false" aria-label="Language"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg><span></span><svg class="cv" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l4 4 4-4"/></svg></button><div class="ll" role="listbox" aria-label="Language"></div>';
sl_.parentNode.insertBefore(lw,sl_);
const lb=lw.firstChild,ll=lw.lastChild;
ll.innerHTML=[...sl_.options].map(o=>`<button type="button" role="option" data-v="${o.value}" aria-selected="false">${o.text}<small>${o.value.toUpperCase()}</small></button>`).join('');
const lo=o=>{lb.setAttribute('aria-expanded',o);ll.classList.toggle('on',o);if(o)(ll.querySelector('[aria-selected=true]')||ll.firstChild).focus()};
const lpaint=()=>{lb.children[1].textContent=sl_.options[sl_.selectedIndex].text;[...ll.children].forEach(b=>b.setAttribute('aria-selected',b.dataset.v==sl_.value))};
lb.onclick=()=>lo(!ll.classList.contains('on'));
ll.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;sl_.value=b.dataset.v;sl_.onchange();lo(false);lb.focus()};
lw.addEventListener('keydown',e=>{if(e.key=='Escape'){lo(false);lb.focus()}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();if(!ll.classList.contains('on'))return lo(true);const a=[...ll.children],k=a.indexOf(document.activeElement),n=e.key=='ArrowDown'?k+1:k-1;a[(n+a.length)%a.length].focus()}});
document.addEventListener('click',e=>{if(!lw.contains(e.target))lo(false)});
const pl=(w,l)=>l.classList.toggle('r',w.getBoundingClientRect().left+Math.max(l.offsetWidth,292)>innerWidth-8);
const raise=(w,o)=>{const x=w.closest('section');if(x){x.style.position='relative';x.style.zIndex=o?30:''}};
const mkDD=sel=>{const w=document.createElement('div');w.className='dd';sel.parentNode.insertBefore(w,sel);w.appendChild(sel);sel.style.display='none';
 w.insertAdjacentHTML('beforeend','<button type="button" class="ddb" aria-haspopup="listbox" aria-expanded="false"><span></span><svg class="cv" viewBox="0 0 10 6" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 1l4 4 4-4"/></svg></button><div class="dl" role="listbox"></div>');
 const b=w.querySelector('.ddb'),l=w.querySelector('.dl');b.setAttribute('aria-label',sel.getAttribute('aria-label')||'');
 const paint=()=>{const o=sel.options[sel.selectedIndex];b.firstChild.textContent=o?o.text:'';[...l.children].forEach(x=>x.setAttribute('aria-selected',x.dataset.i==sel.selectedIndex))};
 const build=()=>{l.innerHTML=[...sel.options].map((o,i)=>`<button type="button" role="option" data-i="${i}" aria-selected="false">${E(o.text)}</button>`).join('');paint()};
 const open=o=>{b.setAttribute('aria-expanded',o);l.classList.toggle('on',o);raise(w,o);if(o){pl(w,l);(l.querySelector('[aria-selected=true]')||l.firstChild).focus()}};
 const pd=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');Object.defineProperty(sel,'value',{get(){return pd.get.call(sel)},set(v){pd.set.call(sel,v);paint()},configurable:true});
 new MutationObserver(build).observe(sel,{childList:true});build();
 b.onclick=()=>open(!l.classList.contains('on'));
 l.onclick=e=>{const x=e.target.closest('[data-i]');if(!x)return;sel.selectedIndex=+x.dataset.i;paint();sel.dispatchEvent(new Event('change',{bubbles:true}));open(false);b.focus()};
 w.addEventListener('keydown',e=>{if(e.key=='Escape'){open(false);b.focus()}else if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();if(!l.classList.contains('on'))return open(true);const a=[...l.children],k=a.indexOf(document.activeElement),n=e.key=='ArrowDown'?k+1:k-1;a[(n+a.length)%a.length].focus()}});
 document.addEventListener('click',e=>{if(!w.contains(e.target))open(false)})};
mkDD($('#sp'));mkDD($('#cp'));
const mkDate=()=>{const inp=$('#sd'),w=$('#sdw');w.insertAdjacentHTML('beforeend','<button type="button" class="ddb" aria-haspopup="dialog" aria-expanded="false"><span></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg></button><div class="dl cal" role="dialog"></div>');
 const b=w.querySelector('.ddb'),p=w.querySelector('.cal');let vy,vm;const T0=new Date();T0.setHours(0,0,0,0);
 const lg=()=>document.documentElement.lang||'en',iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const lab=()=>{b.firstChild.textContent=inp.value?new Intl.DateTimeFormat(lg(),{day:'numeric',month:'short',year:'numeric'}).format(new Date(inp.value+'T00:00')):t('dt');b.classList.toggle('ph',!inp.value);b.setAttribute('aria-label',t('dt'))};
 const draw=()=>{const f=new Date(vy,vm,1),n=new Date(vy,vm+1,0).getDate(),off=(f.getDay()+6)%7,fm=new Intl.DateTimeFormat(lg(),{month:'long',year:'numeric'}),wd=new Intl.DateTimeFormat(lg(),{weekday:'narrow'});
  let h=`<div class="cd-h"><button type="button" data-n="-1" aria-label="‹">‹</button><b>${fm.format(f)}</b><button type="button" data-n="1" aria-label="›">›</button></div><div class="cd-g">`;
  for(let k=0;k<7;k++)h+=`<i>${wd.format(new Date(2024,0,1+k))}</i>`;
  for(let k=0;k<off;k++)h+='<span></span>';
  for(let d=1;d<=n;d++){const x=new Date(vy,vm,d),q=iso(x);h+=`<button type="button" data-d="${q}"${x<T0?' disabled':''}${q==inp.value?' class="sel"':''}${+x==+T0?' data-t="1"':''}>${d}</button>`}
  p.innerHTML=h+`</div><div class="cd-f"><button type="button" data-x="t">${t('td')}</button><button type="button" data-x="c">${t('cr')}</button></div>`};
 const open=o=>{b.setAttribute('aria-expanded',o);p.classList.toggle('on',o);raise(w,o);if(o){const d=inp.value?new Date(inp.value+'T00:00'):T0;vy=d.getFullYear();vm=d.getMonth();draw();pl(w,p)}};
 b.onclick=()=>open(!p.classList.contains('on'));
 p.onclick=e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.n){vm+=+x.dataset.n;if(vm<0){vm=11;vy--}if(vm>11){vm=0;vy++}draw()}else if(x.dataset.d){inp.value=x.dataset.d;lab();open(false);b.focus()}else if(x.dataset.x=='t'){inp.value=iso(T0);lab();open(false)}else if(x.dataset.x=='c'){inp.value='';lab();open(false)}};
 w.addEventListener('keydown',e=>{if(e.key=='Escape'){open(false);b.focus()}});
 document.addEventListener('click',e=>{if(!w.contains(e.target))open(false)});
 lab();return lab};
const dlab=mkDate();ttDD=()=>dlab();
const PX='data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const yid=u=>{const m=(u||'').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);return m&&m[1]};
const vmid=u=>{const m=(u||'').match(/vimeo\.com\/(?:video\/)?(\d+)/);return m&&m[1]};
const isVid=u=>/\.(mp4|webm|mov)(\?|$)|^data:video|^blob:/i.test(u||'');
const vsrc=u=>E(u.startsWith('data:')?blobU(u):fx(u));
let VF='';
const rV=()=>{const a=D.vd||[],sc=$('#videos');sc.hidden=!a.length;$('#mvl').style.display=a.length?'':'none';if(!a.length)return;
 $('#mvl').textContent=$('#vh').textContent=t('vt');$('#vs2').textContent=t('vs');
 const ps=[...new Set(a.map(x=>x.p).filter(Boolean))];if(VF&&!ps.includes(VF))VF='';
 $('#vf').innerHTML=ps.length>1?[''].concat(ps).map(p=>`<button class="${p==VF?'on':''}" data-p="${E(p)}">${p?E(p):t('al')}</button>`).join(''):'';
 $('#vg').innerHTML=a.map((x,i)=>[x,i]).filter(o=>!VF||o[0].p==VF).map(([x,i])=>{const th=x.i?E(fx(x.i)):yid(x.u)?'https://i.ytimg.com/vi/'+yid(x.u)+'/hqdefault.jpg':'';const m=th?`<img src="${th}" alt="" loading="lazy">`:isVid(x.u)?`<video src="${vsrc(x.u)}#t=0.5" preload="metadata" muted playsinline></video>`:'';return `<button class="vc" data-i="${i}" aria-label="${t('pl')}: ${E(x.n)}">${m}<span class="pb"></span><h3>${E(x.n)}</h3><small>${E(x.p||'')}</small></button>`}).join('')};
const vclose=()=>{$('#vm').classList.remove('on');$('#vb').innerHTML='';document.body.style.overflow=''};
const vopen=i=>{const x=(D.vd||[])[i];if(!x)return;const u=x.u||'',y=yid(u),vv=vmid(u);let h;
 if(y)h=`<iframe src="https://www.youtube-nocookie.com/embed/${y}?autoplay=1&rel=0" allow="autoplay;encrypted-media;picture-in-picture;fullscreen" allowfullscreen title="${E(x.n)}"></iframe>`;
 else if(vv)h=`<iframe src="https://player.vimeo.com/video/${vv}?autoplay=1" allow="autoplay;fullscreen;picture-in-picture" allowfullscreen title="${E(x.n)}"></iframe>`;
 else if(isVid(u))h=`<video src="${vsrc(u)}" controls autoplay playsinline></video>`;
 else return window.open(fx(u),'_blank','noopener');
 const su=/^https?:/.test(u)?u:location.href.split('#')[0];
 $('#vb').innerHTML=h+`<div class="vi"><b>${E(x.n)}${x.p?' · '+E(x.p):''}</b><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(x.n+' '+su)}">${t('shr')}</a></div>`;
 $('#vm').classList.add('on');document.body.style.overflow='hidden'};
$('#vf').onclick=e=>{const b=e.target.closest('[data-p]');if(b){VF=b.dataset.p;rV()}};
$('#vg').onclick=e=>{const b=e.target.closest('[data-i]');if(b)vopen(+b.dataset.i)};
$('#vm').onclick=e=>{if(e.target.id=='vm'||e.target.id=='vcl')vclose()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('#vm').classList.contains('on'))vclose()});
V.vd=()=>{if(!D.vd)D.vd=[];let h='<div class="hd"><h2>Video</h2><button class="btn fill" data-a="new">+ Ongeza</button></div><p class="n">Weka kiungo cha YouTube, Vimeo au MP4. Video ndefu zisipakiwe ndani ya tovuti: tumia YouTube (bure).</p>';
 if(ed!==null){const o=ed>=0?D.vd[ed]:{n:'',p:'',u:'',i:''},du=(o.u||'').startsWith('data:');if(du)PD.f_u=o.u;
  h+=`<div class="af"><b>${ed>=0?'Hariri video':'Video mpya'}</b>${F('Jina la video','f_n',o.n)}${F('Eneo (mf. Serengeti)','f_p',o.p)}<label for="f_u">Kiungo cha video</label><div class="ir"><input id="f_u" type="text" data-vu="1" placeholder="https://youtu.be/..." value="${du?'(faili kutoka simu)':E(o.u)}"><label class="btn up">Chagua faili<input type="file" accept="video/mp4,video/webm" data-vf="1" hidden></label></div><p class="n">Faili la simu: chini ya 1.5MB.</p>${IF('Picha ya kielelezo (hiari)','f_i',o.i)}${btns}</div>`}
 return h+D.vd.map((x,i)=>row(x.i||(yid(x.u)?'https://i.ytimg.com/vi/'+yid(x.u)+'/default.jpg':PX),x.n,x.p||'',i)).join('')};
$('#ac').addEventListener('input',e=>{if(e.target.dataset.vu)delete PD.f_u});
$('#ac').addEventListener('change',e=>{const q=e.target;if(!q.dataset.vf||!q.files[0])return;const f=q.files[0];if(f.size>1.5e6)return msg('Faili kubwa: tumia YouTube au kiungo');const r=new FileReader();r.onload=()=>{PD.f_u=r.result.replace(/^data:[^;,]*/,'data:'+(/\.webm$/i.test(f.name)?'video/webm':'video/mp4'));$('#f_u').value='(faili kutoka simu)'};r.readAsDataURL(f)});
$('#ub').onclick=()=>{if(Auth.ok())return openA();if(cu()){try{sessionStorage.removeItem('tt-usr')}catch(x){}return paintU()}setM('u');document.body.style.overflow='hidden';$('#lg').classList.add('on');playL();$('#le').focus()};
$('#lf').onsubmit=async e=>{e.preventDefault();const em=$('#le').value.trim().toLowerCase(),pw=$('#lp').value,m=$('#lm');
 if(CL){try{const u=await CL.login(em,pw);if(!isAd(u)){await CL.logout();m.textContent='Akaunti hii si ya admin.';return}CU=u;m.textContent='';$('#lp').value='';showA();paintU()}catch(x){m.textContent=x.code=='sdk-missing'?'Cloud haipatikani, angalia mtandao.':t('e4')}return}
 if(!RG&&Auth.login(em,pw)){m.textContent='';$('#lp').value='';showA();paintU();return}
 if(!/^\S+@\S+\.\S+$/.test(em))return m.textContent=t('e1');
 if(pw.length<6)return m.textContent=t('e2');
 const us=US(),h=await hs(pw);
 if(RG){if(us[em])return m.textContent=t('e3');us[em]={n:$('#ln').value.trim(),h};try{localStorage.setItem('tt-u',JSON.stringify(us))}catch(x){return m.textContent=t('e5')}}
 else if(!us[em]||us[em].h!=h)return m.textContent=t('e4');
 try{sessionStorage.setItem('tt-usr',JSON.stringify({e:em,n:us[em].n}))}catch(x){}
 $('#lp').value='';closeA();paintU()};
$('#lx').onclick=closeA;$('#ax').onclick=closeA;$('#ao').onclick=()=>{Auth.logout();closeA();paintU()};
$('#tb').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;ed=null;PD={};draw();if(CL&&tab=='iq')loadIq();if(CL&&tab=='bk')loadBk()}});
$('#ac').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,i=+b.dataset.i;
 if(a=='new'){ed=-1;PD={}}else if(a=='e'){ed=i;PD={}}else if(a=='x')ed=null;
 else if(a=='d'){if(!arm(b))return;D[tab].splice(i,1);sv();tab=='pk'?rPk():tab=='vd'?rV():tab=='rg'?rRg():tab=='rv'?rRv():rCp();ed=null}
 else if(a=='db'){if(!arm(b))return;const r=D.bk[i].ref;CL.delBk(r).catch(()=>msg('Imeshindwa kufuta'));D.bk.splice(i,1)}
 else if(a=='di'){if(!arm(b))return;if(CL)CL.delInq(D.inq[i].id).catch(()=>msg('Imeshindwa kufuta'));D.inq.splice(i,1);if(!CL)sv()}
 else if(a=='rs'){if(!arm(b))return;try{localStorage.removeItem('tt-d')}catch(x){}location.reload();return}
 else if(a=='trs'){if(!arm(b))return;ELS().filter(e=>grp(e)==TG).forEach(e=>{if(D.tx)delete D.tx[key(e)]});sv();applyTx()}
 else if(a=='ar'){delete D.an;sv();paintL();PD={}}
 else if(a=='s')save();
 draw()});
$('#ac').addEventListener('change',e=>{const f=e.target.dataset.f;if(f&&e.target.files[0])rz(e.target.files[0],u=>{PD[f]=u;$('#'+f).value='(picha kutoka simu)';$('#pv_'+f).src=u})});
$('#ac').addEventListener('change',e=>{if(e.target.id=='tg'){TG=e.target.value;draw()}});
$('#ac').addEventListener('input',e=>{if(e.target.dataset.im){delete PD[e.target.id];$('#pv_'+e.target.id).src=fx(e.target.value)}});
addEventListener('keydown',e=>{if(e.key=='Escape'&&($('#ad').classList.contains('on')||$('#lg').classList.contains('on')))closeA()});
addEventListener('hashchange',()=>{if(location.hash=='#admin')openA()});
$('#ac').addEventListener('change',e=>{const s=e.target.dataset.bs;if(s==null||!CL)return;const b=D.bk[+s],v=e.target.value;CL.setBk(b.ref,v).then(()=>{b.s=v;msg('Hali imebadilishwa ✓');draw()}).catch(()=>msg('Imeshindwa kubadilisha hali'))});
/* init */
$$('.slide .ph').forEach(im=>{im.dataset.o=im.getAttribute('src');im.dataset.p=parseFloat(im.style.objectPosition)||50});
ELS().forEach(e=>{key(e);e.dataset.os=sx(e)});
ld();const all=()=>{applyTx();rPk();rCp();rRg();rRv();rH();aw();ac();rV()};all();if(CL){$('#lr').style.display='none';$('#ad').classList.add('cl')}
paintL();paintU();paintLT();
if(CL){CL.onAuth(u=>{CU=u;paintU();if(isAd(u)&&$('#lg').classList.contains('on'))showA()});CL.load().then(d=>{const k={inq:D.inq,bk:D.bk};D=d||{};if(k.inq)D.inq=k.inq;if(k.bk)D.bk=k.bk;try{localStorage.setItem('tt-c',JSON.stringify(D))}catch(x){}all();if(Auth.ok()&&$('#ad').classList.contains('on'))draw()}).catch(()=>{})}
if(location.hash=='#admin')openA();
})();
