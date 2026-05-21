-- Workforce Management System - MySQL Database Schema
-- Database for Kavya Infoweb Employee Attendance & Workforce Management

CREATE DATABASE IF NOT EXISTS workforce_management;
USE workforce_management;

-- Department Table
CREATE TABLE IF NOT EXISTS departments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    head_name VARCHAR(100),
    total_employees INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_name (name)
);

-- Users Table (Employees & Admins)
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    profile_image_url VARCHAR(500),
    role VARCHAR(32) NOT NULL,
    department_id BIGINT,
    designation_description VARCHAR(100),
    joining_date DATETIME,
    skills TEXT,
    active BOOLEAN DEFAULT TRUE,
    last_login_time DATETIME,
    remember_me BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES departments(id),
    INDEX idx_email (email),
    INDEX idx_role (role),
    INDEX idx_active (active),
    INDEX idx_department_id (department_id)
);

-- Attendance Table
CREATE TABLE IF NOT EXISTS attendance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    attendance_date DATE NOT NULL,
    punch_in_time TIME,
    punch_out_time TIME,
    work_hours_spent DECIMAL(5, 2),
    break_time_minutes DECIMAL(5, 2),
    status ENUM('PRESENT', 'ABSENT', 'HALF_DAY', 'WFH', 'LEAVE') NOT NULL,
    is_late BOOLEAN DEFAULT FALSE,
    is_early_checkout BOOLEAN DEFAULT FALSE,
    location VARCHAR(255),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    remarks TEXT,
    correction_requested BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, attendance_date),
    INDEX idx_user_id (user_id),
    INDEX idx_attendance_date (attendance_date),
    INDEX idx_status (status)
);

-- Breaks Table
CREATE TABLE IF NOT EXISTS breaks (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    attendance_id BIGINT NOT NULL,
    break_start_time DATETIME NOT NULL,
    break_end_time DATETIME,
    break_duration_minutes DECIMAL(5, 2),
    break_type VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attendance_id) REFERENCES attendance(id) ON DELETE CASCADE,
    INDEX idx_attendance_id (attendance_id)
);

-- Leave Types Table
CREATE TABLE IF NOT EXISTS leave_types (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    annual_limit INT DEFAULT 20,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Leaves Table
CREATE TABLE IF NOT EXISTS leaves (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    employee_id BIGINT NOT NULL,
    leave_start_date DATE NOT NULL,
    leave_end_date DATE NOT NULL,
    leave_type ENUM('CASUAL', 'SICK', 'EARNED', 'UNPAID', 'MATERNITY', 'PATERNITY', 'COMPENSATORY') NOT NULL,
    reason TEXT,
    status ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED') NOT NULL,
    approver_id BIGINT,
    approval_date DATETIME,
    rejection_reason TEXT,
    number_of_days INT,
    is_compensatory BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (approver_id) REFERENCES users(id),
    INDEX idx_employee_id (employee_id),
    INDEX idx_status (status),
    INDEX idx_leave_dates (leave_start_date, leave_end_date)
);

-- Holidays Table
CREATE TABLE IF NOT EXISTS holidays (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    holiday_date DATE NOT NULL UNIQUE,
    description TEXT,
    type VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_holiday_date (holiday_date)
);

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    notification_type VARCHAR(50),
    related_entity_type VARCHAR(50),
    related_entity_id BIGINT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_is_read (is_read)
);

-- Activity Logs Table
CREATE TABLE IF NOT EXISTS activity_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id BIGINT,
    changes LONGTEXT,
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user_id (user_id),
    INDEX idx_created_at (created_at)
);

-- Insert Sample Departments
INSERT INTO departments (name, description, head_name) VALUES
('Engineering', 'Software Development & Technical Team', 'Amit Kumar'),
('Sales', 'Sales & Business Development', 'Priya Sharma'),
('Marketing', 'Marketing & Communications', 'Rajesh Singh'),
('HR', 'Human Resources', 'Nisha Patel'),
('Finance', 'Finance & Accounting', 'Vikram Gupta');

-- Insert Sample Holidays for 2024-2025
INSERT INTO holidays (name, holiday_date, description, type) VALUES
('New Year', '2024-01-01', 'New Year Celebration', 'NATIONAL'),
('Republic Day', '2024-01-26', 'Indian Republic Day', 'NATIONAL'),
('Holi', '2024-03-25', 'Festival of Colors', 'NATIONAL'),
('Good Friday', '2024-03-29', 'Christian Festival', 'OPTIONAL'),
('Diwali', '2024-11-01', 'Festival of Lights', 'NATIONAL'),
('Christmas', '2024-12-25', 'Christmas Celebration', 'NATIONAL');

-- Insert Sample Admin User (Password: Admin@123 - hashed)
INSERT INTO users (email, password, name, phone, role, designation_description, active, department_id)
VALUES ('admin@kavya.com', '$2a$10$9/...', 'Admin User', '9876543210', 'ADMIN', 'System Administrator', TRUE, NULL);

-- Insert Sample Employee Users
INSERT INTO users (email, password, name, phone, role, designation_description, active, department_id, joining_date)
VALUES 
('employee1@kavya.com', '$2a$10$9/...', 'John Doe', '9876543211', 'EMPLOYEE', 'Senior Developer', TRUE, 1, NOW()),
('employee2@kavya.com', '$2a$10$9/...', 'Jane Smith', '9876543212', 'EMPLOYEE', 'Marketing Manager', TRUE, 3, NOW()),
('employee3@kavya.com', '$2a$10$9/...', 'Rajesh Kumar', '9876543213', 'EMPLOYEE', 'Sales Executive', TRUE, 2, NOW());

-- Create Views for Analytics
CREATE VIEW monthly_attendance_view AS
SELECT 
    u.id,
    u.email,
    u.name,
    MONTH(a.attendance_date) as month,
    YEAR(a.attendance_date) as year,
    COUNT(*) as total_days,
    SUM(CASE WHEN a.status = 'PRESENT' THEN 1 ELSE 0 END) as present_days,
    SUM(CASE WHEN a.status = 'ABSENT' THEN 1 ELSE 0 END) as absent_days,
    SUM(CASE WHEN a.status = 'WFH' THEN 1 ELSE 0 END) as wfh_days,
    AVG(a.work_hours_spent) as avg_work_hours
FROM users u
LEFT JOIN attendance a ON u.id = a.user_id
GROUP BY u.id, MONTH(a.attendance_date), YEAR(a.attendance_date);

-- Create Indexes for Performance
CREATE INDEX idx_users_role_active ON users(role, active);
CREATE INDEX idx_attendance_user_date ON attendance(user_id, attendance_date);
CREATE INDEX idx_leaves_employee_status ON leaves(employee_id, status);
CREATE INDEX idx_notifications_user_read ON notifications(user_id, is_read);

-- Enable Foreign Key Constraints
SET FOREIGN_KEY_CHECKS = 1;
