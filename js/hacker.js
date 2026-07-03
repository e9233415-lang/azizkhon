const blueScreen = document.getElementById("blueScreen");

setTimeout(() => {

blueScreen.classList.remove("hidden");

setTimeout(() => {

blueScreen.classList.add("hidden");

},2500);

},25000);

const notification = document.getElementById("notification");

setTimeout(() => {

notification.classList.add("showNotification");

setTimeout(() => {

notification.style.bottom = "30px";

},500);

},8000);