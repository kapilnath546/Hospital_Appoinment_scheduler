package com.example.hospital_scheduler.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "doctor_id") // <--- THIS WAS MISSING
    private Long id;

    private String specialization;
    
    // It is better practice to use camelCase in Java, 
    // but since your DB has underscores, we map it explicitly to be safe.
    @Column(name = "consultation_fee")
    private Double consultation_fee;
    
    @Column(name = "experience_years")
    private Integer experience_years;

    // Link to the User table
    @OneToOne
    @JoinColumn(name = "user_id", referencedColumnName = "user_id")
    private User user;
}