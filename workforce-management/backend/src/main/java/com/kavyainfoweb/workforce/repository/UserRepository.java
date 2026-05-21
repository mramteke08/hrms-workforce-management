package com.kavyainfoweb.workforce.repository;

import com.kavyainfoweb.workforce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    Optional<User> findById(Long id);
    List<User> findByActive(Boolean active);
    List<User> findByDepartmentId(Long departmentId);
    
    @Query("SELECT u FROM User u WHERE u.role IN ('SUPER_ADMIN', 'HR_ADMIN', 'ADMIN')")
    List<User> findAllAdmins();
    
    @Query("SELECT u FROM User u WHERE u.active = true AND u.lastLoginTime IS NOT NULL")
    List<User> findOnlineEmployees();
    
    boolean existsByEmail(String email);
}
