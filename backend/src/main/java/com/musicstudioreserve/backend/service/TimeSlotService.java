package com.musicstudioreserve.backend.service;

import com.musicstudioreserve.backend.entity.TimeSlot;
import com.musicstudioreserve.backend.exception.ResourceNotFoundException;
import com.musicstudioreserve.backend.repository.TimeSlotRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class TimeSlotService {

    private final TimeSlotRepository timeSlotRepository;

    public TimeSlotService(TimeSlotRepository timeSlotRepository) {
        this.timeSlotRepository = timeSlotRepository;
    }

    public List<TimeSlot> getAllTimeSlots() {
        return timeSlotRepository.findAll();
    }

    public TimeSlot createTimeSlot(TimeSlot timeSlot) {
        return timeSlotRepository.save(timeSlot);
    }

    public TimeSlot updateTimeSlot(Long id, TimeSlot timeSlot) {
        TimeSlot existing = getById(id);
        existing.setStartTime(timeSlot.getStartTime());
        existing.setEndTime(timeSlot.getEndTime());
        return timeSlotRepository.save(existing);
    }

    public void deleteTimeSlot(Long id) {
        TimeSlot timeSlot = getById(id);
        timeSlotRepository.delete(timeSlot);
    }

    public TimeSlot getById(Long id) {
        return timeSlotRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Time slot not found: " + id));
    }
}
