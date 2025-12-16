# Quick Reference - Microservice Endpoints

## Base Configuration
```env
NEXT_PUBLIC_BASE_URL=http://localhost:9091
```

## Endpoint Pattern
```
http://localhost:9091/{service-name}/api/v1/{endpoint}
```

## Services Quick Reference

### 🔐 User Service
```
/user-service/api/v1/auth/login
/user-service/api/v1/auth/register
/user-service/api/v1/auth/verify-otp
/user-service/api/v1/users
```

### 📅 Appointment Service
```
/appointment-service/api/v1/appointments
/appointment-service/api/v1/work-orders
/appointment-service/api/v1/work-orders/employee
/appointment-service/api/v1/work-orders/{id}/status
/appointment-service/api/v1/service-templates
/appointment-service/api/v1/part-requests
```

### 🚗 Vehicle Management Service
```
/vehicle-management-service/api/v1/vehicles
```

### ⏱️ Employee Log Service
```
/employee-log-service/api/v1/time-logs
/employee-log-service/api/v1/time-logs/work-order/{id}
/employee-log-service/api/v1/time-logs/today/hours
```

### 💰 Payment Service
```
/payment-service/api/v1/payments
/payment-service/api/v1/payments/{id}
/payment-service/api/v1/payments/work-order/{id}
```

### 🔔 Notification Service
```
/notification-service/api/v1/notifications
/notification-service/api/v1/notifications/user/{id}
/notification-service/api/v1/notifications/user/{id}/unread
```

## Backend Services Ports
- Service Registry (Eureka): **8761**
- API Gateway: **9091** ⭐
- User Service: **8081**
- Vehicle Management: **8082**
- Appointment Service: **8083**
- Employee Log Service: **8084**
- Payment Service: **8085**
- Notification Service: **8086**

## Common Operations

### Login
```typescript
POST /user-service/api/v1/auth/login
Body: { email, password }
```

### Get Vehicles
```typescript
GET /vehicle-management-service/api/v1/vehicles
```

### Create Appointment
```typescript
POST /appointment-service/api/v1/appointments
Body: { vehicleId, appointmentDate }
```

### Get Work Orders
```typescript
GET /appointment-service/api/v1/work-orders/employee
```

### Update Work Order Status
```typescript
PUT /appointment-service/api/v1/work-orders/{id}/status
Body: { status: "IN_PROGRESS" | "COMPLETED" }
```

### Log Time
```typescript
POST /employee-log-service/api/v1/time-logs
Body: { workOrderId, startTime, endTime, notes }
```
