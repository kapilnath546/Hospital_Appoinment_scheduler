package com.example.hospital_scheduler.repository;
import java.util.List; // <--- Import List
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital_scheduler.model.User;

public interface UserRepository extends JpaRepository<User, Long> {
    // This allows us to find users by email later for login
    Optional<User> findByEmail(String email);
    List<User> findByRole(String role);
}