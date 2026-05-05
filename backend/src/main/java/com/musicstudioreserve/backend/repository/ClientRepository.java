package com.musicstudioreserve.backend.repository;

import com.musicstudioreserve.backend.entity.Client;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClientRepository extends JpaRepository<Client, Long> {
    Optional<Client> findByUserEmail(String email);
}
