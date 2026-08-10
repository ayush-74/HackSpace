package com.backend.services;

import java.util.List;

import com.backend.dtos.DifficultyStatsResponseDto;
import com.backend.dtos.SheetProblemProgressDto;
import com.backend.dtos.SolvedCountResponseDto;
import com.backend.dtos.UserProblemProgressResponseDto;

public interface UserProblemProgressService {

    void markProblemSolved(
            Long userId,
            Long problemId
    );

    void markProblemUnsolved(
            Long userId,
            Long problemId
    );

    List<UserProblemProgressResponseDto>
    getSolvedProblemsByUser(
            Long userId
    );

    SolvedCountResponseDto
    getSolvedCount(
            Long userId
    );

    DifficultyStatsResponseDto
    getDifficultyStats(
            Long userId
    );
    
    List<SheetProblemProgressDto> findSheetProgressByUserIdAndSheetId(
            Long userId,
            Long sheetId
    );
}
