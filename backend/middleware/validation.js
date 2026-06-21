const validateEmployee = (req, res, next) => {
  const { employeeId, fullName, email, phone, gender, department, dateOfJoining, address, salary } = req.body;
  const errors = [];

  if (!employeeId || employeeId.length < 3 || !/^[a-zA-Z0-9]+$/.test(employeeId)) {
    errors.push('Employee ID must be alphanumeric and at least 3 characters.');
  }
  if (!fullName || fullName.length < 2 || !/^[a-zA-Z\s]+$/.test(fullName)) {
    errors.push('Full name must contain only letters and spaces, min 2 characters.');
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Valid email is required.');
  }
  if (!phone || !/^\d{10}$/.test(phone)) {
    errors.push('Phone must be exactly 10 digits.');
  }
  if (!gender || !['Male', 'Female', 'Other'].includes(gender)) {
    errors.push('Gender must be Male, Female, or Other.');
  }
  if (!department) {
    errors.push('Department is required.');
  }
  if (!dateOfJoining) {
    errors.push('Date of joining is required.');
  } else {
    const d = new Date(dateOfJoining);
    if (isNaN(d.getTime()) || d > new Date()) {
      errors.push('Date of joining must be a valid date and not in the future.');
    }
  }
  if (!address || address.length < 10) {
    errors.push('Address must be at least 10 characters.');
  }
  if (salary === undefined || salary === null || isNaN(salary) || Number(salary) <= 0) {
    errors.push('Salary must be a positive number.');
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, message: errors.join(' ') });
  }

  next();
};

module.exports = { validateEmployee };
