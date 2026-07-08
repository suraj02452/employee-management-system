package com.ems.employee_management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "attendance_logs")
@Getter
@Setter
@NoArgsConstructor
public class AttendanceLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "employee_profile_id", nullable = false)
    private EmployeeProfile employeeProfile;

    private LocalDateTime punchInTime;

    private LocalDateTime punchOutTime;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        PUNCHED_IN,
        PUNCHED_OUT
    }
}