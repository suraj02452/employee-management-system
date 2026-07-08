package com.ems.employee_management.controller;

import com.ems.employee_management.dto.PayrollRecordResponse;
import com.ems.employee_management.service.PayrollService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payroll")
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @PostMapping("/generate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> generatePayroll(@RequestParam int month, @RequestParam int year) {
        try {
            List<PayrollRecordResponse> generated = payrollService.generateMonthlyPayroll(month, year);
            return ResponseEntity.ok(Map.of(
                    "message", generated.size() + " payroll record(s) generated",
                    "records", generated
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/my-history")
    public List<PayrollRecordResponse> getMyHistory(Authentication authentication) {
        return payrollService.getMyPayrollHistory(authentication.getName());
    }

    @GetMapping("/month")
    @PreAuthorize("hasRole('ADMIN')")
    public List<PayrollRecordResponse> getPayrollForMonth(@RequestParam int month, @RequestParam int year) {
        return payrollService.getPayrollForMonth(month, year);
    }
}