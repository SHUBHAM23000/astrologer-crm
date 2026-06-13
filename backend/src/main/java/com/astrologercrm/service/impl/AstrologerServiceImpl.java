package com.astrologercrm.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.astrologercrm.dto.AstrologerRequest;
import com.astrologercrm.entity.Astrologer;
import com.astrologercrm.repository.AstrologerRepository;
import com.astrologercrm.service.AstrologerService;

@Service
public class AstrologerServiceImpl implements AstrologerService {

    private final AstrologerRepository astrologerRepository;

    public AstrologerServiceImpl(AstrologerRepository astrologerRepository) {
        this.astrologerRepository = astrologerRepository;
    }

    @Override
    public List<Astrologer> list(String query, String specialization) {
        if ((query == null || query.isBlank()) && (specialization == null || specialization.isBlank())) {
            return astrologerRepository.findAll();
        }
        String nameTerm = query == null ? "" : query;
        String specializationTerm = specialization == null ? nameTerm : specialization;
        return astrologerRepository.findByNameContainingIgnoreCaseOrSpecializationContainingIgnoreCase(nameTerm, specializationTerm);
    }

    @Override
    public Astrologer getById(Long id) {
        return astrologerRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Astrologer not found"));
    }

    @Override
    public Astrologer create(AstrologerRequest request) {
        return astrologerRepository.save(mapRequestToEntity(new Astrologer(), request));
    }

    @Override
    public Astrologer update(Long id, AstrologerRequest request) {
        Astrologer astrologer = getById(id);
        return astrologerRepository.save(mapRequestToEntity(astrologer, request));
    }

    @Override
    public void delete(Long id) {
        astrologerRepository.deleteById(id);
    }

    private Astrologer mapRequestToEntity(Astrologer astrologer, AstrologerRequest request) {
        astrologer.setName(request.name().trim());
        astrologer.setSpecialization(request.specialization().trim());
        astrologer.setExperienceYears(request.experienceYears());
        astrologer.setRating(request.rating());
        astrologer.setLanguages(request.languages().trim());
        astrologer.setFees(request.fees());
        astrologer.setCity(request.city().trim());
        astrologer.setPhone(request.phone().trim());
        astrologer.setDescription(request.description());
        astrologer.setAvailable(request.available());
        return astrologer;
    }
}