import { useState, useEffect, useCallback } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeList from './components/EmployeeList';
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './services/api';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data.data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to load employees.' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 4000);
  };

  const handleSubmit = async (formData, editingId) => {
    try {
      if (editingId) {
        await updateEmployee(editingId, formData);
        showMessage('success', 'Employee updated successfully.');
        setEditingEmployee(null);
      } else {
        await createEmployee(formData);
        showMessage('success', 'Employee registered successfully.');
      }
      await fetchEmployees();
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong.';
      showMessage('error', msg);
      return false;
    }
  };

  const handleEdit = useCallback((employee) => {
    setEditingEmployee(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingEmployee(null);
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteEmployee(id);
      showMessage('success', 'Employee deleted.');
      if (editingEmployee?._id === id) setEditingEmployee(null);
      await fetchEmployees();
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete.';
      showMessage('error', msg);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1><i className="fas fa-users"></i> Employee Registration System</h1>
      </header>
      {message && (
        <div className={`message-banner ${message.type}`}>
          {message.text}
        </div>
      )}
      <main className="app-main">
        <EmployeeForm
          onSubmit={handleSubmit}
          editData={editingEmployee}
          onCancelEdit={handleCancelEdit}
        />
        {loading ? (
          <div className="loading"><i className="fas fa-spinner fa-spin"></i> Loading...</div>
        ) : (
          <EmployeeList employees={employees} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}

export default App;
