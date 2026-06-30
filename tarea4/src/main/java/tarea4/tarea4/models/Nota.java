package tarea4.tarea4.models;

import jakarta.persistence.Entity;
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
public class Nota {

    @Id
    @SequenceGenerator(
        name = "nota_sequence",
        sequenceName = "nota_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "nota_sequence"
    )
    private Long id;

    @ManyToOne
    @JoinColumn(name = "actividad_id", nullable = false)
    private Actividad actividad;

    @NotNull
    private Integer nota;

    public Nota() {
    }

    public Nota(Integer nota) {
        this.nota = nota;
    }
    
    public Long getId() {
        return id;
    }

        public Actividad getActividad() {
        return actividad;
    }

    public Integer getNota() {
        return nota;
    }

    public void setActividad(Actividad actividad) {
    this.actividad = actividad;
    }

    public void setNota(Integer nota) {
    this.nota = nota;
    }
}
