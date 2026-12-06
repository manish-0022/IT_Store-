package com.hospital.itstore.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "app_users")
public class AppUser {

    @Id
    private String id;

    @Indexed(unique = true)
    private String username; // Login ID

    private String password;
    private String fullName;
    private String employeeId;

    private String role; // "ADMIN" ya "STAFF"
    private boolean canReceive; // To Receive Items From Store Permission
    private boolean canIssue;   // Department ko samaan issue karne ki permission

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmployeeId() { return employeeId; }
    public void setEmployeeId(String employeeId) { this.employeeId = employeeId; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public boolean isCanReceive() { return canReceive; }
    public void setCanReceive(boolean canReceive) { this.canReceive = canReceive; }

    public boolean isCanIssue() { return canIssue; }
    public void setCanIssue(boolean canIssue) { this.canIssue = canIssue; }
}