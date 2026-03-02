package com.employeeleavesmanagement.demo.controller;

import com.employeeleavesmanagement.demo.entity.Employee;
import com.employeeleavesmanagement.demo.entity.User;
import com.employeeleavesmanagement.demo.repository.UserRepository;
import com.employeeleavesmanagement.demo.service.UserService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.PostUpdate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {
    @Autowired
    UserService uServ;

    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(@RequestBody Map<String, Object> requestBody) {
        try {
            Long userId = Long.parseLong((String) requestBody.get("userId"));
            String oldPass = (String) requestBody.get("oldPassword");
            String newPass = (String) requestBody.get("newPassword");
            uServ.changePassword(userId, oldPass, newPass);
            return ResponseEntity.status(HttpStatus.OK).body("Password updated successfully.");
        } catch (EntityNotFoundException ex) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(ex.getMessage());
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
        } catch (Exception ex) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("An error occurred while updating the password.");
        }
    }
}