// Configure o Firebase no arquivo firebase-config.js antes de usar a confirmação.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js";
import { firebaseConfig } from "./firebase-config.js";

const $ = (s)=>document.querySelector(s);
const music=$("#music"), toggle=$("#musicToggle"), cover=$("#cover"), invite=$("#invitation");
let opened=false, slide=0, slideTimer;
const firebaseReady = firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).includes("COLE_");
let db,auth;
if(firebaseReady){const app=initializeApp(firebaseConfig);db=getFirestore(app);auth=getAuth(app);}
function stopMusic(){music.pause();toggle.querySelector("span").textContent="▶";toggle.setAttribute("aria-label","Tocar música")}
function startMusic(){music.play().then(()=>{toggle.querySelector("span").textContent="Ⅱ";toggle.setAttribute("aria-label","Pausar música")}).catch(()=>{})}
$("#openInvite").addEventListener("click",()=>{
 if(opened)return;opened=true;cover.classList.add("open");startMusic();toggle.hidden=false;
 setTimeout(()=>{cover.hidden=true;invite.hidden=false;window.scrollTo(0,0);initReveal();},1450);
});
toggle.addEventListener("click",()=>music.paused?startMusic():stopMusic());
function openScreen(html){stopMusic();$("#screenContent").innerHTML=html;$("#screen").hidden=false;document.body.style.overflow="hidden"}
function closeScreen(){$("#screen").hidden=true;document.body.style.overflow="";$("#screenContent").innerHTML=""}
$("#closeScreen").addEventListener("click",closeScreen);
$("#screen").addEventListener("click",e=>{if(e.target.id==="screen")closeScreen()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#screen").hidden)closeScreen()});
const gifts=[
["Chuveiro Loren Shower multitemperaturas 110V 5500W","https://www.mercadolivre.com.br/chuveiro-ducha-loren-shower-multitemperaturas-110v-5500w/up/MLBU2682471231?pdp_filters=item_id%3AMLB7693870460"],
["Jogo de panelas antiaderentes 9 peças com tampa de vidro","https://www.mercadolivre.com.br/jogo-de-panelas-antiaderentes-9-pecas-tampa-de-vidro/up/MLBU5864804471?pdp_filters=item_id%3AMLB7994607082"],
["Air fryer Elgin Quad Fry 4,2 L 1400W preta","https://www.mercadolivre.com.br/fritadeira-eletrica-air-fryer-quad-fry-42-litros-1400w-preto-elgin/p/MLB52868715?pdp_filters=item_id%3AMLB4150270587"]
];
document.querySelectorAll(".pill").forEach(btn=>btn.addEventListener("click",()=>{
 const key=btn.dataset.screen;
 if(key==="ceremony"){openScreen(`<h2>Localização da cerimônia</h2><p>Igreja Matriz de Nossa Senhora da Conceição<br>Praça Getúlio Vargas, Sabará – MG</p><a class="primary" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=Igreja+Matriz+de+Nossa+Senhora+da+Concei%C3%A7%C3%A3o+Pra%C3%A7a+Get%C3%BAlio+Vargas+Sabará+MG">Abrir no Google Maps</a>`)}
 if(key==="reception"){openScreen(`<h2>Localização da recepção</h2><p>Sítio Arraial Velho<br>Sabará – MG</p><a class="primary" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=S%C3%ADtio+Arraial+Velho+Sabará+MG">Buscar no Google Maps</a>`)}
 if(key==="gifts"){openScreen(`<h2>Lista de presentes</h2><p>A presença de vocês é o nosso maior presente! Mas, se desejarem nos presentear, aqui estão algumas sugestões:</p>${gifts.map(g=>`<div class="gift"><h3>${g[0]}</h3><a href="${g[1]}" target="_blank" rel="noopener">Ver presente</a></div>`).join("")}`)}
 if(key==="guide"){openScreen(`<h2>Manual dos convidados</h2><div class="guide-item"><strong>Traje</strong><p>Venha com uma roupa confortável e elegante para celebrar conosco. Fique à vontade para usar cores alegres; pedimos apenas que evite branco e tons muito próximos.</p></div><div class="guide-item"><strong>Pontualidade</strong><p>A cerimônia começa às 16h. Chegue com alguns minutos de antecedência para acomodar-se com tranquilidade.</p></div><div class="guide-item"><strong>Estacionamento</strong><p>Verifique as opções de estacionamento nas proximidades e, se possível, combine carona.</p></div><div class="guide-item"><strong>Crianças</strong><p>As crianças são bem-vindas! Pedimos apenas atenção e cuidado durante a cerimônia e a recepção.</p></div>`)}
 if(key==="rsvp"){openScreen(`<h2>Confirme sua presença</h2><p>Será muito especial celebrar esse dia com você. Preencha os campos abaixo:</p><form id="rsvpForm" class="rsvp-form"><label>Seu nome<input name="name" maxlength="100" required placeholder="Digite seu nome"></label><label>Você estará conosco?<select name="answer" required><option value="">Escolha uma opção</option><option value="Vou">Vou</option><option value="Não vou">Não vou</option></select></label><button class="primary" type="submit">Enviar confirmação</button><p class="notice" id="rsvpNotice">${firebaseReady?"Suas informações serão enviadas com segurança.":"A confirmação estará disponível depois que o Firebase for configurado."}</p></form>`);
  $("#rsvpForm").addEventListener("submit",async e=>{e.preventDefault();const notice=$("#rsvpNotice");if(!firebaseReady){notice.textContent="O Firebase ainda não foi configurado. Consulte o arquivo LEIA-ME.txt.";return;}const form=new FormData(e.currentTarget);const name=String(form.get("name")).trim();const answer=form.get("answer");if(name.length<2){notice.textContent="Digite seu nome completo.";return;}try{await addDoc(collection(db,"confirmacoes"),{nome:name,resposta:answer,criadoEm:serverTimestamp()});notice.textContent="Confirmação enviada! Muito obrigado.";e.currentTarget.reset();}catch(err){console.error(err);notice.textContent="Não foi possível enviar agora. Tente novamente mais tarde.";}})
 }
}));
function initReveal(){const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>obs.observe(el))}
const target=Date.UTC(2028,11,20,19,0,0); // 16h em Brasília (UTC-3)
function tick(){let diff=Math.max(0,target-Date.now());const d=Math.floor(diff/86400000);diff%=86400000;const h=Math.floor(diff/3600000);diff%=3600000;const m=Math.floor(diff/60000);const s=Math.floor(diff%60000/1000);$("#days").textContent=String(d).padStart(3,"0");$("#hours").textContent=String(h).padStart(2,"0");$("#minutes").textContent=String(m).padStart(2,"0");$("#seconds").textContent=String(s).padStart(2,"0")}
tick();setInterval(tick,1000);
// Carrossel com autoplay lento, pontos e gesto de arrastar.
const slides=$("#slides"), imgs=[...slides.children], dots=$("#dots");
imgs.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label",`Ver foto ${i+1}`);b.addEventListener("click",()=>go(i));dots.append(b)});
function go(i){slide=(i+imgs.length)%imgs.length;slides.style.transform=`translateX(-${slide*100}%)`;[...dots.children].forEach((d,j)=>d.classList.toggle("active",j===slide))}
go(0);slideTimer=setInterval(()=>go(slide+1),5000);
let sx=0;$("#carousel").addEventListener("touchstart",e=>{sx=e.touches[0].clientX;clearInterval(slideTimer)},{passive:true});
$("#carousel").addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>35)go(slide+(dx<0?1:-1));slideTimer=setInterval(()=>go(slide+1),5000)},{passive:true});
