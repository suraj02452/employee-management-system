package com.ems.employee_management.controller;

import com.ems.employee_management.dto.EmployeeResponse;
import com.ems.employee_management.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    @GetMapping("/me")
    public ResponseEntity<?> getMyInfo(Authentication authentication) {
        try {
            EmployeeResponse profile = employeeService.getEmployeeByEmail(authentication.getName());
            return ResponseEntity.ok(profile);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public List<EmployeeResponse> getAllEmployees() {
        return employeeService.getAllEmployees();
    }


    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateEmployee(
            @PathVariable Long id,
            @RequestBody Map<String, Object> updates
    ) {
        try {
            String firstName = (String) updates.get("firstName");
            String lastName = (String) updates.get("lastName");
            String department = (String) updates.get("department");
            String designation = (String) updates.get("designation");
            String role = (String) updates.get("role");
            BigDecimal baseSalary = updates.get("baseSalary") != null
                    ? new BigDecimal(updates.get("baseSalary").toString())
                    : null;

            EmployeeResponse updated = employeeService.updateEmployee(
                    id, firstName, lastName, department, designation, baseSalary, role
            );
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteEmployee(@PathVariable Long id) {
        try {
            employeeService.deleteEmployee(id);
            return ResponseEntity.ok(Map.of("message", "Employee deleted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}