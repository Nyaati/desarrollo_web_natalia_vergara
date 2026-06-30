INSERT INTO miembro (id, nombre, email, telefono, red_social, red_social_texto, fecha_registro, tipo_usuario, comuna_id) VALUES
(1, 'miembro_example1', 'example1@gmail.com', 56912345678, 'Twitter', 'johndoe', '2026-06-01 20:26:20', 'Funcionario', 10201),
(2, 'miembro_example2', 'example2@gmail.com', 56987654321, 'Instagram', 'janesmith', '2026-06-01 20:26:20', 'Pregrado', 10202),
(3, 'miembro_example3', 'example3@gmail.com', 56955555555, 'Facebook', 'mariagarcia', '2026-06-03 20:26:20', 'Postgrado', 50701);

INSERT INTO actividad (id, miembro_id, dia, hora_inicio, duracion, tipo, nombre, descripcion) VALUES
(1, 1, 'Lunes', '18:00', '1:30', 'Deportiva','Clase de yoga', 'Clase de yoga para principiantes'),
(2, 2, 'Martes', '17:00', '1:00', 'Recreativa', 'Taller de cocina', 'Taller donde se aprenderán recetas fáciles y saludables'),
(3, 2, 'Miercoles', '19:00', '1:30', 'Artistica', 'Clase de pintura', 'Clase de pintura al óleo para todos los niveles'),
(4, 3, 'Viernes', '16:00', '2:00', 'Tecnologica', 'Taller de programación competitiva', 'Clase de programación competitiva para mejorar habilidades de algoritmos y estructuras de datos');

