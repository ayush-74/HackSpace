package com.backend.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.services.SheetProblemsService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.annotation.security.PermitAll;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/sheets")
@RequiredArgsConstructor
public class SheetProblemsController {

    private final SheetProblemsService
            sheetProblemsService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping(
        "/{sheetId}/problems/{problemId}"
    )
    public ResponseEntity<?> addProblemToSheet(
            @PathVariable Long sheetId,
            @PathVariable Long problemId) {

        sheetProblemsService
                .addProblemToSheet(
                        sheetId,
                        problemId);

        return ResponseEntity.status(
                HttpStatus.CREATED)
                .build();
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PermitAll
    @GetMapping(
        "/{sheetId}/problems"
    )
    public ResponseEntity<?> getProblemsBySheet(
            @PathVariable Long sheetId) {

        return ResponseEntity.ok(
                sheetProblemsService
                        .getProblemsBySheet(
                                sheetId)
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping(
        "/{sheetId}/problems/{problemId}"
    )
    public ResponseEntity<?> removeProblemFromSheet(
            @PathVariable Long sheetId,
            @PathVariable Long problemId) {

        sheetProblemsService
                .removeProblemFromSheet(
                        sheetId,
                        problemId);

        return ResponseEntity
                .noContent()
                .build();
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping(
        "/{sheetId}/problem-count"
    )
    public ResponseEntity<?> getProblemCount(
            @PathVariable Long sheetId) {

        return ResponseEntity.ok(
                sheetProblemsService
                        .getProblemCount(
                                sheetId)
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping(
        "/{sheetId}/available-problems"
    )
    public ResponseEntity<?> getAvailableProblems(
            @PathVariable Long sheetId) {

        return ResponseEntity.ok(
                sheetProblemsService
                        .getAvailableProblemsForSheet(
                                sheetId)
        );
    }
}
