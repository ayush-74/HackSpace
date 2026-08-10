package com.backend.dtos;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProgressRequestDto {

    private Long userId;

    private Long problemId;
}
