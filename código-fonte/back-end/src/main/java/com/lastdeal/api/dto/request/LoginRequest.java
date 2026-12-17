package com.lastdeal.api.dto.request;

public class LoginRequest {

    private String credential;
    private String password;

    public LoginRequest() {}

    public LoginRequest(String credential, String password) {
        this.credential = credential;
        this.password = password;
    }

    public String getCredential() { return credential; }
    public void setCredential(String credential) { this.credential = credential; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}