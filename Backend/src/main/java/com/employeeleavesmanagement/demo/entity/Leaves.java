package com.employeeleavesmanagement.demo.entity;

import jakarta.persistence.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.time.LocalDate;

@Entity
@Table(name = "leaves")
public class Leaves {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long leaveId;

    private String reasonOfAbsence;

    @Temporal(TemporalType.DATE)
    private LocalDate startDate;

    @Temporal(TemporalType.DATE)
    private LocalDate endDate;

    @Enumerated(EnumType.STRING)
    private LeaveStatus status;

    private int remainingLeaves;

    private int currentLeavesTaken;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private LeaveType leaveType;

    @Column(nullable = false)
    private int monthlyQuota; // Field to store the monthly quota from the enum

    @ManyToOne
    @JoinColumn(name = "employee_id", nullable = false)
    private Employee employee;

    public Leaves() {
    }

    public Leaves(LocalDate startDate, String reasonOfAbsence, LocalDate endDate, LeaveStatus status, Employee employee, LeaveType leaveType) {
        this.leaveType = leaveType;
        this.startDate = startDate;
        this.reasonOfAbsence = reasonOfAbsence;
        this.endDate = endDate;
        this.status = status;
        this.currentLeavesTaken = 0;
        this.employee = employee;
        this.monthlyQuota = leaveType.getMonthlyQuota(); // Set monthly quota from enum
        this.remainingLeaves = this.monthlyQuota;
    }

    public Long getLeaveId() {
        return leaveId;
    }

    public void setLeaveId(Long leaveId) {
        this.leaveId = leaveId;
    }

    public String getReasonOfAbsence() {
        return reasonOfAbsence;
    }

    public void setReasonOfAbsence(String reasonOfAbsence) {
        this.reasonOfAbsence = reasonOfAbsence;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public LeaveStatus getStatus() {
        return status;
    }

    public void setStatus(LeaveStatus status) {
        this.status = status;
    }

    public int getRemainingLeaves() {
        return remainingLeaves;
    }

    public void setRemainingLeaves(int remainingLeaves) {
        this.remainingLeaves = remainingLeaves;
    }

    public int getCurrentLeavesTaken() {
        return currentLeavesTaken;
    }

    public void setCurrentLeavesTaken(int currentLeavesTaken) {
        this.currentLeavesTaken = currentLeavesTaken;
    }

    public Employee getEmployee() {
        return employee;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public void setLeaveType(LeaveType leaveType) {
        this.leaveType = leaveType;
        this.monthlyQuota = leaveType.getMonthlyQuota(); // Update monthlyQuota when leaveType is set
    }

    public int getMonthlyQuota() {
        return monthlyQuota;
    }

    public void setMonthlyQuota(int monthlyQuota) {
        this.monthlyQuota = monthlyQuota;
    }

    // Enum for Leave Status
    public enum LeaveStatus {
        PENDING, APPROVED, REJECTED
    }

    public enum LeaveType {
        MENSTRUAL_LEAVES(4),
        MARRIAGE_LEAVE(4),
        DEMICE_LEAVE(4),
        SICK_LEAVE(10), // e.g., 10 leaves per month
        CASUAL_LEAVE(3),
        MATERNITY_LEAVE(4),
        PATERNITY_LEAVE(4);

        private final int monthlyQuota;

        LeaveType(int monthlyQuota) {
            this.monthlyQuota = monthlyQuota;
        }

        public int getMonthlyQuota() {
            return monthlyQuota;
        }
    }
}
