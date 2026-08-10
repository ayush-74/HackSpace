package com.backend.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(
    name = "user_problem_progress",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {
                "user_id",
                "problem_id"
            }
        )
    }
)
@Getter
@Setter
public class UserProblemProgress extends BaseEntity{

    @Enumerated(EnumType.STRING)
    private ProgressStatus status = ProgressStatus.UNSOLVED;

    @ManyToOne
    @JoinColumn(
        name = "user_id",
        nullable = false
    )
    private User user;

    @ManyToOne
    @JoinColumn(
        name = "problem_id",
        nullable = false
    )
    private Problem problem;
}
