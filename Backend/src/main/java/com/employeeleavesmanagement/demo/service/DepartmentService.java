package com.employeeleavesmanagement.demo.service;

import com.employeeleavesmanagement.demo.entity.Department;
import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.repository.DepartmentRepository;
import jakarta.annotation.PostConstruct;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

    @Autowired
    private DepartmentRepository dRepo;

    @PostConstruct
    public void syncDepartments() {
        try {
            for (Employee.Department dEnum : Employee.Department.values()) {
                String departmentName = dEnum.name();  // Get the name from the enum

                // Check if the department already exists in the database
                if (!dRepo.existsByDepartmentName(departmentName)) {
                    // If it doesn't exist, add it to the database
                    dRepo.save(new Department(departmentName));
                }
            }
            System.out.println("Departments synchronized with database.");
        } catch (Exception e) {
            // Log the exception and ensure it doesn't crash the bean initialization
            System.err.println("Error syncing departments: " + e.getMessage());
            e.printStackTrace();
        }
    }

    public Department addDepartment(String departmentName) {
        Department department = new Department(departmentName);
        return dRepo.save(department);
    }

    public void deleteDepartment(String departmentName) {
        Department department = dRepo.findByDepartmentName(departmentName)
                .orElseThrow(() -> new EntityNotFoundException("Department not found: " + departmentName));
        dRepo.delete(department);
    }


    public List<Department> getAllDepartments() {
        return dRepo.findAll();
    }


}
