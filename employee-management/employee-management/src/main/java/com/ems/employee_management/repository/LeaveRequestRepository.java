package com.ems.employee_management.repository;

import com.ems.employee_management.model.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LeaveRequestRepository extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByEmployeeProfile_Id(Long employeeProfileId);

    List<LeaveRequest> findByStatus(LeaveRequest.Status status);

    List<LeaveRequest> findAllByOrderByIdDesc();
}