# Workforce Management System - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v16.0.0 or higher
- **npm**: v8.0.0 or higher
- **Java**: JDK 17 or higher
- **Maven**: v3.8.0 or higher
- **MySQL**: v8.0 or higher
- **Git**: Latest version

## Database Setup

### 1. Create MySQL Database

```sql
CREATE DATABASE workforce_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Import Schema

```bash
mysql -u root -p workflow_management < database/schema.sql
```

Or use MySQL Workbench:
- Right-click on your MySQL connection
- Select "Create Database..."
- Name it `workforce_management`
- Run the schema.sql file through File → Run SQL Script

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080/api
VITE_APP_NAME=Kavya Workforce Management
```

### 3. Start Development Server

```bash
npm run dev
```

The frontend will start at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Backend Setup

### 1. Configure Database Connection

Edit `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/workforce_management
    username: root              # Your MySQL username
    password: your_password     # Your MySQL password
```

### 2. Generate JWT Secret

Generate a strong JWT secret (minimum 256 bits):

```bash
# On Linux/Mac
openssl rand -base64 32

# On Windows PowerShell
[Convert]::ToBase64String((1..32 | ForEach-Object {[byte](Get-Random -Minimum 0 -Maximum 256)}))
```

Update the JWT secret in `application.yml`:

```yaml
jwt:
  secret: "your-generated-secret-key-here"
  expiration: 86400000        # 24 hours
  refresh-expiration: 604800000  # 7 days
```

### 3. Build Project

```bash
cd backend
mvn clean install
```

### 4. Run Application

```bash
mvn spring-boot:run
```

Or create a JAR and run:

```bash
mvn clean package
java -jar target/workforce-management-1.0.0.jar
```

The backend will start at `http://localhost:8080/api`

## CORS Configuration

The application is pre-configured to accept connections from:
- `http://localhost:5173` (Frontend dev server)
- `http://localhost:3000` (Alternative frontend port)

To add more origins, update `SecurityConfig.java`:

```java
configuration.setAllowedOrigins(Arrays.asList(
    "http://localhost:5173",
    "http://localhost:3000",
    "http://your-domain.com"  // Add your domain
));
```

## Troubleshooting

### Port Already in Use

**Frontend (5173):**
```bash
# Kill process on port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

**Backend (8080):**
```bash
# Kill process on port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8080 | xargs kill -9
```

### MySQL Connection Issues

Verify MySQL is running:

```bash
# Windows
mysql -u root -p -e "SELECT VERSION();"

# macOS
/usr/local/bin/mysql -u root -p -e "SELECT VERSION();"

# Linux
mysql -u root -p -e "SELECT VERSION();"
```

### JWT Authentication Errors

1. Verify JWT secret is properly configured
2. Check token expiration time
3. Ensure Authorization header format: `Bearer <token>`

### Database Schema Issues

If you encounter schema errors:

```bash
# Drop and recreate database
mysql -u root -p
DROP DATABASE workforce_management;
CREATE DATABASE workforce_management;
USE workforce_management;
source /path/to/database/schema.sql;
```

## Development Workflow

### Starting Both Frontend and Backend

**Terminal 1 - Backend:**
```bash
cd backend
mvn spring-boot:run
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### API Testing

Use Postman or similar tool to test APIs:

1. **Login Request:**
   ```
   POST http://localhost:8080/api/auth/login
   Content-Type: application/json

   {
       "email": "employee@kavya.com",
       "password": "Demo@123"
   }
   ```

2. **Punch In:**
   ```
   POST http://localhost:8080/api/attendance/punch-in
   Authorization: Bearer <token>
   Content-Type: application/json

   {
       "location": "Office",
       "latitude": 0,
       "longitude": 0
   }
   ```

## Production Deployment

### Frontend

```bash
npm run build
# Deploy dist/ folder to your web server or CDN
```

### Backend

```bash
mvn clean package
java -jar target/workforce-management-1.0.0.jar \
  --spring.datasource.url=jdbc:mysql://prod-db-host:3306/workforce_management \
  --spring.datasource.username=prod_user \
  --spring.datasource.password=prod_password \
  --jwt.secret=your-production-secret
```

Or use Docker:

```dockerfile
# Create Dockerfile in backend/
FROM openjdk:17-jdk-slim
COPY target/workforce-management-1.0.0.jar app.jar
ENTRYPOINT ["java","-jar","/app.jar"]
```

Build and run:
```bash
docker build -t workforce-management:1.0 .
docker run -p 8080:8080 -e SPRING_DATASOURCE_URL=jdbc:mysql://db:3306/workforce_management workforce-management:1.0
```

## Environment Variables

### Frontend
- `VITE_API_URL` - Backend API URL
- `VITE_APP_NAME` - Application name

### Backend
- `SPRING_DATASOURCE_URL` - Database URL
- `SPRING_DATASOURCE_USERNAME` - DB username
- `SPRING_DATASOURCE_PASSWORD` - DB password
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRATION` - Token expiration time (ms)

## Support & Documentation

- **API Docs**: See `API_DOCUMENTATION.md`
- **Code Comments**: All classes have comprehensive JavaDoc comments
- **Frontend Components**: React components have prop documentation

---

For additional help, contact: support@kavyainfoweb.com
