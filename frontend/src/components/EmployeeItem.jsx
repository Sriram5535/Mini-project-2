import { useState } from 'react';

function EmployeeItem({ employee, onEdit, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(employee._id);
    setDeleting(false);
  };

  return (
    <div className="employee-card">
      <div className="employee-card-header">
        <h3><i className="fas fa-user"></i> {employee.fullName}</h3>
        <span className="badge">{employee.department}</span>
      </div>
      <div className="employee-card-body">
        <span><i className="fas fa-id-card"></i> ID: {employee.employeeId}</span>
        <span><i className="fas fa-envelope"></i> {employee.email}</span>
        <span><i className="fas fa-phone"></i> {employee.phone}</span>
        <span><i className="fas fa-calendar-alt"></i> {new Date(employee.dateOfJoining).toLocaleDateString()}</span>
        <span><i className="fas fa-venus-mars"></i> {employee.gender}</span>
        <span><i className="fas fa-dollar-sign"></i> {Number(employee.salary).toLocaleString()}</span>
      </div>
      <div className="employee-card-actions">
        <button className="btn btn-success" onClick={() => onEdit(employee)}>
          <i className="fas fa-edit"></i> Edit
        </button>
        <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-trash"></i>} Delete
        </button>
      </div>
    </div>
  );
}

export default EmployeeItem;
