# User Guide

## How to Run

1.  **Start Backend**:
    Open a terminal in the root directory:
    ```bash
    python manage.py runserver 8001
    ```
    *Running on port 8001 to avoid conflicts.*

2.  **Start Frontend**:
    Open a new terminal in `frontend/` directory:
    ```bash
    cd frontend
    npm run dev
    ```
    Access the app at: `http://localhost:5173/`

## Normal User Flow
1.  **Register**: Go to `/register` (link on Login page). create a new account.
2.  **Login**: Use your credentials on the Login page.
3.  **Dashboard**: You will be redirected to the Dashboard.
    - **Tasks**: Create and manage your "To-Do" items.
    - **Notes**: Create independent "Notes" (separate entity).
    - **Delete**: Remove items from either list.
4.  **Logout**: Click "Logout" to end session.


## Admin User Flow
1.  **Create Admin**:
    ```bash
    python manage.py createsuperuser
    ```
2.  **Access API Admin**:
    Go to `http://127.0.0.1:8001/admin/` to manage all users and data.
3.  **Access Swagger Docs**:
    Go to `http://127.0.0.1:8001/swagger/` to test API endpoints directly.
