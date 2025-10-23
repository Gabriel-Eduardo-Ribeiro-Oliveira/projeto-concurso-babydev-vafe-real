let cir = document.querySelector(".circulo");
let cp = document.querySelector(".copo img");

function mc1(image) {
  console.log("mc");
  cir.style.backgroundColor = "#ffca68ff";
  cir.style.transition = "0.5s";
  cp.src = image;
}
function mc(image) {
  console.log("mc");
  cir.style.backgroundColor = "rgb(161, 176, 182)";
  cir.style.transition = "0.5s";
    cp.src = image;
}

function mc2(image) {
  console.log("mc");
  cir.style.backgroundColor = "#dbff87ff";
  cir.style.transition = "0.5s";
    cp.src = image;
}

window.addEventListener('wheel', function(e) {
  if (e.ctrlKey) e.preventDefault();
}, { passive: false });

// evita zoom por teclas Ctrl + +/-/0
window.addEventListener('keydown', function(e) {
  if (e.ctrlKey && (e.key === '+' || e.key === '-' || e.key === '=' || e.key === '0')) {
    e.preventDefault();
  }
});

// iOS Safari antigas: prevenir gesturestart (pode ser opcional)
window.addEventListener('gesturestart', function(e) {
  e.preventDefault();
});