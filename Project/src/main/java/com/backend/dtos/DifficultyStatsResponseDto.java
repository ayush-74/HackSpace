package com.backend.dtos;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DifficultyStatsResponseDto {

    private long easySolved;

    private long mediumSolved;

    private long hardSolved;

    private long totalSolved;
}
