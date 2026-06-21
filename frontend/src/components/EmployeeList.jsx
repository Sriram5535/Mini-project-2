import EmployeeItem from './EmployeeItem';

function EmployeeList({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="list-container">
        <h2><i className="fas fa-list"></i> Registered Employees</h2>
        <div className="empty-state">
          <i className="fas fa-users-slash"></i>
          <p>No employees registered yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <h2><i className="fas fa-list"></i> Registered Employees ({employees.length})</h2>
      {employees.map((emp) => (
        <EmployeeItem key={emp._id} employee={emp} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default EmployeeList;
