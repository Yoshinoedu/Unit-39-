
(()=>{
const decode=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
const [salt,iv,payload] = lessonData.map(decode);
const form=document.getElementById('gate'),pass=document.getElementById('pass'),enter=document.getElementById('enter'),message=document.getElementById('message');
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(enter.disabled)return;
 if(!window.crypto?.subtle){message.textContent='HTTPSのページか、端末に保存したHTMLをブラウザで開いてください。';return}
 enter.disabled=true;message.textContent='';enter.textContent='確認中…';
 let html;
 try{
  const basis=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass.value),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},basis,{name:'AES-GCM',length:256},false,['decrypt']);
  html=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv},key,payload));
 }catch{
  message.textContent='パスワードが違います。もう一度入力してください。';pass.value='';pass.focus();enter.disabled=false;enter.textContent='学習をはじめる';return
 }
 pass.value='';openLesson(JSON.parse(html));
});
})();

if ('serviceWorker' in navigator && location.protocol==='https:') {
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
window.lessonReady=true;
