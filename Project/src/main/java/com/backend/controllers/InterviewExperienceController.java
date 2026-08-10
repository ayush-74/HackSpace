package com.backend.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dtos.InterviewExperienceRequestDto;
import com.backend.services.InterviewExperienceService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.annotation.security.PermitAll;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/interview-experiences")
@RequiredArgsConstructor
public class InterviewExperienceController {

    private final InterviewExperienceService experienceService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @PostMapping
    public ResponseEntity<?> addInterviewExperience(
            @RequestBody InterviewExperienceRequestDto dto) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(experienceService.addInterviewExperience(dto));
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<?> updateInterviewExperience(
            @PathVariable Long id,
            @RequestBody InterviewExperienceRequestDto dto) {

        return ResponseEntity.ok(
                experienceService.updateInterviewExperience(id, dto));
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteInterviewExperience(
            @PathVariable Long id) {

        experienceService.deleteInterviewExperience(id);

        return ResponseEntity.ok("Interview Experience Deleted");
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<?> getInterviewExperienceById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                experienceService.getInterviewExperienceById(id));
    }

//    @SecurityRequirement(name = "Bearer Authentication")
    @PermitAll
    @GetMapping
    public ResponseEntity<?> getAllInterviewExperiences() {

        return ResponseEntity.ok(
                experienceService.getAllInterviewExperiences());
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/company/{companyName}")
    public ResponseEntity<?> searchByCompany(
            @PathVariable String companyName) {

        return ResponseEntity.ok(
                experienceService.searchByCompany(companyName));
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getExperiencesByUser(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                experienceService.getExperiencesByUser(userId));
    }
}
