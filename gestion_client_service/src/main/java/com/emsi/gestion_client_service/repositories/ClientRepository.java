package com.emsi.gestion_client_service.repositories;

import com.emsi.gestion_client_service.entities.Client;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientRepository extends JpaRepository<Client, Long> {
    List<Client> findByNomContainingIgnoreCase(String keyword);
}
