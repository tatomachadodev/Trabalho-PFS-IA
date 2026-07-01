## 1. Overview

This project is a full stack internal management system for a barbershop.

The system is organized as a monorepo with two main applications:

- `frontend`: React application used by employees and administrators.
- `backend`: Node.js API responsible for business rules, validation, logging, database access, and data persistence.

The frontend communicates with the backend through HTTP requests. The backend uses Prisma ORM to access a PostgreSQL database hosted on Neon.

The system is not customer-facing. It is intended for internal use by barbershop employees and administrators.

---

## 2. High-level architecture

```txt
User
 │
 ▼
Frontend - React + TypeScript + Vite
 │
 │ HTTP / REST API
 ▼
Backend - Node.js + Express + TypeScript + Pino
 │
 │ Prisma ORM
 ▼
PostgreSQL - Neon
```

---

## 3. Repository structure

```txt
barbershop-system/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── features/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── schemas/
│   │   ├── types/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── main.tsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── repositories/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   ├── config/
│   │   └── server.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   └── package.json
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database.md
│   └── ui-patterns.md
│
├── AGENTS.md
└── README.md
```

---

## 4. Frontend architecture

The frontend is responsible for:

- user interface;
- navigation;
- forms;
- validation feedback;
- global UI state;
- appointment calendar views;
- structured tables;
- dashboard charts;
- PDF report generation;
- animations;
- notifications;
- communication with the backend API.

### Main frontend technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form
- Zod
- Zustand
- React Icons
- React Spring
- React-toastify
- react-big-calendar
- @tanstack/react-table
- Recharts
- @react-pdf/renderer

### Frontend folder responsibilities

```txt
frontend/src/
├── components/   reusable UI components
├── pages/        full application pages
├── features/     feature-based modules and domain-specific UI logic
├── services/     API communication
├── hooks/        reusable React hooks
├── schemas/      Zod validation schemas
├── types/        TypeScript types and interfaces
├── routes/       route definitions
├── utils/        helper functions
└── main.tsx      application entry point
```

Recommended component subfolders:

```txt
frontend/src/components/
├── layout/
├── ui/
├── feedback/
├── calendar/
├── charts/
├── tables/
└── pdf/
```

---

## 5. Feature-based frontend organization

Use `features` when a domain has multiple components, schemas, services, and types.

Recommended structure:

```txt
features/
├── customers/
│   ├── components/
│   ├── services/
│   ├── schemas/
│   └── types/
│
├── employees/
│   ├── components/
│   ├── services/
│   ├── schemas/
│   └── types/
│
├── appointments/
│   ├── components/
│   ├── services/
│   ├── schemas/
│   └── types/
│
├── products/
│   ├── components/
│   ├── services/
│   ├── schemas/
│   └── types/
│
└── reports/
    ├── components/
    ├── services/
    ├── schemas/
    └── types/
```

Small shared components should stay in global `components`.

---

## 6. Calendar architecture

Use `react-big-calendar` for appointment calendar views.

Recommended component:

```txt
frontend/src/features/appointments/components/AppointmentCalendar.tsx
```

The calendar must display appointment events using backend appointment data.

Recommended calendar event shape:

```ts
type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    customerId: string;
    employeeId: string;
    status: "SCHEDULED" | "COMPLETED" | "CANCELED";
  };
};
```

The database should preferably store `startsAt` and `endsAt` for appointments.

If the MVP uses separate date and time inputs in the form, the frontend or backend should convert them into `startsAt` and `endsAt` before persistence.

---

## 7. Table architecture

Use `@tanstack/react-table` for structured list screens.

Recommended usage:

- customers table;
- employees table;
- appointments table;
- products table;
- stock movements table;
- reports tables.

Recommended shared folder:

```txt
frontend/src/components/tables/
```

Feature-specific tables may stay inside each feature folder.

Examples:

```txt
frontend/src/features/customers/components/CustomerTable.tsx
frontend/src/features/employees/components/EmployeeTable.tsx
frontend/src/features/products/components/ProductTable.tsx
```

Tables should support:

- readable columns;
- status badges;
- row actions;
- loading state;
- empty state;
- simple filtering when useful.

Advanced pagination and column visibility can be added later.

---

## 8. Charts architecture

Use Recharts for dashboard and report charts.

Recommended folder:

```txt
frontend/src/components/charts/
```

Recommended charts:

- appointments by period;
- appointments by employee;
- customers registered by month;
- low-stock products;
- stock movements by type.

Charts should be simple, readable, and useful.

Avoid complex chart interactions in the first version.

---

## 9. PDF architecture

Use `@react-pdf/renderer` for simple PDF reports.

Recommended folder:

```txt
frontend/src/components/pdf/
```

Recommended PDF reports:

- appointments report;
- stock report;
- low-stock products report;
- customer summary report.

PDF generation should use report data returned by the backend.

The backend should provide structured data. The frontend should be responsible for rendering the PDF document.

Server-side PDF generation is not required for the first version.

---

## 10. Backend architecture

The backend follows a layered architecture.

```txt
Routes
  ↓
Controllers
  ↓
Services
  ↓
Repositories
  ↓
Prisma
  ↓
Database
```

### Main backend technologies

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Zod
- Pino
- Neon

---

## 11. Backend layers

### Routes

Routes define the available API endpoints.

Responsibilities:

- map HTTP methods and paths;
- connect endpoints to the correct controllers;
- avoid business logic.

### Controllers

Controllers handle HTTP request and response.

Responsibilities:

- receive request data;
- call the correct service;
- return HTTP responses;
- handle status codes;
- avoid direct database access.

### Services

Services contain business rules.

Responsibilities:

- validate business constraints;
- coordinate repository operations;
- prevent invalid operations;
- handle use case logic.

Examples:

- prevent appointments with inactive employees;
- prevent schedule conflicts for the same employee;
- prevent employees from being assigned to more than one appointment at the same date and time;
- prevent stock quantity from becoming negative;
- keep canceled appointments in history;
- decide whether a delete operation should be logical or permanent.

### Repositories

Repositories handle database access.

Responsibilities:

- communicate with Prisma;
- isolate database queries;
- return data to services;
- avoid HTTP-specific logic.

### Validators

Validators contain backend validation schemas.

Use Zod to validate request payloads before executing business logic.

Examples:

```txt
validators/
├── customerValidator.ts
├── employeeValidator.ts
├── appointmentValidator.ts
├── productValidator.ts
└── stockMovementValidator.ts
```

### Middlewares

Middlewares should be used for cross-cutting concerns.

Examples:

- error handling;
- request validation;
- logging;
- authentication, if implemented later.

---

## 12. Logging architecture

Use Pino for backend logging.

Recommended file:

```txt
backend/src/config/logger.ts
```

The logger should be used for:

- server startup;
- unexpected errors;
- important backend operations;
- request logging, if middleware is implemented.

Example:

```ts
import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
});
```

Recommended environment variable:

```env
LOG_LEVEL=info
```

Do not log:

- passwords;
- tokens;
- database URLs;
- sensitive customer data;
- raw request bodies containing private information.

---

## 13. Data flow

### Example: creating an appointment

```txt
User fills appointment form
  ↓
Frontend validates form with React Hook Form and Zod
  ↓
Frontend sends POST /appointments
  ↓
Backend validates payload with Zod
  ↓
Controller calls appointment service
  ↓
Service checks employee status and schedule conflicts
  ↓
Repository persists data with Prisma
  ↓
Database stores appointment
  ↓
Backend returns created appointment
  ↓
Frontend updates table and calendar views
  ↓
Frontend shows success notification with React-toastify
```

---

## 14. Main domain entities

The initial domain entities are:

- Customer
- Employee
- Appointment
- Product
- StockMovement

### Customer

Represents a barbershop customer.

Related to:

- appointments.

### Employee

Represents a barbershop employee or barber.

Related to:

- appointments.

Inactive employees must not be available for new appointments.

### Appointment

Represents a scheduled service.

Related to:

- one customer;
- one employee.

Allowed statuses:

- scheduled;
- completed;
- canceled.

Canceled appointments must remain in history.

The system must prevent schedule conflicts for the same employee.

### Product

Represents an item controlled in stock.

Related to:

- stock movements.

Inactive products must not be used in new stock operations.

### StockMovement

Represents an input or output operation in product stock.

Related to:

- one product.

Stock output operations must not result in negative stock.

---

## 15. API style

The backend API should follow REST principles.

Recommended endpoint pattern:

```txt
/customers
/employees
/appointments
/products
/stock-movements
/reports
```

Common operations:

```txt
GET     /resource
GET     /resource/:id
POST    /resource
PUT     /resource/:id
DELETE  /resource/:id
```

---

## 16. Reports architecture

Reports should be generated by the backend as structured data.

The frontend should use report data to render:

- summary cards;
- tables with `@tanstack/react-table`;
- charts with Recharts;
- PDF documents with `@react-pdf/renderer`.

Example endpoints:

```txt
GET /reports/appointments-by-period
GET /reports/appointments-by-employee
GET /reports/canceled-appointments
GET /reports/low-stock-products
GET /reports/customers-by-month
GET /reports/stock-movements
```

---

## 17. Delete strategy

The system may use two delete strategies:

1. Logical deletion:
   - the record remains in the database;
   - an `active` or `deletedAt` field identifies its status;
   - recommended for records with historical relevance.

2. Permanent deletion:
   - the record is removed from the database;
   - should be restricted to administrator operations;
   - should respect relational constraints.

Recommended default:

- use logical deletion for customers, employees, products, and appointments when history matters;
- allow permanent deletion only where the requirement explicitly allows it;
- never permanently delete records that are required to preserve appointment or stock history.

---

## 18. Authentication and authorization

Advanced authentication is not required for the first version unless explicitly requested.

However, the system requirements define two user profiles:

- Administrator;
- Employee.

For the MVP, these profiles may be treated as conceptual access levels.

If authentication is implemented later, the recommended approach is:

- login with email and password;
- password hashing;
- JWT or session-based authentication;
- role-based access control;
- administrator access for sensitive actions such as permanent deletion.

---

## 19. Deployment overview

The system may be deployed using separate services:

```txt
Frontend
  → Vercel, Netlify, or similar

Backend
  → Render, Railway, Fly.io, VPS, or similar

Database
  → Neon PostgreSQL
```

The frontend must be configured with the backend API URL.

The backend must be configured with the Neon database connection string through environment variables.
