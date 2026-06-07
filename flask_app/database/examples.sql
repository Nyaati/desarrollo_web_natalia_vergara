INSERT INTO miembro (nombre, email, telefono, red_social, red_social_texto, fecha_registro, tipo_usuario, comuna_id) VALUES
('example1', 'example1@gmail.com', 56912345678, 'Twitter', 'johndoe', '2026-06-01 20:26:20', 'Funcionario', 10201),
('example2', 'example2@gmail.com', 56987654321, 'Instagram', 'janesmith', '2026-06-01 20:26:20', 'Pregrado', 10202),
('example3', 'example3@gmail.com', 56955555555, 'Facebook', '@mariagarcia', '2026-06-03 20:26:20', 'Postgrado', 50701);

INSERT INTO actividad (miembro_id, dia, hora_inicio, duracion, tipo, nombre, descripcion) VALUES
(1, 'Lunes', '18:00', '1:30', 'Deportiva','Clase de yoga', 'Clase de yoga para principiantes'),
(2, 'Martes', '17:00', '1:00', 'Recreativa', 'Taller de cocina', 'Taller donde se aprenderán recetas fáciles y saludables'),
(2, 'Miercoles', '19:00', '1:30', 'Artistica', 'Clase de pintura', 'Clase de pintura al óleo para todos los niveles'),
(3, 'Viernes', '16:00', '2:00', 'Tecnologica', 'Taller de programación competitiva', 'Clase de programación competitiva para mejorar habilidades de algoritmos y estructuras de datos');

INSERT INTO foto (actividad_id, ruta_archivo, nombre_archivo) VALUES
(1, 'static/uploads\example-yoga.jpg', 'example-yoga.jpg'),
(2, 'static/uploads\example-cocina.jpg', 'example-cocina.jpg'),
(3, 'static/uploads\example-pintura.jpg', 'example-pintura.jpg'),
(4, 'static/uploads\example-programacion.jpg', 'example-programacion.jpg');

INSERT INTO comentario (actividad_id, nombre, texto, fecha) VALUES
(1, 'Ana', 'Me encantaría participar!', '2026-06-04 10:00:00'),
(1, 'Luis', '¿Podrían hacer una clase de yoga para niveles avanzados?', '2026-06-04 12:30:00'),
(2, 'Carla', 'asdfkpdahjfjopsdhgiousfpg', '2026-06-04 14:45:00'),
(3, 'Miguel', 'Genial :)', '2026-06-04 16:20:00'),
(4, 'Sofia', 'aburrido :/', '2026-06-04 18:15:00');