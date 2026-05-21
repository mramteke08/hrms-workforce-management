package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * Analytics Controller - Provides analytics and reporting endpoints
 */
@Slf4j
@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/dashboard")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Map<String, Object>>> getDashboardAnalytics() {
        try {
            Map<String, Object> analytics = analyticsService.getDashboardAnalytics();
            return ResponseEntity.ok(ApiResponseDTO.success("Dashboard analytics retrieved", analytics));
        } catch (Exception e) {
            log.error("Failed to get dashboard analytics: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponseDTO.error("Failed to retrieve analytics"));
        }
    }

    @GetMapping("/attendance")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Map<String, Object>>> getAttendanceAnalytics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            Map<String, Object> analytics = analyticsService.getAttendanceAnalytics(startDate, endDate);
            return ResponseEntity.ok(ApiResponseDTO.success("Attendance analytics retrieved", analytics));
        } catch (Exception e) {
            log.error("Failed to get attendance analytics: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @GetMapping("/productivity")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<Map<String, Object>>>> getProductivityAnalytics(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        try {
            List<Map<String, Object>> analytics = analyticsService.getProductivityAnalytics(startDate, endDate);
            return ResponseEntity.ok(ApiResponseDTO.success("Productivity analytics retrieved", analytics));
        } catch (Exception e) {
            log.error("Failed to get productivity analytics: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @GetMapping("/department")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Map<String, Long>>> getDepartmentAnalytics() {
        try {
            Map<String, Long> analytics = analyticsService.getDepartmentAnalytics();
            return ResponseEntity.ok(ApiResponseDTO.success("Department analytics retrieved", analytics));
        } catch (Exception e) {
            log.error("Failed to get department analytics: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(ApiResponseDTO.error("Failed to retrieve analytics"));
        }
    }
}
