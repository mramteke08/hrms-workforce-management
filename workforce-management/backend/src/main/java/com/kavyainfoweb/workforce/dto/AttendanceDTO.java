package com.kavyainfoweb.workforce.dto;

import com.kavyainfoweb.workforce.entity.Attendance;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;

/**
 * Attendance Response DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceDTO {
    private Long id;
    private Long userId;
    private LocalDate attendanceDate;
    private LocalTime punchInTime;
    private LocalTime punchOutTime;
    private Double workHoursSpent;
    private Double breakTimeMinutes;
    private String status;
    private Boolean isLate;
    private Boolean isEarlyCheckout;
    private String location;

    public static AttendanceDTO fromEntity(Attendance attendance) {
        return AttendanceDTO.builder()
                .id(attendance.getId())
                .userId(attendance.getUser().getId())
                .attendanceDate(attendance.getAttendanceDate())
                .punchInTime(attendance.getPunchInTime())
                .punchOutTime(attendance.getPunchOutTime())
                .workHoursSpent(attendance.getWorkHoursSpent())
                .breakTimeMinutes(attendance.getBreakTimeMinutes())
                .status(attendance.getStatus().name())
                .isLate(attendance.getIsLate())
                .isEarlyCheckout(attendance.getIsEarlyCheckout())
                .location(attendance.getLocation())
                .build();
    }
}
