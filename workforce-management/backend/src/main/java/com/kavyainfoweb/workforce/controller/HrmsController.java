package com.kavyainfoweb.workforce.controller;

import com.kavyainfoweb.workforce.dto.ApiResponseDTO;
import com.kavyainfoweb.workforce.dto.HrmsRecordDTO;
import com.kavyainfoweb.workforce.entity.HrmsRecord;
import com.kavyainfoweb.workforce.service.HrmsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/hrms")
@RequiredArgsConstructor
public class HrmsController {

    private final HrmsService hrmsService;

    @GetMapping("/modules")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<Map<String, Object>>>> modules() {
        return ResponseEntity.ok(ApiResponseDTO.success("HRMS modules retrieved", hrmsService.getModules()));
    }

    @GetMapping("/records")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'MANAGER', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<List<HrmsRecordDTO>>> records(
            @RequestParam(required = false) HrmsRecord.HrmsModule module) {
        return ResponseEntity.ok(ApiResponseDTO.success("HRMS records retrieved", hrmsService.getRecords(module)));
    }

    @PostMapping("/records")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<HrmsRecordDTO>> create(@RequestBody HrmsRecordDTO request) {
        return ResponseEntity.ok(ApiResponseDTO.success("HRMS record created", hrmsService.createRecord(request)));
    }

    @PutMapping("/records/{id}")
    @PreAuthorize("hasAnyRole('SUPER_ADMIN', 'HR_ADMIN', 'ADMIN')")
    public ResponseEntity<ApiResponseDTO<HrmsRecordDTO>> update(@PathVariable Long id, @RequestBody HrmsRecordDTO request) {
        return ResponseEntity.ok(ApiResponseDTO.success("HRMS record updated", hrmsService.updateRecord(id, request)));
    }
}
