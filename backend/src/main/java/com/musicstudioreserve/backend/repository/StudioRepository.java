package com.musicstudioreserve.backend.repository;

import com.musicstudioreserve.backend.entity.Studio;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudioRepository extends JpaRepository<Studio, Long> {
}
