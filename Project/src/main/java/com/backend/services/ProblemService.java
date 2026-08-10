package com.backend.services;

import java.util.List;

import com.backend.dtos.CreateProblemRequest;
import com.backend.dtos.ProblemResponseDto;
import com.backend.dtos.UpdateProblemRequest;

public interface ProblemService {

    ProblemResponseDto addProblem(
            CreateProblemRequest request
    );

    ProblemResponseDto updateProblem(
            Long problemId,
            UpdateProblemRequest request
    );

    void deleteProblem(Long problemId);

    List<ProblemResponseDto> getAllProblems();

    List<ProblemResponseDto> searchProblems(
            String keyword
    );
}
