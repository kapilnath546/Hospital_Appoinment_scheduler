package com.example.hospital_scheduler.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital_scheduler.model.Appointment;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    // We will use this later to find appointments for a specific user
    List<Appointment> findByPatientId(Long patientId);
    // NEW: Find appointments for a specific Doctor
    List<Appointment> findByDoctorId(Long doctorId);
    boolean existsByDoctorIdAndAppointmentDate(Long doctorId, LocalDateTime appointmentDate);
}