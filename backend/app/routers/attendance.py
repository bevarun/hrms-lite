from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List, Optional
from datetime import date
from app.database import get_db
from app.models.attendance import Attendance as AttendanceModel
from app.models.employee import Employee as EmployeeModel
from app.schemas.attendance import Attendance, AttendanceCreate, AttendanceWithEmployee

router = APIRouter(
    prefix="/attendance",
    tags=["attendance"]
)


@router.post("", response_model=Attendance, status_code=status.HTTP_201_CREATED)
def mark_attendance(
    attendance: AttendanceCreate,
    db: Session = Depends(get_db)
):
    """
    Mark attendance for an employee.
    
    **IMPORTANT:** employee_id must be the numeric database ID (e.g., 1, 2, 3),
    NOT the string employee_id field (e.g., "EMP001").
    
    If attendance already exists for the date, it will be updated.
    """
    # Verify employee exists
    employee = db.query(EmployeeModel).filter(
        EmployeeModel.id == attendance.employee_id
    ).first()
    
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {attendance.employee_id} not found"
        )
    
    # Validate status
    if attendance.status not in ["Present", "Absent"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Status must be either 'Present' or 'Absent'"
        )
    
    # Check if attendance already exists for this employee on this date
    existing_attendance = db.query(AttendanceModel).filter(
        AttendanceModel.employee_id == attendance.employee_id,
        AttendanceModel.date == attendance.date
    ).first()
    
    if existing_attendance:
        # Update existing attendance
        existing_attendance.status = attendance.status
        db.commit()
        db.refresh(existing_attendance)
        return existing_attendance
    
    # Create new attendance record
    db_attendance = AttendanceModel(**attendance.model_dump())
    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)
    
    return db_attendance


@router.get("", response_model=List[AttendanceWithEmployee])
def get_attendance_history(
    employee_id: Optional[int] = None,
    start_date: Optional[date] = None,
    end_date: Optional[date] = None,
    db: Session = Depends(get_db)
):
    """
    Get attendance history with optional filters.
    Returns attendance records with employee information.
    """
    query = db.query(
        AttendanceModel,
        EmployeeModel.full_name,
        EmployeeModel.email
    ).join(EmployeeModel)
    
    # Apply filters
    if employee_id:
        query = query.filter(AttendanceModel.employee_id == employee_id)
    
    if start_date:
        query = query.filter(AttendanceModel.date >= start_date)
    
    if end_date:
        query = query.filter(AttendanceModel.date <= end_date)
    
    # Order by date descending (most recent first)
    query = query.order_by(desc(AttendanceModel.date))
    
    results = query.all()
    
    # Transform results to include employee info
    attendance_list = []
    for attendance, full_name, email in results:
        attendance_dict = {
            "id": attendance.id,
            "employee_id": attendance.employee_id,
            "date": attendance.date,
            "status": attendance.status,
            "created_at": attendance.created_at,
            "employee_full_name": full_name,
            "employee_email": email
        }
        attendance_list.append(AttendanceWithEmployee(**attendance_dict))
    
    return attendance_list


@router.get("/{employee_id}", response_model=List[Attendance])
def get_employee_attendance(
    employee_id: int,
    db: Session = Depends(get_db)
):
    """
    Get all attendance records for a specific employee.
    
    **IMPORTANT:** employee_id must be the numeric database ID (e.g., 1, 2, 3),
    NOT the string employee_id field (e.g., "EMP001").
    """
    # Verify employee exists
    employee = db.query(EmployeeModel).filter(
        EmployeeModel.id == employee_id
    ).first()
    
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {employee_id} not found"
        )
    
    attendance_records = db.query(AttendanceModel).filter(
        AttendanceModel.employee_id == employee_id
    ).order_by(desc(AttendanceModel.date)).all()
    
    return attendance_records
