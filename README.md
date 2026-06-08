# OrderFlow — Orders & Revenue Data Entry System

Full-stack application: **React.js** frontend + **Spring Boot** backend.

---

## Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React 18, React Router v6, Recharts, Axios, React Hot Toast |
| Backend  | Spring Boot 3.2, Spring Data JPA, Bean Validation |
| Database | H2 (dev) — swap to MySQL/PostgreSQL for production |
| Excel    | Apache POI 5.x |
| Auth     | (plug in Spring Security as needed) |

---

## Project Structure

```
orders-system/
├── backend/                        ← Spring Boot
│   ├── pom.xml
│   └── src/main/java/com/orders/
│       ├── OrdersApplication.java
│       ├── controller/
│       │   └── OrderController.java     ← REST API endpoints
│       ├── model/
│       │   └── Order.java               ← JPA entity
│       ├── dto/
│       │   └── OrderDTO.java            ← Request/Response DTO
│       ├── repository/
│       │   └── OrderRepository.java     ← JPA repository
│       ├── service/
│       │   └── OrderService.java        ← Business logic + Excel parsing
│       └── exception/
│           ├── OrderNotFoundException.java
│           ├── DuplicateOrderException.java
│           └── GlobalExceptionHandler.java
│
└── frontend/                       ← React App
    ├── package.json
    └── src/
        ├── App.jsx                  ← Router setup
        ├── App.css                  ← Global dark theme styles
        ├── index.js
        ├── services/
        │   └── orderService.js      ← Axios API calls
        ├── components/
        │   ├── Topbar.jsx           ← Navigation bar
        │   ├── ManualForm.jsx       ← Manual entry form
        │   ├── ExcelUpload.jsx      ← Drag & drop Excel upload
        │   └── OrderTable.jsx       ← Reusable data table
        └── pages/
            ├── DataEntry.jsx        ← Main entry page
            └── Dashboard.jsx        ← Analytics dashboard
```

---

## REST API Endpoints

| Method | Endpoint                    | Description                        |
|--------|-----------------------------|------------------------------------|
| GET    | `/api/orders`               | Get all orders                     |
| GET    | `/api/orders/{id}`          | Get order by ID                    |
| POST   | `/api/orders`               | Create single order (Manual)       |
| POST   | `/api/orders/bulk`          | Create multiple orders (Excel)     |
| PUT    | `/api/orders/{id}`          | Update order by ID                 |
| DELETE | `/api/orders/{id}`          | Delete order                       |
| POST   | `/api/orders/upload-excel`  | Upload & parse Excel file          |
| GET    | `/api/orders/dashboard/stats` | Get aggregate stats              |

---

## Running the Application

### 1. Start the Backend (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
# Runs on http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
#   JDBC URL: jdbc:h2:mem:ordersdb
#   User: sa, Password: (blank)
```

### 2. Start the Frontend (React)

```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
# API proxied to localhost:8080
```

---

## Excel Upload Format

Prepare an `.xlsx` file with this column order (row 1 = headers):

| A           | B           | C        | D            | E          | F       | G           | H        | I     |
|-------------|-------------|----------|--------------|------------|---------|-------------|----------|-------|
| Dealer Code | Dealer Name | Division | Order Number | Order Date | Part No | Part Desc   | Quantity | Value |

- **Order Date** format: `DD/MM/YYYY` or `YYYY-MM-DD`
- **Order Number** is the unique key — duplicates are skipped

---

## Switching to MySQL (Production)

1. In `pom.xml`, uncomment the MySQL dependency and remove H2.
2. Update `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ordersdb?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
spring.jpa.hibernate.ddl-auto=update
spring.h2.console.enabled=false
```

---

## Features

- **Manual Entry** — form with field validation, Add Row (pending preview) + direct Save
- **Excel Upload** — drag & drop `.xlsx`/`.xls`, auto-parses 9 columns, previews before saving
- **Edit / Delete** — inline edit existing records, delete with confirmation
- **Dashboard Analytics**:
  - Summary cards: Total Orders, Revenue, Quantity, Dealers
  - Bar chart: Revenue by Dealer
  - Pie chart: Orders by Source (Manual vs Excel)
  - Line chart: Revenue Trend by Date
  - Top Parts by Revenue table
- **Duplicate Key Protection** — Order Number is unique (enforced DB + API + frontend)
- **Dark UI** — industrial monospace aesthetic with Syne + DM Mono fonts
