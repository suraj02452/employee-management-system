package com.ems.employee_management.dto;

import com.ems.employee_management.model.AttendanceLog;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class AttendanceLogResponse {
    private final Long id;
    private final String employeeId;
    private final String employeeName;
    private final LocalDateTime punchInTime;
    private final LocalDateTime punchOutTime;
    private final String status;

    public AttendanceLogResponse(AttendanceLog log) {
        this.id = log.getId();
        this.employeeId = log.getEmployeeProfile().getEmployeeId();
        this.employeeName = log.getEmployeeProfile().getFirstName() + " " + log.getEmployeeProfile().getLastName();
        this.punchInTime = log.getPunchInTime();
        this.punchOutTime = log.getPunchOutTime();
        this.status = log.getStatus().toString();
    }
}