package com.employeeleavesmanagement.demo.service;

import com.employeeleavesmanagement.demo.dto.EmployeeDTO;
import com.employeeleavesmanagement.demo.dto.LeavesDTO;
import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.entity.Leaves;
import com.employeeleavesmanagement.demo.repository.EmployeeRepository;
import com.employeeleavesmanagement.demo.repository.LeavesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
public class LeavesService {

    @Autowired
    private LeavesRepository lRepo;
    @Autowired
    private EmployeeRepository eRepo;

    public void saveLeaveRequest(Leaves leaveRequest) {
        Employee employee = eRepo.findByEmployeeId(leaveRequest.getEmployee().getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        leaveRequest.setEmployee(employee);
        boolean pendingExists = lRepo.existsByEmployee_EmployeeIdAndLeaveTypeAndStatus(
                employee.getEmployeeId(),
                leaveRequest.getLeaveType(),
                Leaves.LeaveStatus.PENDING
        );

        if (pendingExists) {
            throw new RuntimeException("Cannot apply: There is already a pending leave request for the same type.");
        }
        Leaves latestLeave = lRepo.findTopByEmployee_EmployeeIdAndLeaveTypeAndStatusOrderByStartDateDesc(
                leaveRequest.getEmployee().getEmployeeId(),
                leaveRequest.getLeaveType(),
                Leaves.LeaveStatus.APPROVED
        ).orElse(null);
        long totalLeaveDays = ChronoUnit.DAYS.between(leaveRequest.getStartDate(), leaveRequest.getEndDate()) + 1;
        if (latestLeave == null) {
            leaveRequest.setRemainingLeaves(leaveRequest.getLeaveType().getMonthlyQuota());
        } else {
            leaveRequest.setCurrentLeavesTaken(latestLeave.getCurrentLeavesTaken());
            leaveRequest.setRemainingLeaves(latestLeave.getRemainingLeaves());

            if (latestLeave.getRemainingLeaves() < totalLeaveDays) {
                leaveRequest.setStatus(Leaves.LeaveStatus.REJECTED);
                lRepo.save(leaveRequest);
                return;
            }
        }
        lRepo.save(leaveRequest);
    }

    public boolean checkLeaveTypeExists(String employeeId, Leaves.LeaveType leaveType) {
        Optional<Leaves> leave = lRepo.findTopByEmployee_EmployeeIdAndLeaveTypeOrderByStartDateDesc(employeeId, leaveType);
        return leave.isPresent();
    }

    public List<EmployeeDTO> getAllLeaveRequests() {
        List<EmployeeDTO> employeeDTOS = new ArrayList<>();
        List<Leaves> leavesList = lRepo.findAll();

        System.out.println("Total leaves found: " + leavesList.size());
        for (Leaves leave : leavesList) {
            EmployeeDTO eDto = new EmployeeDTO();
            eDto.setEmployeeId(leave.getEmployee().getEmployeeId());
            eDto.setEmployeeName(leave.getEmployee().getEmployeeName());
            eDto.setEmployeeEmailId(leave.getEmployee().getEmployeeEmailId());
            eDto.setEmployeeDepartment(leave.getEmployee().getEmployeeDepartment());
            eDto.setGender(leave.getEmployee().getGender());
            LeavesDTO lDTO = new LeavesDTO(leave.getLeaveId(), leave.getReasonOfAbsence(), leave.getStartDate(), leave.getEndDate(), leave.getStatus().name(), leave.getEmployee().getEmployeeId());
            eDto.setLeaves(Collections.singletonList(lDTO));
            employeeDTOS.add(eDto);
        }
        return employeeDTOS;
    }

    public List<LeavesDTO> getPendingLeaveRequests() {
        List<Leaves> leaveRequests = lRepo.findByStatus(Leaves.LeaveStatus.PENDING);

        List<LeavesDTO> leaveDTOs = new ArrayList<>();
        for (Leaves leave : leaveRequests) {
            LeavesDTO dto = new LeavesDTO();
            dto.setLeaveId(leave.getLeaveId());
            dto.setReasonOfAbsence(leave.getReasonOfAbsence());
            dto.setStartDate(leave.getStartDate());
            dto.setEndDate(leave.getEndDate());
            dto.setStatus(leave.getStatus().name());
            leaveDTOs.add(dto);
        }

        return leaveDTOs;
    }

    public List<Leaves> getApprovedLeaveRequests() {
        return lRepo.findByStatus(Leaves.LeaveStatus.APPROVED);
    }

    public List<Leaves> getRejectedLeaveRequests() {
        return lRepo.findByStatus(Leaves.LeaveStatus.REJECTED);
    }

    public Leaves leavesApproval(long leaveId) {
        Leaves leave = lRepo.findById(leaveId).orElseThrow(() -> new RuntimeException("Leave request not found for ID: " + leaveId));
        long totalLeaveDays = ChronoUnit.DAYS.between(leave.getStartDate(), leave.getEndDate()) + 1;
        long updatedRemainingLeaves = leave.getRemainingLeaves() - totalLeaveDays;

        if (updatedRemainingLeaves < 0) {
            leave.setStatus(Leaves.LeaveStatus.REJECTED);
        } else {
            leave.setStatus(Leaves.LeaveStatus.APPROVED);
            leave.setRemainingLeaves(leave.getRemainingLeaves() - (int) totalLeaveDays);
            leave.setCurrentLeavesTaken(leave.getCurrentLeavesTaken() + (int) totalLeaveDays);
        }

        return lRepo.save(leave);
    }


    public Leaves leavesRejection(long leaveId) {
        Leaves leave = lRepo.findById(leaveId).orElseThrow(() -> new RuntimeException("Leave request not found for ID: " + leaveId));
        leave.setStatus(Leaves.LeaveStatus.REJECTED);
        return lRepo.save(leave);
    }

    public List<Object[]> getRemainingLeaves(String employeeId) {
        return lRepo.findLatestRemainingLeavesForAllTypes(employeeId);
    }

    public List<LeavesDTO> getLeavesByEmployeeId(String employeeId) {
        Optional<Employee> employee = eRepo.findByEmployeeId(employeeId);
        if (employee.isPresent()) {
            List<Leaves> leaveRequests = lRepo.findByEmployee_EmployeeId(employeeId);

            List<LeavesDTO> leaveDTOs = new ArrayList<>();
            for (Leaves leave : leaveRequests) {
                LeavesDTO dto = new LeavesDTO();
                dto.setLeaveId(leave.getLeaveId());
                dto.setReasonOfAbsence(leave.getReasonOfAbsence());
                dto.setStartDate(leave.getStartDate());
                dto.setEndDate(leave.getEndDate());
                dto.setStatus(leave.getStatus().name());
                leaveDTOs.add(dto);
            }

            return leaveDTOs;
        }else{
            throw new RuntimeException("Employee not found for Employee ID: " + employeeId);
        }
    }
}