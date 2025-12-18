package com.emsi.gestion_emprinte_service.repositories;

import com.emsi.gestion_emprinte_service.entities.Emprunt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmpruntRepository extends JpaRepository<Emprunt, Long> {
}
