package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.backend.dtos.SheetProblemProgressDto;
import com.backend.entities.Difficulty;
import com.backend.entities.ProgressStatus;
import com.backend.entities.UserProblemProgress;

@Repository
public interface UserProblemProgressRepository
        extends JpaRepository<UserProblemProgress, Long> {

    Optional<UserProblemProgress> findByUserIdAndProblemId(
            Long userId,
            Long problemId
    );

    List<UserProblemProgress> findByUserIdAndStatus(
            Long userId,
            ProgressStatus status
    );

    long countByUserIdAndStatus(
            Long userId,
            ProgressStatus status
    );

    long countByUserIdAndStatusAndProblem_Difficulty(
            Long userId,
            ProgressStatus status,
            Difficulty difficulty
    );
    
    @Query("""
            SELECT new com.backend.dtos.SheetProblemProgressDto(
                p.id,
                p.title,
                p.difficulty,
                p.problemUrl,
                p.youtubeUrl,
                upp.status
            )
            FROM SheetProblems sp
            JOIN sp.problem p
            LEFT JOIN UserProblemProgress upp
                ON upp.problem.id = p.id
                AND upp.user.id = :userId
            WHERE sp.sheet.id = :sheetId
        """)
        List<SheetProblemProgressDto> findSheetProgressByUserIdAndSheetId(
                @Param("userId") Long userId,
                @Param("sheetId") Long sheetId
        );
    
    @Modifying
    @Query("""
           DELETE FROM UserProblemProgress upp
           WHERE upp.problem.id = :problemId
           """)
    void deleteByProblemId(Long problemId);
    
}
