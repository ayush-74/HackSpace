package com.backend.services;

import java.util.List;

import com.backend.dtos.InterviewExperienceRequestDto;
import com.backend.dtos.InterviewExperienceResponseDto;

public interface InterviewExperienceService {

    InterviewExperienceResponseDto addInterviewExperience(
            InterviewExperienceRequestDto dto);

    InterviewExperienceResponseDto updateInterviewExperience(
            Long id,
            InterviewExperienceRequestDto dto);

    void deleteInterviewExperience(Long id);

    InterviewExperienceResponseDto getInterviewExperienceById(Long id);

    List<InterviewExperienceResponseDto> getAllInterviewExperiences();

    List<InterviewExperienceResponseDto> searchByCompany(
            String companyName);

    List<InterviewExperienceResponseDto> getExperiencesByUser(
            Long userId);
}
