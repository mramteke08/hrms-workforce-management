package com.kavyainfoweb.workforce.repository;

import com.kavyainfoweb.workforce.entity.HrmsRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HrmsRecordRepository extends JpaRepository<HrmsRecord, Long> {
    List<HrmsRecord> findByModuleOrderByCreatedAtDesc(HrmsRecord.HrmsModule module);

    long countByModule(HrmsRecord.HrmsModule module);

    long countByModuleAndStatus(HrmsRecord.HrmsModule module, HrmsRecord.HrmsStatus status);
}
