# MyHeart - Healthcare Management System

## 📋 Table of Contents
1. [What is MyHeart?](#what-is-myheart)
2. [Architecture](#architecture)
3. [Key Features](#key-features)
4. [Getting Started](#getting-started)
5. [API Testing with Postman](#api-testing-with-postman)
6. [Database Access](#database-access)
7. [Troubleshooting](#troubleshooting)

---

## What is MyHeart?

**MyHeart** is a comprehensive **microservices-based healthcare management system** designed to digitize and automate hospital and medical clinic operations. It provides a complete solution for managing patients, appointments, medical records, prescriptions, laboratory tests, and billing.

---

## Architecture

The system is built on a **distributed microservices architecture** where each business function is a separate, independently deployable service. All requests pass through an **API Gateway** (Next.js) which routes them to the appropriate microservice.

```
Frontend (Port 3000)
    ↓
API Gateway (Next.js)
    ↓
Microservices (Ports 8081–8087)
    ↓
Databases (PostgreSQL & MongoDB)
```

```
┌─────────────────────────────────────────────────────────────┐
│              FRONTEND (Next.js/React) — Port 3000            │
└────────────────────────┬────────────────────────────────────┘
                         │
      ┌──────────────────┼──────────────────┐
      ▼                  ▼                  ▼
┌────────────┐    ┌────────────┐    ┌────────────┐
│Auth Service│    │Patient Svc │    │Appointment │
│  Port 8081 │    │ Port 8082  │    │  Port 8083 │
│ PostgreSQL │    │ PostgreSQL │    │ PostgreSQL │
└────────────┘    └────────────┘    └────────────┘

┌────────────┐    ┌────────────┐    ┌────────────┐
│  Medical   │    │Prescription│    │  Billing   │
│  Records   │    │  Service   │    │  Service   │
│  Port 8084 │    │ Port 8085  │    │  Port 8086 │
│ PostgreSQL │    │ PostgreSQL │    │ PostgreSQL │
└────────────┘    └────────────┘    └────────────┘

┌────────────┐
│ Laboratory │
│  Service   │
│  Port 8000 │
│  MongoDB   │
└────────────┘
```

### Microservices Summary

| Service | Port | Database | Responsibility |
|---------|------|----------|----------------|
| Auth Service | 8081 | PostgreSQL | Authentication & JWT |
| Patient Service | 8082 | PostgreSQL | Patient profiles |
| Appointment Service | 8083 | PostgreSQL | Scheduling |
| Medical Record Service | 8084 | PostgreSQL | Medical history |
| Prescription Service | 8085 | PostgreSQL | Prescriptions |
| Billing Service | 8086 | PostgreSQL | Invoices & payments |
| Laboratory Service | 8000 | MongoDB | Lab tests & results |

---

## Key Features

- **Patient Management** — Create and maintain patient profiles, track medical history, allergies, and emergency contacts
- **Appointment Scheduling** — Schedule appointments with conflict detection, manage practitioner availability
- **Medical Records** — Digital storage of consultation notes, diagnoses, and treatment plans with confidentiality management
- **Prescription Management** — Issue prescriptions, track refills and expiration dates, manage statuses (ACTIVE, EXPIRED, COMPLETED)
- **Laboratory Service** — Request lab tests, upload and store results (images, PDFs), track completion status
- **Billing & Payments** — Auto-generate invoices, process payments, track transaction history
- **Authentication & Security** — JWT-based auth, Role-Based Access Control (Admin, Doctor, Patient), bcrypt password hashing

---

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Node.js 18+

### Run the System

```bash
# Clone the repository
git clone https://github.com/salmanebaba/mini-projet-soa
cd mini-projet-soa

# Start all services
docker-compose up --build -d

# Verify all containers are running
docker-compose ps
```

Services will be available at their respective ports once all containers are healthy.

---

## API Testing with Postman

A ready-to-import Postman collection is included in the repository: **`MyHeart_Complete_API_Collection.postman_collection.json`**

### How to Import

1. Open **Postman**
2. Click **Import** (top left)
3. Drag and drop `MyHeart_Complete_API_Collection.postman_collection.json` or browse to select it
4. Click **Import**

### How to Run Tests

**Run a single request** — select any request and click **Send**.

**Run the full collection** — right-click the collection → **Run collection** → **Run Healthcare Microservices API**.

**Run via CLI with Newman:**
```bash
npm install -g newman
newman run MyHeart_Complete_API_Collection.postman_collection.json
```

### Collection Variables

All base URLs are stored as collection variables — change them once to point to staging or production:

| Variable | Default | Description |
|----------|---------|-------------|
| `AUTH_URL` | `http://localhost:8081` | Auth service |
| `PATIENT_URL` | `http://localhost:8082` | Patient service |
| `APPOINTMENT_URL` | `http://localhost:8083` | Appointment service |
| `MEDICAL_RECORD_URL` | `http://localhost:8084` | Medical record service |
| `PRESCRIPTION_URL` | `http://localhost:8085` | Prescription service |
| `BILLING_URL` | `http://localhost:8086` | Billing service |
| `LAB_URL` | `http://localhost:8000` | Laboratory service |
| `TOKEN` | *(auto-set)* | JWT — auto-populated after Login |

### Endpoints Covered

#### 1. Auth Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive JWT token |

> The Login and Register requests automatically save the JWT to `{{TOKEN}}` for use in protected routes.

#### 2. Patient Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/patients` | Create a patient |
| GET | `/api/patients/:id` | Get patient by ID |

#### 3. Appointment Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/appointments` | Create an appointment |
| GET | `/api/appointments/patient/:id` | Get appointments by patient |

#### 4. Medical Record Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/medical-records` | Create a medical record |
| PUT | `/api/medical-records/:id` | Update a medical record |

#### 5. Prescription Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/prescriptions` | Issue a prescription |
| PUT | `/api/prescriptions/:id/status/:status` | Update prescription status |

#### 6. Billing Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/billing/invoices` | Create an invoice |
| PUT | `/api/billing/invoices/:id/status/PAID` | Mark invoice as paid |
| POST | `/api/billing/payments` | Process a payment |

#### 7. Laboratory Service
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/laboratory/tests` | Create a lab test |

### Automated Test Scripts

Every request includes Postman test scripts that verify:
- Correct HTTP status codes (200, 201, etc.)
- Required fields present in the response
- Correct values (status, IDs, amounts, etc.)

---

## Database Access

### PostgreSQL
```bash
psql -h localhost -U root -d auth_db -W
# Password: rootpassword

# Available databases:
# auth_db, patient_db, appointment_db, medical_record_db, prescription_db, billing_db
```

### MongoDB
```bash
mongosh "mongodb://root:rootpassword@localhost:27017"
# Database: laboratory_db
```

---


## ✨ Key Achievements

✅ 7 fully functional microservices, each with an independent database  
✅ JWT authentication with Role-Based Access Control  
✅ RESTful API architecture with full Postman test coverage  
✅ Docker containerization for easy deployment  
✅ Next.js frontend with TypeScript and Tailwind CSS  
✅ PostgreSQL for transactional data, MongoDB for lab documents