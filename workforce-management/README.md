# Kavya Infoweb - Premium Workforce Management & Employee Attendance System

## Project Overview

This is a **production-ready, enterprise-level** workforce management and employee attendance system built for Kavya Infoweb Pvt Ltd. It's a futuristic, premium SaaS-style application with modern UI/UX, real-time features, and comprehensive workforce management capabilities.

## Features

### ✅ Core Features Implemented

#### 1. **Authentication System**
- Secure JWT-based authentication
- Employee and Admin roles
- Registration and Login
- Password reset functionality
- Session management
- Remember me functionality

#### 2. **Employee Dashboard**
- Real-time punch in/out timer
- Daily work summary
- Attendance percentage
- Leave balance
- Upcoming holidays
- Weekly productivity charts
- Live working timer with break tracking

#### 3. **Attendance Management**
- Automatic punch in/out
- Break tracking
- Work duration calculation
- Late login detection
- Early checkout detection
- Attendance history
- Monthly calendar view
- Correction requests

#### 4. **Real-time Timer System**
- Live working hour timer
- Break timer functionality
- Auto inactivity detection
- Real-time updates via WebSocket

#### 5. **Leave Management**
- Apply for leaves
- Multiple leave types (Casual, Sick, Earned, Unpaid, Maternity, Paternity, Compensatory)
- Leave approval/rejection workflow
- Leave balance tracking
- Leave history

#### 6. **Admin Dashboard**
- Total employee count
- Present/Absent/On Leave statistics
- Attendance trends
- Department analytics
- Work hours reports
- Employee management
- Live online employees

#### 7. **Analytics & Reports**
- Daily, weekly, monthly reports
- Attendance analytics
- Productivity charts
- Department analytics
- Export to PDF/Excel
- Work hour analysis

#### 8. **Employee Profile**
- Profile information management
- Skills management
- Document uploads
- Profile image
- Contact details

#### 9. **Notification System**
- Real-time notifications
- Late login alerts
- Missing punch-out warnings
- Leave approval notifications
- Browser notifications

#### 10. **Security Features**
- Password hashing with BCrypt
- Spring Security integration
- Role-based access control (RBAC)
- JWT token validation
- Input validation
- CORS protection

### 🚀 Tech Stack

**Frontend:**
- React.js 18.2
- Tailwind CSS 3
- ShadCN UI Components
- Framer Motion (animations)
- Axios (HTTP client)
- React Router DOM
- FullCalendar
- Recharts (data visualization)
- Socket.IO Client (real-time)
- Zustand (state management)

**Backend:**
- Spring Boot 3.1.5
- Spring Security
- Spring Data JPA
- Hibernate ORM
- JWT (JSON Web Tokens)
- MySQL 8.0
- Maven
- WebSocket (real-time communication)

**Database:**
- MySQL 8.0
- Optimized indexes
- Normalized schema
- Views for analytics

## Project Structure

```
workforce-management/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── MainLayout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   ├── cards/
│   │   │   │   └── StatCard.jsx
│   │   │   └── attendance/
│   │   │       └── AttendanceTimer.jsx
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── LoginPage.jsx
│   │   │   │   ├── RegisterPage.jsx
│   │   │   │   ├── ForgotPasswordPage.jsx
│   │   │   │   └── ResetPasswordPage.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── EmployeeDashboard.jsx
│   │   │   │   └── AdminDashboard.jsx
│   │   │   ├── attendance/
│   │   │   │   └── AttendancePage.jsx
│   │   │   ├── calendar/
│   │   │   │   └── CalendarPage.jsx
│   │   │   ├── leave/
│   │   │   │   └── LeavePage.jsx
│   │   │   ├── reports/
│   │   │   │   └── ReportsPage.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── attendanceService.js
│   │   │   ├── leaveService.js
│   │   │   ├── employeeService.js
│   │   │   └── analyticsService.js
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useTimer.js
│   │   │   ├── useForm.js
│   │   │   └── useLocalStorage.js
│   │   ├── context/
│   │   │   └── store.js (Zustand stores)
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── styles/
│   │   │   └── globals.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/kavyainfoweb/workforce/
│   │   │   │       ├── WorkforceManagementApplication.java
│   │   │   │       ├── controller/
│   │   │   │       │   ├── AuthController.java
│   │   │   │       │   └── AttendanceController.java
│   │   │   │       ├── service/
│   │   │   │       │   ├── UserService.java
│   │   │   │       │   ├── AuthService.java
│   │   │   │       │   └── AttendanceService.java
│   │   │   │       ├── repository/
│   │   │   │       │   ├── UserRepository.java
│   │   │   │       │   ├── AttendanceRepository.java
│   │   │   │       │   └── LeaveRepository.java
│   │   │   │       ├── entity/
│   │   │   │       │   ├── User.java
│   │   │   │       │   ├── Attendance.java
│   │   │   │       │   ├── Leave.java
│   │   │   │       │   ├── Department.java
│   │   │   │       │   ├── Break.java
│   │   │   │       │   ├── Holiday.java
│   │   │   │       │   ├── Notification.java
│   │   │   │       │   └── ActivityLog.java
│   │   │   │       ├── dto/
│   │   │   │       │   ├── UserDTO.java
│   │   │   │       │   ├── AttendanceDTO.java
│   │   │   │       │   ├── LoginRequestDTO.java
│   │   │   │       │   ├── AuthResponseDTO.java
│   │   │   │       │   └── ApiResponseDTO.java
│   │   │   │       ├── security/
│   │   │   │       │   ├── JwtProvider.java
│   │   │   │       │   └── JwtAuthenticationFilter.java
│   │   │   │       ├── config/
│   │   │   │       │   └── SecurityConfig.java
│   │   │   │       └── exception/
│   │   │   │           ├── GlobalExceptionHandler.java
│   │   │   │           └── ResourceNotFoundException.java
│   │   │   └── resources/
│   │   │       └── application.yml
│   │   └── test/
│   ├── pom.xml
│   └── target/
├── database/
│   └── schema.sql
├── docs/
│   ├── API_DOCUMENTATION.md
│   ├── SETUP_GUIDE.md
│   └── README.md
└── .gitignore
```

## Installation & Setup

### Prerequisites
- Node.js 16+ and npm
- Java 17+
- Maven 3.8+
- MySQL 8.0+
- Git

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Frontend will be available at `http://localhost:5173`

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Update database configuration in application.yml
# - Change database URL
# - Update username and password
# - Change JWT secret

# Build project
mvn clean install

# Run Spring Boot application
mvn spring-boot:run
```

Backend will be available at `http://localhost:8080/api`

### Database Setup

```bash
# Import database schema
mysql -u root -p < database/schema.sql

# Or manually run the SQL file through MySQL Workbench
```

## API Documentation

### Authentication Endpoints

```
POST /api/auth/login
- Request: { email: string, password: string, rememberMe?: boolean }
- Response: { success: boolean, token: string, user: UserDTO }

POST /api/auth/register
- Request: { name, email, password, phone, department }
- Response: { success: boolean, token: string, user: UserDTO }

POST /api/auth/refresh
- Request: Authorization header with refresh token
- Response: { success: boolean, token: string }

POST /api/auth/verify
- Request: Authorization header
- Response: { success: boolean, message: string }
```

### Attendance Endpoints

```
POST /api/attendance/punch-in
- Request: { location: string, latitude: number, longitude: number }
- Response: { success: boolean, data: AttendanceDTO }

POST /api/attendance/punch-out
- Request: { location: string, latitude: number, longitude: number }
- Response: { success: boolean, data: AttendanceDTO }

GET /api/attendance/today
- Response: { success: boolean, data: AttendanceDTO }

GET /api/attendance/history?startDate=2024-01-01&endDate=2024-01-31
- Response: { success: boolean, data: AttendanceDTO[] }

GET /api/attendance/monthly?year=2024&month=1
- Response: { success: boolean, data: AttendanceDTO[] }

POST /api/attendance/break-start?attendanceId=1
GET /api/attendance/break-end?attendanceId=1
```

## Color Palette

### Primary Colors
- Deep Navy Blue: `#0B1F3A`
- Royal Blue: `#1976D2`
- Soft Cyan: `#4FC3F7`

### Background
- Soft gradient dark background
- White/light gray cards with glassmorphism

### Accents
- Soft blue glow
- Elegant gradient borders

## UI Design Principles

✨ **Premium, Futuristic, Minimal**
- No flashy UI
- Subtle animations
- Professional spacing
- Clean typography
- Smooth transitions
- Glassmorphism effects

## Performance Optimization

- Lazy loading of components
- Optimized API calls
- Responsive rendering
- Fast dashboard loading
- Skeleton loaders
- Efficient state management with Zustand

## Security Features

✅ **Implemented:**
- JWT-based authentication
- Password hashing (BCrypt)
- Role-based access control
- CORS configuration
- Input validation
- Secure REST APIs
- Session management

## Development Commands

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run linter
```

### Backend
```bash
mvn clean install    # Clean and build
mvn spring-boot:run  # Run application
mvn clean package    # Create JAR file
mvn test            # Run tests
```

## Default Demo Credentials

**Employee:**
- Email: `employee@kavya.com`
- Password: `Demo@123`

**Admin:**
- Email: `admin@kavya.com`
- Password: `Admin@123`

## Future Enhancements

- [ ] Mobile app (React Native)
- [ ] AI-powered productivity insights
- [ ] Advanced reporting with data exports
- [ ] Integration with payroll system
- [ ] Biometric attendance
- [ ] Geofencing for attendance
- [ ] Multi-language support
- [ ] Video conferencing integration
- [ ] Email notifications
- [ ] SMS alerts

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

For support, email support@kavyainfoweb.com or open an issue in the repository.

## License

This project is proprietary software owned by Kavya Infoweb Pvt Ltd.

---

**Built with ❤️ for Kavya Infoweb Pvt Ltd**

*A premium, enterprise-level workforce management solution.*
