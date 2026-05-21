package com.kavyainfoweb.workforce.repository;

import com.kavyainfoweb.workforce.entity.Leave;
import com.kavyainfoweb.workforce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * Leave Repository
 */
@Repository
public interface LeaveRepository extends JpaRepository<Leave, Long> {
    List<Leave> findByEmployee(User employee);
    List<Leave> findByEmployeeAndStatus(User employee, Leave.LeaveStatus status);
    
    @Query("SELECT l FROM Leave l WHERE l.status = 'PENDING'")
    List<Leave> findPendingLeaves();
    
    @Query("SELECT l FROM Leave l WHERE l.employee = :employee AND l.leaveStartDate <= CURRENT_DATE AND l.leaveEndDate >= CURRENT_DATE")
    List<Leave> findCurrentLeaves(User employee);
    
    @Query("SELECT COUNT(l) FROM Leave l WHERE l.employee = :employee AND l.leaveType = :leaveType AND l.status = 'APPROVED' AND YEAR(l.leaveStartDate) = YEAR(CURRENT_DATE)")
    int countApprovedLeavesThisYear(User employee, Leave.LeaveType leaveType);
}
