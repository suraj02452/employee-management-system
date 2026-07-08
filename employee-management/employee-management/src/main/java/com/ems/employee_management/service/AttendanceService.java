package com.ems.employee_management.service;

import com.ems.employee_management.dto.AttendanceLogResponse;
import com.ems.employee_management.model.AttendanceLog;
import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.repository.AttendanceLogRepository;
import com.ems.employee_management.repository.EmployeeProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AttendanceService {

    @Autowired
    private AttendanceLogRepository attendanceLogRepository;

    @Autowired
    private EmployeeProfileRepository employeeProfileRepository;

    public AttendanceLogResponse punchIn(String email) {

        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        boolean alreadyPunchedIn = attendanceLogRepository
                .findFirstByEmployeeProfile_IdAndStatusOrderByPunchInTimeDesc(
                        profile.getId(), AttendanceLog.Status.PUNCHED_IN)
                .isPresent();

        if (alreadyPunchedIn) {
            throw new IllegalStateException("You are already punched in. Punch out first.");
        }

        AttendanceLog log = new AttendanceLog();
        log.setEmployeeProfile(profile);
        log.setPunchInTime(LocalDateTime.now());
        log.setStatus(AttendanceLog.Status.PUNCHED_IN);

        AttendanceLog saved = attendanceLogRepository.save(log);
        return new AttendanceLogResponse(saved);
    }

    public AttendanceLogResponse punchOut(String email) {

        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        AttendanceLog log = attendanceLogRepository
                .findFirstByEmployeeProfile_IdAndStatusOrderByPunchInTimeDesc(
                        profile.getId(), AttendanceLog.Status.PUNCHED_IN)
                .orElseThrow(() -> new IllegalStateException("You are not currently punched in."));

        log.setPunchOutTime(LocalDateTime.now());
        log.setStatus(AttendanceLog.Status.PUNCHED_OUT);

        AttendanceLog saved = attendanceLogRepository.save(log);
        return new AttendanceLogResponse(saved);
    }

    public List<AttendanceLogResponse> getMyLogs(String email) {
        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        return attendanceLogRepository.findByEmployeeProfile_IdOrderByPunchInTimeDesc(profile.getId())
                .stream()
                .map(AttendanceLogResponse::new)
                .toList();
    }

    public List<AttendanceLogResponse> getAllLogs() {
        return attendanceLogRepository.findAllByOrderByPunchInTimeDesc()
                .stream()
                .map(AttendanceLogResponse::new)
                .toList();
    }
}