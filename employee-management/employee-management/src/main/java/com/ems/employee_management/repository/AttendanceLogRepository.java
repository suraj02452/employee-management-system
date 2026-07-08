package com.ems.employee_management.repository;

import com.ems.employee_management.model.AttendanceLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AttendanceLogRepository extends JpaRepository<AttendanceLog, Long> {

    List<AttendanceLog> findByEmployeeProfile_IdOrderByPunchInTimeDesc(Long employeeProfileId);

    Optional<AttendanceLog> findFirstByEmployeeProfile_IdAndStatusOrderByPunchInTimeDesc(
            Long employeeProfileId,
            AttendanceLog.Status status
    );

    List<AttendanceLog> findAllByOrderByPunchInTimeDesc();
}