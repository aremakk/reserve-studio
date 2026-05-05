package com.musicstudioreserve.backend.repository;

import com.musicstudioreserve.backend.entity.Booking;
import java.time.LocalDate;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    boolean existsByStudioIdAndTimeSlotIdAndBookingDate(Long studioId, Long timeSlotId, LocalDate bookingDate);
    List<Booking> findByBookingDate(LocalDate bookingDate);
    List<Booking> findByClientUserEmail(String email);
    List<Booking> findByClientUserEmailAndBookingDate(String email, LocalDate bookingDate);
    List<Booking> findByStudioIdAndBookingDate(Long studioId, LocalDate bookingDate);
}
