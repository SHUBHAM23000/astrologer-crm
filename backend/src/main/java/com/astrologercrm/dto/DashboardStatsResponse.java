package com.astrologercrm.dto;

public record DashboardStatsResponse(
        long totalAstrologers,
        long availableAstrologers,
        long totalAppointments,
        long scheduledAppointments,
        long confirmedAppointments,
        long completedAppointments,
        long cancelledAppointments,
        long upcomingAppointments) {}