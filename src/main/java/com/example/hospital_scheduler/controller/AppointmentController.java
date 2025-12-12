package com.example.hospital_scheduler.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable; // <--- Import List!
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.hospital_scheduler.model.Appointment;
import com.example.hospital_scheduler.model.Doctor;
import com.example.hospital_scheduler.model.User;
import com.example.hospital_scheduler.repository.AppointmentRepository;
import com.example.hospital_scheduler.repository.DoctorRepository;
import com.example.hospital_scheduler.repository.UserRepository;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:5173")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DoctorRepository doctorRepository;

    // Simple DTO class to receive the booking request
    public static class BookingRequest {
        public Long patientId;
        public Long doctorId;
        public String dateTime; // Format: "2025-12-25T10:00:00"
    }

    // 1. API TO BOOK AN APPOINTMENT
    @PostMapping("/book")
    public ResponseEntity<?> bookAppointment(@RequestBody BookingRequest request) {
        // 1. Check for Double Booking (NEW LOGIC)
        LocalDateTime bookingTime = LocalDateTime.parse(request.dateTime);
        boolean slotTaken = appointmentRepository.existsByDoctorIdAndAppointmentDate(request.doctorId, bookingTime);

        if (slotTaken) {
            return ResponseEntity.badRequest().body("Error: This time slot is already booked!");
        }

        // 2. Find Patient & Doctor
        User patient = userRepository.findById(request.patientId)
                .orElseThrow(() -> new RuntimeException("Patient not found"));
        Doctor doctor = doctorRepository.findById(request.doctorId)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));

        // 3. Save Appointment
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(bookingTime);
        appointment.setStatus("BOOKED");

        appointmentRepository.save(appointment);

        return ResponseEntity.ok("Appointment Booked Successfully!");
    }

    // 2. API TO GET APPOINTMENTS FOR A PATIENT (New!)
    @GetMapping("/my-appointments/{patientId}")
    public ResponseEntity<List<Appointment>> getMyAppointments(@PathVariable Long patientId) {
        List<Appointment> appointments = appointmentRepository.findByPatientId(patientId);
        return ResponseEntity.ok(appointments);
    }
    // NEW: Get Appointments for a specific Doctor
    @GetMapping("/doctor-appointments/{doctorId}")
    public ResponseEntity<List<Appointment>> getDoctorAppointments(@PathVariable Long doctorId) {
        List<Appointment> appointments = appointmentRepository.findByDoctorId(doctorId);
        return ResponseEntity.ok(appointments);
    }
    // NEW: Admin API to see ALL appointments
    @GetMapping("/all")
    public ResponseEntity<List<Appointment>> getAllAppointments() {
        return ResponseEntity.ok(appointmentRepository.findAll());
    }

    // NEW: Cancel (Delete) an appointment
    @DeleteMapping("/cancel/{id}")
    public ResponseEntity<?> cancelAppointment(@PathVariable Long id) {
        appointmentRepository.deleteById(id);
        return ResponseEntity.ok("Appointment Cancelled");
    }
}