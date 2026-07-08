package com.ems.employee_management.controller;

import com.ems.employee_management.dto.AttendanceLogResponse;
import com.ems.employee_management.model.AttendanceLog;
import com.ems.employee_management.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceService attendanceService;

    @PostMapping("/punch-in")
    public ResponseEntity<?> punchIn(Authentication authentication) {
        try {
            AttendanceLogResponse log = attendanceService.punchIn(authentication.getName());
            return ResponseEntity.ok(log);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/punch-out")
    public ResponseEntity<?> punchOut(Authentication authentication) {
        try {
            AttendanceLogResponse log = attendanceService.punchOut(authentication.getName());
            return ResponseEntity.ok(log);
        } catch (IllegalStateException | IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my-logs")
    public List<AttendanceLogResponse> getMyLogs(Authentication authentication) {
        return attendanceService.getMyLogs(authentication.getName());
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<AttendanceLogResponse> getAllLogs() {
        return attendanceService.getAllLogs();
    }
}