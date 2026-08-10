package com.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entities.InterviewExperience;

@Repository
public interface InterviewExperienceRepository
        extends JpaRepository<InterviewExperience, Long> {

    List<InterviewExperience> findByCompanyNameContainingIgnoreCase(
            String companyName);

    List<InterviewExperience> findByUserId(Long userId);
}
