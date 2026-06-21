import { useState, useCallback } from 'react';

const initialFormState = {
  employeeId: '',
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  department: '',
  dateOfJoining: '',
  address: '',
  salary: '',
};

const initialErrors = {
  employeeId: '',
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  department: '',
  dateOfJoining: '',
  address: '',
  salary: '',
};

const validate = (name, value, form) => {
  switch (name) {
    case 'employeeId':
      if (!value || value.length < 3 || !/^[a-zA-Z0-9]+$/.test(value))
        return 'Employee ID must be alphanumeric and at least 3 characters.';
      return '';
    case 'fullName':
      if (!value || value.length < 2 || !/^[a-zA-Z\s]+$/.test(value))
        return 'Full name must contain only letters and spaces, min 2 characters.';
      return '';
    case 'email':
      if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
        return 'Valid email is required.';
      return '';
    case 'phone':
      if (!value || !/^\d{10}$/.test(value))
        return 'Phone must be exactly 10 digits.';
      return '';
    case 'gender':
      if (!value) return 'Please select a gender.';
      return '';
    case 'department':
      if (!value) return 'Please select a department.';
      return '';
    case 'dateOfJoining':
      if (!value) return 'Date of joining is required.';
      if (new Date(value) > new Date()) return 'Date of joining cannot be in the future.';
      return '';
    case 'address':
      if (!value || value.length < 10)
        return 'Address must be at least 10 characters.';
      return '';
    case 'salary':
      if (!value || isNaN(value) || Number(value) <= 0)
        return 'Salary must be a positive number.';
      return '';
    default:
      return '';
  }
};

const validateAll = (form) => {
  const errors = {};
  Object.keys(form).forEach((key) => {
    errors[key] = validate(key, form[key], form);
  });
  return errors;
};

export function useForm() {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState(initialErrors);
  const [editing, setEditing] = useState(null);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value, { ...form, [name]: value }) }));
  }, [form]);

  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validate(name, value, form) }));
  }, [form]);

  const resetForm = useCallback(() => {
    setForm(initialFormState);
    setErrors(initialErrors);
    setEditing(null);
  }, []);

  const setEditData = useCallback((employee) => {
    setForm({
      employeeId: employee.employeeId,
      fullName: employee.fullName,
      email: employee.email,
      phone: employee.phone,
      gender: employee.gender,
      department: employee.department,
      dateOfJoining: employee.dateOfJoining.split('T')[0],
      address: employee.address,
      salary: employee.salary,
    });
    setEditing(employee._id);
    setErrors(initialErrors);
  }, []);

  const validateForm = useCallback(() => {
    const errs = validateAll(form);
    setErrors(errs);
    return Object.values(errs).every((e) => e === '');
  }, [form]);

  return { form, errors, editing, handleChange, handleBlur, resetForm, setEditData, validateForm };
}
