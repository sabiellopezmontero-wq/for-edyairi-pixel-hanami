
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

const inicio = document.getElementById("inicio");
const letterScreen = document.getElementById("letterScreen");

const finishButton = document.getElementById("finishButton");
const finalScreen = document.getElementById("finalScreen");

const heartsContainer = document.getElementById("hearts");

// CREAR PÉTALOS PIXELADOS

function createPetal() {
    const petal = document.createElement("div");

    petal.classList.add("heart");
    petal.textContent = Math.random() > 0.5 ? "✿" : "♥";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration = (5 + Math.random() * 6) + "s";
    petal.style.fontSize = (12 + Math.random() * 12) + "px";

    heartsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 12000);
}

// LLUVIA CONTINUA DE SAKURA

setInterval(createPetal, 350);

// ABRIR SOBRE

openButton.addEventListener("click", function() {

    envelope.classList.add("open");
    openButton.disabled = true;
    openButton.textContent = "OPENING...";

    setTimeout(() => {
        inicio.style.display = "none";
        letterScreen.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, 900);

});

// SORPRESA FINAL

finishButton.addEventListener("click", function() {

    letterScreen.classList.remove("show");
    letterScreen.style.display = "none";

    finalScreen.classList.add("show");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // LLUVIA ESPECIAL DE CORAZONES

    for (let i = 0; i < 40; i++) {
        setTimeout(createPetal, i * 100);
    }

});
