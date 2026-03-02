package com.employeeleavesmanagement.demo.dto;

import com.employeeleavesmanagement.demo.entity.Employee;

import java.util.List;

/**
 * EmployeeDTO class representing a data transfer object for Employee.
 * It encapsulates all employee attributes, facilitating data transfer between layers.
 * Author: Pranamya Ulhas Shahapure
 * Version: 5.0
 * Description: Provides a lightweight representation of an employee entity.
 */

public class EmployeeDTO {

    private String employeeId;
    private String employeeName;
    private String employeeEmailId;
    private Employee.Department employeeDepartment;
    private String gender;
    private List<LeavesDTO> leaves;

    public EmployeeDTO() {
    }

    public EmployeeDTO(String employeeId, String employeeName, String employeeEmailId, Employee.Department employeeDepartment, String gender) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.employeeEmailId = employeeEmailId;
        this.employeeDepartment = employeeDepartment;
        this.gender = gender;
    }

    public String getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(String employeeId) {
        this.employeeId = employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public void setEmployeeName(String employeeName) {
        this.employeeName = employeeName;
    }

    public String getEmployeeEmailId() {
        return employeeEmailId;
    }

    public void setEmployeeEmailId(String employeeEmailId) {
        this.employeeEmailId = employeeEmailId;
    }

    public Employee.Department getEmployeeDepartment() {
        return employeeDepartment;
    }

    public void setEmployeeDepartment(Employee.Department employeeDepartment) {
        this.employeeDepartment = employeeDepartment;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public List<LeavesDTO> getLeaves() {
        return leaves;
    }

    public void setLeaves(List<LeavesDTO> leaves) {
        this.leaves = leaves;
    }

}
