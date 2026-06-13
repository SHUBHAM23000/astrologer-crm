package com.astrologercrm.repository;

import java.time.LocalDateTime;

import org.springframework.data.jpa.repository.JpaRepository;

import com.astrologercrm.entity.Appointment;
import com.astrologercrm.entity.AppointmentStatus;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    long countByStatus(AppointmentStatus status);
    long countByAppointmentDateTimeBetween(LocalDateTime start, LocalDateTime end);
}