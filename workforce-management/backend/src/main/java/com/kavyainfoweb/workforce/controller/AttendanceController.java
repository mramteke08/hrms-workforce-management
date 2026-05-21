package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.dto.AttendanceDTO;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Attendance Controller
 */
@Slf4j
@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    private Long currentUserId(Authentication authentication) {
        User user = (User) authentication.getPrincipal();
        return user.getId();
    }

    @PostMapping("/punch-in")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<AttendanceDTO>> punchIn(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {
        try {
            Long userId = currentUserId(authentication);
            String location = (String) request.getOrDefault("location", "Office");
            Double latitude = ((Number) request.getOrDefault("latitude", 0)).doubleValue();
            Double longitude = ((Number) request.getOrDefault("longitude", 0)).doubleValue();

            AttendanceDTO response = attendanceService.punchIn(userId, location, latitude, longitude);
            return ResponseEntity.ok(ApiResponseDTO.success("Punched in successfully", response));
        } catch (Exception e) {
            log.error("Punch in failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @PostMapping("/punch-out")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<AttendanceDTO>> punchOut(
            @RequestBody Map<String, Object> request,
            Authentication authentication) {
        try {
            Long userId = currentUserId(authentication);
            String location = (String) request.getOrDefault("location", "Office");
            Double latitude = ((Number) request.getOrDefault("latitude", 0)).doubleValue();
            Double longitude = ((Number) request.getOrDefault("longitude", 0)).doubleValue();

            AttendanceDTO response = attendanceService.punchOut(userId, location, latitude, longitude);
            return ResponseEntity.ok(ApiResponseDTO.success("Punched out successfully", response));
        } catch (Exception e) {
            log.error("Punch out failed: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @GetMapping("/today")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<AttendanceDTO>> getTodayAttendance(
            Authentication authentication) {
        try {
            Long userId = currentUserId(authentication);
            AttendanceDTO response = attendanceService.getTodayAttendance(userId);
            return ResponseEntity.ok(ApiResponseDTO.success("Today's attendance retrieved", response));
        } catch (Exception e) {
            log.error("Failed to get today's attendance: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(ApiResponseDTO.error("Attendance record not found"));
        }
    }

    @GetMapping("/history")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getAttendanceHistory(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            Authentication authentication) {
        try {
            Long userId = currentUserId(authentication);
            List<AttendanceDTO> response = attendanceService.getAttendanceHistory(userId, startDate, endDate);
            return ResponseEntity.ok(ApiResponseDTO.success("Attendance history retrieved", response));
        } catch (Exception e) {
            log.error("Failed to get attendance history: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @GetMapping("/monthly")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<AttendanceDTO>>> getMonthlyAttendance(
            @RequestParam int year,
            @RequestParam int month,
            Authentication authentication) {
        try {
            Long userId = currentUserId(authentication);
            List<AttendanceDTO> response = attendanceService.getMonthlyAttendance(userId, year, month);
            return ResponseEntity.ok(ApiResponseDTO.success("Monthly attendance retrieved", response));
        } catch (Exception e) {
            log.error("Failed to get monthly attendance: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @PostMapping("/break-start")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<String>> startBreak(
            @RequestParam Long attendanceId) {
        try {
            attendanceService.startBreak(attendanceId);
            return ResponseEntity.ok(ApiResponseDTO.success("Break started", "SUCCESS"));
        } catch (Exception e) {
            log.error("Failed to start break: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }

    @PostMapping("/break-end")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<String>> endBreak(
            @RequestParam Long attendanceId) {
        try {
            attendanceService.endBreak(attendanceId);
            return ResponseEntity.ok(ApiResponseDTO.success("Break ended", "SUCCESS"));
        } catch (Exception e) {
            log.error("Failed to end break: {}", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponseDTO.error(e.getMessage()));
        }
    }
}
