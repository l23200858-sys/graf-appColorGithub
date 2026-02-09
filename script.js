const rojo = document.getElementById("rojo");
const verde = document.getElementById("verde");
const azul = document.getElementById("azul");

const rojoNum = document.getElementById("rojoNum");
const verdeNum = document.getElementById("verdeNum");
const azulNum = document.getElementById("azulNum");

const colorPicker = document.getElementById("colorPicker");

const colorBox = document.getElementById("colorBox");
const rgbText = document.getElementById("rgbText");
const hexText = document.getElementById("hexText");

function actualizarDesdeRGB(r, g, b) {
    rojo.value = r;
    verde.value = g;
    azul.value = b;

    rojoNum.value = r;
    verdeNum.value = g;
    azulNum.value = b;

    const rgb = `rgb(${r}, ${g}, ${b})`;
    colorBox.style.backgroundColor = rgb;
    rgbText.textContent = rgb;

    const hex =
        "#" +
        r.toString(16).padStart(2, "0") +
        g.toString(16).padStart(2, "0") +
        b.toString(16).padStart(2, "0");

    hexText.textContent = hex.toUpperCase();
    colorPicker.value = hex.toUpperCase();
}

// Sliders o números
function desdeControles() {
    actualizarDesdeRGB(
        Number(rojo.value),
        Number(verde.value),
        Number(azul.value)
    );
}

// Color picker
function desdeColorPicker() {
    const hex = colorPicker.value;

    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);

    actualizarDesdeRGB(r, g, b);
}

rojo.addEventListener("input", desdeControles);
verde.addEventListener("input", desdeControles);
azul.addEventListener("input", desdeControles);

rojoNum.addEventListener("input", desdeControles);
verdeNum.addEventListener("input", desdeControles);
azulNum.addEventListener("input", desdeControles);

colorPicker.addEventListener("input", desdeColorPicker);

// Inicializar
actualizarDesdeRGB(0, 0, 0);
