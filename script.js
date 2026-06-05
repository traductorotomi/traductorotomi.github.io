
const diccionario = {
    "hatsi": "buenos dias",
    "deje": "agua",
    "ngu": "casa",
    "dängu": "maíz",
    "mä": "madre",
    "ña": "cabeza",
    "hiady": "sol",
    "kamadi": "gracias",
    "hñä": "lengua",
    "na": "uno"
};

// TRADUCIR
function traducir() {
    let texto = document.getElementById("entrada").value.toLowerCase().trim();
    let direccion = document.getElementById("direccion").value;
    let resultado = "";

    if (direccion === "otomi-es") {
        resultado = diccionario[texto] || "No encontrado";
    } else {
        let invertido = Object.fromEntries(
            Object.entries(diccionario).map(([k, v]) => [v, k])
        );
        resultado = invertido[texto] || "No encontrado";
    }

    document.getElementById("resultado").innerText = resultado;
}

// AGREGAR PALABRAS
function agregarPalabra() {
    let otomi = document.getElementById("nuevaOtomi").value.toLowerCase().trim();
    let espanol = document.getElementById("nuevoEspanol").value.toLowerCase().trim();

    if (!otomi || !espanol) {
        alert("Completa ambos campos");
        return;
    }

    diccionario[otomi] = espanol;

    // Guardar en "base de datos"
    localStorage.setItem("diccionario", JSON.stringify(diccionario));

    alert("Palabra guardada");

    document.getElementById("nuevaOtomi").value = "";
    document.getElementById("nuevoEspanol").value = "";
}

// AUDIO
function hablar() {
    let texto = document.getElementById("entrada").value;
    if (!texto) return;

    let voz = new SpeechSynthesisUtterance(texto);
    voz.lang = "es-ES";
    speechSynthesis.speak(voz);
}
// Cargar JSON automáticamente
fetch("diccionario.json")
    .then(res => res.json())
    .then(data => {
        diccionario = { ...diccionario, ...data };
        localStorage.setItem("diccionario", JSON.stringify(diccionario));
    });