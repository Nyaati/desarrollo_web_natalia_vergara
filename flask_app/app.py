from flask import Flask, request, render_template, redirect, url_for, jsonify
from flask_cors import cross_origin
from werkzeug.utils import secure_filename
from database import db
from utils.validations import validate_all_usuario, validate_actividad
from markupsafe import escape
import hashlib
import filetype
import os

UPLOAD_FOLDER = 'static/uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg'}

app = Flask(__name__)
app.secret_key = 'your_secret_key'
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
# app.config['MAX_CONTENT_LENGTH'] = 16 * 1000 * 1000 

@app.route('/', methods=['GET'])
def home():

    data = []
    for miembro in db.get_miembros_home():
        
        data.append({
            'nombre': miembro.nombre,
            'email': miembro.email,
            'telefono': miembro.telefono,
            'comuna': miembro.comuna.nombre if miembro.comuna else 'Sin comuna',
        })
    
    print(data)
    return render_template('home.html', data=data)

@app.route('/registro', methods=['GET', 'POST'])
def registro():
    if request.method == 'GET':
        regiones = db.get_regiones()
        return render_template('registro.html', regiones=regiones)
    elif request.method == 'POST':
        nombre = request.form.get('nombre-usuario')
        email = request.form.get('email-usuario')
        telefono = request.form.get('telefono-usuario')
        red_social = request.form.get('red-social-select')
        red_social_texto = request.form.get('red-social')
        tipo_usuario = request.form.get('tipo-usuario')
        comuna_id = request.form.get('comuna-id')

        if validate_all_usuario(nombre, email, telefono, red_social, red_social_texto, tipo_usuario, comuna_id):
            miembro_id = db.register_miembro(nombre, email, telefono, red_social, red_social_texto, tipo_usuario, comuna_id)
        
            for i in range(1,4):
                nombre_act = request.form.get(f'nombre-actividad-{i}')
                if not nombre_act:
                    continue
                miembro_id=miembro_id
                nombre=nombre_act
                tipo=request.form.get(f'tipo-actividad-{i}')
                dia=request.form.get(f'dia-actividad-{i}')
                hora_inicio=request.form.get(f'hora-inicio-{i}')
                duracion=request.form.get(f'duracion-actividad-{i}')
                descripcion=request.form.get(f'descripcion-actividad-{i}')

                if validate_actividad(nombre_act, tipo, dia, hora_inicio, duracion, descripcion):
                    actividad_id = db.register_actividad(nombre=nombre_act, tipo=tipo, dia=dia, hora_inicio=hora_inicio, duracion=duracion, descripcion=descripcion, miembro_id=miembro_id)
                    for j in range(1,4):
                        file = request.files.get(f'imagen-actividad-{i}-{j}')
                        if file and file.filename != '':
                            _filename = hashlib.sha256(
                                secure_filename(file.filename)
                                .encode('utf-8')
                                ).hexdigest()
                            extension = filetype.guess(file).extension
                            img_filename = f"{_filename}.{extension}"

                            file.save(os.path.join(app.config['UPLOAD_FOLDER'], img_filename))
                            
                            db.register_foto(actividad_id, os.path.join(app.config['UPLOAD_FOLDER'], img_filename), img_filename)
                else: 
                    return render_template('registro.html', error=f"Datos inválidos para la actividad {i}. Por favor, revise el formulario.")
        else:
            return render_template('registro.html', error="Datos inválidos. Por favor, revise el formulario.")
        return redirect(url_for('home'))

@app.route('/lista-actividades', methods=['GET'])
def lista_actividades():
    page = request.args.get('page', 1, type=int)
    per_page = 5
    miembros, total = db.get_miembros_tabla(page, per_page)
    total_pages = (total + per_page - 1) // per_page
    return render_template('listado.html', data=miembros, page=page, total_pages=total_pages)

@app.route('/actividades/<int:miembro_id>', methods=['GET'])
def actividades_miembro(miembro_id):
    actividades = db.get_actividades_miembro(miembro_id)
    return jsonify(actividades)

@app.route('/comunas/<int:region_id>', methods=['GET'])
def comunas_por_region(region_id):
    comunas = db.get_comunas_por_region(region_id)
    return jsonify(comunas)

@app.route('/comentario/<int:actividad_id>', methods=['POST'])
def agregar_comentario(actividad_id):
    data = request.get_json()
    nombre = str(escape(data.get('nombre','')))
    texto = str(escape(data.get('texto','')))

    if not nombre or not texto or len(nombre) > 80 or len(nombre) < 3 or len(texto) < 5:
        return jsonify({"error": "Nombre y texto son requeridos"}), 400

    db.register_comentario(actividad_id, nombre, texto)
    return jsonify({"mensaje": "Comentario agregado exitosamente"}), 201

@app.route('/comentarios/<int:actividad_id>', methods=['GET'])
def obtener_comentarios(actividad_id):
    data = db.get_comentarios_actividad(actividad_id)
    return jsonify(data)

# ------------- Métricas --------------------

@app.route('/metricas', methods=['GET']) 
def metricas():
    return render_template('metricas.html')

@app.route("/get-fecha-registros-data", methods=["GET"])
@cross_origin(origin="127.0.0.1", supports_credentials=True)
def get_fecha_registros_data():
    data = db.get_stats_registros()
    return jsonify(data)

@app.route("/get-tipo-actividades-data", methods=["GET"])
@cross_origin(origin="127.0.0.1", supports_credentials=True)
def get_tipo_actividades_data():
    data = db.get_stats_tipo_actividades()
    return jsonify(data)

@app.route("/get-comunas-data", methods=["GET"])
@cross_origin(origin="127.0.0.1", supports_credentials=True)
def get_comunas_data():
    data = db.get_stats_comunas()
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
    db.check_comuna()