package com.backend.controllers;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dtos.CreateProblemRequest;
import com.backend.dtos.ProblemResponseDto;
import com.backend.dtos.UpdateProblemRequest;
import com.backend.services.ProblemService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.annotation.security.PermitAll;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<ProblemResponseDto>
    addProblem(
            @RequestBody
            CreateProblemRequest request) {

        return ResponseEntity.status(
                HttpStatus.CREATED)
                .body(
                    problemService.addProblem(
                            request
                    )
                );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{problemId}")
    public ResponseEntity<ProblemResponseDto>
    updateProblem(
            @PathVariable Long problemId,
            @RequestBody
            UpdateProblemRequest request) {

        return ResponseEntity.ok(
                problemService.updateProblem(
                        problemId,
                        request
                )
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{problemId}")
    public ResponseEntity<Void>
    deleteProblem(
            @PathVariable Long problemId) {

        problemService.deleteProblem(
                problemId
        );

        return ResponseEntity.noContent()
                .build();
    }

//    @SecurityRequirement(name = "Bearer Authentication")
    @PermitAll
    @GetMapping
    public ResponseEntity<
            List<ProblemResponseDto>>
    getAllProblems() {

        return ResponseEntity.ok(
                problemService.getAllProblems()
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/search")
    public ResponseEntity<
            List<ProblemResponseDto>>
    searchProblems(
            @RequestParam String keyword) {

        return ResponseEntity.ok(
                problemService.searchProblems(
                        keyword
                )
        );
    }
}
