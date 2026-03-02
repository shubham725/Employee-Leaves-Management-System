package com.employeeleavesmanagement.demo.repository;

import com.employeeleavesmanagement.demo.dto.LeavesDTO;
import com.employeeleavesmanagement.demo.entity.Leaves;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface LeavesRepository extends JpaRepository<Leaves, Long> {
    boolean existsByLeaveType(Leaves.LeaveType leaveType);

    List<Leaves> findByStatus(Leaves.LeaveStatus status);

    Optional<Leaves> findTopByEmployee_EmployeeIdAndLeaveTypeOrderByStartDateDesc(String employeeId, Leaves.LeaveType leaveType);

    Optional<Leaves> findTopByEmployee_EmployeeIdAndLeaveTypeAndStatusOrderByStartDateDesc(
            String employeeId,
            Leaves.LeaveType leaveType,
            Leaves.LeaveStatus status
    );

    @Query("SELECT l.leaveType, l.remainingLeaves FROM Leaves l WHERE l.employee.employeeId = ?1 AND l.startDate = (SELECT MAX(l2.startDate) FROM Leaves l2 WHERE l2.employee.employeeId = ?1 AND l2.leaveType = l.leaveType AND (l2.status = 'APPROVED' OR (l2.status != 'APPROVED' AND NOT EXISTS (SELECT 1 FROM Leaves l3 WHERE l3.employee.employeeId = l2.employee.employeeId AND l3.leaveType = l2.leaveType AND l3.status = 'APPROVED'))))")
    List<Object[]> findLatestRemainingLeavesForAllTypes(String employeeId);

    boolean existsByEmployee_EmployeeIdAndLeaveTypeAndStatus(String employeeId, Leaves.LeaveType leaveType, Leaves.LeaveStatus leaveStatus);

    List<Leaves> findByEmployee_EmployeeId(String employeeId);
}