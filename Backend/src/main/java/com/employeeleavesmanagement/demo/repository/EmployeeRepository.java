package com.employeeleavesmanagement.demo.repository;


import com.employeeleavesmanagement.demo.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, String> {
    // Custom query methods

    @Query("SELECT e FROM Employee e WHERE e.user.userId = ?1 AND e.user.password = ?2")
    public Employee findByUserIdAndPassword(String userId, String password);


    @Query("SELECT e FROM Employee e WHERE e.user.userId = ?1 AND e.user.password = ?2 AND e.adminStatus = true")
    Employee findByUserIdAndPasswordAndAdmin(String userId, String password);

    @Query("SELECT e.employeeId FROM Employee e ORDER BY e.employeeId DESC LIMIT 1")
    String findLatestEmployeeId();


    @Query("SELECT e.employeeDepartment FROM Employee e ORDER BY e.employeeDepartment DESC LIMIT 1")
    String findLatestEmployeeDepartment();

    Optional<Employee> findByEmployeeId(String employeeId);
}

