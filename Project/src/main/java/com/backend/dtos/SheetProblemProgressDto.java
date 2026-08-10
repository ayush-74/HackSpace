package com.backend.dtos;

import com.backend.entities.Difficulty;
import com.backend.entities.ProgressStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SheetProblemProgressDto {

    private Long problemId;
    private String title;
    private Difficulty difficulty;
    private String problemUrl;
    private String youtubeUrl;
    private ProgressStatus status;
}
