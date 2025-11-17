function buscarProducto() {
    let texto = document.getElementById("buscador").value.toLowerCase();

    if (texto === "") {
        alert("Escribe algo para buscar.");
        return;
    }

    // Simulación de búsqueda básica
    if (texto.includes("hombre")) {
        window.location.href = "hombre.html";
    } else if (texto.includes("mujer")) {
        window.location.href = "mujeres.html";
    } else if (texto.includes("niño") || texto.includes("nino")) {
        window.location.href = "ninos.html";
    } else {
        alert("Producto no encontrado en las categorías.");
    }
}

// ===============================
// CARRITO (SIMULADO)
// ===============================

function abrirCarrito() {
    alert("Carrito en construcción");
}