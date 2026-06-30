package tarea4.tarea4.models;

import tarea4.tarea4.enums.RedSocial;
import tarea4.tarea4.enums.TipoUsuario;
import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;

@Entity
@Table
public class Miembro {

    @Id
    @SequenceGenerator(
        name = "miembro_sequence",
        sequenceName = "miembro_sequence",
        allocationSize = 1
    )
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "miembro_sequence"
    )
    private Long id;

    @NotNull
    private String nombre;

    @NotNull
    private String email;

    @NotNull
    private String telefono;

    @Enumerated(EnumType.STRING)
    @Column(name = "red_social")
    private RedSocial redSocial;

    @Column(name = "red_social_texto")
    private String redSocialTexto;

    private LocalDateTime fechaRegistro;

    @NotNull
    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_usuario")
    private TipoUsuario tipoUsuario;

    @ManyToOne
    @JoinColumn(name = "comuna_id", nullable = false)
    private Comuna comuna;

    @OneToMany(mappedBy = "miembro")
    private List<Actividad> actividades;

    public Miembro() {
    }

    public Miembro(String nombre,
                   String email,
                   String telefono,
                   RedSocial redSocial,
                   String redSocialTexto,
                   LocalDateTime fechaRegistro,
                   TipoUsuario tipoUsuario,
                   Comuna comuna) {

        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.redSocial = redSocial;
        this.redSocialTexto = redSocialTexto;
        this.fechaRegistro = fechaRegistro;
        this.tipoUsuario = tipoUsuario;
        this.comuna = comuna;
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getEmail() {
        return email;
    }

    public String getTelefono() {
        return telefono;
    }

    public RedSocial getRedSocial() {
        return redSocial;
    }

    public String getRedSocialTexto() {
        return redSocialTexto;
    }

    public LocalDateTime getFechaRegistro() {
        return fechaRegistro;
    }

    public TipoUsuario getTipoUsuario() {
        return tipoUsuario;
    }

    public Comuna getComuna() {
        return comuna;
    }

    public List<Actividad> getActividades() {
        return actividades;
    }
}
