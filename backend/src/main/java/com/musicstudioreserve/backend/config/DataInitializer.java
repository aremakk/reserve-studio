package com.musicstudioreserve.backend.config;

import com.musicstudioreserve.backend.entity.Client;
import com.musicstudioreserve.backend.entity.Studio;
import com.musicstudioreserve.backend.entity.TimeSlot;
import com.musicstudioreserve.backend.entity.User;
import com.musicstudioreserve.backend.entity.UserRole;
import com.musicstudioreserve.backend.repository.ClientRepository;
import com.musicstudioreserve.backend.repository.StudioRepository;
import com.musicstudioreserve.backend.repository.TimeSlotRepository;
import com.musicstudioreserve.backend.repository.UserRepository;
import java.time.LocalTime;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(
            StudioRepository studioRepository,
            TimeSlotRepository timeSlotRepository,
            ClientRepository clientRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            if (studioRepository.count() == 0) {
                Studio studioA = new Studio();
                studioA.setName("Studio A");
                studioA.setDescription("Vocal recording room");

                Studio studioB = new Studio();
                studioB.setName("Studio B");
                studioB.setDescription("Mixing and mastering room");

                studioRepository.save(studioA);
                studioRepository.save(studioB);
            }

            if (timeSlotRepository.count() == 0) {
                saveSlot(timeSlotRepository, "10:00", "12:00");
                saveSlot(timeSlotRepository, "12:00", "14:00");
                saveSlot(timeSlotRepository, "14:00", "16:00");
                saveSlot(timeSlotRepository, "16:00", "18:00");
            }

            if (clientRepository.count() == 0) {
                User user = new User();
                user.setName("Demo Client");
                user.setEmail("client@example.com");
                user.setPassword(passwordEncoder.encode("client123"));
                user.setRole(UserRole.CLIENT);

                Client client = new Client();
                client.setDisplayName("Demo Client");
                client.setPhone("+7-900-000-00-00");
                client.setUser(user);

                clientRepository.save(client);
            }

            if (userRepository.findByEmail("admin@example.com").isEmpty()) {
                User admin = new User();
                admin.setName("Main Admin");
                admin.setEmail("admin@example.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole(UserRole.ADMIN);
                userRepository.save(admin);
            }
        };
    }

    private void saveSlot(TimeSlotRepository timeSlotRepository, String start, String end) {
        TimeSlot slot = new TimeSlot();
        slot.setStartTime(LocalTime.parse(start));
        slot.setEndTime(LocalTime.parse(end));
        timeSlotRepository.save(slot);
    }
}
