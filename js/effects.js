const memeImage = document.getElementById("memeImage");
const dangerBtn = document.getElementById("dangerBtn");
const rainBtn = document.getElementById("rainBtn");
const activateBtn = document.getElementById("activateBtn");
const chest = document.getElementById("chest");
const chestText = document.getElementById("chestText");
const luckBtn = document.getElementById("luckBtn");
const luckResult = document.getElementById("luckResult");
const meterBtn = document.getElementById("meterBtn");
const meterFill = document.getElementById("meterFill");

memeImage.onclick = () => {

document.body.classList.add("shake");

setTimeout(() => {
document.body.classList.remove("shake");
},500);

createRain(40);

};

dangerBtn.onclick = () => {

document.body.classList.add("shake");

createRain(120);

setTimeout(() => {
document.body.classList.remove("shake");
},700);

};

rainBtn.onclick = () => {

createRain(180);

};

activateBtn.onclick = () => {

createRain(250);

createConfetti(200);

alert("🔥 67 MODE ACTIVATED 🔥");

};

chest.onclick = () => {

const prizes = [

"😂 МЕМ",
"⭐ +67 XP",
"👑 ЛЕГЕНДА",
"🎁 СЕКРЕТ",
"🔥 67"

];

chestText.innerText =
prizes[Math.floor(Math.random()*prizes.length)];

};

luckBtn.onclick = () => {

const prizes = [

"😂 Мем",
"⭐ +67 XP",
"👑 Легенда",
"🎁 Бонус",
"🔥 Повезло!"

];

luckResult.innerText =
prizes[Math.floor(Math.random()*prizes.length)];

};

meterBtn.onclick = () => {

meterFill.style.width = "100%";

};

function createRain(count){

for(let i=0;i<count;i++){

const n=document.createElement("div");

n.className="number67";

n.innerText="67";

n.style.left=Math.random()*100+"vw";

n.style.animationDuration=
(Math.random()*2+2)+"s";

document.body.appendChild(n);

setTimeout(()=>{

n.remove();

},4000);

}

}