package com.kavyainfoweb.workforce;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.scheduling.annotation.EnableScheduling;

/**
 * Main Spring Boot Application Entry Point
 * Workforce Management & Employee Attendance System for Kavya Infoweb Pvt Ltd
 */
@SpringBootApplication
@EnableScheduling
public class WorkforceManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(WorkforceManagementApplication.class, args);
    }
}
