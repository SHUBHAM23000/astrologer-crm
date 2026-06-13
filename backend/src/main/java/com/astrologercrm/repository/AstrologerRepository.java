package com.astrologercrm.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.astrologercrm.entity.Astrologer;

public interface AstrologerRepository extends JpaRepository<Astrologer, Long> {
    List<Astrologer> findByNameContainingIgnoreCaseOrSpecializationContainingIgnoreCase(String name, String specialization);
}