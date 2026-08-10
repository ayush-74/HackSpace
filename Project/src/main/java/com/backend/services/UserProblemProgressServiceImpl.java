package com.backend.services;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.backend.custom_exceptions.ResourceNotFoundException;
import com.backend.dtos.DifficultyStatsResponseDto;
import com.backend.dtos.SheetProblemProgressDto;
import com.backend.dtos.SolvedCountResponseDto;
import com.backend.dtos.UserProblemProgressResponseDto;
import com.backend.entities.Difficulty;
import com.backend.entities.Problem;
import com.backend.entities.ProgressStatus;
import com.backend.entities.SheetProblems;
import com.backend.entities.User;
import com.backend.entities.UserProblemProgress;
import com.backend.repository.ProblemRepository;
import com.backend.repository.SheetProblemsRepository;
import com.backend.repository.UserProblemProgressRepository;
import com.backend.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class UserProblemProgressServiceImpl
        implements UserProblemProgressService {

    private final UserRepository userRepository;

    private final ProblemRepository problemRepository;

    private final UserProblemProgressRepository progressRepository;

    private final SheetProblemsRepository sheetProblemsRepository;
    
    private final ModelMapper modelMapper;

    @Override
    public void markProblemSolved(
            Long userId,
            Long problemId) {

        UserProblemProgress progress =
                progressRepository
                        .findByUserIdAndProblemId(
                                userId,
                                problemId)
                        .orElseGet(() -> {

                            User user =
                                    userRepository
                                            .findById(userId)
                                            .orElseThrow(() ->
                                                    new ResourceNotFoundException(
                                                            "User not found"));

                            Problem problem =
                                    problemRepository
                                            .findById(problemId)
                                            .orElseThrow(() ->
                                                    new ResourceNotFoundException(
                                                            "Problem not found"));

                            UserProblemProgress newProgress =
                                    new UserProblemProgress();

                            newProgress.setUser(user);
                            newProgress.setProblem(problem);

                            return newProgress;
                        });

        progress.setStatus(
                ProgressStatus.SOLVED);

        progressRepository.save(progress);
    }

    @Override
    public void markProblemUnsolved(
            Long userId,
            Long problemId) {

        UserProblemProgress progress =
                progressRepository
                        .findByUserIdAndProblemId(
                                userId,
                                problemId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Progress not found"));

        progressRepository.delete(progress);
    }

    @Override
    public List<UserProblemProgressResponseDto> getSolvedProblemsByUser(Long userId) {

        return progressRepository
                .findByUserIdAndStatus(
                        userId,
                        ProgressStatus.SOLVED)
                .stream()
                .map(progress -> {

                    UserProblemProgressResponseDto dto =
                            new UserProblemProgressResponseDto();

                    dto.setProblemId(
                            progress.getProblem().getId());

                    dto.setTitle(
                            progress.getProblem().getTitle());

                    dto.setDifficulty(
                            progress.getProblem().getDifficulty());

                    dto.setProblemUrl(
                            progress.getProblem().getProblemUrl());

                    dto.setYoutubeUrl(
                            progress.getProblem().getYoutubeUrl());

                    dto.setStatus(
                            progress.getStatus());

                    return dto;
                })
                .toList();
    }

    @Override
    public SolvedCountResponseDto
    getSolvedCount(
            Long userId) {

        long count =
                progressRepository
                        .countByUserIdAndStatus(
                                userId,
                                ProgressStatus.SOLVED);

        return new SolvedCountResponseDto(
                count);
    }

    @Override
    public DifficultyStatsResponseDto
    getDifficultyStats(
            Long userId) {

        long easySolved =
                progressRepository
                        .countByUserIdAndStatusAndProblem_Difficulty(
                                userId,
                                ProgressStatus.SOLVED,
                                Difficulty.EASY);

        long mediumSolved =
                progressRepository
                        .countByUserIdAndStatusAndProblem_Difficulty(
                                userId,
                                ProgressStatus.SOLVED,
                                Difficulty.MEDIUM);

        long hardSolved =
                progressRepository
                        .countByUserIdAndStatusAndProblem_Difficulty(
                                userId,
                                ProgressStatus.SOLVED,
                                Difficulty.HARD);

        return new DifficultyStatsResponseDto(
                easySolved,
                mediumSolved,
                hardSolved,
                easySolved + mediumSolved + hardSolved);
    }
    
//    @Override
//    public List<SheetProblemProgressDto> getSheetProgress(
//            Long userId,
//            Long sheetId) {
//
//        List<SheetProblems> sheetProblems =
//                sheetProblemsRepository
//                        .findBySheetId(sheetId);
//
//        return sheetProblems.stream()
//                .map(sheetProblem -> {
//
//                    Problem problem =
//                            sheetProblem.getProblem();
//
//                    SheetProblemProgressDto dto =
//                            new SheetProblemProgressDto();
//
//                    dto.setProblemId(
//                            problem.getId());
//
//                    dto.setTitle(
//                            problem.getTitle());
//
//                    dto.setDifficulty(
//                            problem.getDifficulty());
//
//                    dto.setProblemUrl(
//                            problem.getProblemUrl());
//
//                    dto.setYoutubeUrl(
//                            problem.getYoutubeUrl());
//
//                    ProgressStatus status =
//                            progressRepository
//                                    .findByUserIdAndProblemId(
//                                            userId,
//                                            problem.getId())
//                                    .map(
//                                            UserProblemProgress::getStatus)
//                                    .orElse(
//                                            ProgressStatus.UNSOLVED);
//
//                    dto.setStatus(status);
//
//                    return dto;
//                })
//                .toList();
//    }
    
//    @Override
//    public List<SheetProblemProgressDto> getSheetProgress(
//            Long userId,
//            Long sheetId) {
//
//        return sheetProblemsRepository
//                .getSheetProgress(
//                        userId,
//                        sheetId);
//    }
    
    @Override
    public List<SheetProblemProgressDto> findSheetProgressByUserIdAndSheetId(
            Long userId,
            Long sheetId) {

    	List<SheetProblemProgressDto> result =
    	        progressRepository.findSheetProgressByUserIdAndSheetId(userId, sheetId);

    	result.forEach(dto -> {
    	    if(dto.getStatus() == null) {
    	        dto.setStatus(ProgressStatus.UNSOLVED);
    	    }
    	});

    	return result;
    }
}
