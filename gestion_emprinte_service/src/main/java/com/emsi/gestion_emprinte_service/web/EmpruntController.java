package com.emsi.gestion_emprinte_service.web;

import com.emsi.gestion_emprinte_service.entities.Emprunt;
import com.emsi.gestion_emprinte_service.services.EmpruntService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/emprunts")
@RequiredArgsConstructor
public class EmpruntController {
    private final EmpruntService empruntService;

    @GetMapping
    public List<Emprunt> getAllEmprunts() {
        return empruntService.getAllEmprunts();
    }

    @PostMapping
    public Emprunt saveEmprunt(@RequestBody Emprunt emprunt) {
        return empruntService.saveEmprunt(emprunt);
    }

    @DeleteMapping("/{id}")
    public void deleteEmprunt(@PathVariable Long id) {
        empruntService.deleteEmprunt(id);
    }

    @GetMapping("/search")
    public List<Emprunt> searchEmprunts(@RequestParam("clientId") Long clientId) {
        return empruntService.searchEmprunts(clientId);
    }

    @GetMapping("/filter")
    public List<Emprunt> filterEmprunts(@RequestParam("status") String status) {
        return empruntService.filterEmprunts(status);
    }

    @PutMapping("/{id}")
    public Emprunt updateEmprunt(@PathVariable Long id, @RequestBody Emprunt emprunt) {
        return empruntService.updateEmprunt(id, emprunt);
    }

    @GetMapping("/{id}")
    public Emprunt getEmpruntById(@PathVariable Long id) {
        return empruntService.getEmpruntById(id);
    }
}
