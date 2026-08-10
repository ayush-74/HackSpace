package com.backend.services;

import java.io.IOException;
import java.util.List;
import java.util.Map;

import org.modelmapper.ModelMapper;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.backend.custom_exceptions.ResourceNotFoundException;
import com.backend.dtos.NoteRequestDto;
import com.backend.dtos.NoteResponseDto;
import com.backend.dtos.NoteUpdateRequestDto;
import com.backend.entities.Note;
import com.backend.entities.User;
import com.backend.repository.NoteRepository;
import com.backend.repository.UserRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class NoteServiceImpl implements NoteService {

    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
    private final ModelMapper modelMapper;
    private final CloudinaryService cloudinaryService;

    @Override
    public NoteResponseDto uploadNote(NoteRequestDto dto) throws IOException {

        MultipartFile file = dto.getFile();

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File must not be empty");
        }


        Map<?, ?> uploadResult = cloudinaryService.uploadFile(
                file,
                dto.getTitle()
        );


        String fileUrl = (String) uploadResult.get("secure_url");

        if (fileUrl == null) {
            throw new IOException("Failed to retrieve file URL from Cloudinary");
        }


        Note note = new Note();

        note.setTitle(dto.getTitle());
        note.setDescription(dto.getDescription());

        note.setFileName(dto.getTitle());
        note.setFileUrl(fileUrl);


        Note savedNote = noteRepository.save(note);


        return modelMapper.map(savedNote, NoteResponseDto.class);
    }

    @Override
    public NoteResponseDto updateNote(
            Long id,
            NoteUpdateRequestDto dto
    ) {

        Note note = noteRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note Not Found"));

        note.setTitle(dto.getTitle());
        note.setDescription(dto.getDescription());

        return modelMapper.map(
                note,
                NoteResponseDto.class);
    }

    @Override
    public void deleteNote(Long id) throws IOException {

        Note note = noteRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note Not Found"));

        cloudinaryService.deleteFile(note.getFileUrl());

        noteRepository.delete(note);
    }

    @Override
    public List<NoteResponseDto> getAllNotes() {

        return noteRepository.findAll()
                .stream()
                .map(note ->
                        modelMapper.map(
                                note,
                                NoteResponseDto.class))
                .toList();
    }

    @Override
    public NoteResponseDto getNoteById(Long id) {

        Note note = noteRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Note Not Found"));

        return modelMapper.map(
                note,
                NoteResponseDto.class);
    }
    
    @Override
    public String downloadNote(Long noteId) {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "User Not Found"));

        if (!Boolean.TRUE.equals(user.getIsPremium())) {

            throw new RuntimeException(
                    "Purchase Premium to access Notes.");
        }

        Note note = noteRepository.findById(noteId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Note Not Found"));

        return note.getFileUrl();
    }
}
