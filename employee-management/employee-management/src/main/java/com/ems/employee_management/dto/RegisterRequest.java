package com.ems.employee_management.dto;

import com.ems.employee_management.model.User;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class RegisterRequest {
    private String email;
    private String password;
    private User.Role role;
    private String employeeId;
    private String firstName;
    private String lastName;
    private String department;
    private String designation;
    private BigDecimal baseSalary;
}