const gameArea = document.getElementById("gameArea");
const xp = document.getElementById("xp");

let score = 0;

function createNumber(){

const number = document.createElement("div");

const value = Math.random() < 0.35
? "67"
: Math.floor(Math.random()*90+10);

number.innerText = value;

number.style.position = "absolute";
number.style.left = Math.random()*85 + "%";
number.style.top = Math.random()*80 + "%";
number.style.fontSize = "35px";
number.style.fontWeight = "900";
number.style.fontFamily = "Orbitron";
number.style.cursor = "pointer";
number.style.userSelect = "none";

number.style.color =
value == "67"
? "#FFD600"
: "#ffffff";

gameArea.appendChild(number);

number.onclick = () => {

if(value == "67"){

score += 67;

xp.innerText = score;

number.remove();

}else{

number.remove();

}

};

setTimeout(()=>{

number.remove();

},2500);

}

setInterval(createNumber,700);