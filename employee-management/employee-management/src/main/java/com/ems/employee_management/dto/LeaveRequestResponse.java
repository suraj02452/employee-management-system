package com.ems.employee_management.dto;

import com.ems.employee_management.model.LeaveRequest;
import lombok.Getter;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
public class LeaveRequestResponse {
    private final Long id;
    private final String employeeId;
    private final String employeeName;
    private final LocalDate startDate;
    private final LocalDate endDate;
    private final String reason;
    private final String status;
    private final LocalDateTime requestedAt;

    public LeaveRequestResponse(LeaveRequest leaveRequest) {
        this.id = leaveRequest.getId();
        this.employeeId = leaveRequest.getEmployeeProfile().getEmployeeId();
        this.employeeName = leaveRequest.getEmployeeProfile().getFirstName() + " " + leaveRequest.getEmployeeProfile().getLastName();
        this.startDate = leaveRequest.getStartDate();
        this.endDate = leaveRequest.getEndDate();
        this.reason = leaveRequest.getReason();
        this.status = leaveRequest.getStatus().toString();
        this.requestedAt = leaveRequest.getRequestedAt();
    }
}