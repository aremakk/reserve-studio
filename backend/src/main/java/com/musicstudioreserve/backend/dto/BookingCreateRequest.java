package com.musicstudioreserve.backend.dto;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class BookingCreateRequest {

    private Long clientId;

    @NotNull
    private Long studioId;

    @NotNull
    private Long timeSlotId;

    @NotNull
    private LocalDate bookingDate;

    public Long getClientId() {
        return clientId;
    }

    public void setClientId(Long clientId) {
        this.clientId = clientId;
    }

    public Long getStudioId() {
        return studioId;
    }

    public void setStudioId(Long studioId) {
        this.studioId = studioId;
    }

    public Long getTimeSlotId() {
        return timeSlotId;
    }

    public void setTimeSlotId(Long timeSlotId) {
        this.timeSlotId = timeSlotId;
    }

    public LocalDate getBookingDate() {
        return bookingDate;
    }

    public void setBookingDate(LocalDate bookingDate) {
        this.bookingDate = bookingDate;
    }
}
