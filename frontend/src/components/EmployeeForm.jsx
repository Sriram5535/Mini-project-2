import { useState, useEffect } from 'react';
import { useForm } from '../hooks/useForm';

const DEPARTMENTS = ['IT', 'HR', 'Finance', 'Marketing', 'Sales', 'Operations'];

function EmployeeForm({ onSubmit, editData, onCancelEdit }) {
  const { form, errors, editing, handleChange, handleBlur, resetForm, setEditData, validateForm } = useForm();
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editData) {
      setEditData(editData);
    } else {
      resetForm();
    }
  }, [editData, setEditData, resetForm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setSubmitting(true);
    const success = await onSubmit({ ...form, salary: Number(form.salary) }, editing);
    setSubmitting(false);
    if (success && !editing) {
      resetForm();
    }
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  const renderField = (name, label, type = 'text', options = {}) => {
    const { as, placeholder, min } = options;
    const hasError = errors[name];
    const inputProps = {
      name,
      value: form[name],
      onChange: handleChange,
      onBlur: handleBlur,
      className: hasError ? 'error' : '',
      id: `field-${name}`,
    };

    let input;
    if (as === 'textarea') {
      input = <textarea {...inputProps} placeholder={placeholder} rows={3} />;
    } else if (as === 'select') {
      input = (
        <select {...inputProps}>
          <option value="">-- Select --</option>
          {options.options.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      );
    } else if (name === 'gender') {
      input = (
        <div className="radio-group">
          {['Male', 'Female', 'Other'].map((g) => (
            <label key={g}>
              <input
                type="radio"
                name="gender"
                value={g}
                checked={form.gender === g}
                onChange={handleChange}
              />
              {g}
            </label>
          ))}
        </div>
      );
    } else {
      input = <input type={type} {...inputProps} placeholder={placeholder} min={min} />;
    }

    return (
      <div className={`form-group ${/^(address|salary|gender)$/.test(name) ? 'full-width' : ''}`}>
        <label htmlFor={`field-${name}`}>
          {label} <span className="required">*</span>
        </label>
        {input}
        {hasError && <span className="error-text">{hasError}</span>}
      </div>
    );
  };

  return (
    <div className="form-container">
      <h2>{editing ? <><i className="fas fa-edit"></i> Edit Employee</> : <><i className="fas fa-user-plus"></i> Register Employee</>}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          {renderField('employeeId', 'Employee ID', 'text', { placeholder: 'e.g. EMP001' })}
          {renderField('fullName', 'Full Name', 'text', { placeholder: 'John Doe' })}
          {renderField('email', 'Email', 'email', { placeholder: 'john@example.com' })}
          {renderField('phone', 'Phone Number', 'text', { placeholder: '1234567890' })}
          {renderField('gender', 'Gender')}
          {renderField('department', 'Department', 'text', { as: 'select', options: DEPARTMENTS })}
          {renderField('dateOfJoining', 'Date of Joining', 'date')}
          {renderField('address', 'Address', 'text', { as: 'textarea', placeholder: 'Enter full address...' })}
          {renderField('salary', 'Salary', 'number', { min: '0', placeholder: '50000' })}
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? <><i className="fas fa-spinner fa-spin"></i> {editing ? 'Updating...' : 'Saving...'}</> : <><i className={`fas ${editing ? 'fa-save' : 'fa-plus-circle'}`}></i> {editing ? 'Update' : 'Register'}</>}
          </button>
          {editing && (
            <button type="button" className="btn btn-secondary" onClick={handleCancel}>
              <i className="fas fa-times"></i> Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default EmployeeForm;
