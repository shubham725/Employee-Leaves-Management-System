package com.employeeleavesmanagement.demo.controller;

import com.employeeleavesmanagement.demo.entity.Department;
import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.service.DepartmentService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class DepartmentController {

    @Autowired
    private DepartmentService dServ;

    @PostMapping("/department/add")
    public ResponseEntity<?> addDepartment(@RequestBody Map<String, String> requestBody) {
        try {
            String departmentName = requestBody.get("departmentName");
            Department department = dServ.addDepartment(departmentName);
            return ResponseEntity.status(HttpStatus.CREATED).body(department);
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred while adding the department.");
        }
    }

    @DeleteMapping("/department/delete")
    public ResponseEntity<String> deleteDepartment(@RequestBody Map<String, String> requestBody) {
        try {
            String departmentName = requestBody.get("departmentName");
            dServ.deleteDepartment(departmentName);
            return ResponseEntity.status(HttpStatus.OK).body("Department deleted successfully.");
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred while deleting the department.");
        }
    }
    
    @GetMapping("/department/show")
    public ResponseEntity<List<Department>> getAllDepartments() {
        List<Department> departments = dServ.getAllDepartments();
        return ResponseEntity.ok(departments);
    }
}
