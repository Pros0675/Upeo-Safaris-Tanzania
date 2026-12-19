/* Firebase connector for Upeo Safaris Tanzania (Auth + Firestore). Config values are public identifiers; security is enforced by firestore.rules */
(function(){
var CFG={apiKey:"AIzaSyDZUQvk2KBH0kGGjimSmix1NI3XuZC09t0",authDomain:"upeo-safaris-tanzania.firebaseapp.com",projectId:"upeo-safaris-tanzania",storageBucket:"upeo-safaris-tanzania.firebasestorage.app",messagingSenderId:"772786999978",appId:"1:772786999978:web:195344d1ff4b26086976d3"};
var C={admin:'upeosafaris@gmail.com'};
if(!window.firebase){var bad=function(){return Promise.reject({code:'sdk-missing'})};C.load=C.save=C.login=C.inq=C.listInq=C.delInq=C.book=C.track=C.listBk=C.setBk=C.delBk=bad;C.logout=function(){};C.onAuth=function(){};window.CLOUD=C;return}
firebase.initializeApp(CFG);
var au=firebase.auth(),db=firebase.firestore(),doc=db.collection('site').doc('content'),iq=db.collection('inquiries'),TS=function(){return firebase.firestore.FieldValue.serverTimestamp()};
C.onAuth=function(cb){au.onAuthStateChanged(cb)};
C.login=function(e,p){return au.signInWithEmailAndPassword(e,p).then(function(r){return r.user})};
C.logout=function(){return au.signOut()};
C.load=function(){return doc.get().then(function(s){if(!s.exists)return{};try{return JSON.parse(s.data().json)||{}}catch(x){return{}}})};
C.save=function(d){var o={};for(var k in d)if(k!=='inq'&&k!=='bk')o[k]=d[k];return doc.set({json:JSON.stringify(o),at:TS()})};
C.inq=function(t){return iq.add({t:String(t).slice(0,590),d:TS()})};
C.listInq=function(){return iq.orderBy('d','desc').limit(100).get().then(function(s){return s.docs.map(function(x){var v=x.data();return{id:x.id,t:v.t,d:v.d&&v.d.toDate?v.d.toDate().toLocaleString():''}})})};
C.delInq=function(id){return iq.doc(id).delete()};
var bk=db.collection('bookings'),tk=db.collection('track');
C.book=function(r,o){var b=db.batch();b.set(bk.doc(r),Object.assign({ref:r,s:'received',d:TS()},o));b.set(tk.doc(r),{ref:r,s:'received',pk:o.pk,dt:o.dt,g:o.g,d:TS()});return b.commit()};
C.track=function(r){return tk.doc(r).get().then(function(s){return s.exists?s.data():null})};
C.listBk=function(){return bk.orderBy('d','desc').limit(200).get().then(function(s){return s.docs.map(function(x){var v=x.data();v.d=v.d&&v.d.toDate?v.d.toLocaleString():'';return v})})};
C.setBk=function(r,s){var b=db.batch();b.update(bk.doc(r),{s:s});b.update(tk.doc(r),{s:s});return b.commit()};
C.delBk=function(r){var b=db.batch();b.delete(bk.doc(r));b.delete(tk.doc(r));return b.commit()};
window.CLOUD=C})();
