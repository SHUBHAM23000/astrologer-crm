package com.astrologercrm.service;

import java.util.List;

import com.astrologercrm.dto.AstrologerRequest;
import com.astrologercrm.entity.Astrologer;

public interface AstrologerService {
    List<Astrologer> list(String query, String specialization);
    Astrologer getById(Long id);
    Astrologer create(AstrologerRequest request);
    Astrologer update(Long id, AstrologerRequest request);
    void delete(Long id);
}