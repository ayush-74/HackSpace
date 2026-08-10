package com.backend.services;

import java.io.IOException;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.backend.dtos.NoteRequestDto;
import com.backend.dtos.NoteResponseDto;
import com.backend.dtos.NoteUpdateRequestDto;

public interface NoteService {

    NoteResponseDto uploadNote(
            NoteRequestDto dto
    ) throws IOException;

    NoteResponseDto updateNote(
            Long id,
            NoteUpdateRequestDto dto
    );

    void deleteNote(Long id) throws IOException;

    List<NoteResponseDto> getAllNotes();

    NoteResponseDto getNoteById(Long id);
    
    String downloadNote(Long noteId);
}