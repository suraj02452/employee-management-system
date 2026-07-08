package com.ems.employee_management.service;

import com.ems.employee_management.dto.EmployeeResponse;
import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.repository.EmployeeProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

import com.ems.employee_management.model.User;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeProfileRepository profileRepository;

    public List<EmployeeResponse> getAllEmployees() {
        return profileRepository.findAll()
                .stream()
                .map(EmployeeResponse::new)
                .toList();
    }

    public EmployeeResponse getEmployeeByEmail(String email) {
        EmployeeProfile profile = profileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));
        return new EmployeeResponse(profile);
    }


    public EmployeeResponse updateEmployee(
            Long id,
            String firstName,
            String lastName,
            String department,
            String designation,
            BigDecimal baseSalary,
            String role
    ) {
        EmployeeProfile profile = profileRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Employee not found"));

        if (firstName != null) profile.setFirstName(firstName);
        if (lastName != null) profile.setLastName(lastName);
        if (department != null) profile.setDepartment(department);
        if (designation != null) profile.setDesignation(designation);
        if (baseSalary != null) profile.setBaseSalary(baseSalary);

        if (role != null) {
            if (role.equals("ROLE_ADMIN") && profile.getUser().getRole() != User.Role.ROLE_ADMIN) {
                throw new IllegalArgumentException("Cannot promote an employee to Admin through this action");
            }

            try {
                User.Role newRole = User.Role.valueOf(role);
                profile.getUser().setRole(newRole);
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Invalid role specified");
            }
        }

        EmployeeProfile updated = profileRepository.save(profile);
        return new EmployeeResponse(updated);
    }

    public void deleteEmployee(Long id) {
        if (!profileRepository.existsById(id)) {
            throw new IllegalArgumentException("Employee not found");
        }
        profileRepository.deleteById(id);
    }
}