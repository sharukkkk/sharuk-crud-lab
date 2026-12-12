# Sharuk's Developer Lab

A React learning playground backed by a Java Spring Boot API. It brings project management, small React demos, and my portfolio into one responsive app.

## Features

- **Project manager:** create, view, edit, and delete projects through a REST API. Spring Data JPA stores them in a local H2 database.
- **Counter:** increment, decrement, and reset React state.
- **useEffect clock:** a live clock with pause/resume and interval cleanup.
- **My portfolio:** education, skills, achievements, and selected projects from [my portfolio site](https://serene-brigadeiros-ec9fdd.netlify.app/).

## Tech stack

- Frontend: React 18, Vite, JavaScript, CSS
- Backend: Java 21, Spring Boot 3, Spring Data JPA
- Database: H2

## Requirements

- Node.js 20+
- Java 21
- Maven 3.9+

## Run locally

Start the backend from the project root:

```powershell
cd backend
mvn spring-boot:run
```

In another terminal, start the frontend:

```powershell
npm install
npm run dev
```

Open the Vite URL printed in the terminal (usually `http://localhost:5173`). The API is available at `http://localhost:8080/api/projects`.

The frontend uses `VITE_API_BASE_URL` to configure the API address; it defaults to `http://localhost:8080`.

## Project API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/projects` | List projects |
| `POST` | `/api/projects` | Create a project |
| `PUT` | `/api/projects/{id}` | Update a project |
| `DELETE` | `/api/projects/{id}` | Delete a project |

Project data is stored in `backend/data` and persists between backend restarts. The H2 console is available at `http://localhost:8080/h2-console` while the backend is running.

## Project structure

```text
src/       React application and API client
backend/   Spring Boot REST API and H2 configuration
```
