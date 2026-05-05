package com.musicstudioreserve.backend.controller;

import com.musicstudioreserve.backend.entity.Studio;
import com.musicstudioreserve.backend.service.StudioService;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/studios")
public class StudioController {

    private final StudioService studioService;

    public StudioController(StudioService studioService) {
        this.studioService = studioService;
    }

    @GetMapping
    public List<Studio> getStudios() {
        return studioService.getAllStudios();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Studio createStudio(@RequestBody Studio studio) {
        return studioService.createStudio(studio);
    }

    @PutMapping("/{id}")
    public Studio updateStudio(@PathVariable Long id, @RequestBody Studio studio) {
        return studioService.updateStudio(id, studio);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteStudio(@PathVariable Long id) {
        studioService.deleteStudio(id);
    }
}
