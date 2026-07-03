const secretBtn = document.getElementById("secretBtn");
const secretModal = document.getElementById("secretModal");
const checkCode = document.getElementById("checkCode");
const secretInput = document.getElementById("secretInput");
const secretMessage = document.getElementById("secretMessage");
const hackerScreen = document.getElementById("hackerScreen");

let attempts = 0;

secretBtn.onclick = () => {

secretModal.classList.remove("hidden");

secretInput.value = "";

secretMessage.innerText = "";

};

checkCode.onclick = () => {

const code = secretInput.value;

if(code === "6767"){

secretMessage.innerText = "✅ Проверка завершена...";

setTimeout(()=>{

secretModal.classList.add("hidden");

hackerScreen.classList.remove("hidden");

createRain(250);

setTimeout(()=>{

hackerScreen.classList.add("hidden");

},5000);

},1200);

}else{

attempts++;

if(attempts===3){

secretMessage.innerText=
"🤔 Подсказка: первая цифра 6.";

}else if(attempts===6){

secretMessage.innerText=
"😏 Ладно... Код: 6767";

}else{

secretMessage.innerText=
"❌ Неверный код.";

}

}

};

secretModal.onclick=(e)=>{

if(e.target===secretModal){

secretModal.classList.add("hidden");

}

};