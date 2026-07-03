# Employee Directory System

## Project Description

Employee Directory System is a full-stack MERN application that allows users to manage employee records. Users can add, edit, delete, search, and filter employees. The application also includes reports, profile management, settings, and authentication.

---

## Features

- Employee Dashboard
- Add Employee
- Edit Employee
- Delete Employee
- Search Employees
- Department Filter
- Reports with Charts
- User Login & Register
- User Profile
- Settings
- Responsive Design

---

## Technologies Used

### Frontend

- React
- React Router
- Axios
- Recharts
- Font Awesome
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## Installation

### Backend

```bash
cd backend
npm install
npm start
```

Backend runs on:

```
http://localhost:3000
```

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```
http://localhost:3001
```

---

# API Documentation

## Get Employees

**Method**

```
GET
```

**URL**

```
/employees
```

### Response

```json
[
  {
    "_id": "6a42190bc8579dcc61c6b245",
    "name": "Raj",
    "role": "Developer",
    "department": "IT",
    "isActive": true
  }
]
```

---

## Add Employee

**Method**

```
POST
```

**URL**

```
/employees
```

### Request Body

```json
{
  "name": "Raj",
  "role": "Developer",
  "department": "IT",
  "isActive": true
}
```

### Response

```json
{
  "_id": "6a42190bc8579dcc61c6b245",
  "name": "Raj",
  "message": "Employee Added Successfully"
}
```

---

## Update Employee

**Method**

```
PUT
```

**URL**

```
/employees/:id
```

### Request Body

```json
{
  "name": "Raj Updated",
  "role": "Senior Developer",
  "department": "IT",
  "isActive": true
}
```

### Response

```json
{
  "message": "Employee Updated Successfully"
}
```

---

## Delete Employee

**Method**

```
DELETE
```

**URL**

```
/employees/:id
```

### Response

```json
{
  "message": "Employee Deleted Successfully"
}
```

---

## Folder Structure

```
EmployeeDirectory/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── package.json
│   └── App.js
│
└── README.md
```

---

## Author

**Sanjivani Patil**