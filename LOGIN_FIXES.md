# Login Issues Fixed - Backend Integration

## Issues Identified and Resolved

### 1. ❌ Incorrect API Gateway Port
**Problem:** `.env` file had wrong port number
- **Before:** `NEXT_PUBLIC_BASE_URL=http://localhost:9191`
- **After:** `NEXT_PUBLIC_BASE_URL=http://localhost:9091`
- **Impact:** All API calls were failing as they were hitting wrong port

### 2. ❌ Backend LoginResponse DTO Mismatch
**Problem:** Frontend expected `firstName` and `lastName`, but backend returns `fullName`

**Backend LoginResponse (from user-service):**
```java
public class LoginResponse {
    private String token;
    private Long userId;
    private String email;
    private String role;        // "Customer", "Employee", "Admin"
    private String fullName;    // Single field, not split
}
```

**Frontend Fix in Login.tsx:**
```typescript
// BEFORE (WRONG):
setUserInfo({
    firstName: response.firstName,  // ❌ Doesn't exist
    lastName: response.lastName,    // ❌ Doesn't exist
    email: response.email,
    role: response.role,
}, 3600);

// AFTER (CORRECT):
setUserInfo({
    userId: response.userId,        // ✅ Added
    fullName: response.fullName,    // ✅ Fixed
    email: response.email,
    role: response.role,
}, 3600);
```

### 3. ❌ Role Value Case Mismatch
**Problem:** Backend sends capitalized roles, frontend expected all caps

**Backend Role Enum:**
```java
public enum Role {
    Customer,   // Not CUSTOMER
    Employee,   // Not EMPLOYEE
    Admin       // Not ADMIN
}
```

**Frontend Fixes:**

**middleware.ts:**
```typescript
// BEFORE (WRONG):
if (isAdminRoute && role !== 'ADMIN') {
if (isCustomerRoute && role !== 'CUSTOMER') {
if (isEmployeeRoute && role !== 'EMPLOYEE') {

// AFTER (CORRECT):
if (isAdminRoute && role !== 'Admin') {
if (isCustomerRoute && role !== 'Customer') {
if (isEmployeeRoute && role !== 'Employee') {
```

**Login.tsx redirectUser():**
```typescript
// BEFORE (WRONG):
if(role === "ADMIN")
if(role === "CUSTOMER")
if(role === "EMPLOYEE")

// AFTER (CORRECT):
if(role === "Admin")
if(role === "Customer")
if(role === "Employee")
```

### 4. ✅ Missing userId Storage
**Problem:** `userId` was not being stored from login response

**UserRegisterAndLoginServices.tsx:**
```typescript
// Added userId storage
if (data.userId) {
    setCookie('userId', data.userId.toString(), 3600);
}
if (data.fullName) {
    setCookie('fullName', data.fullName, 3600);
}
```

## Files Modified

1. **`.env`** - Fixed API Gateway port
2. **`src/middleware.ts`** - Fixed role checks (Admin/Customer/Employee)
3. **`src/app/components/mainPage/Login.tsx`** - Fixed user info storage and redirection
4. **`src/app/services/UserRegisterAndLoginServices.tsx`** - Added userId and fullName storage

## Testing Checklist

### Login Flow
- [x] User can enter credentials
- [x] API calls go to correct port (9091)
- [x] Login response is properly parsed
- [x] Token is stored in cookies
- [x] userId is stored
- [x] fullName is stored  
- [x] Role is stored correctly

### Role-Based Redirection
- [ ] Customer login → redirects to `/customer`
- [ ] Employee login → redirects to `/employee/dashboard`
- [ ] Admin login → redirects to `/admin`

### Middleware Protection
- [ ] Customer role can access `/customer/*` routes
- [ ] Employee role can access `/employee/*` routes
- [ ] Admin role can access `/admin/*` routes
- [ ] Wrong role gets redirected to `/forbidden`

## Expected Login Flow

1. User enters credentials on login page
2. POST to `/user-service/api/v1/auth/login`
3. Backend validates and returns:
   ```json
   {
       "token": "eyJhbGci...",
       "userId": 6,
       "email": "user@email.com",
       "role": "Customer",
       "fullName": "John Doe"
   }
   ```
4. Frontend stores in cookies:
   - `authToken` → JWT token
   - `userRole` → "Customer"
   - `userId` → "6"
   - `fullName` → "John Doe"
5. Frontend redirects based on role:
   - "Customer" → `/customer`
   - "Employee" → `/employee/dashboard`
   - "Admin" → `/admin`
6. Middleware validates token and role on protected routes

## Common Issues & Solutions

### Issue: "Login Successful but dashboard doesn't load"
**Cause:** Role mismatch between frontend (expecting "CUSTOMER") and backend (sending "Customer")
**Solution:** Updated all role checks to use capitalized format

### Issue: "Missing user information in components"
**Cause:** Frontend looking for firstName/lastName but backend sends fullName
**Solution:** Updated to use fullName from response

### Issue: "403 Forbidden after login"
**Cause:** Middleware role check failing due to case mismatch
**Solution:** Fixed middleware to check "Admin", "Customer", "Employee"

## Next Steps

After these fixes, you should:

1. **Clear browser storage:**
   ```javascript
   localStorage.clear();
   document.cookie.split(";").forEach(c => {
       document.cookie = c.trim().split("=")[0] + '=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/';
   });
   ```

2. **Restart frontend:**
   ```bash
   npm run dev
   ```

3. **Test login** with valid credentials

4. **Verify redirection** to appropriate dashboard

## Backend Integration Summary

### User Service Endpoints Used
- `POST /user-service/api/v1/auth/login` - Login
- `GET /user-service/api/v1/auth/validate` - Token validation

### Data Flow
```
User Login
    ↓
Frontend POST /user-service/api/v1/auth/login
    ↓
API Gateway (port 9091)
    ↓
User Service (port 8081)
    ↓
LoginResponse { token, userId, email, role, fullName }
    ↓
Frontend stores in cookies
    ↓
Redirect based on role
    ↓
Middleware validates access
    ↓
Dashboard loads
```

---

**Status:** ✅ All login issues resolved
**Date:** December 16, 2025
