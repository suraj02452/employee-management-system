package com.ems.employee_management.controller;

import com.ems.employee_management.dto.AuthResponse;
import com.ems.employee_management.dto.LoginRequest;
import com.ems.employee_management.dto.RegisterRequest;
import com.ems.employee_management.model.User;
import com.ems.employee_management.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.security.JwtUtil;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        try {
            EmployeeProfile profile = authService.registerEmployee(
                    request.getEmail(),
                    request.getPassword(),
                    request.getRole(),
                    request.getEmployeeId(),
                    request.getFirstName(),
                    request.getLastName(),
                    request.getDepartment(),
                    request.getDesignation(),
                    request.getBaseSalary()
            );

            AuthResponse response = new AuthResponse(
                    null,
                    profile.getUser().getEmail(),
                    profile.getUser().getRole().toString(),
                    "Registration successful"
            );

            return ResponseEntity.ok(response);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        Optional<User> userOpt = authService.login(request.getEmail(), request.getPassword());

        if (userOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid email or password"));
        }

        User user = userOpt.get();

        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().toString());

        AuthResponse response = new AuthResponse(
                token,
                user.getEmail(),
                user.getRole().toString(),
                "Login successful"
        );

        return ResponseEntity.ok(response);
    }
}