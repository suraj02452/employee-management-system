package com.ems.employee_management.service;

import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.model.User;
import com.ems.employee_management.repository.EmployeeProfileRepository;
import com.ems.employee_management.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmployeeProfileRepository profileRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public EmployeeProfile registerEmployee(
            String email,
            String rawPassword,
            User.Role role,
            String employeeId,
            String firstName,
            String lastName,
            String department,
            String designation,
            BigDecimal baseSalary
    ) {

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException("Email already registered");
        }

        if (profileRepository.existsByEmployeeId(employeeId)) {
            throw new IllegalArgumentException("Employee ID already exists");
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setRole(role);
        userRepository.save(user);


        EmployeeProfile profile = new EmployeeProfile();
        profile.setUser(user);
        profile.setEmployeeId(employeeId);
        profile.setFirstName(firstName);
        profile.setLastName(lastName);
        profile.setDepartment(department);
        profile.setDesignation(designation);
        profile.setBaseSalary(baseSalary);

        return profileRepository.save(profile);
    }

    public Optional<User> login(String email, String rawPassword) {

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isEmpty()) {
            return Optional.empty();
        }

        User user = userOpt.get();

        if (!passwordEncoder.matches(rawPassword, user.getPassword())) {
            return Optional.empty();
        }

        return Optional.of(user);
    }
}