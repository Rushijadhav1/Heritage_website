# Maharashtra Heritage Website

Full-stack web application with:
- **Frontend:** React + TypeScript + Tailwind CSS
- **Backend:** Java Spring Boot 3 + Spring Data JPA
- **Database:** PostgreSQL

---

## 📁 Project Structure

```
heritage-springboot/
├── frontend/                          # React TypeScript + Tailwind CSS
│   └── src/
│       ├── components/  (Navbar, Footer)
│       ├── pages/       (Home, About, Collections, Services, Contact)
│       ├── data/        (artifacts.ts — 80 heritage sites)
│       └── types/
│
└── backend/                           # Java Spring Boot
    ├── pom.xml
    └── src/main/java/com/heritage/
        ├── HeritageApplication.java   ← Main class
        ├── controller/
        │   └── ContactController.java ← REST endpoints
        ├── service/
        │   └── ContactService.java    ← Business logic
        ├── repository/
        │   └── ContactRepository.java ← JPA (PostgreSQL)
        ├── model/
        │   └── Contact.java           ← JPA Entity / DB Table
        ├── dto/
        │   ├── ContactRequestDTO.java
        │   ├── ContactResponseDTO.java
        │   └── ApiResponse.java
        └── config/
            ├── CorsConfig.java        ← CORS for React
            └── GlobalExceptionHandler.java
```

---

## 🛠 Prerequisites

- **Java 17+** (JDK)
- **Maven 3.8+**
- **Node.js 18+**
- **PostgreSQL 14+**

---

## 🗄️ Database Setup (PostgreSQL)

### Step 1 — Start PostgreSQL and open psql:
```bash
psql -U postgres
```

### Step 2 — Create the database:
```sql
CREATE DATABASE "heritageDB";
```

### Step 3 — Update credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/heritageDB
spring.datasource.username=postgres
spring.datasource.password=yourpassword
```

> ✅ Hibernate auto-creates the `contacts` table on first run (`ddl-auto=update`).
> You can also run `schema.sql` manually if preferred.

---

## 🚀 Running the Backend (Spring Boot)

```bash
cd backend

# Option 1: Maven wrapper
./mvnw spring-boot:run

# Option 2: If mvn is installed globally
mvn spring-boot:run

# Option 3: Build JAR and run
mvn clean package -DskipTests
java -jar target/heritage-backend-1.0.0.jar
```

Backend runs on **http://localhost:5000**

---

## 🚀 Running the Frontend (React)

```bash
cd frontend
npm install
npm start
```

Frontend runs on **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | URL | Description | Body |
|--------|-----|-------------|------|
| `POST` | `/contact` | Submit contact form | `{ name, email, message }` |
| `GET` | `/contact` | Get all submissions | — |
| `GET` | `/contact/health` | Health check | — |

### Example POST Request:
```json
POST http://localhost:5000/contact
Content-Type: application/json

{
  "name": "Rahul Patil",
  "email": "rahul@example.com",
  "message": "I want to know more about the heritage tours."
}
```

### Example Success Response:
```json
{
  "success": true,
  "message": "Message saved successfully! We'll get back to you soon.",
  "data": {
    "id": 1,
    "name": "Rahul Patil",
    "email": "rahul@example.com",
    "message": "I want to know more about the heritage tours.",
    "submittedAt": "2026-05-23T10:30:00"
  }
}
```

### Validation Error Response:
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "email": "Please provide a valid email address",
    "name": "Name is required"
  }
}
```

---

## 🗃️ PostgreSQL Table

```sql
CREATE TABLE contacts (
    id            BIGSERIAL PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    email         VARCHAR(255) NOT NULL,
    message       TEXT         NOT NULL,
    submitted_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);
```

---

## 🎨 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero slider, content, 8 destination cards |
| About | `/about` | About, mission, history timeline |
| Collections | `/collections` | 80+ sites — search, category & district filter |
| Services | `/services` | 8 heritage services with modal |
| Contact | `/contact` | Form → POST to Spring Boot → saves to PostgreSQL |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Tailwind CSS 3, React Router v6, Axios |
| Backend | Java 17, Spring Boot 3.2, Spring Web, Spring Data JPA |
| Database | PostgreSQL 14+ |
| ORM | Hibernate (via Spring Data JPA) |
| Build | Maven |


## Created By 
Rushikesh Jadhav.