import './AttendanceHistory.css';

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

// Format date
const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
};

const AttendanceHistory = ({ attendanceRecords }) => {
    if (!attendanceRecords || attendanceRecords.length === 0) {
        return (
            <div className="empty-history">
                <svg className="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p>No attendance records yet</p>
            </div>
        );
    }

    return (
        <div className="attendance-history">
            <div className="history-header">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3>Attendance History</h3>
            </div>

            <div className="history-list">
                {attendanceRecords.map((record) => (
                    <div key={record.id} className="history-item">
                        <div
                            className="avatar avatar-md"
                            style={{ backgroundColor: getAvatarColor(record.employee_full_name || 'User') }}
                        >
                            {getInitials(record.employee_full_name || 'U')}
                        </div>
                        <div className="history-info">
                            <div className="history-name">{record.employee_full_name}</div>
                            <div className="history-date">{formatDate(record.date)}</div>
                        </div>
                        <span className={`badge ${record.status === 'Present' ? 'badge-success' : 'badge-danger'}`}>
                            {record.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AttendanceHistory;
