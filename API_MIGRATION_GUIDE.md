# API Migration Guide - Microservice Integration

## Overview

The frontend has been updated to integrate with the new microservice-based backend architecture. All API calls now route through the **API Gateway** running on port **9091**.

## Base URL Configuration

**Environment Variable:**
```env
NEXT_PUBLIC_BASE_URL=http://localhost:9091
```

## Endpoint Format

All API calls follow this pattern:
```
http://localhost:9091/{service-name}/api/v1/{endpoint}
```

## Service Mapping

### 1. User Service (Port 8081)
**Base Path:** `/user-service/api/v1`

**Endpoints:**

| Old Endpoint | New Endpoint | Description |
|-------------|--------------|-------------|
| `/api/auth/register` | `/user-service/api/v1/auth/register` | User registration |
| `/api/auth/login` | `/user-service/api/v1/auth/login` | User login |
| `/api/auth/verify-otp` | `/user-service/api/v1/auth/verify-otp` | OTP verification |
| `/api/auth/forgot-password` | `/user-service/api/v1/auth/forgot-password` | Password reset request |
| `/api/auth/reset-password` | `/user-service/api/v1/auth/reset-password` | Password reset |
| `/api/auth/refresh-token` | `/user-service/api/v1/auth/refresh-token` | Token refresh |
| `/api/admin/create-employee` | `/user-service/api/v1/users` | Create user/employee |

### 2. Appointment Service (Port 8083)
**Base Path:** `/appointment-service/api/v1`

**Endpoints:**

| Old Endpoint | New Endpoint | Description |
|-------------|--------------|-------------|
| `/api/customer/appointments` | `/appointment-service/api/v1/appointments` | Get/Create appointments |
| `/api/customer/work-orders` | `/appointment-service/api/v1/work-orders` | Create work orders |
| `/api/work-orders/my-assigned` | `/appointment-service/api/v1/work-orders/employee` | Get assigned work orders |
| `/api/work-orders/available` | `/appointment-service/api/v1/work-orders` | Get all work orders |
| `/api/work-orders/my-assigned/summary` | `/appointment-service/api/v1/work-orders/summary` | Work order summary |
| `/api/work-orders/{id}/status` | `/appointment-service/api/v1/work-orders/{id}/status` | Update work order status |
| `/api/work-orders/{id}/worklogs` | *Moved to employee-log-service* | Create work logs |
| `/api/employee/part-requests` | `/appointment-service/api/v1/part-requests` | Part requests |

### 3. Vehicle Management Service (Port 8082)
**Base Path:** `/vehicle-management-service/api/v1`

**Endpoints:**

| Old Endpoint | New Endpoint | Description |
|-------------|--------------|-------------|
| `/api/customer/vehicles` | `/vehicle-management-service/api/v1/vehicles` | Get/Create vehicles |

### 4. Employee Log Service (Port 8084)
**Base Path:** `/employee-log-service/api/v1`

**Endpoints:**

| Old Endpoint | New Endpoint | Description |
|-------------|--------------|-------------|
| `/api/time-logs-new` | `/employee-log-service/api/v1/time-logs` | Create time logs |
| `/api/time-logs-new/work-order/{id}` | `/employee-log-service/api/v1/time-logs/work-order/{id}` | Get time logs for work order |
| `/api/time-logs-new/{id}` | `/employee-log-service/api/v1/time-logs/{id}` | Update/Delete time log |
| `/api/time-logs/today/hours` | `/employee-log-service/api/v1/time-logs/today/hours` | Hours logged today |

### 5. Payment Service (Port 8085)
**Base Path:** `/payment-service/api/v1`

**Endpoints:**

| Endpoint | Description |
|----------|-------------|
| `/payment-service/api/v1/payments` | Create payment |
| `/payment-service/api/v1/payments/{id}` | Get payment by ID |
| `/payment-service/api/v1/payments/work-order/{id}` | Get payment by work order |
| `/payment-service/api/v1/payments/customer/{id}` | Get payments by customer |

### 6. Notification Service (Port 8086)
**Base Path:** `/notification-service/api/v1`

**Endpoints:**

| Endpoint | Description |
|----------|-------------|
| `/notification-service/api/v1/notifications` | Create notification |
| `/notification-service/api/v1/notifications/{id}` | Get notification |
| `/notification-service/api/v1/notifications/user/{id}` | Get user notifications |
| `/notification-service/api/v1/notifications/user/{id}/unread` | Get unread notifications |

## Files Updated

### Core Configuration
- `.env` - Base URL updated to `http://localhost:9091`
- `src/app/lib/axios.ts` - Refresh token endpoint updated

### Authentication & User Management
- `src/app/services/UserRegisterAndLoginServices.tsx`
- `src/app/admin/dashboard/components/CreateEmployeeForm.tsx`

### Customer Pages
- `src/app/customer/serviceAppointments/ServiceAppointments.tsx`
- `src/app/customer/serviceAppointments/services/appointmentService.ts`
- `src/app/customer/serviceAppointments/components/CarDetailsForm.tsx`
- `src/app/customer/myAppointments/components/AppointmentList.tsx`
- `src/app/customer/dashboard/components/heroSection.tsx`
- `src/app/customer/customerAppoinments/page.tsx`
- `src/app/customer/customerAppoinments/components/CarDetailsForm.tsx`
- `src/app/customer/customerAppoinments/components/AppointmentForm.tsx`

### Employee Pages
- `src/app/employee/work-log/page.tsx`
- `src/app/employee/upcoming-tasks/page.tsx`
- `src/app/employee/upcoming-tasks/components/TaskDetailPanel.tsx`
- `src/app/employee/services/assignedWorkOrderService.ts`
- `src/app/employee/services/workOrders.ts`

### API Services
- `src/app/api/timeLogService.js`
- `src/app/api/partRequestService.js`

### Admin Pages
- `src/app/admin/dashboard/page.tsx`

### Documentation
- `README.md` - Updated with API Gateway configuration
- `API_MIGRATION_GUIDE.md` - This file

## Testing Checklist

### Authentication
- [ ] User registration
- [ ] User login
- [ ] OTP verification
- [ ] Password reset
- [ ] Token refresh

### Customer Features
- [ ] View vehicles
- [ ] Add vehicle
- [ ] Create appointment
- [ ] Create work order
- [ ] View appointments
- [ ] View work order progress

### Employee Features
- [ ] View assigned work orders
- [ ] Update work order status
- [ ] Create time logs
- [ ] View time logs
- [ ] Track working time

### Admin Features
- [ ] View all work orders
- [ ] View all appointments
- [ ] Create employee accounts

## Backend Requirements

Ensure the following services are running:

1. **Service Registry (Eureka)** - Port 8761
2. **API Gateway** - Port 9091 ⚠️ **REQUIRED**
3. **User Service** - Port 8081
4. **Vehicle Management Service** - Port 8082
5. **Appointment Service** - Port 8083
6. **Employee Log Service** - Port 8084
7. **Payment Service** - Port 8085
8. **Notification Service** - Port 8086

## Quick Start

1. Update the `.env` file:
   ```bash
   NEXT_PUBLIC_BASE_URL=http://localhost:9091
   ```

2. Ensure all backend services are running

3. Start the frontend:
   ```bash
   npm run dev
   ```

4. Test the integration by logging in and verifying API calls in browser DevTools

## Troubleshooting

### CORS Issues
- Ensure API Gateway has CORS configured for `http://localhost:3000`

### 404 Errors
- Verify the service name in the URL path matches the backend service
- Check that the backend service is registered with Eureka
- Confirm API Gateway routing configuration

### Authentication Errors
- Clear browser cookies and localStorage
- Verify JWT token is being sent in Authorization header
- Check token expiration and refresh token flow

## Notes

- All endpoints now require the service name prefix
- The API Gateway handles routing to the appropriate microservice
- Authentication tokens are handled automatically by axios interceptors
- Base URL is configured via environment variable for easy deployment
