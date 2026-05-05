package com.musicstudioreserve.backend.service;

import com.musicstudioreserve.backend.entity.Studio;
import com.musicstudioreserve.backend.exception.ResourceNotFoundException;
import com.musicstudioreserve.backend.repository.StudioRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StudioService {

    private final StudioRepository studioRepository;

    public StudioService(StudioRepository studioRepository) {
        this.studioRepository = studioRepository;
    }

    public List<Studio> getAllStudios() {
        return studioRepository.findAll();
    }

    public Studio createStudio(Studio studio) {
        return studioRepository.save(studio);
    }

    public Studio updateStudio(Long id, Studio studio) {
        Studio existing = getById(id);
        existing.setName(studio.getName());
        existing.setDescription(studio.getDescription());
        return studioRepository.save(existing);
    }

    public void deleteStudio(Long id) {
        Studio studio = getById(id);
        studioRepository.delete(studio);
    }

    public Studio getById(Long id) {
        return studioRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Studio not found: " + id));
    }
}
