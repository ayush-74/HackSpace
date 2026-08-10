package com.backend.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dtos.UpdateProgressRequestDto;
import com.backend.services.UserProblemProgressService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/progress")
@RequiredArgsConstructor
public class UserProblemProgressController {

    private final UserProblemProgressService progressService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @PostMapping("/solve")
    public ResponseEntity<?> markProblemSolved(
            @RequestBody UpdateProgressRequestDto dto) {

        progressService.markProblemSolved(
                dto.getUserId(),
                dto.getProblemId()
        );

        return ResponseEntity.ok(
                "Problem marked as solved"
        );
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @PostMapping("/unsolve")
    public ResponseEntity<?> markProblemUnsolved(
            @RequestBody UpdateProgressRequestDto dto) {

        progressService.markProblemUnsolved(
                dto.getUserId(),
                dto.getProblemId()
        );

        return ResponseEntity.ok(
                "Problem marked as unsolved"
        );
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/user/{userId}/solved")
    public ResponseEntity<?> getSolvedProblems(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                progressService.getSolvedProblemsByUser(
                        userId
                )
        );
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/user/{userId}/solved-count")
    public ResponseEntity<?> getSolvedCount(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                progressService.getSolvedCount(
                        userId
                )
        );
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/user/{userId}/difficulty-stats")
    public ResponseEntity<?> getDifficultyStats(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                progressService.getDifficultyStats(
                        userId
                )
        );
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/user/{userId}/sheet/{sheetId}")
    public ResponseEntity<?> getSheetProgress(
            @PathVariable Long userId,
            @PathVariable Long sheetId) {

        return ResponseEntity.ok(
                progressService.findSheetProgressByUserIdAndSheetId(
                        userId,
                        sheetId));
    }
}
