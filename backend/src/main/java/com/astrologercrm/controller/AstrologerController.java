package com.astrologercrm.controller;

import java.util.List;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.astrologercrm.dto.AstrologerRequest;
import com.astrologercrm.entity.Astrologer;
import com.astrologercrm.service.AstrologerService;

@RestController
@RequestMapping("/api/astrologers")
public class AstrologerController {

    private final AstrologerService astrologerService;

    public AstrologerController(AstrologerService astrologerService) {
        this.astrologerService = astrologerService;
    }

    @GetMapping
    public List<Astrologer> list(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String specialization) {
        return astrologerService.list(query, specialization);
    }

    @GetMapping("/{id}")
    public Astrologer getById(@PathVariable Long id) {
        return astrologerService.getById(id);
    }

    @PostMapping
    public ResponseEntity<Astrologer> create(@Valid @RequestBody AstrologerRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(astrologerService.create(request));
    }

    @PutMapping("/{id}")
    public Astrologer update(@PathVariable Long id, @Valid @RequestBody AstrologerRequest request) {
        return astrologerService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        astrologerService.delete(id);
        return ResponseEntity.noContent().build();
    }
}