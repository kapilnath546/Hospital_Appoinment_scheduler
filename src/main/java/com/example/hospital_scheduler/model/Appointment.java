package com.example.hospital_scheduler.model;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "appointment_id")
    private Long id;

    @Column(name = "appointment_date")
    private LocalDateTime appointmentDate;

    private String status; // BOOKED, CANCELLED, COMPLETED

    // Link to the Patient (User)
    @ManyToOne
    @JoinColumn(name = "patient_id")
    private User patient;

    // Link to the Doctor
    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;
}