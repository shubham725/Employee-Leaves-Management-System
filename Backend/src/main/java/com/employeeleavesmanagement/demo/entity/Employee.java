package com.employeeleavesmanagement.demo.entity;

import jakarta.persistence.*;

import java.util.ArrayList;
import java.util.List;

/**
 * Employee class representing an employee in the system.
 * It contains details like employee ID, name, email, department, gender, admin status, and associated leave request.
 * Author: Pranamya Ulhas Shahapure
 * Version: 5.0
 * Description: This class encapsulates the information for an employee and their associated leave request.
 * It provides constructors, getters, and setters for managing employee data.
 */


@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(unique = true, nullable = false)
    private String employeeId;
    @Column(nullable = false)
    private String employeeName;
    @Column(nullable = false, unique = true)
    private String employeeEmailId;
    @Column(nullable = false)
    private String gender;
    @OneToMany(mappedBy = "employee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Leaves> leaves = new ArrayList<>();
    @Column(nullable = false)
    private Boolean adminStatus;
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    public Department employeeDepartment;
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "user_id", referencedColumnName = "userId",nullable = false)
    private User user;

    public Employee() {
    }

    public Employee(String employeeId, String employeeName, String employeeEmailId, Department employeeDepartment, String gender, Boolean adminStatus) {
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.employeeEmailId = employeeEmailId;
        this.employeeDepartment = employeeDepartment;
        this.gender = gender;
        this.adminStatus = false;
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

    public Department getEmployeeDepartment() {
        return employeeDepartment;
    }

    public void setEmployeeDepartment(Department employeeDepartment) {
        this.employeeDepartment = employeeDepartment;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Boolean getAdminStatus() {
        return adminStatus;
    }

    public void setAdminStatus(Boolean adminStatus) {
        this.adminStatus = adminStatus;
    }

    public List<Leaves> getLeaves() {
        return leaves;
    }

    public void setLeaves(List<Leaves> leaves) {
        this.leaves = leaves;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public enum Department {
        LEADERSHIP,
        ADMINISTRATION,
        TRAINING,
        INFRASTRUCTURE,
        HUMAN_RESOURCE,
        CUSTOMER_RESOURCE_MANAGEMENT,
        ACCOUNTS,
        MEDIA_AND_MARKETING,
        TRAINING_AND_PLACEMENT
    }

}

