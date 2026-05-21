package com.kavyainfoweb.workforce.dto;

import lombok.*;

/**
 * Auth Response DTO - Contains user and token information
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuthResponseDTO {
    private String message;
    private String token;
    private String refreshToken;
    private UserDTO user;
    private Boolean success;
}
