package com.backend.entities;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(
    name = "sheet_problems",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {
                "sheet_id",
                "problem_id"
            }
        )
    }
)
@Getter
@Setter
public class SheetProblems extends BaseEntity{

    @ManyToOne
    @JoinColumn(name = "sheet_id")
    private Sheet sheet;

    @ManyToOne
    @JoinColumn(name = "problem_id")
    private Problem problem;
}