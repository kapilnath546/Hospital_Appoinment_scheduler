package com.example.hospital_scheduler.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital_scheduler.model.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    // We can add custom search methods here later
}