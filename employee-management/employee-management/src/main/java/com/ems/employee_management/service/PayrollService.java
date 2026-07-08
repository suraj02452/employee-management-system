package com.ems.employee_management.service;

import com.ems.employee_management.dto.PayrollRecordResponse;
import com.ems.employee_management.model.EmployeeProfile;
import com.ems.employee_management.model.PayrollRecord;
import com.ems.employee_management.repository.EmployeeProfileRepository;
import com.ems.employee_management.repository.PayrollRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class PayrollService {

    @Autowired
    private PayrollRecordRepository payrollRecordRepository;

    @Autowired
    private EmployeeProfileRepository employeeProfileRepository;

    private static final BigDecimal SLAB_1 = new BigDecimal("300000");
    private static final BigDecimal SLAB_2 = new BigDecimal("700000");
    private static final BigDecimal SLAB_3 = new BigDecimal("1500000");

    private BigDecimal calculateAnnualTax(BigDecimal annualSalary) {

        if (annualSalary.compareTo(SLAB_1) <= 0) {
            return BigDecimal.ZERO;
        }

        if (annualSalary.compareTo(SLAB_2) <= 0) {
            return annualSalary.subtract(SLAB_1).multiply(new BigDecimal("0.05"));
        }

        if (annualSalary.compareTo(SLAB_3) <= 0) {
            BigDecimal taxFromSlab1 = SLAB_2.subtract(SLAB_1).multiply(new BigDecimal("0.05"));
            BigDecimal taxFromSlab2 = annualSalary.subtract(SLAB_2).multiply(new BigDecimal("0.10"));
            return taxFromSlab1.add(taxFromSlab2);
        }

        BigDecimal taxFromSlab1 = SLAB_2.subtract(SLAB_1).multiply(new BigDecimal("0.05"));
        BigDecimal taxFromSlab2 = SLAB_3.subtract(SLAB_2).multiply(new BigDecimal("0.10"));
        BigDecimal taxFromSlab3 = annualSalary.subtract(SLAB_3).multiply(new BigDecimal("0.20"));
        return taxFromSlab1.add(taxFromSlab2).add(taxFromSlab3);
    }

    public List<PayrollRecordResponse> generateMonthlyPayroll(int month, int year) {

        List<EmployeeProfile> allEmployees = employeeProfileRepository.findAll();
        List<PayrollRecordResponse> generated = new ArrayList<>();

        for (EmployeeProfile profile : allEmployees) {

            boolean alreadyExists = payrollRecordRepository
                    .findByEmployeeProfile_IdAndMonthAndYear(profile.getId(), month, year)
                    .isPresent();

            if (alreadyExists) {
                continue;
            }

            BigDecimal monthlySalary = profile.getBaseSalary();
            BigDecimal annualSalary = monthlySalary.multiply(BigDecimal.valueOf(12));

            BigDecimal annualTax = calculateAnnualTax(annualSalary);
            BigDecimal monthlyTax = annualTax.divide(BigDecimal.valueOf(12), 2, RoundingMode.HALF_UP);

            BigDecimal netSalary = monthlySalary.subtract(monthlyTax);

            PayrollRecord record = new PayrollRecord();
            record.setEmployeeProfile(profile);
            record.setMonth(month);
            record.setYear(year);
            record.setBasicSalary(monthlySalary);
            record.setTaxDeduction(monthlyTax);
            record.setNetSalary(netSalary);
            record.setGeneratedDate(LocalDate.now());

            PayrollRecord saved = payrollRecordRepository.save(record);
            generated.add(new PayrollRecordResponse(saved));
        }

        return generated;
    }

    public List<PayrollRecordResponse> getMyPayrollHistory(String email) {
        EmployeeProfile profile = employeeProfileRepository.findByUser_Email(email)
                .orElseThrow(() -> new IllegalArgumentException("Employee profile not found"));

        return payrollRecordRepository.findByEmployeeProfile_Id(profile.getId())
                .stream()
                .map(PayrollRecordResponse::new)
                .toList();
    }

    public List<PayrollRecordResponse> getPayrollForMonth(int month, int year) {
        return payrollRecordRepository.findByMonthAndYear(month, year)
                .stream()
                .map(PayrollRecordResponse::new)
                .toList();
    }
}