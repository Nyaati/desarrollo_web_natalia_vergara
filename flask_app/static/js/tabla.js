// --- FUNCIONALIDAD LISTADO DE ACTIVIDADES --

// Datos de ejemplo para la tabla
const datos = [
    { actividad: "Cubos de rubik", descripcion: "Armar cubos de rubik", horario: "Lunes 18:00-20:00", categoria: "Otros" },
    { actividad: "Fútbol", descripcion: "Jugar al fútbol", horario: "Martes 18:00-20:00", categoria: "Deportiva" },
    { actividad: "Tocar guitarra", descripcion: "Aprender a tocar guitarra", horario: "Miércoles 18:00-20:00", categoria: "Artística" },
    { actividad: "Taller de HTML", descripcion: "Aprender a programar en HTML", horario: "Jueves 18:00-20:00", categoria: "Tecnología" },
    { actividad: "Pintura", descripcion: "Clases de pintura", horario: "Viernes 18:00-20:00", categoria: "Artística" },
    { actividad: "Yoga", descripcion: "Clases de yoga", horario: "Sábado 10:00-12:00", categoria: "Recreativa" },
    { actividad: "Cocina", descripcion: "Taller de cocina", horario: "Domingo 16:00-18:00", categoria: "Recreativa" },
    { actividad: "Fotografía", descripcion: "Curso de fotografía", horario: "Lunes 20:00-22:00", categoria: "Artística" },
    { actividad: "Danza", descripcion: "Clases de danza", horario: "Martes 20:00-22:00", categoria: "Deportiva" },
    { actividad: "Aprender chino", descripcion: "Aprender el idioma chino", horario: "Miércoles 20:00-22:00", categoria: "Otros" },
    { actividad: "Música electrónica", descripcion: "Taller de música electrónica", horario: "Jueves 20:00-22:00", categoria: "Artística" },
    { actividad: "Meditación", descripcion: "Clases de meditación", horario: "Viernes 20:00-22:00", categoria: "Otros" },
    { actividad : "Taller de javascript", descripcion: "Aprende a programar en JavaScript desde cero", horario: "Lunes 18:00-20:00", categoria: "Tecnología" },
    { actividad : "Ir al cine", descripcion: "Ir a ver una película y opinar al respecto", horario: "Viernes 20:00-22:00", categoria: "Social" },
];

const FILAS_POR_PAGINA = 5; // número de filas a mostrar por página
let pagina = 1;  // página actual
let categoriaSeleccionada = "todas";
let datosFiltrados = [...datos];  // datos después del filtro

// Referencias a elementos del DOM
const tbody = document.getElementById("tablaBody");
const spanPaginaActual = document.getElementById("paginaActual");
const spanTotalPaginas = document.getElementById("totalPaginas");
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
const filtroCategoria = document.getElementById("filtroCategoria");

// Función que filtra los datos según la categoría seleccionada
function filtrarDatos() {
    if (categoriaSeleccionada === "todas") {
        datosFiltrados = [...datos];
    } else {
        datosFiltrados = datos.filter(item => item.categoria === categoriaSeleccionada);
    }
    
    // Resetear a la primera página cuando se filtra
    pagina = 1;
    totalPaginas = Math.ceil(datosFiltrados.length / FILAS_POR_PAGINA);
    renderizarTabla();
}

// Función que dibuja la tabla según la página actual
function renderizarTabla() {
    // Calcular índices de inicio y fin
    const inicio = (pagina - 1) * FILAS_POR_PAGINA;
    const fin = inicio + FILAS_POR_PAGINA;
    const filasPagina = datosFiltrados.slice(inicio, fin);

    // Limpiar el tbody
    tbody.innerHTML = "";

    // Recorrer los datos de la página y crear filas
    filasPagina.forEach(item => {
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${item.actividad}</td>
            <td>${item.descripcion}</td>
            <td>${item.horario}</td>
            <td>${item.categoria}</td>
        `;
        tbody.appendChild(fila);
    });

    // Actualizar contadores de página
    spanPaginaActual.textContent = pagina;
    spanTotalPaginas.textContent = totalPaginas;

    // Habilitar/deshabilitar botones según la página
    btnAnterior.disabled = (pagina === 1 || totalPaginas === 0);
    btnSiguiente.disabled = (pagina === totalPaginas || totalPaginas === 0);
}

// Función para ir a la página anterior
function paginaAnterior() {
    if (pagina > 1) {
        pagina--;
        renderizarTabla();
    }
}

// Función para ir a la página siguiente
function paginaSiguiente() {
    if (pagina < totalPaginas) {
        pagina++;
        renderizarTabla();
    }
}

// Manejar el cambio de categoría
function cambiarCategoria(event) {
    categoriaSeleccionada = event.target.value;
    filtrarDatos();
}

// Asignar eventos a los botones y al filtro
btnAnterior.addEventListener("click", paginaAnterior);
btnSiguiente.addEventListener("click", paginaSiguiente);
filtroCategoria.addEventListener("change", cambiarCategoria);

// Dibujar la tabla inicial
filtrarDatos();