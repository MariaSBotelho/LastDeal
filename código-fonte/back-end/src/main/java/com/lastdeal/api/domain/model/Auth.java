package com.lastdeal.api.domain.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tb_auth")
public class Auth {

    @Id
    @Column(length = 36, columnDefinition = "CHAR(36)")
    private String id;

    @Column(nullable = false, unique = true, length = 150)
    private String credential;

    @Column(name = "password_digest", nullable = false, length = 255)
    private String passwordDigest;

    @Column(name = "change_password_token", length = 255)
    private String changePasswordToken;

    @Column(nullable = false, length = 50)
    private String role;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    public Auth() {}

    public Auth(String id, String credential, String passwordDigest, String role) {
        this.id = id;
        this.credential = credential;
        this.passwordDigest = passwordDigest;
        this.role = role;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getCredential() { return credential; }
    public void setCredential(String credential) { this.credential = credential; }

    public String getPasswordDigest() { return passwordDigest; }
    public void setPasswordDigest(String passwordDigest) { this.passwordDigest = passwordDigest; }

    public String getChangePasswordToken() { return changePasswordToken; }
    public void setChangePasswordToken(String changePasswordToken) { this.changePasswordToken = changePasswordToken; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}