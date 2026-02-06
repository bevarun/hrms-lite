import { useState, useEffect } from 'react';
import AttendanceHistory from '../components/AttendanceHistory';
import { employeeAPI, attendanceAPI } from '../services/api';
import './AttendancePage.css';

const AttendancePage = () => {
    const [employees, setEmployees] = useState([]);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [selectedEmployeeFilter, setSelectedEmployeeFilter] = useState(''); // For viewing history
    const [formData, setFormData] = useState({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        status: ''
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchEmployees();
        fetchAttendanceHistory();
    }, []);

    // Fetch attendance when filter changes
    useEffect(() => {
        fetchAttendanceHistory();
    }, [selectedEmployeeFilter]);

    const fetchEmployees = async () => {
        try {
            const data = await employeeAPI.getAll();
            setEmployees(data);
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    };

    const fetchAttendanceHistory = async () => {
        try {
            const filters = {};
            if (selectedEmployeeFilter) {
                filters.employee_id = parseInt(selectedEmployeeFilter);
            }
            const data = await attendanceAPI.getHistory(filters);
            setAttendanceRecords(data);
        } catch (error) {
            console.error('Error fetching attendance:', error);
        }
    };

    const handleMarkAttendance = async (status) => {
        if (!formData.employee_id) {
            alert('Please select an employee');
            return;
        }

        setLoading(true);
        try {
            await attendanceAPI.mark({
                employee_id: parseInt(formData.employee_id),
                date: formData.date,
                status: status
            });

            // Reset form and refresh data
            setFormData({
                employee_id: '',
                date: new Date().toISOString().split('T')[0],
                status: ''
            });
            fetchAttendanceHistory();
        } catch (error) {
            console.error('Error marking attendance:', error);
            alert('Failed to mark attendance');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page">
            <div className="page-header">
                <div>
                    <h1>Attendance</h1>
                    <p className="text-secondary">Mark and track employee attendance.</p>
                </div>
            </div>

            <div className="attendance-grid">
                <div className="mark-attendance-card">
                    <h2>Mark Attendance</h2>

                    <div className="form-group">
                        <label htmlFor="date">Select Date</label>
                        <input
                            type="date"
                            id="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="employee">Select Employee</label>
                        <select
                            id="employee"
                            value={formData.employee_id}
                            onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                        >
                            <option value="">Choose an employee</option>
                            {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                    {employee.employee_id} - {employee.full_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="attendance-actions">
                        <button
                            className="btn btn-success"
                            onClick={() => handleMarkAttendance('Present')}
                            disabled={loading || !formData.employee_id}
                        >
                            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Mark Present
                        </button>
                        <button
                            className="btn btn-danger"
                            onClick={() => handleMarkAttendance('Absent')}
                            disabled={loading || !formData.employee_id}
                        >
                            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Mark Absent
                        </button>
                    </div>
                </div>

                <div className="attendance-history-section">
                    <div className="history-filter">
                        <label htmlFor="employeeFilter">Filter by Employee</label>
                        <select
                            id="employeeFilter"
                            value={selectedEmployeeFilter}
                            onChange={(e) => setSelectedEmployeeFilter(e.target.value)}
                        >
                            <option value="">All Employees</option>
                            {employees.map((employee) => (
                                <option key={employee.id} value={employee.id}>
                                    {employee.employee_id} - {employee.full_name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <AttendanceHistory attendanceRecords={attendanceRecords} />
                </div>
            </div>
        </div>
    );
};

export default AttendancePage;
