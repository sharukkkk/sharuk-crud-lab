# Sharuk's Developer Lab

A React learning playground with four navigation sections: a Spring Boot-backed project CRUD, a React counter, a `useEffect` clock, and a portfolio using the details from [Sharuk's portfolio](https://serene-brigadeiros-ec9fdd.netlify.app/).

## Requirements

- Node.js 20+
- Java 21
- Maven 3.9+

## Run the backend

```powershell
cd backend
mvn spring-boot:run
```

The REST API runs at `http://localhost:8080/api/projects`. It supports `GET`, `POST`, `PUT /{id}`, and `DELETE /{id}`. Project data is stored in a local H2 database under `backend/data`.

## Run the frontend

In another terminal, from the project root:

```powershell
npm install
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`). The frontend reads the API base URL from `VITE_API_BASE_URL`; it defaults to `http://localhost:8080`.
