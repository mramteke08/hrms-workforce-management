package com.kavyainfoweb.workforce.repository;

import com.kavyainfoweb.workforce.entity.Attendance;
import com.kavyainfoweb.workforce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Attendance Repository
 */
@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    Optional<Attendance> findByUserAndAttendanceDate(User user, LocalDate date);
    List<Attendance> findByUserAndAttendanceDateBetween(User user, LocalDate startDate, LocalDate endDate);
    List<Attendance> findByAttendanceDateBetween(LocalDate startDate, LocalDate endDate);
    
    @Query("SELECT a FROM Attendance a WHERE a.user = :user AND a.attendanceDate = CURRENT_DATE")
    Optional<Attendance> findTodayAttendance(User user);
    
    @Query("SELECT a FROM Attendance a WHERE a.user = :user AND MONTH(a.attendanceDate) = :month AND YEAR(a.attendanceDate) = :year")
    List<Attendance> findMonthlyAttendance(User user, int month, int year);
}
