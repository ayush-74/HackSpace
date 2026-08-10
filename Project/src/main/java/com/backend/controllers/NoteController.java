package com.backend.controllers;

import java.io.IOException;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.backend.dtos.NoteRequestDto;
import com.backend.dtos.NoteResponseDto;
import com.backend.dtos.NoteUpdateRequestDto;
import com.backend.services.NoteService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/notes")
@RequiredArgsConstructor
@Validated
public class NoteController {

    private final NoteService noteService;

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<NoteResponseDto> uploadNote(
            @Valid @ModelAttribute NoteRequestDto dto
    ) throws IOException {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(noteService.uploadNote(dto));
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}")
    public ResponseEntity<?> updateNote(
            @PathVariable Long id,
            @RequestBody @Valid NoteUpdateRequestDto dto
    ) {

        return ResponseEntity.ok(
                noteService.updateNote(id, dto));
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteNote(
            @PathVariable Long id
    ) throws IOException {

        noteService.deleteNote(id);

        return ResponseEntity.ok(
                "Note Deleted Successfully");
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping
    public ResponseEntity<?> getAllNotes() {

        return ResponseEntity.ok(
                noteService.getAllNotes());
    }

    @SecurityRequirement(name = "Bearer Authentication")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    @GetMapping("/{id}")
    public ResponseEntity<?> getNoteById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                noteService.getNoteById(id));
    }
    
    @SecurityRequirement(name = "Bearer Authentication")
    @GetMapping("/download/{id}")
    @PreAuthorize("hasAnyRole('USER','ADMIN')")
    public ResponseEntity<String> downloadNote(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                noteService.downloadNote(id));
    }
}