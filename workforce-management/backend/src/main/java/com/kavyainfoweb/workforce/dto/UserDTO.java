package com.kavyainfoweb.workforce.dto;

import com.kavyainfoweb.workforce.entity.User;
import lombok.*;

import java.time.LocalDateTime;

/**
 * User Response DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Long id;
    private String email;
    private String name;
    private String phone;
    private String profileImageUrl;
    private String role;
    private String department;
    private String designationDescription;
    private LocalDateTime joiningDate;
    private Boolean active;
    private LocalDateTime createdAt;

    public static UserDTO fromEntity(User user) {
        return UserDTO.builder()
                .id(user.getId())
                .email(user.getEmail())
                .name(user.getName())
                .phone(user.getPhone())
                .profileImageUrl(user.getProfileImageUrl())
                .role(user.getRole().name())
                .department(user.getDepartment() != null ? user.getDepartment().getName() : null)
                .designationDescription(user.getDesignationDescription())
                .joiningDate(user.getJoiningDate())
                .active(user.getActive())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
