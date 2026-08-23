# HireFlow — Job Portal Application

HireFlow is a full-stack Job Portal Application designed to connect candidates and recruiters through a secure and modern recruitment platform.

The project is built using **Java, Spring Boot, Spring Security, JWT, React, and MySQL**.

It demonstrates real-world business application development including authentication, role-based authorization, CRUD operations, job search, applications, recruiter management, admin management, REST APIs, and pagination.

---

## 🚀 Features

### Candidate

- User registration
- User login
- JWT authentication
- Browse available jobs
- Search jobs
- Pagination
- Apply for jobs
- View applied jobs
- Track application status
- Withdraw applications

### Recruiter

- Recruiter registration/login
- Create job postings
- View posted jobs
- Update jobs
- Delete jobs
- View candidates who applied
- Update application status
- Recruiter dashboard

### Admin

- Admin authentication
- Admin dashboard
- View users
- View jobs
- View applications
- Delete users
- Delete jobs
- Delete applications
- Manage application status
- View platform statistics

---

## 🛠️ Tech Stack

### Backend

- Java
- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST API
- Lombok

### Frontend

- React
- JavaScript
- Vite
- React Router
- Axios
- CSS

---

## 🏗️ Project Architecture

```text
HireFlow
│
├── backend
│   ├── src
│   │   └── main
│   │       ├── java
│   │       │   └── com.hireflow
│   │       │       ├── config
│   │       │       ├── controller
│   │       │       ├── dto
│   │       │       ├── entity
│   │       │       ├── exception
│   │       │       ├── repository
│   │       │       ├── security
│   │       │       └── service
│   │       │
│   │       └── resources
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── style.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md