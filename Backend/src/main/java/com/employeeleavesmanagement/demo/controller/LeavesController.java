package com.employeeleavesmanagement.demo.controller;

import com.employeeleavesmanagement.demo.dto.EmployeeDTO;
import com.employeeleavesmanagement.demo.dto.LeavesDTO;
import com.employeeleavesmanagement.demo.entity.Leaves;
import com.employeeleavesmanagement.demo.service.LeavesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@RequestMapping("/leaves")
public class LeavesController {

    @Autowired
    private LeavesService lServ;

    @PostMapping("/leaves/request")
    public ResponseEntity<String> requestLeave(@RequestBody Leaves leaveRequest) {
        leaveRequest.setStatus(Leaves.LeaveStatus.PENDING);
        try {
            lServ.saveLeaveRequest(leaveRequest);
            return ResponseEntity.ok("Leave request submitted successfully.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Leave request could not be processed: " + e.getMessage());
        }
    }

    @GetMapping("/admin/request")
    public ResponseEntity<List<EmployeeDTO>> getAllLeaveRequests() {
        List<EmployeeDTO> leaveRequests = lServ.getAllLeaveRequests();
        return ResponseEntity.ok(leaveRequests);
    }

    @GetMapping("/admin/request/pending")
    public ResponseEntity<List<LeavesDTO>> getAllPendingLeaveRequests() {
        List<LeavesDTO> lDTO = lServ.getPendingLeaveRequests();
        return ResponseEntity.ok(lDTO);
    }

    @GetMapping("/admin/request/approved")
    public ResponseEntity<List<Leaves>> getAllApprovedLeaveRequests() {
        List<Leaves> leaveRequests = lServ.getApprovedLeaveRequests();
        return ResponseEntity.ok(leaveRequests);
    }

    @GetMapping("/admin/request/rejected")
    public ResponseEntity<List<Leaves>> getAllRejectedLeaveRequests() {
        List<Leaves> leaveRequests = lServ.getRejectedLeaveRequests();
        return ResponseEntity.ok(leaveRequests);
    }

    @GetMapping("/admin/request/approval")
    public ResponseEntity<String> approveLeaveStatus(@RequestParam long leaveId) {
        try {
            Leaves leaveApproval = lServ.leavesApproval(leaveId);
            return ResponseEntity.ok("Leave request approved successfully for Leave ID: " + leaveApproval.getLeaveId());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/admin/request/rejection")
    public ResponseEntity<String> rejectLeaveStatus(@RequestParam long leaveId) {
        try {
            Leaves leaveApproval = lServ.leavesRejection(leaveId);
            return ResponseEntity.ok("Leave request is rejected successfully for Leave ID: " + leaveApproval.getLeaveId());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/employee/remainingleaves")
    public ResponseEntity<List<Object[]>> getAllRemainingLeaves(@RequestParam String employeeId) {
        List<Object[]> leaveRequests = lServ.getRemainingLeaves(employeeId);
        return ResponseEntity.ok(leaveRequests);
    }

    @GetMapping("/employee/{employeeId}/leaves")
    public ResponseEntity<?> getEmployeeLeaves(@PathVariable String employeeId) {
        try {
            List<LeavesDTO> employeeLeavesList = lServ.getLeavesByEmployeeId(employeeId);
            if (employeeLeavesList.isEmpty()) {
                return ResponseEntity.ok("No leave records found for employee: " + employeeId);
            }
            return ResponseEntity.ok(employeeLeavesList);
        }catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        }
    }
}