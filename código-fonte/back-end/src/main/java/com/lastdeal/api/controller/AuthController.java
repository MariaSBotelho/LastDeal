package com.lastdeal.api.controller;

import com.lastdeal.api.dto.request.LoginRequest;
import com.lastdeal.api.dto.request.RegisterRequest;
import com.lastdeal.api.dto.response.LoginResponse;
import com.lastdeal.api.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<Void> register(@RequestBody RegisterRequest request) { authService.register(request); return ResponseEntity.status(HttpStatus.CREATED).build(); }

    // POST /api/auth/login
    @PostMapping("/login")
    public ResponseEntity login(@RequestBody LoginRequest request) {
        try {
            LoginResponse response = authService.authenticate(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException ex) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ex.getMessage());
        }
    }
}