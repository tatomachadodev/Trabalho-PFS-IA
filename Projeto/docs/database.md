# Database Design

## 1. Overview

This document defines the initial database design for the barbershop management system.

The database must support:

* customer management;
* employee management;
* appointment scheduling;
* product stock control;
* stock movements;
* basic administrative reports.

The system uses PostgreSQL as the database, hosted on Neon, and Prisma ORM for schema definition, migrations, and database access.

---

## 2. Database technology

Main technologies:

* PostgreSQL;
* Neon;
* Prisma ORM;
* TypeScript.

Main Prisma schema file:

```txt
backend/prisma/schema.prisma
```

Database changes must be made through Prisma migrations.

Recommended workflow:

```txt
Update schema.prisma
  ↓
Create migration
  ↓
Run Prisma generate
  ↓
Test backend behavior
```

Commands:

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

---

## 3. Naming conventions

Use English names for database models, fields, enums, and relations.

Recommended model names:

* `Customer`
* `Employee`
* `Appointment`
* `Product`
* `StockMovement`

Recommended enum names:

* `AppointmentStatus`
* `StockMovementType`
* `EmployeeRole`

Use camelCase for Prisma fields.

Examples:

```prisma
firstName
birthDate
createdAt
updatedAt
deletedAt
minimumQuantity
```

Use PascalCase for Prisma models and enums.

Examples:

```prisma
model Customer
enum AppointmentStatus
```

---

## 4. Main entities

The initial database should contain the following main entities:

* Customer
* Employee
* Appointment
* Product
* StockMovement

Optional future entities:

* User
* Role
* Service
* AuditLog
* Payment
* Notification

These optional entities are not required for the first version unless explicitly requested.

---

## 5. Customer

Represents a barbershop customer.

### Fields

```txt
id
name
phone
email
birthDate
notes
active
createdAt
updatedAt
deletedAt
```

### Rules

* `name` is required.
* `phone` is required.
* `email` is optional.
* `birthDate` is optional.
* `notes` is optional.
* Customers can be deactivated.
* Customer deletion should preferably be logical when there is related historical data.
* Permanent deletion may be allowed only for administrator actions and only when it does not break historical records.

### Relations

A customer can have many appointments.

```txt
Customer 1 ─── N Appointment
```

---

## 6. Employee

Represents a barbershop employee or barber.

### Fields

```txt
id
name
phone
email
role
active
createdAt
updatedAt
deletedAt
```

### Rules

* `name` is required.
* `phone` is optional.
* `email` is optional.
* `role` identifies the employee role.
* Inactive employees must not appear in new appointments.
* An employee can have many appointments.
* An employee cannot have more than one appointment at the same date and time.
* Employee deletion should preferably be logical when there is related historical data.

### Relations

An employee can have many appointments.

```txt
Employee 1 ─── N Appointment
```

---

## 7. Appointment

Represents a scheduled service.

### Fields

```txt
id
customerId
employeeId
date
time
service
status
notes
createdAt
updatedAt
canceledAt
```

### Rules

* Every appointment must be linked to one customer.
* Every appointment must be linked to one employee.
* `date` is required.
* `time` is required.
* `service` is required.
* `status` is required.
* Appointments cannot be created for inactive employees.
* Appointments cannot be created without a customer.
* Canceled appointments must remain in history.
* The system must prevent schedule conflicts for the same employee.

### Recommended statuses

```txt
SCHEDULED
COMPLETED
CANCELED
```

### Relations

```txt
Appointment N ─── 1 Customer
Appointment N ─── 1 Employee
```

### Conflict rule

The same employee must not have two active appointments at the same date and time.

The system should check conflicts at service level before creating or updating an appointment.

Recommended business validation:

```txt
employeeId + date + time must be unique for active scheduled appointments
```

Because canceled appointments must remain in history, the conflict check should ignore appointments with status `CANCELED`.

---

## 8. Product

Represents a product controlled in stock.

### Fields

```txt
id
name
description
stockQuantity
minimumQuantity
costPrice
salePrice
active
createdAt
updatedAt
deletedAt
```

### Rules

* `name` is required.
* `description` is optional.
* `stockQuantity` cannot be negative.
* `minimumQuantity` cannot be negative.
* `costPrice` is optional.
* `salePrice` is optional.
* Products with `stockQuantity` less than or equal to `minimumQuantity` are considered low-stock products.
* Inactive products must not appear in new stock operations.
* Product deletion should preferably be logical when there are related stock movements.

### Relations

A product can have many stock movements.

```txt
Product 1 ─── N StockMovement
```

---

## 9. StockMovement

Represents an input or output operation in product stock.

### Fields

```txt
id
productId
type
quantity
reason
createdAt
```

### Rules

* Every stock movement must be linked to one product.
* `type` is required.
* `quantity` is required.
* `quantity` must be greater than zero.
* Stock input increases product quantity.
* Stock output decreases product quantity.
* Stock output must not result in negative stock.
* Stock movements should not be physically deleted, because they are part of the stock history.

### Recommended types

```txt
INPUT
OUTPUT
```

### Relations

```txt
StockMovement N ─── 1 Product
```

---

## 10. Suggested Prisma schema

This is the suggested initial Prisma schema.

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Customer {
  id           String        @id @default(uuid())
  name         String
  phone        String
  email        String?
  birthDate    DateTime?
  notes        String?
  active       Boolean       @default(true)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  deletedAt    DateTime?

  appointments Appointment[]

  @@map("customers")
}

model Employee {
  id           String        @id @default(uuid())
  name         String
  phone        String?
  email        String?
  role         EmployeeRole  @default(BARBER)
  active       Boolean       @default(true)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  deletedAt    DateTime?

  appointments Appointment[]

  @@map("employees")
}

model Appointment {
  id          String             @id @default(uuid())
  customerId  String
  employeeId  String
  date        DateTime
  time        String
  service     String
  status      AppointmentStatus  @default(SCHEDULED)
  notes       String?
  createdAt   DateTime           @default(now())
  updatedAt   DateTime           @updatedAt
  canceledAt  DateTime?

  customer    Customer           @relation(fields: [customerId], references: [id])
  employee    Employee           @relation(fields: [employeeId], references: [id])

  @@index([customerId])
  @@index([employeeId])
  @@index([date])
  @@index([status])
  @@map("appointments")
}

model Product {
  id              String          @id @default(uuid())
  name            String
  description     String?
  stockQuantity   Int             @default(0)
  minimumQuantity Int             @default(0)
  costPrice       Decimal?
  salePrice       Decimal?
  active          Boolean         @default(true)
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
  deletedAt       DateTime?

  stockMovements  StockMovement[]

  @@map("products")
}

model StockMovement {
  id         String             @id @default(uuid())
  productId  String
  type       StockMovementType
  quantity   Int
  reason     String?
  createdAt  DateTime           @default(now())

  product    Product            @relation(fields: [productId], references: [id])

  @@index([productId])
  @@index([type])
  @@index([createdAt])
  @@map("stock_movements")
}

enum AppointmentStatus {
  SCHEDULED
  COMPLETED
  CANCELED
}

enum StockMovementType {
  INPUT
  OUTPUT
}

enum EmployeeRole {
  ADMINISTRATOR
  BARBER
  ASSISTANT
}
```

---

## 11. Notes about appointment date and time

The first version may store appointment date and time using:

```txt
date: DateTime
time: String
```

This keeps the form simple and makes it easier to display appointments by day and time.

Alternative future improvement:

```txt
startsAt: DateTime
endsAt: DateTime
```

Use `startsAt` and `endsAt` if the system later needs appointment duration, calendar integration, or more advanced scheduling rules.

For the MVP, `date` and `time` are acceptable.

---

## 12. Delete strategy

The system has two possible delete strategies.

### Logical deletion

Logical deletion means the record remains in the database but is hidden from normal operations.

Recommended fields:

```txt
active
deletedAt
```

Recommended for:

* customers with appointment history;
* employees with appointment history;
* products with stock movement history;
* any record used by reports.

### Permanent deletion

Permanent deletion means the record is removed from the database.

It should only be allowed when:

* the user is an administrator;
* the record has no important historical relationship;
* deleting it does not break reports or history.

Recommended default:

* use logical deletion for historical records;
* use permanent deletion only when explicitly required.

---

## 13. Report queries

Reports should be generated from existing tables.

### Total appointments by period

Source table:

```txt
appointments
```

Suggested filters:

```txt
date >= startDate
date <= endDate
```

### Completed appointments by employee

Source tables:

```txt
appointments
employees
```

Suggested filters:

```txt
status = COMPLETED
date between startDate and endDate
```

### Canceled appointments by period

Source table:

```txt
appointments
```

Suggested filters:

```txt
status = CANCELED
date between startDate and endDate
```

### Customers registered by month

Source table:

```txt
customers
```

Suggested grouping:

```txt
createdAt by month
```

### Low-stock products

Source table:

```txt
products
```

Suggested condition:

```txt
stockQuantity <= minimumQuantity
active = true
```

### Stock movements

Source tables:

```txt
stock_movements
products
```

Suggested filters:

```txt
type
productId
createdAt between startDate and endDate
```

---

## 14. Index recommendations

Recommended indexes:

```prisma
@@index([customerId])
@@index([employeeId])
@@index([date])
@@index([status])
@@index([productId])
@@index([type])
@@index([createdAt])
```

Indexes should support:

* listing appointments by date;
* listing appointments by employee;
* filtering appointments by status;
* listing stock movements by product;
* filtering stock movements by date;
* generating reports.

Do not add too many indexes in the first version. Add indexes based on actual query needs.

---

## 15. Data integrity rules

The backend must enforce the following data integrity rules:

* customer name is required;
* customer phone is required;
* employee name is required;
* appointments require customer and employee;
* appointments cannot use inactive employees;
* appointments must not conflict for the same employee;
* product name is required;
* stock quantity cannot be negative;
* stock movement quantity must be greater than zero;
* stock output must not result in negative product stock;
* canceled appointments must remain stored;
* stock movements must remain stored for historical tracking.

Some rules can be partially represented in the database schema, but business rules must be enforced in the service layer.

---

## 16. Migration rules

When changing the database schema:

1. Update `backend/prisma/schema.prisma`.
2. Create a migration.
3. Run Prisma generate.
4. Test the affected backend routes.
5. Check if frontend types or services need updates.

Commands:

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

Do not edit old migrations unless the project is still in an early phase and the change is explicitly requested.

---

## 17. Seed data

Seed data may be added to help local development.

Suggested initial seed:

* one administrator employee;
* two barber employees;
* three customers;
* five products;
* a few scheduled appointments;
* a few stock input and output movements.

Seed data should never contain real sensitive information.

Possible seed command:

```bash
cd backend
npx prisma db seed
```

---

## 18. Future database improvements

Possible future improvements:

* `User` model for authentication;
* password hashing;
* role-based access control;
* `Service` model for predefined barbershop services;
* appointment duration with `startsAt` and `endsAt`;
* audit logs;
* payment records;
* customer visit history;
* notification logs;
* Google Calendar integration fields;
* soft delete pattern standardized across all historical entities.
