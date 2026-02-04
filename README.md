# Library Management System (Full Stack)

A full-stack library management app with REST APIs to manage books and a responsive frontend dashboard to add and view inventory.

## Tech Stack
- Backend: Java, Spring Boot, Spring Data JPA, PostgreSQL
- Frontend: HTML, CSS, JavaScript

## Project Structure
- `backend/` Spring Boot API
- `frontend/` Static frontend dashboard

## How to Run

### Backend
1. Create a PostgreSQL database named `library_db`.
2. Update credentials in `backend/src/main/resources/application.properties` if needed.
3. From the `backend` folder, run:

```bash
./mvnw spring-boot:run
```

### Frontend
Open `frontend/index.html` in your browser.

The frontend expects the API at:
`http://localhost:8080/api/books`

## Notes
- CORS is enabled for local development.
- You can adjust the API URL in `frontend/app.js`.
