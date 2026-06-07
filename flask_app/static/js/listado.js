
// ------------------- Funcionalidad de ver actividades -------------------

let miembroActivo = null;

function verActividades(miembro_id, btn) {
    // Si se hace click en el mismo miembro, ocultar el panel
    if (miembroActivo === miembro_id) {
        document.getElementById('panel-actividades').style.display = 'none';
        miembroActivo = null;
        return;
    }

    miembroActivo = miembro_id;
    const nombre = btn.closest('tr').querySelector('td').textContent;

    // fetch para obtener actividades del miembro
    fetch(`/actividades/${miembro_id}`)
        .then(r => r.json())
        .then(actividades => {
            document.getElementById('panel-titulo').textContent = `Actividades de ${nombre}`;
            const tbody = document.getElementById('actividades-body');
            const sinActividades = document.getElementById('sin-actividades');
            
            // Si no hay actividades, mostrar mensaje
            if (actividades.length === 0) {
                tbody.innerHTML = '';
                sinActividades.style.display = 'block';
            } else {
                // Si hay actividades, mostrar tabla con todas las actividades y el botón para ver comentarios
                sinActividades.style.display = 'none';
                tbody.innerHTML = actividades.map(a => `
                    <tr>
                        <td>${a.nombre}</td>
                        <td>${a.descripcion}</td>
                        <td>${a.dia}</td>
                        <td>${a.hora_inicio}</td>
                        <td>${a.duracion}</td>
                        <td>${a.tipo}</td>
                        <td>
                            <button onclick="mostrarFormComentario(${a.id}, this)">
                                💬 Comentarios
                            </button>
                        </td>
                    </tr>
                    <tr class="fila-comentario" id="comentario-${a.id}" style="display:none">
                        <td colspan="7">
                            <div id="lista-comentarios-${a.id}"></div>
                            <div class="form-comentario">
                                <div class="title">Deja tu comentario:</div>
                                <input class="input-name" type="text" id="nombre-${a.id}" placeholder="Tu nombre" />
                                <br>
                                <textarea class="input-texto" rows="3" cols="50" id="texto-${a.id}" placeholder="Tu comentario"></textarea>
                                <br>
                                <button onclick="enviarComentario(${a.id})">Enviar</button>
                            </div>
                            <span id="msg-${a.id}"></span>
                        </td>
                    </tr>
                `).join('');

                // Cargar comentarios para cada actividad
                Promise.all(actividades.map(a => cargarComentarios(a.id)));
            }

            document.getElementById('panel-actividades').style.display = 'block';
        });
}


// ------------------- Funcionalidad de comentarios -------------------

// Mostrar u ocultar el formulario de comentario para una actividad
function mostrarFormComentario(actividad_id, btn) {
    const fila = document.getElementById(`comentario-${actividad_id}`);
    const visible = fila.style.display !== 'none';
    fila.style.display = visible ? 'none' : 'table-row';
}

// Enviar un nuevo comentario para una actividad
function enviarComentario(actividad_id) {
    const nombre = document.getElementById(`nombre-${actividad_id}`).value.trim();
    const texto  = document.getElementById(`texto-${actividad_id}`).value.trim();
    const msgEl  = document.getElementById(`msg-${actividad_id}`);

    // Si no se ingresó nombre o texto, mostrar mensaje de error
    if (!nombre || !texto) {
        msgEl.textContent = 'Por favor completa todos los campos.';
        msgEl.style.color = 'red';
        return;
    }

    // Promesa con fetch para enviar el comentario al backend
    fetch(`/comentario/${actividad_id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, texto })
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Error al enviar el comentario');
        }
        return response.json();
    })
    .then(data => {
        msgEl.textContent = data.mensaje;
        msgEl.style.color = 'green';
        // Limpiar el formulario
        document.getElementById(`nombre-${actividad_id}`).value = '';
        document.getElementById(`texto-${actividad_id}`).value  = '';
        return cargarComentarios(actividad_id);
    })
    .catch(err => {
        msgEl.textContent = 'Error: ' + (err.error || 'No se pudo enviar.');
        msgEl.style.color = 'red';
    });
}

// Función para cargar los comentarios de una actividad y mostrarlos en el panel usando fetch
function cargarComentarios(actividad_id) {
    return fetch(`/comentarios/${actividad_id}`)
        .then(r => r.json())
        .then(comentarios => {
            const lista = document.getElementById(`lista-comentarios-${actividad_id}`);
            if (comentarios.length === 0) {
                lista.innerHTML = '<p>Sin comentarios aún.</p>';
            } else {
                lista.innerHTML = comentarios.map(c => `
                    <div class="comentario">
                        <span class="nombre">${c.nombre}</span>
                        <span class="fecha">${c.fecha}</span>
                        <p class="texto">${c.texto}</p>
                    </div>
                `).join('');
            }
        });
}