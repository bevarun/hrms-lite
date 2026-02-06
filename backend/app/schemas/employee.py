from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional


class EmployeeBase(BaseModel):
    employee_id: str
    full_name: str
    email: EmailStr
    department: str


class EmployeeCreate(EmployeeBase):
    pass


class Employee(EmployeeBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True


class EmployeeWithAttendance(Employee):
    attendance_count: Optional[int] = 0
    
    class Config:
        from_attributes = True
