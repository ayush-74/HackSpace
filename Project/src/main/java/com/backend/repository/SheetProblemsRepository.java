package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.backend.dtos.SheetProblemProgressDto;
import com.backend.entities.Problem;
import com.backend.entities.SheetProblems;

@Repository
public interface SheetProblemsRepository
        extends JpaRepository<SheetProblems, Long> {

    List<SheetProblems> findBySheetId(
            Long sheetId
    );

    Optional<SheetProblems>
    findBySheetIdAndProblemId(
            Long sheetId,
            Long problemId
    );

    boolean existsBySheetIdAndProblemId(
            Long sheetId,
            Long problemId
    );

    long countBySheetId(
            Long sheetId
    );
    
    @Modifying
    @Query("DELETE FROM SheetProblems sp WHERE sp.problem.id = :problemId")
    void deleteByProblemId(Long problemId);
    
    @Modifying
    @Query("DELETE FROM SheetProblems sp WHERE sp.sheet.id = :sheetId")
    void deleteBySheetId(Long sheetId);
    
  
//    @Query("""
//            SELECT new com.backend.dtos.SheetProblemProgressDto(
//                p.id,
//                p.title,
//                p.difficulty,
//                p.problemUrl,
//                p.youtubeUrl,
//                upp.status
//            )
//            FROM SheetProblems sp
//            JOIN sp.problem p
//            LEFT JOIN UserProblemProgress upp
//                ON upp.problem.id = p.id
//                AND upp.user.id = :userId
//            WHERE sp.sheet.id = :sheetId
//        """)
//        List<SheetProblemProgressDto> getSheetProgress(
//                @Param("userId") Long userId,
//                @Param("sheetId") Long sheetId
//        );
}
