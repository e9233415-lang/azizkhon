function createConfetti(count = 150){

for(let i = 0; i < count; i++){

const piece = document.createElement("div");

piece.style.position = "fixed";
piece.style.left = Math.random() * 100 + "vw";
piece.style.top = "-20px";
piece.style.width = "10px";
piece.style.height = "10px";
piece.style.borderRadius = "50%";
piece.style.pointerEvents = "none";
piece.style.zIndex = "99999";

const colors = [
"#39FF14",
"#FFD600",
"#ffffff",
"#00e5ff",
"#ff3b3b"
];

piece.style.background =
colors[Math.floor(Math.random()*colors.length)];

piece.style.transition = "4s linear";

document.body.appendChild(piece);

setTimeout(()=>{

piece.style.transform =
`translateY(${window.innerHeight+100}px) rotate(${Math.random()*1080}deg)`;

piece.style.opacity = "0";

},30);

setTimeout(()=>{

piece.remove();

},4100);

}

}