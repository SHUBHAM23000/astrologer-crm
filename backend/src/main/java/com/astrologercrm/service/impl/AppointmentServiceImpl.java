package com.astrologercrm.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.astrologercrm.dto.AppointmentRequest;
import com.astrologercrm.entity.Appointment;
import com.astrologercrm.repository.AppointmentRepository;
import com.astrologercrm.repository.AstrologerRepository;
import com.astrologercrm.service.AppointmentService;

@Service
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final AstrologerRepository astrologerRepository;

    public AppointmentServiceImpl(AppointmentRepository appointmentRepository, AstrologerRepository astrologerRepository) {
        this.appointmentRepository = appointmentRepository;
        this.astrologerRepository = astrologerRepository;
    }

    @Override
    public List<Appointment> list() {
        return appointmentRepository.findAll();
    }

    @Override
    public Appointment getById(Long id) {
        return appointmentRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Appointment not found"));
    }

    @Override
    public Appointment create(AppointmentRequest request) {
        return appointmentRepository.save(mapRequestToEntity(new Appointment(), request));
    }

    @Override
    public Appointment update(Long id, AppointmentRequest request) {
        Appointment appointment = getById(id);
        return appointmentRepository.save(mapRequestToEntity(appointment, request));
    }

    @Override
    public void delete(Long id) {
        appointmentRepository.deleteById(id);
    }

    private Appointment mapRequestToEntity(Appointment appointment, AppointmentRequest request) {
        appointment.setClientName(request.clientName().trim());
        appointment.setClientPhone(request.clientPhone().trim());
        appointment.setClientEmail(request.clientEmail().trim());
        appointment.setAppointmentDateTime(request.appointmentDateTime());
        appointment.setStatus(request.status());
        appointment.setNotes(request.notes());
        appointment.setAstrologer(astrologerRepository.findById(request.astrologerId())
                .orElseThrow(() -> new IllegalArgumentException("Astrologer not found")));
        return appointment;
    }
}