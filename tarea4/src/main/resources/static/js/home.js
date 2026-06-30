const buscador = document.getElementById('buscador');
const resultados = document.getElementById('resultados');

buscador.addEventListener('input', () => {
    const q = buscador.value.trim();

    if (q.length < 3) {
        resultados.innerHTML = '';
        return;
    }

    fetch(`/buscar?q=${encodeURIComponent(q)}`)
        .then(res => res.json())
        .then(data => {
            if (data.length === 0) {
                resultados.innerHTML = '<p>No se encontraron resultados.</p>';
                return;
            }

            resultados.innerHTML = data.map(act => `
                <div class="act-container">
                    <h3>${destacar(act.nombre, q)}</h3>
                    <p>Publicado por: ${act.miembro}</p>
                    <p>Comuna: ${destacar(act.comuna, q)}</p>
                    <p>${destacar(act.descripcion, q)}</p>
                    <p>Tipo: ${act.tipo} — Día: ${act.dia}</p>
                    <p>Nota promedio: ${act.promedio}</p>

                    <div>
                        <input type="number" min="1" max="7"
                            id="nota-${act.id}"
                            placeholder="Nota (1-7)" />
                        <button onclick="enviarNota(${act.id})">Evaluar</button>
                        <span id="feedback-${act.id}"></span>
                    </div>
                </div>
            `).join('');
        })
        .catch(err => console.error('Error en búsqueda:', err));
});

function enviarNota(actividadId) {
    const input = document.getElementById(`nota-${actividadId}`);
    const feedback = document.getElementById(`feedback-${actividadId}`);
    const nota = parseInt(input.value);

    if (isNaN(nota) || nota < 1 || nota > 7) {
        feedback.textContent = 'Ingresa una nota entre 1 y 7.';
        return;
    }

    const params = new URLSearchParams({ actividadId, nota });

    fetch('/nota', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded'},
        body: params
    })
        .then(res => {
            if (res.ok) {
                window.location.reload();
            } else {
                feedback.textContent = 'Error al enviar la nota.';
            }
        })
        .catch(err => {
            console.error('Error:', err);
            feedback.textContent = 'Error de conexión.';
        });
}


function destacar(texto, q) {
    if (!q) return texto;
    const regex = new RegExp(`(${q})`, 'gi');
    return texto.replace(regex, '<mark>$1</mark>');
}