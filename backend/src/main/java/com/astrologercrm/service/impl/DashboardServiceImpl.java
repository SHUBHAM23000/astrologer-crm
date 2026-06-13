package com.astrologercrm.service.impl;

import java.time.LocalDateTime;
import java.time.LocalTime;

import org.springframework.stereotype.Service;

import com.astrologercrm.dto.DashboardStatsResponse;
import com.astrologercrm.entity.AppointmentStatus;
import com.astrologercrm.repository.AppointmentRepository;
import com.astrologercrm.repository.AstrologerRepository;
import com.astrologercrm.service.DashboardService;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final AstrologerRepository astrologerRepository;
    private final AppointmentRepository appointmentRepository;

    public DashboardServiceImpl(AstrologerRepository astrologerRepository, AppointmentRepository appointmentRepository) {
        this.astrologerRepository = astrologerRepository;
        this.appointmentRepository = appointmentRepository;
    }

    @Override
    public DashboardStatsResponse stats() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endOfWeek = now.plusDays(7).with(LocalTime.MAX);
        return new DashboardStatsResponse(
                astrologerRepository.count(),
                astrologerRepository.findAll().stream().filter(Astrologer -> Astrologer.isAvailable()).count(),
                appointmentRepository.count(),
                appointmentRepository.countByStatus(AppointmentStatus.SCHEDULED),
                appointmentRepository.countByStatus(AppointmentStatus.CONFIRMED),
                appointmentRepository.countByStatus(AppointmentStatus.COMPLETED),
                appointmentRepository.countByStatus(AppointmentStatus.CANCELLED),
                appointmentRepository.countByAppointmentDateTimeBetween(now, endOfWeek));
    }
}