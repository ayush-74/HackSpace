package com.backend.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class NoteResponseDto {

    private Long id;

    private String title;

    private String description;

    private String fileName;

    private String fileUrl;

    private LocalDate createdOn;

    private LocalDateTime lastUpdated;
}