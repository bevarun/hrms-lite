from sqlalchemy import Column, Integer, String, Date, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class Attendance(Base):
    __tablename__ = "attendance"
    
    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("employees.id", ondelete="CASCADE"), nullable=False)
    date = Column(Date, nullable=False, index=True)
    status = Column(String, nullable=False)  # "Present" or "Absent"
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Relationship with employee
    employee = relationship("Employee", back_populates="attendance_records")
    
    # Unique constraint: one attendance record per employee per day
    __table_args__ = (
        UniqueConstraint('employee_id', 'date', name='unique_employee_date'),
    )
    
    def __repr__(self):
        return f"<Attendance {self.employee_id} on {self.date}: {self.status}>"
