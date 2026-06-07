from sqlalchemy import create_engine, Column, Integer, BigInteger, String, ForeignKey, DateTime, Enum, text, func
from sqlalchemy.orm import sessionmaker, declarative_base, relationship, joinedload
import enum
import datetime

DB_NAME = "tarea2"
DB_USERNAME = "root"
DB_PASSWORD = ""
DB_HOST = "localhost"
DB_PORT = 3306

DATABASE_URL = f"mysql+pymysql://{DB_USERNAME}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(DATABASE_URL, echo=False, future=True)
SessionLocal = sessionmaker(bind=engine)

Base = declarative_base()

# --- Enums ---

class red_social_enum(str, enum.Enum):
    Twitter = 'twitter'
    Facebook = 'facebook'
    Instagram = 'instagram'
    LinkedIn = 'linkedin'

class tipo_actividad_enum(str, enum.Enum):
    Deportiva = 'Deportiva'
    Artistica = 'Artística'
    Tecnologica = 'Tecnológica'
    Social = 'Social'
    Recreativa = 'Recreativa'
    Otros = 'Otros'

class dia_enum(str, enum.Enum):
    Lunes = 'lunes'
    Martes = 'martes'
    Miércoles = 'miercoles'
    Jueves = 'jueves'
    Viernes = 'viernes'
    Sábado = 'sabado'
    Domingo = 'domingo'

class tipo_usuario_enum(str, enum.Enum):
    Pregrado = 'pregrado'
    Postgrado = 'postgrado'
    Funcionario = 'funcionario'
    Académico = 'academico'

# --- Models ---

class miembro(Base):
    __tablename__ = 'miembro'
    id = Column(BigInteger, primary_key=True, index=True)
    nombre = Column(String(255), nullable=False)
    email = Column(String(80), nullable=False)
    telefono = Column(String(15), nullable=False)
    red_social = Column(Enum(red_social_enum), nullable=True)
    red_social_texto = Column(String(255), nullable=True)
    fecha_registro = Column(DateTime, default=datetime.datetime.utcnow)
    tipo_usuario = Column(Enum(tipo_usuario_enum), nullable=False)

    comuna_id = Column(Integer, ForeignKey('comuna.id'), nullable=False)
    comuna = relationship("comuna", back_populates="miembro")
    actividad = relationship("actividad", back_populates="miembro")

class actividad(Base):
    __tablename__ = 'actividad'
    id = Column(Integer, primary_key=True, index=True)
    miembro_id = Column(BigInteger, ForeignKey('miembro.id'), nullable=False)
    dia = Column(Enum(dia_enum), nullable=False) 
    hora_inicio = Column(String(5), nullable=False)
    duracion = Column(String(10), nullable=False)
    tipo = Column(Enum(tipo_actividad_enum), nullable=False)
    nombre = Column(String(45), nullable=False)
    descripcion = Column(String(500), nullable=False)

    miembro = relationship("miembro", back_populates="actividad")
    foto = relationship("foto", back_populates="actividad")
    comentario = relationship("comentario", back_populates="actividad")

class foto(Base):
    __tablename__ = 'foto'
    id = Column(Integer, primary_key=True, index=True)
    actividad_id = Column(Integer, ForeignKey('actividad.id'), nullable=False)
    ruta_archivo = Column(String(300), nullable=False)
    nombre_archivo = Column(String(300), nullable=False)

    actividad = relationship("actividad", back_populates="foto")

class comuna(Base):
    __tablename__ = 'comuna'
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(200), nullable=False)
    region_id = Column(Integer, ForeignKey('region.id'), nullable=False)

    region = relationship("region", back_populates="comuna")
    miembro = relationship("miembro", back_populates="comuna")

class region(Base):
    __tablename__ = 'region'
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(200), nullable=False)

    comuna = relationship("comuna", back_populates="region")

class comentario(Base):
    __tablename__ = 'comentario'
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(80), nullable=False)
    texto = Column(String(200), nullable=False)
    fecha = Column(DateTime, default=datetime.datetime.utcnow, nullable=False)
    actividad_id = Column(Integer, ForeignKey('actividad.id'), nullable=False)

    actividad = relationship("actividad", back_populates="comentario")

# -------- Database functions --------

def register_miembro(nombre, email, telefono, red_social, red_social_texto, tipo_usuario, comuna_id):
    
    session = SessionLocal()
    nuevo_miembro = miembro(nombre=nombre, email=email, telefono=telefono, comuna_id=comuna_id, red_social=red_social_enum(red_social), red_social_texto=red_social_texto, tipo_usuario=tipo_usuario_enum(tipo_usuario))
    session.add(nuevo_miembro)
    session.commit()
    miembro_id = nuevo_miembro.id
    session.close()
    return miembro_id

def register_actividad(miembro_id, dia, hora_inicio, duracion, tipo, nombre, descripcion):
    session = SessionLocal()
    nueva_actividad = actividad(miembro_id=miembro_id, dia=dia_enum(dia), hora_inicio=hora_inicio, duracion=duracion, tipo=tipo_actividad_enum(tipo), nombre=nombre, descripcion=descripcion)
    session.add(nueva_actividad)
    session.commit()
    actividad_id = nueva_actividad.id
    session.close()
    return actividad_id

def register_foto(actividad_id, ruta_archivo, nombre_archivo):
    session = SessionLocal()
    nueva_foto = foto(actividad_id=actividad_id, ruta_archivo=ruta_archivo, nombre_archivo=nombre_archivo)
    session.add(nueva_foto)
    session.commit()
    session.close()

def get_miembros_home():
    session = SessionLocal()
    miembros = session.query(miembro).options(joinedload(miembro.comuna)).order_by(miembro.fecha_registro.desc()).limit(5).all()
    session.close()
    return miembros

def get_miembros_tabla(page=1, per_page=5):
    session = SessionLocal()
    offset = (page - 1) * per_page
    total = session.query(miembro).count()
    rows = session.query(miembro).order_by(miembro.fecha_registro.desc()).offset(offset).limit(per_page).all()
    result = [{
        "id": m.id,
        "nombre": m.nombre,
        "email": m.email,
        "telefono": m.telefono,
    } for m in rows]
    session.close()
    return result, total

def get_actividades_miembro(miembro_id):
    session = SessionLocal()
    rows = session.query(actividad).filter(actividad.miembro_id == miembro_id).all()
    result = [{
        "id": a.id,
        "nombre": a.nombre,
        "descripcion": a.descripcion,
        "dia": a.dia,
        "hora_inicio": a.hora_inicio,
        "duracion": a.duracion,
        "tipo": a.tipo,
    } for a in rows]
    session.close()
    return result

def get_regiones():
    session = SessionLocal()
    rows = session.query(region).order_by(region.id).all()
    result = [{"id": r.id, "nombre": r.nombre} for r in rows]
    session.close()
    return result

def get_comunas_por_region(region_id):
    session = SessionLocal()
    rows = session.query(comuna).filter(comuna.region_id == region_id).order_by(comuna.nombre).all()
    result = [{"id": c.id, "nombre": c.nombre} for c in rows]
    session.close()
    return result

# ------------- Funciones para comentarios --------------------

def register_comentario(actividad_id, nombre, texto):
    session = SessionLocal()
    nuevo_comentario = comentario(actividad_id=actividad_id, nombre=nombre, texto=texto)
    session.add(nuevo_comentario)
    session.commit()
    session.close()

def get_comentarios_actividad(actividad_id):
    session = SessionLocal()
    rows = session.query(comentario).filter(comentario.actividad_id == actividad_id).order_by(comentario.fecha.desc()).all()
    result = [{
        "id": c.id,
        "nombre": c.nombre,
        "texto": c.texto,
        "fecha": c.fecha.strftime("%Y-%m-%d %H:%M:%S")
    } for c in rows]
    session.close()
    return result

# ------------- Funciones para metricas --------------------

def get_stats_registros():
    session = SessionLocal()
    rows = (
        session.query(
            func.date(miembro.fecha_registro).label("fecha"),
            func.count(miembro.id).label("cantidad")
        )
        .group_by(func.date(miembro.fecha_registro))
        .order_by(func.date(miembro.fecha_registro))
        .all()
    )
    session.close()
    return [{"date": str(r.fecha), "count": r.cantidad} for r in rows]

def get_stats_tipo_actividades():
    session = SessionLocal()
    rows = (
        session.query(
            actividad.tipo.label("tipo"),
            func.count(actividad.id).label("cantidad")
        )
        .group_by(actividad.tipo)
        .order_by(actividad.tipo)
        .all()
    )
    session.close()
    return [{"tipo": r.tipo, "count": r.cantidad} for r in rows]

def get_stats_comunas():
    session = SessionLocal()
    rows = (
        session.query(
            comuna.nombre.label("comuna"),
            func.count(actividad.id).label("cantidad")
        )
        .join(miembro, miembro.comuna_id == comuna.id)
        .join(actividad, actividad.miembro_id == miembro.id)
        .group_by(comuna.nombre)
        .order_by(comuna.nombre)
        .all()
    )
    session.close()
    return [{"comuna": r.comuna, "count": r.cantidad} for r in rows]