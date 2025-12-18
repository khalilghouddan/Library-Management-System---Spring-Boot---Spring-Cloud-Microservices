package com.emsi.gestion_emprinte_service.services;

import com.emsi.gestion_emprinte_service.entities.Emprunt;
import com.emsi.gestion_emprinte_service.repositories.EmpruntRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmpruntService {
    private final EmpruntRepository empruntRepository;

    public List<Emprunt> getAllEmprunts() {
        return empruntRepository.findAll();
    }

    public Emprunt getEmpruntById(Long id) {
        return empruntRepository.findById(id).orElse(null);
    }

    public Emprunt saveEmprunt(Emprunt emprunt) {
        return empruntRepository.save(emprunt);
    }

    public void deleteEmprunt(Long id) {
        empruntRepository.deleteById(id);
    }

    public List<Emprunt> searchEmprunts(Long clientId) {
        return empruntRepository.findByClientId(clientId);
    }

    public List<Emprunt> filterEmprunts(String status) {
        if ("returned".equalsIgnoreCase(status)) {
            return empruntRepository.findByDateRetourEffectiveIsNotNull();
        } else if ("not_returned".equalsIgnoreCase(status)) {
            return empruntRepository.findByDateRetourEffectiveIsNull();
        }
        return getAllEmprunts();
    }

    public Emprunt updateEmprunt(Long id, Emprunt emprunt) {
        if (empruntRepository.existsById(id)) {
            emprunt.setId(id);
            return empruntRepository.save(emprunt);
        }
        return null;
    }
}
