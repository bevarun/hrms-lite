# HRMS Lite Frontend

Frontend application for HRMS Lite built with React, React Router, and Vanilla CSS.

## Features

- **Employee Management**: Add, view, search, and delete employees
- **Attendance Tracking**: Mark and view employee attendance
- **Modern UI**: Dark theme with smooth animations and transitions
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- React 19+
- React Router DOM for navigation
- Axios for API calls
- Vite for build tooling
- Vanilla CSS with custom properties

## Setup

### Prerequisites

- Node.js 20+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API endpoint (optional):
Edit `src/services/api.js` to change the backend URL if needed (default: `http://localhost:8000`)

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx              # Navigation sidebar
│   │   ├── MainLayout.jsx           # Layout wrapper
│   │   ├── EmployeeTable.jsx        # Employee data table
│   │   ├── AddEmployeeModal.jsx     # Add employee form
│   │   └── AttendanceHistory.jsx    # Attendance records list
│   ├── pages/
│   │   ├── DashboardPage.jsx        # Dashboard overview
│   │   ├── EmployeesPage.jsx        # Employee management
│   │   └── AttendancePage.jsx       # Attendance tracking
│   ├── services/
│   │   └── api.js                   # API service layer
│   ├── App.jsx                      # Main app component
│   ├── main.jsx                     # Entry point
│   └── index.css                    # Global styles & design system
├── package.json
└── vite.config.js
```

## Design System

The application uses a comprehensive design system defined in `index.css` with:

- **CSS Custom Properties**: Colors, spacing, typography tokens
- **Dark Theme**: Modern dark color palette
- **Component Styles**: Reusable button, form, table, modal styles
- **Utility Classes**: Flexbox helpers, spacing utilities

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## API Integration

The frontend connects to the backend API running at `http://localhost:8000`. Ensure the backend is running before using the application.

See `src/services/api.js` for API endpoint documentation.
