package com.astrologercrm.config;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.astrologercrm.entity.Appointment;
import com.astrologercrm.entity.AppointmentStatus;
import com.astrologercrm.entity.Astrologer;
import com.astrologercrm.entity.User;
import com.astrologercrm.repository.AppointmentRepository;
import com.astrologercrm.repository.AstrologerRepository;
import com.astrologercrm.repository.UserRepository;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedData(UserRepository userRepository,
                               AstrologerRepository astrologerRepository,
                               AppointmentRepository appointmentRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() == 0) {
                userRepository.save(User.builder()
                        .fullName("Astro Admin")
                        .email("admin@astrolager.com")
                        .password(passwordEncoder.encode("Admin@12345"))
                        .role("ADMIN")
                        .build());
            }

            if (astrologerRepository.count() == 0) {
                List<Astrologer> seedAstrologers = List.of(
                        Astrologer.builder()
                                .name("Dr. Aarav Sharma")
                                .specialization("Vedic Astrology")
                                .experienceYears(14)
                                .rating(4.9)
                                .languages("Hindi, English")
                                .fees(new BigDecimal("1500"))
                                .city("Delhi")
                                .phone("9876543210")
                                .description("Known for career and marriage consultations with precise remedial guidance.")
                                .available(true)
                                .build(),
                        Astrologer.builder()
                                .name("Mira Iyer")
                                .specialization("Numerology")
                                .experienceYears(9)
                                .rating(4.8)
                                .languages("English, Tamil")
                                .fees(new BigDecimal("1200"))
                                .city("Chennai")
                                .phone("9988776655")
                                .description("Focuses on personal growth, life path analysis, and naming suggestions.")
                                .available(true)
                                .build(),
                        Astrologer.builder()
                                .name("Kabir Joshi")
                                .specialization("KP Astrology")
                                .experienceYears(11)
                                .rating(4.7)
                                .languages("Hindi, Gujarati")
                                .fees(new BigDecimal("1800"))
                                .city("Ahmedabad")
                                .phone("9123456780")
                                .description("Supports precise event timing, relationship compatibility, and education decisions.")
                                .available(false)
                                .build());
                astrologerRepository.saveAll(seedAstrologers);

                if (appointmentRepository.count() == 0) {
                    appointmentRepository.save(Appointment.builder()
                            .clientName("Rohit Mehta")
                            .clientPhone("9000011111")
                            .clientEmail("rohit@example.com")
                            .appointmentDateTime(LocalDateTime.now().plusDays(2))
                            .status(AppointmentStatus.SCHEDULED)
                            .notes("Career consultation")
                            .astrologer(seedAstrologers.get(0))
                            .build());
                }
            }
        };
    }
}