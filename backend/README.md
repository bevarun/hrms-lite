# HRMS Lite Backend

Backend API for HRMS Lite built with FastAPI, PostgreSQL, SQLAlchemy, and Pydantic.

## Setup

### Prerequisites
- Python 3.8+
- PostgreSQL database

### Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment variables:
Copy `.env.example` to `.env` and update with your database credentials:
```
DATABASE_URL=postgresql://username:password@localhost:5432/hrms_lite
```

3. Create the database:
```sql
CREATE DATABASE hrms_lite;
```

4. Run the application:
```bash
# From the backend directory
python -m uvicorn app.main:app --reload
```

Or:
```bash
python app/main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Once running, visit:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## API Endpoints

### Employees
- `GET /api/employees` - Get all employees (with optional search)
- `POST /api/employees` - Create new employee
- `DELETE /api/employees/{id}` - Delete employee

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance` - Get attendance history (with filters)
- `GET /api/attendance/{employee_id}` - Get employee's attendance

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application
│   ├── database.py          # Database configuration
│   ├── models/              # SQLAlchemy models
│   │   ├── employee.py
│   │   └── attendance.py
│   ├── schemas/             # Pydantic schemas
│   │   ├── employee.py
│   │   └── attendance.py
│   └── routers/             # API routes
│       ├── employees.py
│       └── attendance.py
├── .env                     # Environment variables
├── .env.example            # Environment template
└── requirements.txt        # Python dependencies
```

## Database Schema

### Employees Table
- `id` - Primary key
- `employee_id` - Unique employee identifier
- `full_name` - Employee name
- `email` - Unique email address
- `department` - Department name
- `created_at` - Creation timestamp

### Attendance Table
- `id` - Primary key
- `employee_id` - Foreign key to employees
- `date` - Attendance date
- `status` - Present/Absent
- `created_at` - Creation timestamp
- Unique constraint: (employee_id, date)
