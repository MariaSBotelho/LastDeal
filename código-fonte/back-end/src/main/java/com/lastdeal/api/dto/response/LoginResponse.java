package com.lastdeal.api.dto.response;

public class LoginResponse {

    private String authId;
    private String credential;
    private String role;
    private String companyId;
    private String companyName;
    private String token;

    public LoginResponse() {}

    public LoginResponse(String authId, String credential, String role, String companyId, String companyName, String token) {
        this.authId = authId;
        this.credential = credential;
        this.role = role;
        this.companyId = companyId;
        this.companyName = companyName;
        this.token = token;
    }

    public String getAuthId() { return authId; }
    public String getCredential() { return credential; }
    public String getRole() { return role; }
    public String getCompanyId() { return companyId; }
    public String getCompanyName() { return companyName; }
    public String getToken() { return token; }
}