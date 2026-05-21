package com.kavyainfoweb.workforce.dto;

import lombok.*;

/**
 * Login Request DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginRequestDTO {
    private String email;
    private String password;
    private Boolean rememberMe;
}
