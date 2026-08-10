package com.backend.dtos;

import com.backend.entities.Difficulty;
import com.backend.entities.Problem;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateProblemRequest {

    private String title;

    private Difficulty difficulty;

    private String problemUrl;

    private String youtubeUrl;
}
