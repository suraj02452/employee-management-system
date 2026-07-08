package com.ems.employee_management.service;

import com.ems.employee_management.dto.LeaveRequestResponse;
import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.model.LeaveRequest;
import com.ems.employee_management.repository.EmployeeProfileRepository;
import com.ems.employee_management.repository.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

import java.time.LocalDateTime;

@Service
public class LeaveService {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private EmployeeProfileRepository employeeProfileRepository;

    public LeaveRequestResponse submitRequest(String email, LocalDate startDate, LocalDate endDate, String reason) {

        if (endDate.isBefore(startDate)) {
            throw new IllegalArgumentException("End date cannot be before start date");
        }

        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        LeaveRequest request = new LeaveRequest();
        request.setEmployeeProfile(profile);
        request.setStartDate(startDate);
        request.setEndDate(endDate);
        request.setReason(reason);
        request.setStatus(LeaveRequest.Status.PENDING);
        request.setRequestedAt(LocalDateTime.now());

        return new LeaveRequestResponse(leaveRequestRepository.save(request));
    }

    public LeaveRequestResponse cancelRequest(String email, Long requestId) {

        LeaveRequest request = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Leave request not found"));

        if (!request.getEmployeeProfile().getUser().getEmail().equals(email)) {
            throw new IllegalArgumentException("You cannot cancel someone else's leave request");
        }

        if (request.getStatus() != LeaveRequest.Status.PENDING) {
            throw new IllegalStateException("Only pending requests can be cancelled");
        }

        leaveRequestRepository.delete(request);

        return new LeaveRequestResponse(request);
    }

    public LeaveRequestResponse decideRequest(Long requestId, boolean approve) {

        LeaveRequest request = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Leave request not found"));

        if (request.getStatus() != LeaveRequest.Status.PENDING) {
            throw new IllegalStateException("This request has already been decided");
        }

        request.setStatus(approve ? LeaveRequest.Status.APPROVED : LeaveRequest.Status.REJECTED);

        return new LeaveRequestResponse(leaveRequestRepository.save(request));
    }

    public List<LeaveRequestResponse> getMyRequests(String email) {
        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        return leaveRequestRepository.findByEmployeeProfile_Id(profile.getId())
                .stream()
                .map(LeaveRequestResponse::new)
                .toList();
    }

    public List<LeaveRequestResponse> getAllRequests() {
        return leaveRequestRepository.findAllByOrderByIdDesc()
                .stream()
                .map(LeaveRequestResponse::new)
                .toList();
    }

    public List<LeaveRequestResponse> getPendingRequests() {
        return leaveRequestRepository.findByStatus(LeaveRequest.Status.PENDING)
                .stream()
                .map(LeaveRequestResponse::new)
                .toList();
    }
}