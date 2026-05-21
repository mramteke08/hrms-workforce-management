package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.entity.Leave;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.service.LeaveService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
public class LeaveController {

    private final LeaveService leaveService;

    private Long currentUserId(Authentication authentication) {
        return ((User) authentication.getPrincipal()).getId();
    }

    @PostMapping("/apply")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Leave>> apply(@RequestBody Leave leave, Authentication authentication) {
        Leave savedLeave = leaveService.applyLeave(currentUserId(authentication), leave);
        return ResponseEntity.ok(ApiResponseDTO.success("Leave request submitted", savedLeave));
    }

    @GetMapping("/history")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<Leave>>> history(Authentication authentication) {
        return ResponseEntity.ok(ApiResponseDTO.success("Leave history retrieved", leaveService.getLeavesByEmployee(currentUserId(authentication))));
    }

    @GetMapping("/pending")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<Leave>>> pending() {
        return ResponseEntity.ok(ApiResponseDTO.success("Pending leaves retrieved", leaveService.getPendingLeaves()));
    }

    @PutMapping("/{leaveId}/approve")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Leave>> approve(@PathVariable Long leaveId, Authentication authentication) {
        return ResponseEntity.ok(ApiResponseDTO.success("Leave approved", leaveService.approveLeave(leaveId, currentUserId(authentication))));
    }

    @PutMapping("/{leaveId}/reject")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Leave>> reject(@PathVariable Long leaveId, @RequestBody Map<String, String> request) {
        return ResponseEntity.ok(ApiResponseDTO.success("Leave rejected", leaveService.rejectLeave(leaveId, request.getOrDefault("reason", "Not approved"))));
    }

    @GetMapping("/balance")
    @PreAuthorize("hasAnyRole('EMPLOYEE', 'MANAGER', 'HR_ADMIN', 'SUPER_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<Map<String, Integer>>> balance(Authentication authentication) {
        Long employeeId = currentUserId(authentication);
        return ResponseEntity.ok(ApiResponseDTO.success("Leave balance retrieved", Map.of(
                "CASUAL", leaveService.getLeaveBalance(employeeId, Leave.LeaveType.CASUAL),
                "SICK", leaveService.getLeaveBalance(employeeId, Leave.LeaveType.SICK),
                "EARNED", leaveService.getLeaveBalance(employeeId, Leave.LeaveType.EARNED)
        )));
    }

    @GetMapping("/types")
    public ResponseEntity<ApiResponseDTO<List<String>>> types() {
        List<String> types = Arrays.stream(Leave.LeaveType.values()).map(Enum::name).toList();
        return ResponseEntity.ok(ApiResponseDTO.success("Leave types retrieved", types));
    }
}
