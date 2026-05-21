package com.kavyainfoweb.workforce.dto;

import com.kavyainfoweb.workforce.entity.HrmsRecord;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HrmsRecordDTO {
    private Long id;
    private String module;
    private String title;
    private String description;
    private String status;
    private Long employeeId;
    private String employeeName;
    private Long ownerId;
    private String ownerName;
    private BigDecimal amount;
    private LocalDate effectiveDate;
    private LocalDate dueDate;
    private String priority;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static HrmsRecordDTO fromEntity(HrmsRecord record) {
        return HrmsRecordDTO.builder()
                .id(record.getId())
                .module(record.getModule().name())
                .title(record.getTitle())
                .description(record.getDescription())
                .status(record.getStatus().name())
                .employeeId(record.getEmployee() != null ? record.getEmployee().getId() : null)
                .employeeName(record.getEmployee() != null ? record.getEmployee().getName() : null)
                .ownerId(record.getOwner() != null ? record.getOwner().getId() : null)
                .ownerName(record.getOwner() != null ? record.getOwner().getName() : null)
                .amount(record.getAmount())
                .effectiveDate(record.getEffectiveDate())
                .dueDate(record.getDueDate())
                .priority(record.getPriority())
                .notes(record.getNotes())
                .createdAt(record.getCreatedAt())
                .updatedAt(record.getUpdatedAt())
                .build();
    }
}
