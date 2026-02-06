# HR Resource System

A modern, lightweight Human Resource Management System for employee and attendance tracking built with FastAPI and React.

## 🚀 Features

- **Employee Management**
  - Add, view, and manage employee records
  - Search and filter functionality
  - Employee profile with auto-generated avatars
  - Unique employee ID and email validation

- **Attendance Tracking**
  - Mark daily attendance (Present/Absent)
  - View comprehensive attendance history
  - Filter by date range and employee
  - Attendance analytics and reporting

- **Modern UI/UX**
  - Clean, responsive design
  - Intuitive navigation
  - Real-time data updates
  - Professional glassmorphism effects

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **PostgreSQL** - Robust relational database
- **SQLAlchemy** - Powerful ORM for database operations
- **Pydantic** - Data validation and serialization
- **Uvicorn** - Lightning-fast ASGI server

### Frontend
- **React 19** - Modern UI library with latest features
- **React Router v7** - Declarative routing
- **Axios** - Promise-based HTTP client
- **Vanilla CSS** - Custom styling with modern design patterns
- **Vite** - Next-generation frontend tooling

## 📋 Prerequisites

- Python 3.8+
- Node.js 16+
- PostgreSQL 12+

## 🔧 Installation

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create and activate virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Linux/Mac
   # OR
   .\venv\Scripts\activate  # On Windows
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/hrms_lite
   CORS_ORIGINS=http://localhost:5173
   API_HOST=0.0.0.0
   API_PORT=8000
   ```

5. **Create database**
   ```sql
   CREATE DATABASE hrms_lite;
   ```

6. **Start the backend server**
   ```bash
   python -m uvicorn app.main:app --reload
   ```

   The API will be available at `http://localhost:8000`
   - Interactive API docs: `http://localhost:8000/docs`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:5173`

## 📚 API Documentation

### Employee Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Retrieve all employees |
| POST | `/employees` | Create new employee |
| DELETE | `/employees/{id}` | Delete employee |

### Attendance Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/attendance` | Mark attendance |
| GET | `/attendance` | Get attendance history |
| GET | `/attendance/{employee_id}` | Get employee-specific attendance |

For detailed API documentation, visit `/docs` when the backend server is running.

## 🗂️ Project Structure

```
hr-resource-system/
├── backend/
│   ├── app/
│   │   ├── models/          # Database models
│   │   ├── routers/         # API routes
│   │   ├── schemas/         # Pydantic schemas
│   │   ├── database.py      # Database configuration
│   │   └── main.py          # Application entry point
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── App.jsx          # Root component
│   └── package.json
└── README.md
```

## 🚀 Production Deployment

### Backend

1. Set production environment variables
2. Use a production-grade ASGI server like Gunicorn with Uvicorn workers
3. Set up proper database backups
4. Configure CORS for your production domain

### Frontend

1. Build the production bundle:
   ```bash
   npm run build
   ```

2. Serve the `dist` folder using Nginx or similar web server

3. Configure reverse proxy for API requests

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Created with ❤️ by Varun

---

**Note:** This is a lightweight HR management solution suitable for small to medium-sized organizations. For enterprise-level requirements, additional features and scalability considerations may be needed.
