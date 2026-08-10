package com.backend.services;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import com.backend.dtos.ProblemResponseDto;
import com.backend.dtos.SheetProblemProgressDto;
import com.backend.entities.Problem;
import com.backend.entities.ProgressStatus;
import com.backend.entities.Sheet;
import com.backend.entities.SheetProblems;
import com.backend.repository.ProblemRepository;
import com.backend.repository.SheetProblemsRepository;
import com.backend.repository.SheetRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class SheetProblemsServiceImpl
        implements SheetProblemsService {

    private final SheetRepository sheetRepository;

    private final ProblemRepository problemRepository;

    private final SheetProblemsRepository
            sheetProblemsRepository;

    private final ModelMapper modelMapper;

    @Override
    public void addProblemToSheet(
            Long sheetId,
            Long problemId) {

        if(sheetProblemsRepository
                .existsBySheetIdAndProblemId(
                        sheetId,
                        problemId)) {

            throw new RuntimeException(
                    "Problem already exists in sheet"
            );
        }

        Sheet sheet = sheetRepository
                .findById(sheetId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Sheet not found"));

        Problem problem = problemRepository
                .findById(problemId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Problem not found"));

        SheetProblems sheetProblems =
                new SheetProblems();

        sheetProblems.setSheet(sheet);
        sheetProblems.setProblem(problem);

        sheetProblemsRepository.save(
                sheetProblems
        );
    }

    @Override
    public List<ProblemResponseDto>
    getProblemsBySheet(
            Long sheetId) {

        return sheetProblemsRepository
                .findBySheetId(sheetId)
                .stream()
                .map(SheetProblems::getProblem)
                .map(problem ->
                        modelMapper.map(
                                problem,
                                ProblemResponseDto.class))
                .toList();
    }

    @Override
    public void removeProblemFromSheet(
            Long sheetId,
            Long problemId) {

        SheetProblems sheetProblems =
                sheetProblemsRepository
                .findBySheetIdAndProblemId(
                        sheetId,
                        problemId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Mapping not found"));

        sheetProblemsRepository.delete(
                sheetProblems
        );
    }

    @Override
    public long getProblemCount(
            Long sheetId) {

        return sheetProblemsRepository
                .countBySheetId(sheetId);
    }

    @Override
    public List<ProblemResponseDto>
    getAvailableProblemsForSheet(
            Long sheetId) {

        return problemRepository
                .findProblemsNotInSheet(
                        sheetId)
                .stream()
                .map(problem ->
                        modelMapper.map(
                                problem,
                                ProblemResponseDto.class))
                .toList();
    }
    
//    @Override
//    public List<SheetProblemProgressDto> getSheetProgress(
//            Long userId,
//            Long sheetId) {
//
//    	List<SheetProblemProgressDto> result =
//    	        sheetProblemsRepository.getSheetProgress(userId, sheetId);
//
//    	result.forEach(dto -> {
//    	    if(dto.getStatus() == null) {
//    	        dto.setStatus(ProgressStatus.UNSOLVED);
//    	    }
//    	});
//
//    	return result;
//    }
}
