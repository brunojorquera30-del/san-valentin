
const btnRandom = document.querySelector("#random-btn");

function moverAleatoriamente(btn) {
    if (!btn) return;
    btn.style.fontWeight = "bolder";
    btn.style.position = "absolute";
    btn.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    btn.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}

if (btnRandom) {
    btnRandom.addEventListener("mouseenter", function(event) {
        moverAleatoriamente(event.currentTarget);
    });
}