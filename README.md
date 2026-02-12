# Scalable Task Management System

This project is a full-stack application demonstrating a scalable REST API with Authentication, RBAC, and a React Frontend.

## Tech Stack
- **Backend**: Django, Django REST Framework, SimpleJWT
- **Frontend**: React, Vite, Axios
- **Database**: SQLite (Development), Ready for PostgreSQL

## Features
- **User Authentication**: Register & Login with JWT.
- **Role-Based Access Control**: Users can only manage their own tasks. Admin has full access.
- **Task Management**: Create, Read, Delete tasks via API and Dashboard.
- **API Documentation**: Integrated Swagger UI.

## Scalability
The system is designed with modular apps (`users`, `tasks`) and stateless authentication (JWT), making it ready for microservices architecture and horizontal scaling.

## Setup Instructions
See [USER_GUIDE.md](USER_GUIDE.md) for detailed instructions on how to run and use the application.
