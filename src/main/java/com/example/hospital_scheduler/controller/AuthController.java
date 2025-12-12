package com.example.hospital_scheduler.controller;
import java.util.List; // <--- Import List
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping; // Import this!
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.hospital_scheduler.model.User;
import com.example.hospital_scheduler.repository.UserRepository;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/hello")
    public String hello() {
        return "Backend is running successfully!";
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginRequest) {
        System.out.println("Login request received for: " + loginRequest.getEmail()); // DEBUG LOG

        // 1. Find user by email
        Optional<User> userOptional = userRepository.findByEmail(loginRequest.getEmail());

        if (userOptional.isPresent()) {
            User user = userOptional.get();
            System.out.println("User found: " + user.getName()); // DEBUG LOG
            
            if (user.getPassword().equals(loginRequest.getPassword())) {
                System.out.println("Password match! Login success."); // DEBUG LOG
                return ResponseEntity.ok(user);
            } else {
                System.out.println("Password mismatch."); // DEBUG LOG
            }
        } else {
            System.out.println("User not found in database."); // DEBUG LOG
        }

        return ResponseEntity.status(401).body("Invalid Email or Password");
    }
    
    // NEW: Admin API to get all patients
    @GetMapping("/patients")
    public List<User> getAllPatients() {
        return userRepository.findByRole("PATIENT");
    }
}