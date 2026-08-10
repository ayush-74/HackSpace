package com.backend.dtos;

import com.backend.entities.Difficulty;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProblemResponseDto {

    private Long id;

    private String title;

    private Difficulty difficulty;

    private String problemUrl;

    private String youtubeUrl;
}
