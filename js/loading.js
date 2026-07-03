window.addEventListener("load", () => {

const loading = document.getElementById("loading-screen");

setTimeout(() => {

loading.style.opacity = "0";

loading.style.transition = "0.8s";

setTimeout(() => {

loading.style.display = "none";

},800);

},2500);

});