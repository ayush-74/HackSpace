package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.backend.entities.Note;

public interface NoteRepository extends JpaRepository<Note, Long> {

}