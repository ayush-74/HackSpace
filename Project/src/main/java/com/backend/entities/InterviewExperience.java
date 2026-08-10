package com.backend.entities;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "interview_experiences")
@Getter
@Setter
public class InterviewExperience extends BaseEntity {

    private String companyName;

    private String role;

    private Integer yearsOfExperience;

    @Column(length = 5000)
    private String experience;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}
