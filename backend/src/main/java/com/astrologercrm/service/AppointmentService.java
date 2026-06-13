package com.astrologercrm.service;

import java.util.List;

import com.astrologercrm.dto.AppointmentRequest;
import com.astrologercrm.entity.Appointment;

public interface AppointmentService {
    List<Appointment> list();
    Appointment getById(Long id);
    Appointment create(AppointmentRequest request);
    Appointment update(Long id, AppointmentRequest request);
    void delete(Long id);
}