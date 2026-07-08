package com.ems.employee_management.dto;

import com.ems.employee_management.model.PayrollRecord;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
public class PayrollRecordResponse {
    private final Long id;
    private final String employeeId;
    private final String employeeName;
    private final int month;
    private final int year;
    private final BigDecimal basicSalary;
    private final BigDecimal taxDeduction;
    private final BigDecimal netSalary;
    private final LocalDate generatedDate;

    public PayrollRecordResponse(PayrollRecord record) {
        this.id = record.getId();
        this.employeeId = record.getEmployeeProfile().getEmployeeId();
        this.employeeName = record.getEmployeeProfile().getFirstName() + " " + record.getEmployeeProfile().getLastName();
        this.month = record.getMonth();
        this.year = record.getYear();
        this.basicSalary = record.getBasicSalary();
        this.taxDeduction = record.getTaxDeduction();
        this.netSalary = record.getNetSalary();
        this.generatedDate = record.getGeneratedDate();
    }
}