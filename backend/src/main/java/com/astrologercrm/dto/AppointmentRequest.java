package com.astrologercrm.dto;

import java.time.LocalDateTime;

import com.astrologercrm.entity.AppointmentStatus;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record AppointmentRequest(
        @NotBlank String clientName,
        @NotBlank String clientPhone,
        @Email @NotBlank String clientEmail,
        @NotNull LocalDateTime appointmentDateTime,
        @NotNull AppointmentStatus status,
        String notes,
        @NotNull Long astrologerId) {}