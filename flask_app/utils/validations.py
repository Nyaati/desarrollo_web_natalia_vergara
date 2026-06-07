import re 
import filetype 

def validate_nombre(nombre):
    return nombre and len(nombre) >= 3

def validate_email(email):
    regex = r'^[\w\.-]+@[\w\.-]+\.\w+$'
    return re.match(regex, email) is not None

def validate_telefono(telefono):
    regex = r'^\+?\d{7,15}$'
    return re.match(regex, telefono) is not None

def validate_red_social(red_social, red_social_texto):
    return red_social != '' and (red_social_texto is not None and red_social_texto.strip() != '')

def validate_tipo_usuario(tipo_usuario):
    return tipo_usuario in ['pregrado', 'postgrado', 'funcionario', 'academico']

def validate_comuna(comuna_id):
    print(f"Validando comuna_id: {comuna_id}")
    return comuna_id is not None

def validate_all_usuario(nombre, email, telefono, red_social, red_social_texto, tipo_usuario, comuna_id):
    return (validate_nombre(nombre) and 
            validate_email(email) and 
            validate_telefono(telefono) and 
            validate_red_social(red_social, red_social_texto) and 
            validate_tipo_usuario(tipo_usuario) and
            validate_comuna(comuna_id))

def validate_actividad(nombre, tipo, dia, hora_inicio, duracion, descripcion):
    if not nombre or len(nombre) < 3:
        print("nombre inválido")
        print(nombre)
        return False
    if tipo not in ['Deportiva', 'Artística', 'Tecnológica', 'Social', 'Recreativa', 'Otros']:
        print("tipo inválido")
        print(tipo)
        return False
    if dia == '':
        print("día inválido")
        print(dia)
        return False
    print(hora_inicio)
    if not re.match(r'^\d{2}:\d{2}$', hora_inicio):
        print(hora_inicio)
        print("hora inicio inválida")
        return False
    if not re.match(r'^\d{1,2}:\d{2}$', duracion):
        print(duracion)
        print("duración inválida")
        return False
    if not descripcion or len(descripcion) < 10:
        print(descripcion)
        print("descripción inválida")
        return False
    return True

