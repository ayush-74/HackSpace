package com.backend.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InterviewExperienceResponseDto {

    private Long id;

    private String companyName;

    private String role;

    private Integer yearsOfExperience;

    private String experience;

    private Long userId;
}
