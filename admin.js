import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {getAuth,signInWithEmailAndPassword,onAuthStateChanged,signOut} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import {getFirestore,collection,onSnapshot,query,orderBy} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import {firebaseConfig} from "./firebase-config.js";
const ready=firebaseConfig.apiKey&&!String(firebaseConfig.apiKey).includes("COLE_");
const $=id=>document.getElementById(id);
if(!ready){$("loginMsg").textContent="Configure firebase-config.js antes de entrar."}
else{
 const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app);
 $("loginBtn").addEventListener("click",async()=>{try{await signInWithEmailAndPassword(auth,$("email").value,$("password").value);$("loginMsg").textContent=""}catch(e){$("loginMsg").textContent="Não foi possível entrar. Confira e-mail e senha."}});
 $("logout").addEventListener("click",()=>signOut(auth));
 onAuthStateChanged(auth,user=>{ $("login").hidden=!!user;$("dashboard").hidden=!user;if(user){const q=query(collection(db,"confirmacoes"),orderBy("criadoEm","desc"));onSnapshot(q,snap=>{const docs=snap.docs.map(d=>d.data());const yes=docs.filter(x=>x.resposta==="Vou").length,no=docs.filter(x=>x.resposta==="Não vou").length;$("total").textContent=docs.length;$("yes").textContent=yes;$("no").textContent=no;$("people").innerHTML=docs.map(x=>`<div class="person"><strong>${escapeHtml(x.nome||"Sem nome")}</strong><br><span class="muted">${escapeHtml(x.resposta||"Sem resposta")}</span></div>`).join("")},err=>{$("people").textContent="Erro ao carregar confirmações: "+err.message})}});
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
