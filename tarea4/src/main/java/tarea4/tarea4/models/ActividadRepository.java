package tarea4.tarea4.models;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActividadRepository extends JpaRepository<Actividad, Long> {
    Page<Actividad> findAllByOrderByIdDesc(Pageable pageable);

    @Query("SELECT a FROM Actividad a WHERE " +
       "LOWER(a.nombre) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
       "LOWER(a.descripcion) LIKE LOWER(CONCAT('%', :q, '%')) OR " +
       "LOWER(a.miembro.comuna.nombre) LIKE LOWER(CONCAT('%', :q, '%'))")
    List<Actividad> searchByQuery(@Param("q") String q);
 }
