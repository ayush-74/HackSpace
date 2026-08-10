package com.backend.services;

import java.util.List;

import com.backend.dtos.ProblemResponseDto;
import com.backend.dtos.SheetProblemProgressDto;

public interface SheetProblemsService {

    void addProblemToSheet(
            Long sheetId,
            Long problemId
    );

    List<ProblemResponseDto>
    getProblemsBySheet(
            Long sheetId
    );

    void removeProblemFromSheet(
            Long sheetId,
            Long problemId
    );

    long getProblemCount(
            Long sheetId
    );

    List<ProblemResponseDto>
    getAvailableProblemsForSheet(
            Long sheetId
    );
    
//    List<SheetProblemProgressDto> getSheetProgress(
//            Long userId,
//            Long sheetId);
}
