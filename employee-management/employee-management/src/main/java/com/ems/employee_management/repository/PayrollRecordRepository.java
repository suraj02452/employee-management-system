package com.ems.employee_management.repository;

import com.ems.employee_management.model.PayrollRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PayrollRecordRepository extends JpaRepository<PayrollRecord, Long> {

    List<PayrollRecord> findByEmployeeProfile_Id(Long employeeProfileId);

    Optional<PayrollRecord> findByEmployeeProfile_IdAndMonthAndYear(Long employeeProfileId, int month, int year);

    List<PayrollRecord> findByMonthAndYear(int month, int year);
}