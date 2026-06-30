package tarea4.tarea4.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.multipart.MultipartFile;

import tarea4.tarea4.services.AppService;

@Controller
public class AppController {
    private final AppService appService;
    public AppController(AppService appService) {
        this.appService = appService;
    }
    
    @GetMapping("/")
    public String indexRoute(Model model) {
        List<Map<String, String>> modelData = appService.getActividades(5);
        model.addAttribute("data", modelData);
        return "home";
    }

    @PostMapping("/nota")
    String postNota(@RequestParam Integer actividadId,
                       @RequestParam Integer nota) {
    if (nota < 1 || nota > 7) {
        return "redirect:/?error=nota_invalida";
    }
    appService.saveNota(actividadId, nota);
    return "redirect:/";
    }   

    @GetMapping("/buscar")
    @ResponseBody
    public List<Map<String, String>> buscarActividades(@RequestParam String q) {
        return appService.searchActividades(q);
    }
}
