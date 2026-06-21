Below is a complete, self-contained prompt you can copy and paste into any AI coding assistant to generate the full‑stack Employee Registration System with React + Node.js + MongoDB. It includes all functional requirements, API endpoints, validation rules, UI/UX expectations, project structure, and setup instructions—without any code snippets.

---

**Prompt:**

---

Create a full‑stack **Employee Registration Form** application with the following specifications.

---

## 1. Technology Stack
- **Frontend:** React.js (functional components, hooks), CSS (custom styles, responsive), Axios for HTTP requests.  
- **Backend:** Node.js, Express.js, MongoDB (Mongoose ODM).  
- **Other:** RESTful API, environment variables (`.env`), CORS enabled.

---

## 2. Frontend Requirements (React)

### 2.1. Employee Registration Form
Build a responsive form with the following fields (all required):
- **Employee ID** (text input) – alphanumeric, at least 3 characters.
- **Full Name** (text input) – only letters and spaces, min 2 chars.
- **Email** (email input) – valid email format.
- **Phone Number** (text input) – 10-digit numeric (or flexible with country code, but keep simple: exactly 10 digits).
- **Gender** – radio buttons: Male / Female / Other.
- **Department** – dropdown with at least 4 options (e.g., IT, HR, Finance, Marketing).
- **Date of Joining** – date picker (HTML5 date input), must not be in the future.
- **Address** – textarea, min 10 characters.
- **Salary** – number input, positive value.

### 2.2. Form Validation (Frontend)
- Validate all fields on submit (or on blur, but at least on submit).
- Show clear error messages below each invalid field (red text).
- Highlight invalid inputs with a red border.
- Prevent submission if any errors exist.
- Display a green success message (toast or banner) after a successful POST.

### 2.3. Employee List / Management
- Below the form, list all registered employees (fetched from `GET /employees`).
- Each item shows: Employee ID, Full Name, Department, and a condensed info (e.g., Email).
- Provide **Edit** and **Delete** buttons for each employee.
  - **Delete** triggers a DELETE request and refreshes the list.
  - **Edit** pre‑fills the form with the employee’s data, changes the submit button to “Update”, and sends a PUT request when saved.
- After successful update, reset the form to “Add” mode and refresh the list.

### 2.4. UI/UX
- Clean, modern design with a consistent color palette.
- Use Flexbox/Grid for layout, fully responsive (mobile‑first).
- Include icons (Font Awesome or similar) for visual cues.
- Loading state on buttons during API calls (disable button, show spinner).
- Error handling: display API errors (e.g., duplicate Employee ID, server errors) in a user‑friendly way.

### 2.5. React Hooks
- Use `useState` for form state and list data.
- Use `useEffect` to fetch employees on component mount.
- Use `useCallback` and/or `useMemo` where appropriate for performance.
- Use a custom hook or local state to manage form inputs and validation.

---

## 3. Backend Requirements (Node.js + Express)

### 3.1. RESTful API Endpoints
Create the following endpoints (base path: `/api/employees`):

| Method | Endpoint           | Description                          |
|--------|--------------------|--------------------------------------|
| POST   | `/`                | Add a new employee                   |
| GET    | `/`                | Get all employees                    |
| GET    | `/:id`             | Get a single employee by ID          |
| PUT    | `/:id`             | Update an existing employee          |
| DELETE | `/:id`             | Delete an employee                   |

### 3.2. Server‑side Validation
- Validate all incoming data (same rules as frontend, plus uniqueness of Employee ID and Email).
- Return appropriate HTTP status codes and error messages (e.g., 400 for validation errors, 404 for not found, 409 for duplicate).
- Use Express `express.json()` middleware.

### 3.3. Database (MongoDB)
- Use Mongoose to define a schema `Employee` with the above fields.
- Set `employeeId` and `email` as unique.
- Add timestamps (`createdAt`, `updatedAt`) automatically.
- Connect to MongoDB (use a connection string from environment variables).

### 3.4. Error Handling & Logging
- Implement a global error handler middleware.
- Log errors to the console (or a file) for debugging.
- Send consistent error response objects (e.g., `{ success: false, message: string }`).

### 3.5. Project Structure (MVC)
Follow this folder structure (inside the backend folder):
```
backend/
├── .env
├── server.js
├── package.json
├── config/
│   └── db.js
├── models/
│   └── Employee.js
├── controllers/
│   └── employeeController.js
├── routes/
│   └── employeeRoutes.js
└── middleware/
    ├── errorHandler.js
    └── validation.js (optional)
```

---

## 4. Project Structure (Overall)
Place frontend and backend in separate folders at the same level:
```
employee-registration-app/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── components/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── ...
└── backend/
    ├── server.js
    ├── package.json
    ├── .env
    ├── config/
    ├── models/
    ├── controllers/
    ├── routes/
    └── middleware/
```

---

## 5. Installation & Running Instructions
Provide clear steps to:
- Clone the repository.
- Install dependencies for both frontend and backend (using `npm install`).
- Set up environment variables (e.g., `MONGO_URI`, `PORT`).
- Run the backend (with nodemon or node).
- Run the frontend (with `npm start` or `npm run dev`).
- Include a sample `.env` file.

---

## 6. Code Quality & Documentation
- Add comments explaining key sections (especially for complex logic).
- Use modern JavaScript (ES6+).
- Follow best practices: separation of concerns, DRY, proper naming.
- Include a `README.md` with project overview, setup, and API documentation.

---

## 7. Deliverables
Generate the **complete source code** for both frontend and backend, including all files listed above, with the implementation of all features described. The code should be runnable after following the installation steps.

---