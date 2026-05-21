package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.dto.AuthResponseDTO;
import com.kavyainfoweb.workforce.dto.LoginRequestDTO;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.service.AuthService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication Controller
 */
@Slf4j
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponseDTO<AuthResponseDTO>> login(@RequestBody LoginRequestDTO loginRequest) {
        log.info("Login attempt for user: {}", loginRequest.getEmail());
        try {
            AuthResponseDTO response = authService.login(loginRequest);
            return ResponseEntity.ok(ApiResponseDTO.success("Login successful", response));
        } catch (Exception e) {
            log.error("Login failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponseDTO.error("Invalid credentials"));
        }
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponseDTO<AuthResponseDTO>> register(@RequestBody User user) {
        log.info("Registration attempt for user: {}", user.getEmail());
        try {
            user.setRole(User.Role.EMPLOYEE);
            AuthResponseDTO response = authService.register(user);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(ApiResponseDTO.success("Registration successful", response));
        } catch (Exception e) {
            log.error("Registration failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponseDTO<AuthResponseDTO>> refreshToken(
            @RequestHeader("Authorization") String token) {
        try {
            String refreshToken = token.replace("Bearer ", "");
            AuthResponseDTO response = authService.refreshToken(refreshToken);
            return ResponseEntity.ok(ApiResponseDTO.success("Token refreshed", response));
        } catch (Exception e) {
            log.error("Token refresh failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponseDTO.error("Invalid token"));
        }
    }

    @GetMapping("/verify")
    public ResponseEntity<ApiResponseDTO<String>> verifyToken() {
        return ResponseEntity.ok(ApiResponseDTO.success("Token is valid", "VALID"));
    }
}
