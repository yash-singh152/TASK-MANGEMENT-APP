# Scalability Note

## Architecture
The application follows a **Modular Monolith** pattern, which is the stepping stone to Microservices.

- **Independent Apps**: `users` and `tasks` are decoupled. They can be split into separate services easily.
- **Stateless Auth**: JWT (JSON Web Tokens) are used. The server does not store session state, allowing for easy **Horizontal Scaling** (adding more server instances behind a Load Balancer).

## Database
- Currently using **SQLite** for development ease.
- Production ready for **PostgreSQL** or **MySQL**.
- **Database sharding** can be implemented based on User ID or Tenant ID for massive scale.

## Caching Strategy (Future)
- **Redis** can be integrated to cache:
    - User sessions (blacklist tokens).
    - Frequent API responses (e.g., Task lists that rarely change).

## Deployment
- **Docker**: The app can be containerized (Dockerfile).
- **CI/CD**: GitHub Actions can run tests and deploy to AWS/Render.
