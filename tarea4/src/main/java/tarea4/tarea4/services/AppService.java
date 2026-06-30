package tarea4.tarea4.services;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Formatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.ResourceUtils;
import org.springframework.web.multipart.MultipartFile;

import tarea4.tarea4.models.Actividad;
import tarea4.tarea4.models.ActividadRepository;
import tarea4.tarea4.models.Nota;
import tarea4.tarea4.models.NotaRepository;

@Service
public class AppService {

    private final ActividadRepository actividadRepository;
    private final NotaRepository notaRepository;
    private final String pathStatic;
    
    public AppService(ActividadRepository actividadRepository, NotaRepository notaRepository) throws IOException {
        this.actividadRepository = actividadRepository;
        this.notaRepository = notaRepository;
        Path staticDir = Paths.get(ResourceUtils.getFile("classpath:static").getAbsolutePath());
        this.pathStatic = staticDir.toString();
        System.out.println("Static path resolved to: " + this.pathStatic);
    }

    public List<Map<String, String>> getActividades(int size) {
        List<Actividad> actividades = actividadRepository.findAllByOrderByIdDesc(PageRequest.of(0, size)).getContent();
        List<Map<String, String>> actividadesMap = new ArrayList<>();
        for (Actividad act : actividades) {
            Map<String, String> actMap = new HashMap<>();
            actMap.put("nombre", act.getNombre());
            actMap.put("dia", act.getDia());
            actMap.put("tipo", act.getTipo());
            actMap.put("descripcion", act.getDescripcion());
            actMap.put("miembro", act.getMiembro().getNombre());
            actMap.put("region", act.getMiembro().getComuna().getNombre());
            actMap.put("id", act.getId().toString());

            Double promedio = notaRepository.findPromedioByActividadId(act.getId());
            actMap.put("promedio", promedio != null ? String.format("%.1f", promedio) : "Sin notas");

            actividadesMap.add(actMap);
        }
        return actividadesMap;
    }

    public void saveNota(Integer actividadId, Integer nota) {
        Actividad actividad = actividadRepository.findById(actividadId.longValue())
        .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        Nota nuevaNota = new Nota(nota);
        nuevaNota.setActividad(actividad);
        notaRepository.save(nuevaNota);
    }

    @Transactional(readOnly = true)
    public List<Map<String, String>> searchActividades(String q) {
    List<Actividad> actividades = actividadRepository.searchByQuery(q);
    List<Map<String, String>> result = new ArrayList<>();
    for (Actividad act : actividades) {
        Map<String, String> actMap = new HashMap<>();
        actMap.put("id", act.getId().toString());
        actMap.put("nombre", act.getNombre());
        actMap.put("descripcion", act.getDescripcion());
        actMap.put("tipo", act.getTipo());
        actMap.put("dia", act.getDia());
        actMap.put("miembro", act.getMiembro().getNombre());
        actMap.put("comuna", act.getMiembro().getComuna().getNombre());

        Double promedio = notaRepository.findPromedioByActividadId(act.getId());
        actMap.put("promedio", promedio != null ? String.format("%.1f", promedio) : "Sin notas");

        result.add(actMap);
    }
    return result;
    }
}
