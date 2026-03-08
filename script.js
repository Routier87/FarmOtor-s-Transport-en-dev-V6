
const API=API_URL;

const STAFF_ACCOUNTS={
"Farm":"freddy123",
"oxiwanteed13":"1313",
"SuperCAT71":"FranceMulti_2026",
"Routier87":"200187"
};

function loginStaff(){
const u=prompt("Utilisateur");
const p=prompt("Mot de passe");
if(STAFF_ACCOUNTS[u]&&STAFF_ACCOUNTS[u]===p){
localStorage.setItem("staff","true");
alert("Connexion staff OK");
location.reload();
}else alert("Erreur connexion");
}

function protectStaff(){
if(document.body.dataset.staff==="true"){
if(localStorage.getItem("staff")!=="true"){
alert("Accès réservé staff");
location.href="index.html";
}
}
}

async function loadConvoys(){
const box=document.getElementById("convoys");
if(!box) return;
const r=await fetch(API+"/convoys");
const data=await r.json();

box.innerHTML=data.map(c=>`
<div class="card">
<img src="${c.image||""}" style="width:100%;max-height:200px;object-fit:cover">
<h3>${c.depart} ➜ ${c.arrivee}</h3>
<p>${c.entrepriseDepart} ➜ ${c.entrepriseArrivee}</p>
<p>${c.date} | ${c.heure} | ${c.serveur}</p>
</div>`).join("");
}

function fileToBase64(file){
return new Promise(res=>{
if(!file) return res("");
const r=new FileReader();
r.onload=()=>res(r.result);
r.readAsDataURL(file);
});
}

function convoyForm(){
const f=document.getElementById("convoyForm");
if(!f) return;

f.addEventListener("submit",async e=>{
e.preventDefault();

const img=await fileToBase64(document.getElementById("image").files[0]);

const body={
depart:depart.value,
arrivee:arrivee.value,
entrepriseDepart:entrepriseDepart.value,
entrepriseArrivee:entrepriseArrivee.value,
date:date.value,
heure:heure.value,
serveur:serveur.value,
image:img
};

await fetch(API+"/convoys",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});

alert("Convoi créé");
});
}

async function loadAdmin(){
const c=document.getElementById("adminConvoys");
const a=document.getElementById("adminApps");

if(c){
const r=await fetch(API+"/convoys");
const d=await r.json();
c.innerHTML=d.map(v=>`
<div class="card">
<strong>${v.depart} ➜ ${v.arrivee}</strong>
<button onclick="deleteConvoy(${v.id})" class="btn-red">Supprimer</button>
</div>`).join("");
}

if(a){
const r=await fetch(API+"/applications");
const d=await r.json();
a.innerHTML=d.map(x=>`
<div class="card">
<strong>${x.pseudo}</strong>
<p>${x.motivation}</p>
<button onclick="updateApp(${x.id},'accepte')" class="btn-green">Accepter</button>
<button onclick="updateApp(${x.id},'refuse')" class="btn-red">Refuser</button>
<button onclick="deleteApp(${x.id})" class="btn-blue">Supprimer</button>
</div>`).join("");
}
}

async function deleteConvoy(id){
await fetch(API+"/convoys/"+id,{method:"DELETE"});
loadAdmin();
}

async function updateApp(id,s){
await fetch(API+"/applications/"+id,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({status:s})});
loadAdmin();
}

async function deleteApp(id){
await fetch(API+"/applications/"+id,{method:"DELETE"});
loadAdmin();
}

function appForm(){
const f=document.getElementById("appForm");
if(!f) return;

f.addEventListener("submit",async e=>{
e.preventDefault();

await fetch(API+"/applications",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({
pseudo:pseudo.value,
age:age.value,
plateforme:plateforme.value,
motivation:motivation.value
})
});

alert("Candidature envoyée");
});
}

document.addEventListener("DOMContentLoaded",()=>{
protectStaff();
loadConvoys();
convoyForm();
appForm();
loadAdmin();
});
