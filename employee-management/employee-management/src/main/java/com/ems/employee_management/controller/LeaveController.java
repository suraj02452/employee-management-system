package com.ems.employee_management.controller;

import com.ems.employee_management.dto.LeaveRequestResponse;
import com.ems.employee_management.dto.LeaveRequestSubmission;
import com.ems.employee_management.service.LeaveService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leave")
public class LeaveController {

    @Autowired
    private LeaveService leaveService;

    @PostMapping("/submit")
    public ResponseEntity<?> submit(Authentication authentication, @RequestBody LeaveRequestSubmission submission) {
        try {
            LeaveRequestResponse response = leaveService.submitRequest(
                    authentication.getName(),
                    submission.getStartDate(),
                    submission.getEndDate(),
                    submission.getReason()
            );
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/cancel/{id}")
    public ResponseEntity<?> cancel(Authentication authentication, @PathVariable Long id) {
        try {
            leaveService.cancelRequest(authentication.getName(), id);
            return ResponseEntity.ok(Map.of("message", "Leave request cancelled"));
        } catch (IllegalArgumentException | IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my-requests")
    public List<LeaveRequestResponse> getMyRequests(Authentication authentication) {
        return leaveService.getMyRequests(authentication.getName());
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<LeaveRequestResponse> getAllRequests() {
        return leaveService.getAllRequests();
    }

    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public List<LeaveRequestResponse> getPendingRequests() {
        return leaveService.getPendingRequests();
    }

    @PutMapping("/approve/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        try {
            LeaveRequestResponse response = leaveService.decideRequest(id, true);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException | IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/reject/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        try {
            LeaveRequestResponse response = leaveService.decideRequest(id, false);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException | IllegalStateException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}