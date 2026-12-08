
// elementos principales

const inicio = document.getElementById("inicio");
const sobrePantalla = document.getElementById("sobre");
const carta = document.getElementById("carta");
const final = document.getElementById("final");

const botonComenzar = document.getElementById("comenzar");
const abrirSobre = document.getElementById("abrirSobre");
const sobre = document.querySelector(".sobre");

const contenidoCarta = document.getElementById("contenidoCarta");
const firma = document.getElementById("firma");

const botonContinuar = document.getElementById("continuar");
const botonRepetir = document.getElementById("repetir");

const particulas = document.getElementById("particulas");

let sobreAbierto = false;
let cartaEscrita = false;

// texto de la carta

const parrafos = [
    "Hola, Bonita.",

    "No sabía muy bien cómo empezar esta carta, ya que nunca había escrito una, así que solo he decidido escribir lo que me nace decirte.",

    "Quería hacer algo diferente, algo que nunca hayan hecho por ti, algo que pudiera sacarte una sonrisa y que te recordara lo mucho que me gusta estar contigo.",

    "Me gusta conocerte, escucharte, molestarte un poquito y descubrir esas pequeñas cosas que te hacen ser tú.",

    "Y aunque a veces soy mul malo expresando lo que siento, quiero que sepas que me encanta haber coincidido contigo.",

    "No hay una razón complicada detrás de esto. Simplemente pensé en ti y quise dedicarte un ratito de mi tiempo para crear algo que fuera solamente tuyo.",

    "Espero que cuando termines de leer esto tengas una sonrisa en tu cara. Aunque, siendo honesto me gustaría mucho más poder verla en persona."
];

// cambiar de escena

function cambiarPantalla(actual, siguiente) {

    actual.classList.remove("activa");

    siguiente.classList.add("activa");

}

// bienvenida

botonComenzar.addEventListener("click", () => {

    cambiarPantalla(inicio, sobrePantalla);

});

// abrir el sobre

abrirSobre.addEventListener("click", () => {

    if (sobreAbierto) return;

    sobreAbierto = true;

    sobre.classList.add("abierto");

    document.getElementById("textoSobre").textContent =
        "Una pequeña carta, escrita para ti...";

    setTimeout(() => {

        cambiarPantalla(sobrePantalla, carta);

        escribirCarta();

    }, 1800);

});

// escribir la carta progresivamente

async function escribirCarta() {

    if (cartaEscrita) return;

    cartaEscrita = true;

    for (const texto of parrafos) {

        const parrafo = document.createElement("p");

        contenidoCarta.appendChild(parrafo);

        for (const letra of texto) {

            parrafo.textContent += letra;

            await new Promise(resolve =>
                setTimeout(resolve, 23)
            );

        }

        await new Promise(resolve =>
            setTimeout(resolve, 350)
        );

    }

    // mostrar firma

    firma.classList.add("visible");

    // mostrar boton final

    botonContinuar.classList.remove("oculto");

}

// continuar al mensaje final

botonContinuar.addEventListener("click", () => {

    cambiarPantalla(carta, final);

    crearParticulas();

});

// crear particulas flotantes

function crearParticulas() {

    const simbolos = ["♥", "✦", "✧", "·"];

    for (let i = 0; i < 22; i++) {

        const particula = document.createElement("span");

        particula.classList.add("particula");

        particula.textContent =
            simbolos[Math.floor(Math.random() * simbolos.length)];

        particula.style.left = Math.random() * 100 + "%";

        particula.style.animationDelay =
            Math.random() * 4 + "s";

        particula.style.fontSize =
            (12 + Math.random() * 18) + "px";

        particulas.appendChild(particula);

        particula.addEventListener("animationend", () => {
            particula.remove();
        });

    }

}

// volver a leer la carta

botonRepetir.addEventListener("click", () => {

    sobreAbierto = false;
    cartaEscrita = false;

    sobre.classList.remove("abierto");

    contenidoCarta.innerHTML = "";

    firma.classList.remove("visible");

    botonContinuar.classList.add("oculto");

    particulas.innerHTML = "";

    cambiarPantalla(final, inicio);

});
