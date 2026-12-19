/* Upeo Guide: a button-driven guide that answers from the live page data (no AI service, no keys). */
(function(){
var $=function(i){return document.getElementById(i)};
function lg(){return document.documentElement.lang=='sw'?'sw':'en'}
var S={
en:{title:'Upeo Guide',sub:'Quick answers from our site',launch:'Guide',hello:'Hello! I am the Upeo guide. I answer from the information on this site. What would you like to know?',ph:'Type a question…',send:'Send',
m_safaris:'Safaris & prices',m_choose:'Help me choose',m_camps:'Camps & lodges',m_when:'Best time to visit',m_book:'How booking works',m_visa:'Visa & travel info',m_person:'Talk to a person',
back:'Main menu',all:'All safaris',close:'Close',
sf:'Here are our itineraries. Tap one for the day-by-day plan.',nopk:'I cannot see any itineraries on the page right now. Please ask us on WhatsApp.',
days:'Day by day:',pnote:'Prices shown are "from" prices. The final price depends on dates and group size, and we send a clear quote.',bookthis:'Book this safari',askwa:'Ask about this on WhatsApp',
cp:'Camps and lodges listed on our site:',nocp:'I cannot see any camps on the page right now. Please ask us on WhatsApp.',cpcta:'Ask us to match a camp to your budget',
wq:'Which trip are you planning?',wl:'Wildlife safari',kl:'Kilimanjaro climb',zn:'Zanzibar beaches',
wla:'The dry season, roughly June to October, is the classic time for wildlife: animals gather near water and the grass is shorter. Wildebeest herds in the Serengeti are usually in the north around July to October, and calving on the southern plains is around January to March. March to May is the main rainy season, often quieter and cheaper. Migration timing changes from year to year.',
kla:'Most climbers choose the drier months, roughly January to early March and June to October. April, May and November tend to be wetter.',
zna:'Zanzibar is pleasant most of the year. June to October is drier and cooler, December to February is hot and sunny, and rain is heaviest around March to May.',
wnote:'Weather varies by year. Ask us for advice for your exact dates.',
bk:['1. Fill in "Book your safari": package, date, guests, accommodation and extras.','2. You get a booking reference like UPEO-XXXXXXXX. Keep it.','3. We contact you on WhatsApp or email to confirm availability and send payment details.','4. Check your status any time with "Track your booking" using your reference.','Nothing is charged online.'],bkgo:'Go to the booking form',
visa:'Entry rules depend on your nationality and can change. Most visitors need a visa or e-visa, and your passport usually needs to be valid for several months after arrival. Please check the official Tanzania Immigration Services website or your nearest Tanzanian embassy before you travel. Ask your doctor about health requirements, and consider travel insurance.',
person:'You can chat with our team directly on WhatsApp.',wa:'Chat on WhatsApp',
cq:'What interests you most?',c1:'Wildlife safari',c2:'Climbing Kilimanjaro',c3:'Beach & Zanzibar',cres:'These itineraries fit what you chose:',cnone:'I do not see a matching itinerary listed. Tell us what you want on WhatsApp and we will plan one.',
fb:'I am not sure about that one. Our team can help you directly.'},
sw:{title:'Muongozo wa Upeo',sub:'Majibu ya haraka kutoka tovuti yetu',launch:'Muongozo',hello:'Karibu! Mimi ni muongozo wa Upeo. Ninajibu kwa taarifa zilizo kwenye tovuti hii. Ungependa kujua nini?',ph:'Andika swali…',send:'Tuma',
m_safaris:'Safari na bei',m_choose:'Nisaidie kuchagua',m_camps:'Makambi na hoteli',m_when:'Wakati mzuri wa kutembelea',m_book:'Jinsi booking inavyofanya kazi',m_visa:'Viza na taarifa za safari',m_person:'Ongea na mtu',
back:'Menyu kuu',all:'Safari zote',close:'Funga',
sf:'Hizi ni safari zetu. Bonyeza moja uone ratiba ya siku kwa siku.',nopk:'Sioni safari kwenye ukurasa kwa sasa. Tafadhali tuulize kwa WhatsApp.',
days:'Siku kwa siku:',pnote:'Bei zinazoonyeshwa ni za "kuanzia". Bei ya mwisho inategemea tarehe na idadi ya wageni, na tunakutumia bei wazi.',bookthis:'Weka safari hii',askwa:'Uliza kuhusu hii kwa WhatsApp',
cp:'Makambi na hoteli zilizo kwenye tovuti yetu:',nocp:'Sioni makambi kwenye ukurasa kwa sasa. Tafadhali tuulize kwa WhatsApp.',cpcta:'Tuombe tukupatie kambi inayolingana na bajeti yako',
wq:'Unapanga safari gani?',wl:'Safari ya wanyama',kl:'Kupanda Kilimanjaro',zn:'Fukwe za Zanzibar',
wla:'Kiangazi, takriban Juni hadi Oktoba, ndio wakati maarufu wa kuona wanyama: wanyama hukusanyika karibu na maji na nyasi ni fupi. Makundi ya nyumbu Serengeti huwa kaskazini takriban Julai hadi Oktoba, na msimu wa kuzaliana katika nyanda za kusini ni takriban Januari hadi Machi. Machi hadi Mei ni mvua nyingi, mara nyingi kuna watalii wachache na bei nafuu. Wakati wa uhamaji hubadilika kila mwaka.',
kla:'Wapanda mlima wengi huchagua miezi ya ukame, takriban Januari hadi mwanzo wa Machi na Juni hadi Oktoba. Aprili, Mei na Novemba huwa na mvua zaidi.',
zna:'Zanzibar ni nzuri karibu mwaka mzima. Juni hadi Oktoba kuna ukame na baridi kidogo, Desemba hadi Februari kuna joto na jua, na mvua nyingi ni takriban Machi hadi Mei.',
wnote:'Hali ya hewa hutofautiana kila mwaka. Tuulize ushauri kwa tarehe zako kamili.',
bk:['1. Jaza "Weka safari yako": safari, tarehe, wageni, malazi na huduma za ziada.','2. Unapata namba ya kumbukumbu kama UPEO-XXXXXXXX. Ihifadhi.','3. Tunawasiliana nawe kwa WhatsApp au barua pepe kuthibitisha upatikanaji na kukutumia maelezo ya malipo.','4. Angalia hali wakati wowote kwa "Fuatilia booking yako" ukitumia namba yako.','Hakuna malipo yanayofanyika mtandaoni.'],bkgo:'Nenda kwenye fomu ya booking',
visa:'Sheria za kuingia zinategemea uraia wako na zinaweza kubadilika. Wageni wengi wanahitaji viza au e-visa, na pasipoti kwa kawaida inapaswa kuwa halali kwa miezi kadhaa baada ya kuwasili. Tafadhali angalia tovuti rasmi ya Idara ya Uhamiaji ya Tanzania au ubalozi wa Tanzania ulio karibu nawe kabla ya kusafiri. Muulize daktari kuhusu mahitaji ya afya, na fikiria bima ya safari.',
person:'Unaweza kuongea na timu yetu moja kwa moja kwa WhatsApp.',wa:'Ongea kwa WhatsApp',
cq:'Unapenda zaidi nini?',c1:'Safari ya wanyama',c2:'Kupanda Kilimanjaro',c3:'Pwani na Zanzibar',cres:'Safari hizi zinalingana na ulichochagua:',cnone:'Sioni safari inayolingana kwenye orodha. Tuambie unachotaka kwa WhatsApp tutakupangia.',
fb:'Sina uhakika kuhusu hilo. Timu yetu inaweza kukusaidia moja kwa moja.'}};
function t(k){return S[lg()][k]}

var KW={wl:/serengeti|safari|ngorongoro|tarangire|ruaha|selous|nyerere|wanyama|game|wildlife/i,kl:/kilimanjaro|meru|climb|trek|lemosho|machame|kupanda|mlima/i,zn:/zanzibar|beach|coast|island|pwani|fukwe|kisiwa/i};
var FT=[[/visa|viza|passport|pasipoti|entry|immigration/i,'visa'],[/book|reserve|reservation|weka|omba|booking/i,'book'],[/price|cost|how much|cheap|bei|gharama|pesa/i,'safaris'],[/camp|lodge|hotel|stay|sleep|kambi|hoteli|malazi/i,'camps'],[/when|best time|season|weather|rain|wakati|msimu|hali ya hewa|mvua/i,'when'],[/kilimanjaro|climb|mlima|kupanda/i,'c2'],[/zanzibar|beach|pwani|fukwe/i,'c3'],[/serengeti|wildlife|animal|lion|wanyama|simba/i,'c1'],[/human|person|phone|call|whatsapp|mtu|simu|piga/i,'person'],[/safari|itinerar|package|tour|ratiba/i,'safaris']];

function pkgs(){return [].slice.call(document.querySelectorAll('.pk .it')).map(function(a){var m=a.querySelector('div.meta'),p=a.querySelector('.price');return{n:a.querySelector('h3').textContent,m:m?m.textContent:'',p:p?p.textContent:'',v:+a.dataset.p||0,d:[].slice.call(a.querySelectorAll('li')).map(function(l){return l.textContent})}})}
function camps(){return [].slice.call(document.querySelectorAll('.rail .cc')).map(function(c){var s=c.querySelector('small');return{n:c.querySelector('h3').textContent,i:s?s.textContent:''}})}

var box,msgs,ctl;
function el(tag,txt,cls){var e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cls)e.className=cls;return e}
function say(txt,who){var b=el('div',txt,who=='u'?'gu':'gb');msgs.appendChild(b);return b}
function show(b){msgs.scrollTop=Math.max(0,b.offsetTop-8)}
function chips(list){var w=el('div',null,'gcs');list.forEach(function(c){var x;if(c.href){x=el('a',c.l,'gc');x.href=c.href;x.target='_blank';x.rel='noopener'}else{x=el('button',c.l,'gc');x.type='button';x.onclick=c.f}w.appendChild(x)});msgs.appendChild(w);return w}
function waq(q){return wa('Hello Upeo Safaris, '+q)}
function base(){return [{l:t('back'),f:menu}]}
function open_(){box.hidden=false;$('gl').hidden=true;if(!msgs.children.length)menu(true);setTimeout(function(){$('gi').focus()},50)}
function close_(){box.hidden=true;$('gl').hidden=false;$('gl').focus()}

function menu(first){
 var b=say(first===true?t('hello'):t('back')+':','b');
 chips([{l:t('m_safaris'),f:safaris},{l:t('m_choose'),f:choose},{l:t('m_camps'),f:campsA},{l:t('m_when'),f:when},{l:t('m_book'),f:booking},{l:t('m_visa'),f:visa},{l:t('m_person'),f:person}]);show(b)}
function safaris(){
 var l=pkgs(),b=say(l.length?t('sf'):t('nopk'),'b');
 if(l.length)chips(l.map(function(p){return{l:p.n+(p.p?' · '+p.p:''),f:function(){detail(p)}}}));
 chips(l.length?base():[{l:t('wa'),href:waq('I have a question about your safaris.')}].concat(base()));show(b)}
function detail(p){
 say(p.n,'u');
 var tx=p.n+'\n'+[p.m,p.p].filter(Boolean).join(' · ')+(p.d.length?'\n\n'+t('days')+'\n'+p.d.join('\n'):'')+'\n\n'+t('pnote'),b=say(tx,'b');
 chips([{l:t('bookthis'),f:function(){go(p.n)}},{l:t('askwa'),href:waq('I have a question about "'+p.n+'".')},{l:t('all'),f:safaris}].concat(base()));show(b)}
function go(name){close_();var s=$('bkp');if(s)for(var i=0;i<s.options.length;i++)if(s.options[i].text===name){s.selectedIndex=i;break}var f=$('book');if(f)f.scrollIntoView({behavior:'smooth'})}
function campsA(){
 var l=camps(),b=say(l.length?t('cp')+'\n\n'+l.map(function(c){return '• '+c.n+(c.i?' ('+c.i+')':'')}).join('\n'):t('nocp'),'b');
 chips([{l:t('cpcta'),href:waq('please help me pick a camp or lodge that fits my budget.')}].concat(base()));show(b)}
function when(){
 var b=say(t('wq'),'b');
 chips([{l:t('wl'),f:function(){ans(t('wl'),t('wla'))}},{l:t('kl'),f:function(){ans(t('kl'),t('kla'))}},{l:t('zn'),f:function(){ans(t('zn'),t('zna'))}}].concat(base()));show(b)}
function ans(q,a){say(q,'u');var b=say(a+'\n\n'+t('wnote'),'b');chips([{l:t('m_when'),f:when},{l:t('m_choose'),f:choose}].concat(base()));show(b)}
function booking(){
 var b=say(t('bk').join('\n'),'b');
 chips([{l:t('bkgo'),f:function(){go('')}}].concat(base()));show(b)}
function visa(){var b=say(t('visa'),'b');chips([{l:t('m_person'),f:person}].concat(base()));show(b)}
function person(){var b=say(t('person'),'b');chips([{l:t('wa'),href:waq('I would like to plan a trip.')}].concat(base()));show(b)}
function choose(){
 var b=say(t('cq'),'b');
 chips([{l:t('c1'),f:function(){pick('wl',t('c1'))}},{l:t('c2'),f:function(){pick('kl',t('c2'))}},{l:t('c3'),f:function(){pick('zn',t('c3'))}}].concat(base()));show(b)}
function pick(k,label){
 say(label,'u');
 var m=pkgs().filter(function(p){return KW[k].test(p.n+' '+p.m+' '+p.d.join(' '))}).sort(function(a,b){return a.v-b.v}),b;
 if(m.length){b=say(t('cres'),'b');chips(m.map(function(p){return{l:p.n+(p.p?' · '+p.p:''),f:function(){detail(p)}}}).concat(base()))}
 else{b=say(t('cnone'),'b');chips([{l:t('wa'),href:waq('I would like help planning: '+label+'.')}].concat(base()))}
 show(b)}
var MAP={safaris:safaris,camps:campsA,when:when,book:booking,visa:visa,person:person,c1:function(){pick('wl',t('c1'))},c2:function(){pick('kl',t('c2'))},c3:function(){pick('zn',t('c3'))}};
function ask(q){
 say(q,'u');
 for(var i=0;i<FT.length;i++)if(FT[i][0].test(q)){MAP[FT[i][1]]();return}
 var b=say(t('fb'),'b');chips([{l:t('wa'),href:waq('I have a question: '+q)}].concat(base()));show(b)}

function build(){
 var l=el('button',null,'gl');l.id='gl';l.type='button';l.innerHTML='<span aria-hidden="true">🧭</span> <span id="gll"></span>';l.onclick=open_;document.body.appendChild(l);
 box=el('div',null,'gx');box.id='gx';box.hidden=true;box.setAttribute('role','dialog');box.setAttribute('aria-label','Upeo Guide');
 var h=el('div',null,'gh'),tt=el('div');tt.appendChild(el('b',null)).id='gt';tt.appendChild(el('small',null)).id='gs';h.appendChild(tt);
 var x=el('button','×','gxb');x.type='button';x.id='gxb';x.onclick=close_;h.appendChild(x);box.appendChild(h);
 msgs=el('div',null,'gm');msgs.setAttribute('aria-live','polite');box.appendChild(msgs);
 var f=el('form',null,'gf'),i=el('input');i.id='gi';i.maxLength=120;i.autocomplete='off';var s=el('button',null,'gsd');s.type='submit';s.id='gsd';f.appendChild(i);f.appendChild(s);
 f.onsubmit=function(e){e.preventDefault();var q=i.value.trim();if(q){i.value='';ask(q)}};box.appendChild(f);
 document.body.appendChild(box);
 document.addEventListener('keydown',function(e){if(e.key=='Escape'&&!box.hidden)close_()});
 labels();new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
}
function labels(){$('gll').textContent=t('launch');$('gt').textContent=t('title');$('gs').textContent=t('sub');$('gi').placeholder=t('ph');$('gsd').textContent=t('send');$('gxb').setAttribute('aria-label',t('close'));$('gl').setAttribute('aria-label',t('title'))}
build();
})();
