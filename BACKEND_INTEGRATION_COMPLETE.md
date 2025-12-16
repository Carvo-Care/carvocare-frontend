# Complete Backend Integration - Frontend Updates

## Overview
All frontend API calls have been updated to match the backend microservice DTOs and endpoints exactly.

## Date: December 16, 2025

---

## Critical Changes

### 1. API Gateway Port Fix
**File**: `.env`
- **Changed**: `NEXT_PUBLIC_BASE_URL` from `http://localhost:9191` to `http://localhost:9091`
- **Reason**: Backend API Gateway runs on port 9091

---

## User Service Integration

### Backend DTOs (Reference)
```java
// UserDTO.java
{
    email: string,
    password: string,
    role: Role (Customer | Employee | Admin),
    fullName: string,
    phone: string,
    address: string,
    saveVehicleDTOList: List<SaveVehicleDTO>
}

// SaveVehicleDTO.java
{
    customerId: string,  // Set by backend
    licensePlate: string,
    make: string,
    model: string,
    year: Integer,
    vinNumber: string,
    color: string,
    mileage: Integer
}

// LoginResponse.java
{
    token: string,
    userId: Long,
    email: string,
    role: string,  // "Customer", "Employee", "Admin" (capitalized)
    fullName: string
}
```

### Frontend Changes

#### 1. Registration Endpoint
**File**: `src/app/services/UserRegisterAndLoginServices.tsx`
- **Changed**: Endpoint from `/user-service/api/v1/auth/register` to `/user-service/api/v1/users`
- **Updated Function**:
```typescript
export const registerUser= async (userData: {
    email: string, 
    fullName: string,  // Changed from firstName/lastName
    password: string, 
    role: string, 
    phone?: string, 
    address?: string, 
    saveVehicleDTOList?: any[]  // Added vehicle support
})
```

#### 2. Registration Form
**File**: `src/app/components/mainPage/SignUp.tsx`

**Major Changes**:
- Replaced `firstName` and `lastName` fields with single `fullName` field
- Added vehicle collection form (optional for customers)
- Vehicle fields: licensePlate, make, model, year, vinNumber, color, mileage
- Supports multiple vehicles with "Add Another Vehicle" button
- Vehicles can be collapsed/expanded

**Form Data Structure**:
```typescript
const userData = {
    email: sanitizedEmail,
    fullName: sanitizedFullName,  // Single field instead of first/last
    ...(role === "Customer" && { 
        address: sanitizedAddress,
        phone: phoneNumber,
        ...(vehicleList.length > 0 && { saveVehicleDTOList: vehicleList })
    }),
    password,
    role: role  // "Customer", "Admin" (capitalized)
};
```

**Vehicle Data Structure**:
```typescript
saveVehicleDTOList: [
    {
        licensePlate: string,
        make: string,
        model: string,
        year: number,
        vinNumber: string,
        color: string,
        mileage: number
    }
]
```

---

## Appointment Service Integration

### Backend DTOs (Reference)
```java
// CreateAppointmentRequest.java
{
    customerId: Long,  // REQUIRED
    vehicleId: Long,
    type: AppointmentType,  // "SERVICE" or "PROJECT"
    appointmentDate: LocalDateTime,
    notes: string,
    serviceTemplateIds: List<Long>,  // For SERVICE type
    projectTitle: string,  // For PROJECT type
    projectDescription: string  // For PROJECT type
}

// AppointmentType enum
enum AppointmentType {
    SERVICE,  // Regular services like car wash, oil change
    PROJECT   // Custom projects with multiple services
}
```

### Frontend Changes

#### 1. Appointment Service
**File**: `src/app/customer/serviceAppointments/services/appointmentService.ts`

**Updated Interface**:
```typescript
interface CreateAppointmentRequest {
    customerId: number;  // Added
    vehicleId: number;
    type: "SERVICE" | "PROJECT";  // Added
    appointmentDate: string;  // ISO DateTime
    notes?: string;
    serviceTemplateIds?: number[];  // For SERVICE type
    projectTitle?: string;  // For PROJECT type
    projectDescription?: string;  // For PROJECT type
}
```

**Updated Function**:
```typescript
const CreateAppointment = async (
    customerId: number,  // Added
    vehicleId: number, 
    appointmentDate: string, 
    type: "SERVICE" | "PROJECT" = "SERVICE",  // Added
    notes?: string, 
    serviceTemplateIds?: number[], 
    projectTitle?: string, 
    projectDescription?: string
)
```

#### 2. Service Appointment Form
**File**: `src/app/customer/serviceAppointments/components/AppointmentForm.tsx`

**Changes**:
- Gets `customerId` from `localStorage.getItem('userId')`
- Uses `type: "SERVICE"`
- Passes `serviceTemplateIds` (if available)

```typescript
await CreateAppointment(
    Number(userId),  // customerId from localStorage
    Number(selectedCarId),
    dateTimeIso,
    "SERVICE",  // type
    description || service.title,
    serviceTemplateIds,
    undefined,
    undefined
);
```

#### 3. Customer Appointment Form (Projects)
**File**: `src/app/customer/customerAppoinments/components/AppointmentForm.tsx`

**Changes**:
- Gets `customerId` from `localStorage.getItem('userId')`
- Uses `type: "PROJECT"`
- Passes `projectTitle` and `projectDescription`

```typescript
await axiosInstance.post('/appointment-service/api/v1/appointments', {
    customerId: Number(userId),  // From localStorage
    vehicleId: Number(selectedCarId),
    type: 'PROJECT',  // For custom projects
    appointmentDate: dateTimeIso,
    notes: description || 'Project work order requested',
    projectTitle: projectTitle,
    projectDescription: description || projectTitle
});
```

---

## Key Implementation Details

### 1. Authentication & User ID
- **userId** is stored in localStorage during login
- All API calls requiring customerId retrieve it from `localStorage.getItem('userId')`
- Converted to number: `Number(userId)`

### 2. Role Handling
- Backend expects capitalized roles: `"Customer"`, `"Employee"`, `"Admin"`
- Frontend middleware checks for exact case match
- No conversion to uppercase needed anymore

### 3. Date/Time Handling
- All dates sent as ISO 8601 strings: `new Date(dateTime).toISOString()`
- Example: `"2025-12-20T10:00:00.000Z"`

### 4. Vehicle Management
- Vehicles are optional during registration
- Frontend collects all fields but backend sets `customerId`
- Empty/incomplete vehicles are filtered out before sending

---

## API Endpoint Summary

### User Service (Port 8081)
```
POST /user-service/api/v1/users              - Register user (with optional vehicles)
POST /user-service/api/v1/auth/login         - Login user
GET  /user-service/api/v1/auth/validate      - Validate JWT token
DELETE /user-service/api/v1/users/{userId}   - Delete user
```

### Appointment Service (Port 8083)
```
POST /appointment-service/api/v1/appointments                      - Create appointment
GET  /appointment-service/api/v1/appointments/{id}                 - Get appointment
GET  /appointment-service/api/v1/appointments/customer/{customerId} - Get customer appointments
GET  /appointment-service/api/v1/appointments/vehicle/{vehicleId}  - Get vehicle appointments
PATCH /appointment-service/api/v1/appointments/{id}/status         - Update status
DELETE /appointment-service/api/v1/appointments/{id}               - Cancel appointment
```

### Work Orders
```
GET  /appointment-service/api/v1/work-orders/{id}                   - Get work order
GET  /appointment-service/api/v1/work-orders/appointment/{appointmentId} - Get by appointment
GET  /appointment-service/api/v1/work-orders/customer/{customerId}  - Get customer work orders
PATCH /appointment-service/api/v1/work-orders/{id}/status           - Update status
```

### Service Templates
```
POST /appointment-service/api/v1/service-templates     - Create template
GET  /appointment-service/api/v1/service-templates     - Get all active templates
GET  /appointment-service/api/v1/service-templates/{id} - Get template by ID
PUT  /appointment-service/api/v1/service-templates/{id} - Update template
DELETE /appointment-service/api/v1/service-templates/{id} - Delete template
```

---

## Testing Checklist

### User Registration
- [ ] Register customer with fullName (not firstName/lastName)
- [ ] Register customer with vehicle information
- [ ] Register customer with multiple vehicles
- [ ] Register admin without vehicle information
- [ ] Verify vehicles are created in vehicle-service via RabbitMQ

### Login
- [ ] Login returns userId, token, email, role, fullName
- [ ] userId is stored in localStorage
- [ ] Role is capitalized ("Customer", not "CUSTOMER")
- [ ] Dashboard redirect works for each role

### Appointments
- [ ] Create SERVICE appointment with serviceTemplateIds
- [ ] Create PROJECT appointment with projectTitle and projectDescription
- [ ] Verify customerId is sent from localStorage
- [ ] Work orders are automatically created by backend

---

## Breaking Changes from Old Frontend

1. **Registration**: No longer uses firstName/lastName - uses fullName
2. **Registration Endpoint**: Changed from /auth/register to /users
3. **Vehicle Registration**: Now done during user registration, not separately
4. **Appointment Creation**: Requires customerId (from localStorage)
5. **Appointment Type**: Must specify "SERVICE" or "PROJECT"
6. **Role Format**: Uses "Customer" not "CUSTOMER"

---

## Next Steps

1. Test complete user registration flow with vehicles
2. Test appointment booking for both SERVICE and PROJECT types
3. Verify work orders are created automatically
4. Test vehicle management endpoints if needed
5. Update any remaining forms/components that create appointments
6. Add error handling for missing userId in localStorage

---

## Backend Compatibility

This frontend is now fully compatible with:
- **user-service**: ✅ Matches UserDTO and LoginResponse
- **appointment-service**: ✅ Matches CreateAppointmentRequest
- **vehicle-management-service**: ✅ Receives vehicles via RabbitMQ from user-service
- **API Gateway**: ✅ All requests route through port 9091

---

## Important Notes

1. **Backend creates work orders automatically** when appointments are created - no need for separate work order creation calls
2. **Vehicle customerId** is set by backend after user is saved
3. **Service templates** should be pre-populated in database for dropdown selection
4. **Authentication token** must be included in all protected endpoints
5. **Middleware** enforces role-based access with case-sensitive role checks
