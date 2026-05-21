package com.kavyainfoweb.workforce.service;

import com.kavyainfoweb.workforce.entity.Attendance;
import com.kavyainfoweb.workforce.entity.Leave;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.repository.AttendanceRepository;
import com.kavyainfoweb.workforce.repository.LeaveRepository;
import com.kavyainfoweb.workforce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

/**
 * Analytics Service - Generates reports and analytics
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AnalyticsService {

    private final AttendanceRepository attendanceRepository;
    private final LeaveRepository leaveRepository;
    private final UserRepository userRepository;

    public Map<String, Object> getDashboardAnalytics() {
        Map<String, Object> analytics = new HashMap<>();

        // Total employees
        long totalEmployees = userRepository.findByActive(true).stream()
                .filter(u -> u.getRole() != User.Role.ADMIN && u.getRole() != User.Role.SUPER_ADMIN && u.getRole() != User.Role.HR_ADMIN)
                .count();
        analytics.put("totalEmployees", totalEmployees);

        // Present today
        LocalDate today = LocalDate.now();
        long presentToday = attendanceRepository.findByAttendanceDateBetween(today, today).stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                .count();
        analytics.put("presentToday", presentToday);

        // On leave today
        long onLeaveToday = leaveRepository.findAll().stream()
                .filter(l -> l.getStatus() == Leave.LeaveStatus.APPROVED &&
                        !l.getLeaveStartDate().isAfter(today) &&
                        !l.getLeaveEndDate().isBefore(today))
                .count();
        analytics.put("onLeave", onLeaveToday);

        // Average work hours
        double avgWorkHours = attendanceRepository.findByAttendanceDateBetween(today, today).stream()
                .mapToDouble(a -> a.getWorkHoursSpent() != null ? a.getWorkHoursSpent() : 0)
                .average()
                .orElse(0);
        analytics.put("avgWorkHours", Math.round(avgWorkHours * 10.0) / 10.0);

        return analytics;
    }

    public Map<String, Object> getAttendanceAnalytics(LocalDate startDate, LocalDate endDate) {
        Map<String, Object> analytics = new HashMap<>();

        List<Attendance> attendances = attendanceRepository.findByAttendanceDateBetween(startDate, endDate);

        long presentCount = attendances.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                .count();
        long absentCount = attendances.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.ABSENT)
                .count();
        long wfhCount = attendances.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.WFH)
                .count();

        analytics.put("present", presentCount);
        analytics.put("absent", absentCount);
        analytics.put("wfh", wfhCount);
        analytics.put("total", attendances.size());

        return analytics;
    }

    public List<Map<String, Object>> getProductivityAnalytics(LocalDate startDate, LocalDate endDate) {
        List<Attendance> attendances = attendanceRepository.findByAttendanceDateBetween(startDate, endDate);
        Map<String, Double> dailyAverage = new TreeMap<>();

        attendances.forEach(a -> {
            String date = a.getAttendanceDate().toString();
            double hours = a.getWorkHoursSpent() != null ? a.getWorkHoursSpent() : 0;
            dailyAverage.put(date, dailyAverage.getOrDefault(date, 0.0) + hours);
        });

        return dailyAverage.entrySet().stream()
                .map(e -> {
                    Map<String, Object> entry = new HashMap<>();
                    entry.put("date", e.getKey());
                    entry.put("hours", e.getValue());
                    return entry;
                })
                .toList();
    }

    public Map<String, Long> getDepartmentAnalytics() {
        Map<String, Long> analytics = new HashMap<>();
        userRepository.findByActive(true).forEach(user -> {
            String dept = user.getDepartment() != null ? user.getDepartment().getName() : "Unassigned";
            analytics.put(dept, analytics.getOrDefault(dept, 0L) + 1);
        });
        return analytics;
    }
}
