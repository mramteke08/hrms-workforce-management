package com.kavyainfoweb.workforce.service;

import com.kavyainfoweb.workforce.dto.HrmsRecordDTO;
import com.kavyainfoweb.workforce.entity.HrmsRecord;
import com.kavyainfoweb.workforce.entity.User;
import com.kavyainfoweb.workforce.exception.ResourceNotFoundException;
import com.kavyainfoweb.workforce.repository.HrmsRecordRepository;
import com.kavyainfoweb.workforce.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class HrmsService {

    private final HrmsRecordRepository hrmsRecordRepository;
    private final UserRepository userRepository;

    public List<Map<String, Object>> getModules() {
        return Arrays.stream(HrmsRecord.HrmsModule.values())
                .map(module -> {
                    Map<String, Object> item = new HashMap<>();
                    item.put("code", module.name());
                    item.put("label", toLabel(module.name()));
                    item.put("totalRecords", hrmsRecordRepository.countByModule(module));
                    item.put("pendingApprovals", hrmsRecordRepository.countByModuleAndStatus(module, HrmsRecord.HrmsStatus.PENDING_APPROVAL));
                    return item;
                })
                .toList();
    }

    public List<HrmsRecordDTO> getRecords(HrmsRecord.HrmsModule module) {
        List<HrmsRecord> records = module == null
                ? hrmsRecordRepository.findAll()
                : hrmsRecordRepository.findByModuleOrderByCreatedAtDesc(module);

        return records.stream()
                .map(HrmsRecordDTO::fromEntity)
                .toList();
    }

    @Transactional
    public HrmsRecordDTO createRecord(HrmsRecordDTO request) {
        HrmsRecord record = new HrmsRecord();
        apply(request, record);
        return HrmsRecordDTO.fromEntity(hrmsRecordRepository.save(record));
    }

    @Transactional
    public HrmsRecordDTO updateRecord(Long id, HrmsRecordDTO request) {
        HrmsRecord record = hrmsRecordRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("HRMS record not found with id: " + id));
        apply(request, record);
        return HrmsRecordDTO.fromEntity(hrmsRecordRepository.save(record));
    }

    private void apply(HrmsRecordDTO request, HrmsRecord record) {
        record.setModule(HrmsRecord.HrmsModule.valueOf(request.getModule()));
        record.setTitle(request.getTitle());
        record.setDescription(request.getDescription());
        record.setStatus(request.getStatus() != null ? HrmsRecord.HrmsStatus.valueOf(request.getStatus()) : HrmsRecord.HrmsStatus.DRAFT);
        record.setAmount(request.getAmount());
        record.setEffectiveDate(request.getEffectiveDate());
        record.setDueDate(request.getDueDate());
        record.setPriority(request.getPriority());
        record.setNotes(request.getNotes());
        record.setEmployee(findUser(request.getEmployeeId()));
        record.setOwner(findUser(request.getOwnerId()));
    }

    private User findUser(Long id) {
        if (id == null) {
            return null;
        }
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    private String toLabel(String code) {
        String lower = code.toLowerCase().replace('_', ' ');
        return Character.toUpperCase(lower.charAt(0)) + lower.substring(1);
    }
}
