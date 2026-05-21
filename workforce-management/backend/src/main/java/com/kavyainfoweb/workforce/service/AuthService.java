package com.kavyainfoweb.workforce.service;

import com.kavyainfoweb.workforce.dto.AuthResponseDTO;
import com.kavyainfoweb.workforce.dto.LoginRequestDTO;
import com.kavyainfoweb.workforce.dto.UserDTO;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.security.JwtProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Authentication Service
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final JwtProvider jwtProvider;
    private final UserService userService;

    @Transactional
    public AuthResponseDTO login(LoginRequestDTO loginRequest) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(
                            loginRequest.getEmail(),
                            loginRequest.getPassword()
                    )
            );

            User user = userService.getUserByEmail(loginRequest.getEmail());
            userService.updateLastLoginTime(loginRequest.getEmail());

            String token = jwtProvider.generateToken(authentication);
            String refreshToken = jwtProvider.generateRefreshToken(loginRequest.getEmail());

            return AuthResponseDTO.builder()
                    .success(true)
                    .message("Login successful")
                    .token(token)
                    .refreshToken(refreshToken)
                    .user(UserDTO.fromEntity(user))
                    .build();

        } catch (AuthenticationException e) {
            log.error("Authentication failed for user: {}", loginRequest.getEmail());
            throw new BadCredentialsException("Invalid email or password");
        }
    }

    @Transactional
    public AuthResponseDTO register(User user) {
        User savedUser = userService.createUser(user);
        String token = jwtProvider.generateToken(savedUser.getEmail());
        String refreshToken = jwtProvider.generateRefreshToken(savedUser.getEmail());

        return AuthResponseDTO.builder()
                .success(true)
                .message("Registration successful")
                .token(token)
                .refreshToken(refreshToken)
                .user(UserDTO.fromEntity(savedUser))
                .build();
    }

    public AuthResponseDTO refreshToken(String refreshToken) {
        if (!jwtProvider.validateToken(refreshToken)) {
            throw new BadCredentialsException("Invalid refresh token");
        }

        String email = jwtProvider.getEmailFromToken(refreshToken);
        User user = userService.getUserByEmail(email);

        String newToken = jwtProvider.generateToken(email);

        return AuthResponseDTO.builder()
                .success(true)
                .message("Token refreshed successfully")
                .token(newToken)
                .refreshToken(refreshToken)
                .user(UserDTO.fromEntity(user))
                .build();
    }
}
