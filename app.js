const status = document.querySelector('#status');
const portrait = document.querySelector('#portrait');
function missingImage(){portrait.hidden=true;document.querySelector('#placeholder').hidden=false;}
portrait.addEventListener('error',missingImage);
if(portrait.complete && !portrait.naturalWidth) missingImage();
const STORAGE_KEY='mic-signal-recipient';
const setup=document.querySelector('#setup');
const wishes=document.querySelector('.wishes');
const phone=document.querySelector('#phone');
const error=document.querySelector('#pair-error');
const change=document.querySelector('#change-mic');
let recipient='';
try {const saved=localStorage.getItem(STORAGE_KEY);if(/^[1-9]\d{7,14}$/.test(saved||''))recipient=saved;}catch{}
function connection(){status.textContent=!navigator.onLine?'Sei offline. Torna online per inviare il tuo messaggio.':recipient?'Scegli un desiderio. Su WhatsApp, tocca Invia. ❤️':'Il nostro piccolo mondo, a un tocco da te. ♡';}
function render(){
 setup.hidden=Boolean(recipient);wishes.hidden=!recipient;change.hidden=!recipient;
 document.querySelectorAll('.wish').forEach(link=>{link.href=recipient?'https://wa.me/'+recipient+'?text='+encodeURIComponent(link.dataset.message):'#setup';});
 connection();
}
document.querySelector('#pair-form').addEventListener('submit',event=>{
 event.preventDefault();error.textContent='';
 let value=phone.value.trim().replace(/[\s().-]/g,'');
 if(value.startsWith('00'))value='+'+value.slice(2);
 if(!/^\+[1-9]\d{7,14}$/.test(value)){error.textContent='Inserisci il prefisso internazionale (per l’Italia +39) e il numero completo.';phone.focus();return;}
 const next=value.slice(1);
 try{localStorage.setItem(STORAGE_KEY,next);}catch{error.textContent='Non riesco a salvare il numero. Consenti il salvataggio dei dati per questo sito e riprova.';return;}
 recipient=next;phone.value='';render();document.querySelector('.wish').focus();
});
change.addEventListener('click',()=>{phone.value='+'+recipient;setup.hidden=false;wishes.hidden=true;change.hidden=true;error.textContent='';phone.focus();});
document.querySelectorAll('.wish').forEach(link=>link.addEventListener('click',event=>{
 if(!recipient||!navigator.onLine){event.preventDefault();connection();return;}
 status.textContent='Manca solo un tocco: premi Invia su WhatsApp. ❤️';
}));
window.addEventListener('online',connection);window.addEventListener('offline',connection);render();
if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches) document.querySelector('#install').hidden=false;
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
