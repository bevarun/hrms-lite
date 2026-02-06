from pydantic import BaseModel
from datetime import date, datetime
from typing import Optional


class AttendanceBase(BaseModel):
    employee_id: int
    date: date
    status: str  # "Present" or "Absent"


class AttendanceCreate(AttendanceBase):
    pass


class Attendance(AttendanceBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class AttendanceWithEmployee(Attendance):
    employee_full_name: Optional[str] = None
    employee_email: Optional[str] = None
    
    class Config:
        from_attributes = True
