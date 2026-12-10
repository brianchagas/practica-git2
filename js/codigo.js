// Muestra un saludo al presionar el botón.
const botonSaludo = document.getElementById("boton-saludo");
const mensaje = document.getElementById("mensaje");

botonSaludo.addEventListener("click", function () {
    mensaje.textContent = "¡Hola! Esta página ya tiene control de versiones.";
});
