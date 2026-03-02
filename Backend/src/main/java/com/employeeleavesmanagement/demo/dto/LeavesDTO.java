package com.employeeleavesmanagement.demo.dto;

import java.time.LocalDate;
import java.time.temporal.Temporal;

public class LeavesDTO {

    private Long leaveId;
    private String reasonOfAbsence;
    private Temporal startDate;
    private Temporal endDate;
    private String status;


    public LeavesDTO() {
    }

    public LeavesDTO(Long leaveId, String reasonOfAbsence, Temporal startDate, Temporal endDate, String status, String employeeId) {
        this.leaveId = leaveId;
        this.reasonOfAbsence = reasonOfAbsence;
        this.startDate = startDate;
        this.endDate = endDate;
        this.status = status;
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

    public Temporal getStartDate() {
        return startDate;
    }

    public void setStartDate(Temporal startDate) {
        this.startDate = startDate;
    }

    public Temporal getEndDate() {
        return endDate;
    }

    public void setEndDate(Temporal endDate) {
        this.endDate = endDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

}
