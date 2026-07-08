package com.ems.employee_management.repository;

import com.ems.employee_management.model.EmployeeProfile;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EmployeeProfileRepository extends JpaRepository<EmployeeProfile, Long> {

    Optional<EmployeeProfile> findByUser_Email(String email);

    boolean existsByEmployeeId(String employeeId);
}