package com.employeeleavesmanagement.demo.controller;

import com.employeeleavesmanagement.demo.dto.EmployeeDTO;
import com.employeeleavesmanagement.demo.dto.LeavesDTO;
import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.entity.User;
import com.employeeleavesmanagement.demo.repository.EmployeeRepository;
import com.employeeleavesmanagement.demo.service.EmployeeService;

import com.employeeleavesmanagement.demo.service.LeavesService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {

    @Autowired
    private EmployeeService eServ;


    @GetMapping("/login/employee")
    public Object employeeLogin(@RequestParam String userId, @RequestParam String password) {
        System.out.println("Received login request: userId = " + userId + ", password = " + password);
        EmployeeDTO eDTO = eServ.validateLogin(userId, password);
        if (eDTO != null) {
            return eDTO;
        } else {
            return "Invalid credentials!";
        }
    }

    @GetMapping("/login/admin")
    public Object adminLogin(@RequestParam String userId, @RequestParam String password) {
        EmployeeDTO eDTO = eServ.validateAdminLogin(userId, password);
        if (eDTO != null) {
            return eDTO;
        } else {
            return "Invalid credentials!";
        }
    }

    @PostMapping("/employee/add")
    public ResponseEntity<String> addEmployee(@RequestBody Employee e) {
        try {
            if (e.getEmployeeEmailId() == null || e.getEmployeeEmailId().isEmpty()) {
                return ResponseEntity.badRequest().body("Employee email is required.");
            }
            eServ.saveEmployee(e);
            return ResponseEntity.status(HttpStatus.CREATED).body("Employee added successfully.");
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred while adding the employee.");
        }
    }

    @DeleteMapping("/employee/delete")
    public ResponseEntity<String> deleteEmployee(@RequestParam String employeeId) {
        try {
            eServ.deleteEmployee(employeeId);
            return ResponseEntity.status(HttpStatus.OK).body("Employee deleted successfully.");
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred while deleting the employee.");
        }
    }


    @GetMapping("/show/employees")
    public List<EmployeeDTO> getAllEmployees() {
        List<EmployeeDTO> eDTO = eServ.getAllEmployees();
        return eDTO;
    }

}
