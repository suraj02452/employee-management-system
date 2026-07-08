package com.ems.employee_management.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
public class LeaveRequestSubmission {
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
}