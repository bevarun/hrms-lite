from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from app.database import get_db
from app.models.employee import Employee as EmployeeModel
from app.schemas.employee import Employee, EmployeeCreate

router = APIRouter(
    prefix="/employees",
    tags=["employees"]
)


@router.get("", response_model=List[Employee])
def get_employees(
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """
    Get all employees with optional search filter.
    Search applies to employee_id, full_name, email, and department.
    """
    query = db.query(EmployeeModel)
    
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            (EmployeeModel.employee_id.ilike(search_filter)) |
            (EmployeeModel.full_name.ilike(search_filter)) |
            (EmployeeModel.email.ilike(search_filter)) |
            (EmployeeModel.department.ilike(search_filter))
        )
    
    employees = query.order_by(EmployeeModel.created_at.desc()).all()
    return employees


@router.post("", response_model=Employee, status_code=status.HTTP_201_CREATED)
def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):
    """
    Create a new employee.
    Employee ID and email must be unique.
    """
    # Check if employee_id already exists
    existing_employee = db.query(EmployeeModel).filter(
        EmployeeModel.employee_id == employee.employee_id
    ).first()
    
    if existing_employee:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Employee with ID {employee.employee_id} already exists"
        )
    
    # Check if email already exists
    existing_email = db.query(EmployeeModel).filter(
        EmployeeModel.email == employee.email
    ).first()
    
    if existing_email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Employee with email {employee.email} already exists"
        )
    
    # Create new employee
    db_employee = EmployeeModel(**employee.model_dump())
    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)
    
    return db_employee


@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_employee(
    id: int,
    db: Session = Depends(get_db)
):
    """
    Delete an employee by their database ID.
    
    **IMPORTANT:** Use the numeric database 'id' (e.g., 1, 2, 3), 
    NOT the string 'employee_id' field (e.g., "EMP001", "1234567").
    
    This will also cascade delete all their attendance records.
    
    Example: DELETE /api/employees/1 (where 1 is the database id)
    """
    employee = db.query(EmployeeModel).filter(EmployeeModel.id == id).first()
    
    if not employee:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Employee with ID {id} not found"
        )
    
    db.delete(employee)
    db.commit()
    
    return None
