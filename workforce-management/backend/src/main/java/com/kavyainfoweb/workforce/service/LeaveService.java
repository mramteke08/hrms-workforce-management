package com.kavyainfoweb.workforce.service;

import com.kavyainfoweb.workforce.entity.Leave;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.repository.LeaveRepository;
import com.kavyainfoweb.workforce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

/**
 * Leave Service - Manages leave requests and approvals
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class LeaveService {

    private final LeaveRepository leaveRepository;
    private final UserRepository userRepository;

    @Transactional
    public Leave applyLeave(Long employeeId, Leave leave) {
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        leave.setEmployee(employee);
        leave.setStatus(Leave.LeaveStatus.PENDING);
        
        // Calculate number of days
        long daysBetween = ChronoUnit.DAYS.between(leave.getLeaveStartDate(), leave.getLeaveEndDate());
        leave.setNumberOfDays((int) daysBetween + 1);

        return leaveRepository.save(leave);
    }

    public List<Leave> getLeavesByEmployee(Long employeeId) {
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        return leaveRepository.findByEmployee(employee);
    }

    public List<Leave> getPendingLeaves() {
        return leaveRepository.findPendingLeaves();
    }

    @Transactional
    public Leave approveLeave(Long leaveId, Long approverId) {
        Leave leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        User approver = userRepository.findById(approverId)
                .orElseThrow(() -> new RuntimeException("Approver not found"));

        leave.setStatus(Leave.LeaveStatus.APPROVED);
        leave.setApprover(approver);
        leave.setApprovalDate(java.time.LocalDateTime.now());

        return leaveRepository.save(leave);
    }

    @Transactional
    public Leave rejectLeave(Long leaveId, String rejectionReason) {
        Leave leave = leaveRepository.findById(leaveId)
                .orElseThrow(() -> new RuntimeException("Leave not found"));

        leave.setStatus(Leave.LeaveStatus.REJECTED);
        leave.setRejectionReason(rejectionReason);

        return leaveRepository.save(leave);
    }

    public int getLeaveBalance(Long employeeId, Leave.LeaveType leaveType) {
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        int approved = leaveRepository.countApprovedLeavesThisYear(employee, leaveType);
        int total = getAnnualLeaveLimit(leaveType);
        return total - approved;
    }

    public List<Leave> getCurrentLeaves(Long employeeId) {
        User employee = userRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));
        return leaveRepository.findCurrentLeaves(employee);
    }

    private int getAnnualLeaveLimit(Leave.LeaveType leaveType) {
        return switch (leaveType) {
            case CASUAL -> 12;
            case SICK -> 6;
            case EARNED -> 30;
            case UNPAID -> 0;
            case MATERNITY, PATERNITY -> 90;
            case COMPENSATORY -> 10;
        };
    }
}
