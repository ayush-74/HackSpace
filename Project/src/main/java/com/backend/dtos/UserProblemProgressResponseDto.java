package com.backend.dtos;

import com.backend.entities.Difficulty;
import com.backend.entities.ProgressStatus;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UserProblemProgressResponseDto {

    private Long problemId;

    private String title;

    private Difficulty difficulty;

    private String problemUrl;

    private String youtubeUrl;

    private ProgressStatus status;
}
