package com.kavyainfoweb.workforce.config;

import com.kavyainfoweb.workforce.entity.Department;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.repository.DepartmentRepository;
import com.kavyainfoweb.workforce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JdbcTemplate jdbcTemplate;

    @Bean
    CommandLineRunner seedDemoData() {
        return args -> {
            jdbcTemplate.execute("ALTER TABLE users MODIFY COLUMN role VARCHAR(32) NOT NULL");

            Department engineering = departmentRepository.findByName("Engineering")
                    .orElseGet(() -> departmentRepository.save(Department.builder()
                            .name("Engineering")
                            .description("Product engineering, web platforms, and delivery")
                            .headName("Kavya Infoweb Admin")
                            .totalEmployees(1)
                            .build()));

            if (!userRepository.existsByEmail("employee@kavya.com")) {
                userRepository.save(User.builder()
                        .email("employee@kavya.com")
                        .password(passwordEncoder.encode("Demo@123"))
                        .name("Kavya Employee")
                        .phone("+91 86003 46599")
                        .role(User.Role.EMPLOYEE)
                        .department(engineering)
                        .designationDescription("Software Engineer")
                        .joiningDate(LocalDateTime.now().minusMonths(4))
                        .skills("React, Spring Boot, MySQL, REST APIs")
                        .active(true)
                        .build());
            }

            if (!userRepository.existsByEmail("admin@kavya.com")) {
                userRepository.save(User.builder()
                        .email("admin@kavya.com")
                        .password(passwordEncoder.encode("Admin@123"))
                        .name("Kavya Admin")
                        .phone("+91 86003 46599")
                        .role(User.Role.ADMIN)
                        .department(engineering)
                        .designationDescription("HRMS Administrator")
                        .joiningDate(LocalDateTime.now().minusYears(1))
                        .skills("Workforce Analytics, HR Operations, Compliance")
                        .active(true)
                        .build());
            }

            if (!userRepository.existsByEmail("superadmin@kavya.com")) {
                userRepository.save(User.builder()
                        .email("superadmin@kavya.com")
                        .password(passwordEncoder.encode("Super@123"))
                        .name("Kavya Super Admin")
                        .phone("+91 86003 46599")
                        .role(User.Role.SUPER_ADMIN)
                        .department(engineering)
                        .designationDescription("Platform Owner")
                        .joiningDate(LocalDateTime.now().minusYears(2))
                        .skills("Governance, Security, Multi-company HRMS")
                        .active(true)
                        .build());
            }

            if (!userRepository.existsByEmail("hr@kavya.com")) {
                userRepository.save(User.builder()
                        .email("hr@kavya.com")
                        .password(passwordEncoder.encode("Hr@12345"))
                        .name("Kavya HR Admin")
                        .phone("+91 86003 46599")
                        .role(User.Role.HR_ADMIN)
                        .department(engineering)
                        .designationDescription("HR Operations Lead")
                        .joiningDate(LocalDateTime.now().minusMonths(18))
                        .skills("Payroll, Recruitment, Employee Experience")
                        .active(true)
                        .build());
            }

            if (!userRepository.existsByEmail("manager@kavya.com")) {
                userRepository.save(User.builder()
                        .email("manager@kavya.com")
                        .password(passwordEncoder.encode("Manager@123"))
                        .name("Kavya Manager")
                        .phone("+91 86003 46599")
                        .role(User.Role.MANAGER)
                        .department(engineering)
                        .designationDescription("Delivery Manager")
                        .joiningDate(LocalDateTime.now().minusMonths(10))
                        .skills("Team Planning, Approvals, Productivity")
                        .active(true)
                        .build());
            }
        };
    }
}
