package com.kavyainfoweb.workforce.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Attendance Entity - Records daily punch in/out and work sessions
 */
@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false)
    private LocalDate attendanceDate;

    @Column
    private LocalTime punchInTime;

    @Column
    private LocalTime punchOutTime;

    @Column
    private Double workHoursSpent;

    @Column
    private Double breakTimeMinutes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AttendanceStatus status;

    @Column
    private Boolean isLate;

    @Column
    private Boolean isEarlyCheckout;

    @Column
    private String location;

    @Column
    private Double latitude;

    @Column
    private Double longitude;

    @OneToMany(mappedBy = "attendance", cascade = CascadeType.ALL)
    @Builder.Default
    private List<Break> breaks = new ArrayList<>();

    @Column
    private String remarks;

    @Column
    @Builder.Default
    private Boolean correctionRequested = false;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum AttendanceStatus {
        PRESENT, ABSENT, HALF_DAY, WFH, LEAVE
    }
}
