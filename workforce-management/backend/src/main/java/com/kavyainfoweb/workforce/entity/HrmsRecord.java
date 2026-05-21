package com.kavyainfoweb.workforce.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Generic HRMS workflow record for hire-to-retire modules.
 */
@Entity
@Table(name = "hrms_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HrmsRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private HrmsModule module;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    @Builder.Default
    private HrmsStatus status = HrmsStatus.DRAFT;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private User employee;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    @Column
    private BigDecimal amount;

    @Column
    private LocalDate effectiveDate;

    @Column
    private LocalDate dueDate;

    @Column
    private String priority;

    @Column(columnDefinition = "TEXT")
    private String notes;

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

    public enum HrmsModule {
        CORE_HR,
        SHIFT,
        ATTENDANCE_REGULARIZATION,
        LEAVE_POLICY,
        PAYROLL,
        RECRUITMENT,
        ONBOARDING,
        PERFORMANCE,
        EXPENSE,
        HELPDESK,
        ASSET,
        ENGAGEMENT,
        LETTER,
        COMPLIANCE,
        TRAINING,
        EXIT
    }

    public enum HrmsStatus {
        DRAFT,
        OPEN,
        IN_PROGRESS,
        PENDING_APPROVAL,
        APPROVED,
        REJECTED,
        COMPLETED,
        CLOSED
    }
}
