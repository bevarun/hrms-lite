# API Testing Guide

## Understanding IDs in the HRMS Lite System

### Two Different ID Fields

The system uses **two different types of IDs** for employees:

1.  **Database ID (`id`)**: Auto-incrementing integer (1, 2, 3, ...)
    - Primary key in the database
    - Used for all API operations (delete, attendance)
    - Automatically assigned when creating an employee

2. **Employee ID (`employee_id`)**: Custom string identifier ("EMP001", "1234567", etc.)
    - Business/HR identifier
    - User-defined when creating an employee
    - Used for display and employee lookup

## Common Testing Mistake

❌ **WRONG**: Using the string `employee_id` for delete/attendance operations

```json
// When you create an employee:
POST /api/employees
{
  "employee_id": "1234567",  // String - HR identifier
  "full_name": "Varun Kumar",
  "email": "varun@email.com",
  "department": "IT"
}

// Response includes BOTH IDs:
{
  "id": 1,                    // Database ID - use THIS for delete/attendance
  "employee_id": "1234567",   // String - display only
  ...
}
```

✅ **CORRECT**: Use the database `id` (integer) for operations

```bash
# Delete using database id (1), NOT employee_id ("1234567")
DELETE /api/employees/1

# Mark attendance using database id
POST /api/attendance
{
  "employee_id": 1,    # Database integer ID
  "date": "2024-02-05",
  "status": "Present"
}
```

## Testing Workflow in Swagger UI

### Step 1: Create an Employee
```bash
POST /api/employees
{
  "employee_id": "EMP001",
  "full_name": "John Doe",
  "email": "john@example.com",
  "department": "Engineering"
}
```

**Response:**
```json
{
  "id": 1,              // ← Note this number!
  "employee_id": "EMP001",
  "full_name": "John Doe",
  ...
}
```

### Step 2: Delete the Employee

❌ **WRONG**: `DELETE /api/employees/EMP001`

✅ **CORRECT**: `DELETE /api/employees/1` (using the `id` from response)

### Step 3: Mark Attendance

❌ **WRONG**:
```json
{
  "employee_id": "EMP001",  // This is a string!
  "date": "2024-02-05",
  "status": "Present"
}
```

✅ **CORRECT**:
```json
{
  "employee_id": 1,  // Use the database ID (integer)
  "date": "2024-02-05",
  "status": "Present"
}
```

## Quick Reference

| Operation | Endpoint | ID Type | Example |
|-----------|----------|---------|---------|
| List all | `GET /api/employees` | N/A | - |
| Create | `POST /api/employees` | - | Body with employee_id string |
| Delete | `DELETE /api/employees/{id}` | Database ID (int) | DELETE /api/employees/1 |
| Mark Attendance | `POST /api/attendance` | Database ID (int) | `"employee_id": 1` |
| Get Attendance | `GET /api/attendance/{employee_id}` | Database ID (int) | GET /api/attendance/1 |

## Frontend Behavior

The frontend application automatically handles this correctly:
- Displays the `employee_id` string ("EMP001") to users
- Internally uses the database `id` (1) for all API calls
- You don't need to worry about this when using the UI

## Summary

**Always use the numeric database `id` field (returned in the response) for:**
- Deleting employees
- Marking attendance
- Fetching employee-specific data

**The string `employee_id` is only for:**
- Display purposes
- Initial employee creation
- Searching/filtering employees
