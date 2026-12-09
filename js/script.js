alert("🇮🇹 ¡Benvenuti alla cucina italiana! 🍝\n\nLa cocina italiana es mucho más que recetas: es tradición, pasión y amor por los buenos sabores.\n\nPrepará tus ingredientes, disfrutá cada paso y dejate llevar por los aromas de Italia.\n\n¡Buon appetito! ❤️");

function bienvenida() {alert("Estudiante de Del Valle y Potrero Digital, cursando el cbc de psicología(no doy más)")};

function cambiarModo() {
    const cuerpo = document.body;
    const boton = document.getElementById("botonModo");

    cuerpo.classList.toggle("modo-oscuro");

    if (cuerpo.classList.contains("modo-oscuro")) {
        boton.innerHTML = "☀️ Modo claro";
    } else {
        boton.innerHTML = "🌙 Modo oscuro";
    }
}
