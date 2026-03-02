package com.employeeleavesmanagement.demo.service;


import ch.qos.logback.core.net.SyslogOutputStream;
import com.employeeleavesmanagement.demo.dto.EmployeeDTO;
import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.repository.EmployeeRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository eRepo;

    public EmployeeDTO validateLogin(String userId, String password) {
        System.out.println("Received login request: userId = " + userId + ", password = " + password);
        EmployeeDTO eDTO = new EmployeeDTO();
        Employee e = eRepo.findByUserIdAndPassword(userId, password);
        if (e != null && e.getUser().getPassword().equals(password)) {
            eDTO.setEmployeeId(e.getEmployeeId());
            eDTO.setEmployeeName(e.getEmployeeName());
            eDTO.setEmployeeEmailId(e.getEmployeeEmailId());
            eDTO.setEmployeeDepartment(e.getEmployeeDepartment());
            eDTO.setGender(e.getGender());
            return eDTO;
        }
        return null;
    }

    public void saveEmployee(Employee e) {
        String empId = generateEmployeeId(e);
        e.setEmployeeId(empId);
        e.getUser().setUserId(empId);
        eRepo.save(e);
    }

    private String generateEmployeeId(Employee e) {
        String department = e.getEmployeeDepartment().name();
        LocalDate joiningDate = LocalDate.now();
        DateTimeFormatter monthFormatter = DateTimeFormatter.ofPattern("MMM", Locale.ENGLISH);
        String month = joiningDate.format(monthFormatter).toUpperCase();
        String year = String.valueOf(joiningDate.getYear()).substring(2);

        String latestId = eRepo.findLatestEmployeeId();
        String previousDep = eRepo.findLatestEmployeeDepartment();
        System.out.println(latestId);
        int currentId = 1;
        if (latestId != null) {
            String[] parts = latestId.split("_");
            if (parts.length == 3) {
                try {
                    int previousNum = Integer.parseInt(parts[2]);
                    if (previousDep.equalsIgnoreCase(department)) {
                        currentId = previousNum + 1;
                    } else if(currentId == previousNum) {
                        currentId = previousNum + 1;
                    } else {
                        currentId = previousNum + 1;
                    }
                } catch (NumberFormatException ex) {
                    System.err.println("Error parsing serial number from: " + latestId);
                    return null;
                }
            }
        }
        String formatCurrentId = String.format("%03d", currentId);
        String departmentAbbreviation = department.substring(0, 2).toUpperCase();
        System.out.println("FB" + departmentAbbreviation + "_" + month + year + "_" + formatCurrentId);
        return "FB" + departmentAbbreviation + "_" + month + year + "_" + formatCurrentId;
    }

    public EmployeeDTO validateAdminLogin(String userId, String password) {
        EmployeeDTO eDTO = new EmployeeDTO();
        Employee e = eRepo.findByUserIdAndPasswordAndAdmin(userId, password);
        if (e != null && e.getUser().getPassword().equals(password)) {
            eDTO.setEmployeeId(e.getEmployeeId());
            eDTO.setEmployeeName(e.getEmployeeName());
            eDTO.setEmployeeEmailId(e.getEmployeeEmailId());
            eDTO.setEmployeeDepartment(e.getEmployeeDepartment());
            eDTO.setGender(e.getGender());
            return eDTO;
        }
        return null;
    }

    public List<EmployeeDTO> getAllEmployees() {
        List<Employee>  employees = eRepo.findAll();
        List<EmployeeDTO> employeeDTOs = new ArrayList<>();

        for (Employee employee : employees) {
            EmployeeDTO employeeDTO = new EmployeeDTO(employee.getEmployeeId(), employee.getEmployeeName(), employee.getEmployeeEmailId(), employee.getEmployeeDepartment(), employee.getGender());
            employeeDTOs.add(employeeDTO);
        }

        return employeeDTOs;
    }

    public void deleteEmployee(String employeeId) {
        Employee e = eRepo.findByEmployeeId(employeeId).orElse(null);
        if (e == null) {
            throw new EntityNotFoundException("Employee with ID " + employeeId + " not found.");
        }
        eRepo.delete(e);
    }

}