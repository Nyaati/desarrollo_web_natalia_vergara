package tarea4.tarea4.models;

import tarea4.tarea4.enums.Dia;
import tarea4.tarea4.enums.TipoActividad;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;

@Entity
@Table
public class Actividad {

    @Id
    @SequenceGenerator(
        name = "actividad_sequence",
        sequenceName = "actividad_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "actividad_sequence"
    )
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "miembro_id", nullable = false)
    private Miembro miembro;

    @NotNull
    @Enumerated(EnumType.STRING)
    private Dia dia;

    @NotNull
    @Column(name = "hora_inicio")
    private String horaInicio;

    @NotNull
    private String duracion;

    @NotNull
    @Enumerated(EnumType.STRING)
    private TipoActividad tipo;

    @NotNull
    private String nombre;

    @NotNull
    @Column
    private String descripcion;

    public Actividad() {
    }

    public Actividad(Miembro miembro,
                     Dia dia,
                     String horaInicio,
                     String duracion,
                     TipoActividad tipo,
                     String nombre,
                     String descripcion) {

        this.miembro = miembro;
        this.dia = dia;
        this.horaInicio = horaInicio;
        this.duracion = duracion;
        this.tipo = tipo;
        this.nombre = nombre;
        this.descripcion = descripcion;
    }

    public Integer getId() {
        return id;
    }

    public Miembro getMiembro() {
        return miembro;
    }

    public String getDia() {
        return dia.toString();
    }

    public String getHoraInicio() {
        return horaInicio;
    }

    public String getDuracion() {
        return duracion;
    }

    public String getTipo() {
        return tipo.toString();
    }

    public String getNombre() {
        return nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }
}
