package com.kavyainfoweb.workforce.service;

import com.kavyainfoweb.workforce.dto.AttendanceDTO;
import com.kavyainfoweb.workforce.entity.Attendance;
import com.kavyainfoweb.workforce.entity.Break;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.repository.AttendanceRepository;
import com.kavyainfoweb.workforce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * Attendance Service - Manages attendance records and punch in/out
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    @Transactional
    public AttendanceDTO punchIn(Long userId, String location, Double latitude, Double longitude) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate today = LocalDate.now();
        Optional<Attendance> existingAttendance = attendanceRepository.findByUserAndAttendanceDate(user, today);

        Attendance attendance;
        if (existingAttendance.isPresent()) {
            attendance = existingAttendance.get();
            if (attendance.getPunchInTime() != null) {
                throw new RuntimeException("Already punched in today");
            }
        } else {
            attendance = Attendance.builder()
                    .user(user)
                    .attendanceDate(today)
                    .status(Attendance.AttendanceStatus.PRESENT)
                    .build();
        }

        attendance.setPunchInTime(LocalTime.now());
        attendance.setLocation(location);
        attendance.setLatitude(latitude);
        attendance.setLongitude(longitude);
        attendance.setIsLate(isLateLogin(LocalTime.now()));

        attendanceRepository.save(attendance);
        return AttendanceDTO.fromEntity(attendance);
    }

    @Transactional
    public AttendanceDTO punchOut(Long userId, String location, Double latitude, Double longitude) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDate today = LocalDate.now();
        Attendance attendance = attendanceRepository.findByUserAndAttendanceDate(user, today)
                .orElseThrow(() -> new RuntimeException("No punch in record found for today"));

        if (attendance.getPunchOutTime() != null) {
            throw new RuntimeException("Already punched out today");
        }

        attendance.setPunchOutTime(LocalTime.now());
        attendance.setLocation(location);
        attendance.setLatitude(latitude);
        attendance.setLongitude(longitude);

        // Calculate work hours
        if (attendance.getPunchInTime() != null) {
            long minutes = ChronoUnit.MINUTES.between(
                    attendance.getPunchInTime(),
                    attendance.getPunchOutTime()
            );
            double hours = minutes / 60.0;
            attendance.setWorkHoursSpent(hours);
            attendance.setIsEarlyCheckout(isEarlyCheckout(attendance.getPunchOutTime()));
        }

        attendanceRepository.save(attendance);
        return AttendanceDTO.fromEntity(attendance);
    }

    public AttendanceDTO getTodayAttendance(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Optional<Attendance> attendance = attendanceRepository.findTodayAttendance(user);
        return attendance.map(AttendanceDTO::fromEntity).orElse(null);
    }

    public List<AttendanceDTO> getAttendanceHistory(Long userId, LocalDate startDate, LocalDate endDate) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return attendanceRepository.findByUserAndAttendanceDateBetween(user, startDate, endDate)
                .stream()
                .map(AttendanceDTO::fromEntity)
                .collect(Collectors.toList());
    }

    public List<AttendanceDTO> getMonthlyAttendance(Long userId, int year, int month) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return attendanceRepository.findMonthlyAttendance(user, month, year)
                .stream()
                .map(AttendanceDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional
    public void startBreak(Long attendanceId) {
        Attendance attendance = attendanceRepository.findById(attendanceId)
                .orElseThrow(() -> new RuntimeException("Attendance record not found"));

        Break breakRecord = Break.builder()
                .attendance(attendance)
                .breakStartTime(java.time.LocalDateTime.now())
                .breakType("BREAK")
                .build();

        attendance.getBreaks().add(breakRecord);
        attendanceRepository.save(attendance);
    }

    @Transactional
    public void endBreak(Long attendanceId) {
        Attendance attendance = attendanceRepository.findById(attendanceId)
                .orElseThrow(() -> new RuntimeException("Attendance record not found"));

        if (attendance.getBreaks().isEmpty()) {
            throw new RuntimeException("No active break found");
        }

        Break lastBreak = attendance.getBreaks().get(attendance.getBreaks().size() - 1);
        if (lastBreak.getBreakEndTime() != null) {
            throw new RuntimeException("Break already ended");
        }

        lastBreak.setBreakEndTime(java.time.LocalDateTime.now());
        long breakDurationMinutes = ChronoUnit.MINUTES.between(
                lastBreak.getBreakStartTime(),
                lastBreak.getBreakEndTime()
        );
        lastBreak.setBreakDurationMinutes((double) breakDurationMinutes);

        attendanceRepository.save(attendance);
    }

    public double getAttendancePercentage(Long userId, int month, int year) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Attendance> attendances = attendanceRepository.findMonthlyAttendance(user, month, year);
        long presentDays = attendances.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT || a.getStatus() == Attendance.AttendanceStatus.WFH)
                .count();

        int totalWorkingDays = 22; // Assuming 22 working days per month
        return (presentDays / (double) totalWorkingDays) * 100;
    }

    private boolean isLateLogin(LocalTime punchInTime) {
        LocalTime officialStartTime = LocalTime.of(9, 0);
        return punchInTime.isAfter(officialStartTime);
    }

    private boolean isEarlyCheckout(LocalTime punchOutTime) {
        LocalTime officialEndTime = LocalTime.of(18, 0);
        return punchOutTime.isBefore(officialEndTime);
    }
}
