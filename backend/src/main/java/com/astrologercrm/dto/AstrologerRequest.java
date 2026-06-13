package com.astrologercrm.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record AstrologerRequest(
        @NotBlank String name,
        @NotBlank String specialization,
        @NotNull @Min(0) Integer experienceYears,
        @NotNull @DecimalMin("0.0") @Max(5) Double rating,
        @NotBlank String languages,
        @NotNull @DecimalMin("0.0") BigDecimal fees,
        @NotBlank String city,
        @NotBlank String phone,
        String description,
        boolean available) {}