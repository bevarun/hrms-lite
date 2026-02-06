# HR Resource System

A simple web application for managing employee records and tracking attendance. Built this to handle basic HR operations like adding employees, viewing their information, and marking daily attendance.

## Project Overview

This is a full-stack HR management system that allows you to:
- Manage employee records (add, view, delete)
- Track daily attendance (mark Present/Absent)
- Search and filter employees
- View attendance history

The application uses a REST API backend with a PostgreSQL database and a React-based frontend for the user interface.

## Tech Stack

**Backend:**
- FastAPI (Python web framework)
- PostgreSQL (Database)
- SQLAlchemy (ORM)
- Pydantic (Data validation)

**Frontend:**
- React 19
- React Router
- Axios (API calls)
- CSS (Styling)
- Vite (Build tool)

## Running the Project Locally

### Prerequisites
Make sure you have installed:
- Python 3.8 or higher
- Node.js 16 or higher
- PostgreSQL

### Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a PostgreSQL database named `hrms_lite`

5. Create a `.env` file in the backend folder with your database credentials:
```
DATABASE_URL=postgresql://username:password@localhost:5432/hrms_lite
CORS_ORIGINS=http://localhost:5173
```

6. Start the backend server:
```bash
python -m uvicorn app.main:app --reload
```

The API will run on http://localhost:8000. You can check the API documentation at http://localhost:8000/docs

### Frontend Setup

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at http://localhost:5173

## Project Structure

```
hr-resource-system/
├── backend/
│   ├── app/
│   │   ├── models/          # Database models
│   │   ├── routers/         # API endpoints
│   │   ├── schemas/         # Request/response schemas
│   │   ├── database.py      # DB connection
│   │   └── main.py          # App entry point
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── components/      # Reusable components
    │   ├── pages/           # Page components
    │   └── services/        # API integration
    └── package.json
```

## Assumptions and Limitations

**Assumptions:**
- Employee IDs are unique and manually entered
- Email addresses must be unique per employee
- Attendance can only be marked as Present or Absent (no half-days or leaves)
- One attendance entry per employee per day (updating existing entry if marking again)

**Limitations:**
- No authentication/authorization system implemented yet
- No role-based access control
- Limited reporting features
- No email notifications
- Attendance can only be marked for one employee at a time

## API Endpoints

**Employees:**
- GET `/employees` - Get all employees (with optional search)
- POST `/employees` - Create new employee
- DELETE `/employees/{id}` - Delete employee

**Attendance:**
- POST `/attendance` - Mark attendance
- GET `/attendance` - Get attendance history (with filters)
- GET `/attendance/{employee_id}` - Get specific employee attendance

## License

MIT
