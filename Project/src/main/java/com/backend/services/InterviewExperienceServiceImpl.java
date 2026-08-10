package com.backend.services;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.backend.custom_exceptions.ResourceNotFoundException;
import com.backend.dtos.InterviewExperienceRequestDto;
import com.backend.dtos.InterviewExperienceResponseDto;
import com.backend.entities.InterviewExperience;
import com.backend.entities.User;
import com.backend.repository.InterviewExperienceRepository;
import com.backend.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class InterviewExperienceServiceImpl
        implements InterviewExperienceService {

    private final InterviewExperienceRepository experienceRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    @Override
    public InterviewExperienceResponseDto addInterviewExperience(
            InterviewExperienceRequestDto dto) {

        User user = userRepository.findById(dto.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User Not Found"));

        InterviewExperience experience =
                modelMapper.map(dto, InterviewExperience.class);

        experience.setUser(user);

        InterviewExperience saved =
                experienceRepository.save(experience);

        InterviewExperienceResponseDto response =
                modelMapper.map(
                        saved,
                        InterviewExperienceResponseDto.class);

        response.setUserId(saved.getUser().getId());

        return response;
    }

    @Override
    public InterviewExperienceResponseDto updateInterviewExperience(
            Long id,
            InterviewExperienceRequestDto dto) {

        InterviewExperience experience =
                experienceRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Interview Experience Not Found"));

        experience.setCompanyName(dto.getCompanyName());
        experience.setRole(dto.getRole());
        experience.setYearsOfExperience(dto.getYearsOfExperience());
        experience.setExperience(dto.getExperience());

        InterviewExperienceResponseDto response =
                modelMapper.map(
                        experience,
                        InterviewExperienceResponseDto.class);

        response.setUserId(experience.getUser().getId());

        return response;
    }

    @Override
    public void deleteInterviewExperience(Long id) {

        InterviewExperience experience =
                experienceRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Interview Experience Not Found"));

        experienceRepository.delete(experience);
    }

    @Override
    public InterviewExperienceResponseDto getInterviewExperienceById(
            Long id) {

        InterviewExperience experience =
                experienceRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Interview Experience Not Found"));

        InterviewExperienceResponseDto response =
                modelMapper.map(
                        experience,
                        InterviewExperienceResponseDto.class);

        response.setUserId(experience.getUser().getId());

        return response;
    }

    @Override
    public List<InterviewExperienceResponseDto>
    getAllInterviewExperiences() {

        return experienceRepository.findAll()
                .stream()
                .map(exp -> {
                    InterviewExperienceResponseDto dto =
                            modelMapper.map(
                                    exp,
                                    InterviewExperienceResponseDto.class);

                    dto.setUserId(exp.getUser().getId());

                    return dto;
                })
                .toList();
    }

    @Override
    public List<InterviewExperienceResponseDto>
    searchByCompany(String companyName) {

        return experienceRepository
                .findByCompanyNameContainingIgnoreCase(companyName)
                .stream()
                .map(exp -> {
                    InterviewExperienceResponseDto dto =
                            modelMapper.map(
                                    exp,
                                    InterviewExperienceResponseDto.class);

                    dto.setUserId(exp.getUser().getId());

                    return dto;
                })
                .toList();
    }

    @Override
    public List<InterviewExperienceResponseDto>
    getExperiencesByUser(Long userId) {

        return experienceRepository
                .findByUserId(userId)
                .stream()
                .map(exp -> {
                    InterviewExperienceResponseDto dto =
                            modelMapper.map(
                                    exp,
                                    InterviewExperienceResponseDto.class);

                    dto.setUserId(exp.getUser().getId());

                    return dto;
                })
                .toList();
    }
}