package com.employeeleavesmanagement.demo.entity;

import jakarta.persistence.*;


@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int srNo;
    @Column(nullable = false)
    private String userId;
    protected String password;

    @OneToOne(mappedBy = "user")
    private Employee employee;

    public User() {
    }

    public User(String userId, String password) {

        this.userId = userId;
        this.password = password;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}

