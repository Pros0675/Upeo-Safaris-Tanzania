/* Booking form + status tracking for Upeo Safaris (uses cloud.js / Firestore) */
(function(){
var $=function(i){return document.getElementById(i)},f=$('bkf');if(!f)return;
var C=window.CLOUD,AL='ABCDEFGHJKMNPQRSTUVWXYZ23456789',RX=/^UPEO-[A-Z0-9]{8}$/;
function T(en,sw){return document.documentElement.lang=='sw'?sw:en}
function mkRef(){var a=new Uint32Array(8),s='UPEO-',i;(window.crypto||window.msCrypto).getRandomValues(a);for(i=0;i<8;i++)s+=AL.charAt(a[i]%AL.length);return s}
function el(t,txt,c){var e=document.createElement(t);if(txt!=null)e.textContent=txt;if(c)e.className=c;return e}
var d0=new Date();$('bkd').min=d0.getFullYear()+'-'+('0'+(d0.getMonth()+1)).slice(-2)+'-'+('0'+d0.getDate()).slice(-2);
try{var last=localStorage.getItem('tt-ref');if(last&&RX.test(last))$('tkr').value=last}catch(x){}

var ST={received:['Received. We will contact you shortly to confirm availability.','Imepokelewa. Tutawasiliana nawe hivi karibuni kuthibitisha upatikanaji.'],
confirmed:['Confirmed. Payment details have been or will be sent to you.','Imethibitishwa. Maelezo ya malipo yametumwa au yatatumwa kwako.'],
paid:['Payment received. Thank you.','Malipo yamepokelewa. Asante.'],
completed:['Completed. Thank you for travelling with us.','Imekamilika. Asante kwa kusafiri nasi.'],
cancelled:['This booking has been cancelled.','Booking hii imeghairiwa.']};

f.onsubmit=function(e){
 e.preventDefault();
 var b=$('bks'),res=$('bkr'),ex=[].slice.call(f.querySelectorAll('input[name=ex]:checked')).map(function(x){return x.value}).join(', ');
 var o={pk:$('bkp').value,dt:$('bkd').value,g:parseInt($('bkg').value,10)||1,ac:$('bka').value,ex:ex,n:$('bkn').value.trim(),em:$('bke').value.trim(),ph:$('bkt').value.trim(),m:$('bkm').value.trim()};
 var r=mkRef();b.disabled=true;
 function show(ok){
  b.disabled=false;res.hidden=false;res.textContent='';
  var txt='Booking request'+(ok?' '+r:'')+'\nPackage: '+o.pk+'\nDate: '+o.dt+'\nGuests: '+o.g+'\nAccommodation: '+o.ac+(o.ex?'\nExtras: '+o.ex:'')+'\nName: '+o.n+'\nPhone: '+o.ph+(o.em?'\nEmail: '+o.em:'')+(o.m?'\nMessage: '+o.m:'');
  if(ok){
   res.appendChild(el('b',T('Request received. Your reference:','Ombi limepokelewa. Namba yako ya kumbukumbu:')));
   res.appendChild(el('code',r));
   res.appendChild(el('p',T('Keep this reference to check your status. We will contact you to confirm availability and payment. Nothing has been charged.','Hifadhi namba hii kufuatilia hali. Tutawasiliana nawe kuthibitisha upatikanaji na malipo. Hakuna malipo yaliyofanyika.')));
   try{localStorage.setItem('tt-ref',r)}catch(x){};$('tkr').value=r;
  }else{
   res.appendChild(el('b',T('We could not save your request online.','Hatukuweza kuhifadhi ombi lako mtandaoni.')));
   res.appendChild(el('p',T('Please send it on WhatsApp so we receive it.','Tafadhali litume kwa WhatsApp ili tulipokee.')));
  }
  var a=el('a',T('Send details on WhatsApp','Tuma maelezo kwa WhatsApp'),'btn fill');a.href=wa(txt);a.target='_blank';a.rel='noopener';res.appendChild(a);
  if(ok)f.reset(),$('bkg').value=2;
  res.scrollIntoView({behavior:'smooth',block:'center'});
 }
 if(!C||!C.book){show(false);return}
 C.book(r,o).then(function(){show(true)}).catch(function(){show(false)});
};

$('tkf').onsubmit=function(e){
 e.preventDefault();
 var r=$('tkr').value.trim().toUpperCase(),m=$('tkm');m.textContent='';
 if(!RX.test(r)){m.textContent=T('Check the reference: UPEO-XXXXXXXX','Angalia namba: UPEO-XXXXXXXX');return}
 if(!C||!C.track){m.textContent=T('Status check is unavailable right now.','Huduma ya kuangalia hali haipatikani sasa.');return}
 m.textContent=T('Checking…','Inaangalia…');
 C.track(r).then(function(d){
  m.textContent='';
  if(!d){m.textContent=T('Reference not found.','Namba haipatikani.');return}
  var s=ST[d.s]||[d.s,d.s],i=document.documentElement.lang=='sw'?1:0;
  m.appendChild(el('b',s[i]));m.appendChild(el('br'));
  m.appendChild(document.createTextNode(d.pk+' · '+d.dt+' · '+d.g+' '+T('guests','wageni')));
 }).catch(function(){m.textContent=T('Could not check right now. Please try again.','Imeshindwa kuangalia sasa. Jaribu tena.')});
};
})();
