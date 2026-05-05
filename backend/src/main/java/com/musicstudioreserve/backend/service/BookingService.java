package com.musicstudioreserve.backend.service;

import com.musicstudioreserve.backend.dto.BookingCreateRequest;
import com.musicstudioreserve.backend.dto.BookingResponse;
import com.musicstudioreserve.backend.entity.Booking;
import com.musicstudioreserve.backend.entity.Client;
import com.musicstudioreserve.backend.entity.Studio;
import com.musicstudioreserve.backend.entity.TimeSlot;
import com.musicstudioreserve.backend.entity.UserRole;
import com.musicstudioreserve.backend.exception.ConflictException;
import com.musicstudioreserve.backend.exception.ResourceNotFoundException;
import com.musicstudioreserve.backend.repository.BookingRepository;
import com.musicstudioreserve.backend.repository.ClientRepository;
import java.time.LocalDate;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ClientRepository clientRepository;
    private final StudioService studioService;
    private final TimeSlotService timeSlotService;

    public BookingService(
            BookingRepository bookingRepository,
            ClientRepository clientRepository,
            StudioService studioService,
            TimeSlotService timeSlotService
    ) {
        this.bookingRepository = bookingRepository;
        this.clientRepository = clientRepository;
        this.studioService = studioService;
        this.timeSlotService = timeSlotService;
    }

    public List<BookingResponse> getBookings(LocalDate bookingDate, UserRole role, String email) {
        List<Booking> bookings;
        if (role == UserRole.ADMIN) {
            bookings = bookingDate == null
                    ? bookingRepository.findAll()
                    : bookingRepository.findByBookingDate(bookingDate);
        } else {
            bookings = bookingDate == null
                    ? bookingRepository.findByClientUserEmail(email)
                    : bookingRepository.findByClientUserEmailAndBookingDate(email, bookingDate);
        }

        return bookings.stream().map(this::toResponse).toList();
    }

    public BookingResponse createBooking(BookingCreateRequest request, UserRole role, String email) {
        if (bookingRepository.existsByStudioIdAndTimeSlotIdAndBookingDate(
                request.getStudioId(), request.getTimeSlotId(), request.getBookingDate())) {
            throw new ConflictException("Slot is already booked for this studio and date.");
        }

        Client client;
        if (role == UserRole.ADMIN) {
            if (request.getClientId() == null) {
                throw new ConflictException("Admin must choose client for booking.");
            }
            client = clientRepository.findById(request.getClientId())
                    .orElseThrow(() -> new ResourceNotFoundException("Client not found: " + request.getClientId()));
        } else {
            client = clientRepository.findByUserEmail(email)
                    .orElseThrow(() -> new ResourceNotFoundException("Client profile not found for current user."));
        }
        Studio studio = studioService.getById(request.getStudioId());
        TimeSlot timeSlot = timeSlotService.getById(request.getTimeSlotId());

        Booking booking = new Booking();
        booking.setClient(client);
        booking.setStudio(studio);
        booking.setTimeSlot(timeSlot);
        booking.setBookingDate(request.getBookingDate());

        return toResponse(bookingRepository.save(booking));
    }

    public List<Long> getOccupiedSlotIds(Long studioId, LocalDate bookingDate) {
        return bookingRepository.findByStudioIdAndBookingDate(studioId, bookingDate).stream()
                .map(booking -> booking.getTimeSlot().getId())
                .toList();
    }

    public void deleteBooking(Long id, UserRole role, String email) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Booking not found: " + id));

        if (role == UserRole.CLIENT && !booking.getClient().getUser().getEmail().equals(email)) {
            throw new ConflictException("You can delete only your own bookings.");
        }
        bookingRepository.delete(booking);
    }

    private BookingResponse toResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setId(booking.getId());
        response.setClientId(booking.getClient().getId());
        response.setClientName(booking.getClient().getDisplayName());
        response.setStudioId(booking.getStudio().getId());
        response.setStudioName(booking.getStudio().getName());
        response.setTimeSlotId(booking.getTimeSlot().getId());
        response.setTimeSlotLabel(booking.getTimeSlot().getStartTime() + " - " + booking.getTimeSlot().getEndTime());
        response.setBookingDate(booking.getBookingDate());
        response.setCreatedAt(booking.getCreatedAt());
        return response;
    }
}
