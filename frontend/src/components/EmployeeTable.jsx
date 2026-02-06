import './EmployeeTable.css';

// Generate color from initials
const getAvatarColor = (name) => {
    const colors = [
        '#3b82f6', '#ec4899', '#f59e0b', '#8b5cf6',
        '#10b981', '#ef4444', '#06b6d4', '#14b8a6'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
};

// Get initials from full name
const getInitials = (name) => {
    return name
        .split(' ')
        .map(part => part[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

// Get department badge color
const getDepartmentColor = (department) => {
    const colors = {
        'Engineering': '#3b82f6',
        'Marketing': '#ec4899',
        'Human Resources': '#f59e0b',
        'Sales': '#8b5cf6',
        'Finance': '#10b981',
        'Operations': '#06b6d4'
    };
    return colors[department] || '#6b7280';
};

const EmployeeTable = ({ employees, onDelete }) => {
    if (!employees || employees.length === 0) {
        return (
            <div className="empty-state">
                <svg className="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <p>No employees found</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Employee ID</th>
                        <th>Full Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>
                                <span className="employee-id">{employee.employee_id}</span>
                            </td>
                            <td>
                                <div className="employee-name-cell">
                                    <div
                                        className="avatar avatar-sm"
                                        style={{ backgroundColor: getAvatarColor(employee.full_name) }}
                                    >
                                        {getInitials(employee.full_name)}
                                    </div>
                                    <span>{employee.full_name}</span>
                                </div>
                            </td>
                            <td>
                                <div className="email-cell">
                                    <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-secondary">{employee.email}</span>
                                </div>
                            </td>
                            <td>
                                <div className="department-cell">
                                    <svg className="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                    <span style={{ color: getDepartmentColor(employee.department) }}>
                                        {employee.department}
                                    </span>
                                </div>
                            </td>
                            <td>
                                <button
                                    className="btn-icon btn-danger"
                                    onClick={() => onDelete(employee.id)}
                                    title="Delete employee"
                                >
                                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default EmployeeTable;
