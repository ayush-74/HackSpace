package com.backend.controllers;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dtos.CreateSheetRequest;
import com.backend.dtos.UpdateSheetRequest;
import com.backend.services.SheetService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.annotation.security.PermitAll;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/sheets")
@RequiredArgsConstructor
public class SheetController {

    private final SheetService sheetService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping
    public ResponseEntity<?> createSheet(
            @RequestBody
            CreateSheetRequest request) {

        return ResponseEntity.status(
                HttpStatus.CREATED)
                .body(
                    sheetService.createSheet(
                            request
                    )
                );
    }

//    @SecurityRequirement(name = "Bearer Authentication")
    @PermitAll
    @GetMapping
    public ResponseEntity<?> getAllSheets() {

        return ResponseEntity.ok(
                sheetService.getAllSheets()
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/{sheetId}")
    public ResponseEntity<?> getSheetById(
            @PathVariable Long sheetId) {

        return ResponseEntity.ok(
                sheetService.getSheetById(
                        sheetId
                )
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{sheetId}")
    public ResponseEntity<?> updateSheet(
            @PathVariable Long sheetId,
            @RequestBody
            UpdateSheetRequest request) {

        return ResponseEntity.ok(
                sheetService.updateSheet(
                        sheetId,
                        request
                )
        );
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{sheetId}")
    public ResponseEntity<?> deleteSheet(
            @PathVariable Long sheetId) {

        sheetService.deleteSheet(
                sheetId
        );

        return ResponseEntity.noContent()
                .build();
    }
}
