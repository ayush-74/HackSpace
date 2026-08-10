package com.backend.services;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.backend.dtos.CreateProblemRequest;
import com.backend.dtos.ProblemResponseDto;
import com.backend.dtos.UpdateProblemRequest;
import com.backend.entities.Problem;
import com.backend.repository.ProblemRepository;
import com.backend.repository.SheetProblemsRepository;
import com.backend.repository.UserProblemProgressRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ProblemServiceImpl
        implements ProblemService {

    private final ProblemRepository problemRepository;
    private final SheetProblemsRepository sheetProblemRepository;
    private final UserProblemProgressRepository userProblemProgressRepository;

    private final ModelMapper modelMapper;

    @Override
    public ProblemResponseDto addProblem(
            CreateProblemRequest request) {

        if(problemRepository.existsByTitle(
                request.getTitle())) {

            throw new RuntimeException(
                    "Problem already exists"
            );
        }

        Problem problem = modelMapper.map(
                request,
                Problem.class
        );

        Problem savedProblem =
                problemRepository.save(problem);

        return modelMapper.map(
                savedProblem,
                ProblemResponseDto.class
        );
    }

    @Override
    public ProblemResponseDto updateProblem(
            Long problemId,
            UpdateProblemRequest request) {

        Problem problem =
                problemRepository.findById(problemId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Problem not found"));

        problem.setTitle(request.getTitle());
        problem.setDifficulty(
                request.getDifficulty());
        problem.setProblemUrl(
                request.getProblemUrl());
        problem.setYoutubeUrl(
                request.getYoutubeUrl());

        Problem updatedProblem =
                problemRepository.save(problem);

        return modelMapper.map(
                updatedProblem,
                ProblemResponseDto.class
        );
    }

    @Override
    public void deleteProblem(Long problemId) {

        Problem problem =
                problemRepository.findById(problemId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Problem not found"));

        sheetProblemRepository.deleteByProblemId(problemId);
        
        userProblemProgressRepository.deleteByProblemId(problemId);
        
        problemRepository.delete(problem);
    }

    @Override
    public List<ProblemResponseDto>
    getAllProblems() {

        return problemRepository.findAll()
                .stream()
                .map(problem ->
                        modelMapper.map(
                                problem,
                                ProblemResponseDto.class))
                .toList();
    }

    @Override
    public List<ProblemResponseDto>
    searchProblems(String keyword) {

        return problemRepository
                .findByTitleContainingIgnoreCase(
                        keyword)
                .stream()
                .map(problem ->
                        modelMapper.map(
                                problem,
                                ProblemResponseDto.class))
                .toList();
    }
}
