package com.ems.employee_management.dto;

import com.ems.employee_management.model.EmployeeProfile;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
public class EmployeeResponse {
    private final Long id;
    private final String employeeId;
    private final String firstName;
    private final String lastName;
    private final String email;
    private final String role;
    private final String department;
    private final String designation;
    private final BigDecimal baseSalary;

    public EmployeeResponse(EmployeeProfile profile) {
        this.id = profile.getId();
        this.employeeId = profile.getEmployeeId();
        this.firstName = profile.getFirstName();
        this.lastName = profile.getLastName();
        this.email = profile.getUser().getEmail();
        this.role = profile.getUser().getRole().toString();
        this.department = profile.getDepartment();
        this.designation = profile.getDesignation();
        this.baseSalary = profile.getBaseSalary();
    }
}