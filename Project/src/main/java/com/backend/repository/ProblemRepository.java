package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.backend.entities.Problem;
import com.backend.entities.Sheet;

@Repository
public interface ProblemRepository
        extends JpaRepository<Problem, Long> {

    Optional<Problem> findByTitle(String title);

    boolean existsByTitle(String title);

    List<Problem> findByTitleContainingIgnoreCase(
            String keyword
    );

    @Query("""
    	    SELECT p
    	    FROM Problem p
    	    WHERE p.id NOT IN (
    	        SELECT sp.problem.id
    	        FROM SheetProblems sp
    	        WHERE sp.sheet.id = :sheetId
    	    )
    	""")
    	List<Problem> findProblemsNotInSheet(
    	        @Param("sheetId") Long sheetId
    	);
}
