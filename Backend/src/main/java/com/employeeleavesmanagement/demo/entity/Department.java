package com.employeeleavesmanagement.demo.entity;

import jakarta.persistence.*;
import com.employeeleavesmanagement.demo.entity.Employee;

@Entity
@Table(name = "departments")
public class Department {

    @Id
    @Column(nullable = false, unique = true)
    private String departmentName;

    public Department() {}

    public Department(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }
}
