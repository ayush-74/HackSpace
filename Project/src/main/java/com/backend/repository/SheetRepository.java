package com.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entities.Sheet;

@Repository
public interface SheetRepository
        extends JpaRepository<Sheet, Long> {

    Optional<Sheet> findByTitle(String title);

    boolean existsByTitle(String title);
}
