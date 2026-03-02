package com.employeeleavesmanagement.demo.service;

import com.employeeleavesmanagement.demo.entity.User;
import com.employeeleavesmanagement.demo.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    UserRepository uRepo;

    public void changePassword(Long userId, String oldPass, String newPass) {
        User u = uRepo.findById(userId).orElseThrow(() -> new EntityNotFoundException("User not found."));
        if (!u.getPassword().equals(oldPass)) {
            throw new IllegalArgumentException("Old password is incorrect.");
        }
        u.setPassword(newPass);
        uRepo.save(u);
    }
}
