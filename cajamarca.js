let datos = {};
let categoriaActual = "comidas";
let indiceActual = 0;

// Cargar datos desde el JSON
async function cargarDatos() {
    try {
        const response = await fetch('cajamarca.json');
        datos = await response.json();
        mostrarCategoria("comidas"); // Inicializar mostrando comidas
    } catch (error) {
        console.error("Error cargando datos:", error);
    }
}

function mostrarCategoria(categoria) {
    categoriaActual = categoria;
    indiceActual = 0;
    mostrarCuadricula();
}

function mostrarCuadricula() {
    const contenedor = document.getElementById("vista-cuadricula");
    const detalle = document.getElementById("vista-detalle");
    contenedor.style.display = "flex";
    detalle.style.display = "none";
    contenedor.innerHTML = "";

    datos[categoriaActual].forEach((item, index) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "caja_interna";
        tarjeta.innerHTML = `
            <h3 class="nombre_producto">${item.titulo}</h3>
            <img src="${item.imagen}" alt="${item.titulo}">
        `;
        tarjeta.onclick = () => mostrarDetalle(index);
        contenedor.appendChild(tarjeta);
    });
}

function mostrarDetalle(indice) {
    indiceActual = indice;
    const contenedor = document.getElementById("vista-cuadricula");
    const detalle = document.getElementById("vista-detalle");
    const item = datos[categoriaActual][indice];

    contenedor.style.display = "none";
    detalle.style.display = "block";

    document.getElementById("titulo-item").textContent = item.titulo;
    document.getElementById("imagen-item").src = item.imagen;
    document.getElementById("info-adicional").textContent = item.info;
    document.getElementById("texto-descripcion").textContent = item.descripcion;
}

function volverACuadricula() {
    mostrarCuadricula();
}

function itemAnterior() {
    if (indiceActual > 0) {
        mostrarDetalle(indiceActual - 1);
    }
}

function itemSiguiente() {
    if (indiceActual < datos[categoriaActual].length - 1) {
        mostrarDetalle(indiceActual + 1);
    }
}

// Inicializar la carga de datos
cargarDatos();
