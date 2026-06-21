# Employee Registration System

A full-stack application for employee registration built with React, Node.js, Express, and MongoDB.

## Tech Stack

- **Frontend:** React 18, Vite, Axios, Font Awesome
- **Backend:** Node.js, Express.js, MongoDB (Mongoose)
- **Other:** RESTful API, CORS, Environment Variables

## Project Structure

```
employee-registration-app/
├── frontend/                  # React (Vite)
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   └── EmployeeItem.jsx
│   │   ├── hooks/
│   │   │   └── useForm.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── backend/
    ├── config/
    │   └── db.js
    ├── models/
    │   └── Employee.js
    ├── controllers/
    │   └── employeeController.js
    ├── routes/
    │   └── employeeRoutes.js
    ├── middleware/
    │   ├── errorHandler.js
    │   └── validation.js
    ├── server.js
    ├── package.json
    └── .env
```

## Setup Instructions

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (or edit the existing one):

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/employee-registration
```

**For MongoDB Atlas**, replace the URI with your connection string.

Start the server:

```bash
npm run dev    # with nodemon (hot reload)
# or
npm start      # with node
```

The backend runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` and proxies API requests to the backend.

## API Endpoints

Base URL: `/api/employees`

| Method | Endpoint   | Description           |
|--------|------------|-----------------------|
| POST   | `/`        | Create an employee    |
| GET    | `/`        | Get all employees     |
| GET    | `/:id`     | Get employee by ID    |
| PUT    | `/:id`     | Update an employee    |
| DELETE | `/:id`     | Delete an employee    |

### Response Format

```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Error description"
}
```

## Validation Rules

| Field          | Rule                                      |
|----------------|-------------------------------------------|
| Employee ID    | Alphanumeric, min 3 chars, unique         |
| Full Name      | Letters & spaces only, min 2 chars        |
| Email          | Valid email format, unique                |
| Phone          | Exactly 10 digits                         |
| Gender         | Male / Female / Other                     |
| Department     | Must be selected (IT, HR, Finance, etc.)  |
| Date of Joining| Must be a valid date, not in the future   |
| Address        | Min 10 characters                         |
| Salary         | Positive number                           |

## Features

- Employee registration form with real-time validation
- Employee list with edit and delete functionality
- Responsive design (mobile-first)
- Loading states and error handling
- Success/error message notifications
