const startBtn = document.getElementById("startBtn");
const runBtn = document.getElementById("runBtn");

startBtn.onclick = () => {

window.scrollTo({

top: window.innerHeight,

behavior: "smooth"

});

};

runBtn.addEventListener("mouseover", moveButton);
runBtn.addEventListener("touchstart", moveButton);

function moveButton() {

const section = document.querySelector(".run-section");

const maxX = section.clientWidth - runBtn.offsetWidth;
const maxY = section.clientHeight - runBtn.offsetHeight;

const x = Math.random() * maxX;
const y = Math.random() * maxY;

runBtn.style.left = x + "px";
runBtn.style.top = y + "px";

}

runBtn.onclick = () => {

alert("+67 XP 🔥");

};

const numbersBg = document.getElementById("numbers-bg");

setInterval(() => {

const num = document.createElement("div");

num.innerText = "67";

num.style.position = "absolute";
num.style.left = Math.random() * 100 + "%";
num.style.top = "-50px";
num.style.color = "rgba(255,214,0,.15)";
num.style.fontSize = (20 + Math.random() * 40) + "px";
num.style.fontFamily = "Orbitron";
num.style.fontWeight = "900";
num.style.pointerEvents = "none";

numbersBg.appendChild(num);

let y = -50;

const fall = setInterval(() => {

y += 2;

num.style.top = y + "px";

if (y > window.innerHeight + 50) {

clearInterval(fall);
num.remove();

}

}, 20);

}, 700);