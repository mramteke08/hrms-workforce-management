package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.dto.UserDTO;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<UserDTO>> me(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return ResponseEntity.ok(ApiResponseDTO.success("Profile retrieved", UserDTO.fromEntity(user)));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<UserDTO>>> employees() {
        return ResponseEntity.ok(ApiResponseDTO.success("Employees retrieved", userService.getAllEmployees()));
    }

    @GetMapping("/online")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<UserDTO>>> onlineEmployees() {
        return ResponseEntity.ok(ApiResponseDTO.success("Online employees retrieved", userService.getOnlineEmployees()));
    }
}
