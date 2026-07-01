---
name: create-api-endpoint
description: Use when creating or updating backend REST API endpoints, including routes, controllers, services, repositories, Zod validation, Prisma access, error handling, and Pino logging.
---

# Create API Endpoint

## Purpose

Create or update backend REST endpoints following the layered backend architecture.

Use this skill for requests such as:

- create a new endpoint;
- add a route to an existing feature;
- add backend validation;
- connect an endpoint to Prisma;
- implement a business rule in the service layer.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/requirements.md`

Check existing routes, controllers, services, repositories, and validators before creating new files.

---

## Backend architecture

Follow this flow:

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

---

## Implementation order

1. Define the REST route.
2. Create or update the Zod validator.
3. Create or update the controller method.
4. Create or update the service method.
5. Create or update the repository method.
6. Add Prisma query logic only inside the repository.
7. Add Pino logging for important events or errors when useful.
8. Register the route.
9. Return consistent HTTP responses.

---

## Route conventions

Use English route names.

Examples:

```txt
GET    /customers
GET    /customers/:id
POST   /customers
PUT    /customers/:id
DELETE /customers/:id
```

Recommended resource routes:

```txt
/customers
/employees
/appointments
/products
/stock-movements
/reports
```

---

## Controller rules

Controllers should:

- read request params, query, and body;
- call services;
- return status codes and JSON responses.

Controllers should not:

- contain complex business logic;
- call Prisma directly;
- format database queries.

---

## Service rules

Services should:

- contain business rules;
- validate relationships;
- prevent invalid operations;
- coordinate repository calls.

Examples:

- prevent appointments with inactive employees;
- prevent overlapping appointments for the same employee;
- prevent negative stock;
- decide whether delete is logical or permanent.

---

## Repository rules

Repositories should:

- call Prisma;
- isolate database queries;
- return data to services.

Repositories should not:

- know about HTTP status codes;
- return Express responses;
- contain UI-specific logic.

---

## Validation rules

Use Zod for request validation.

Recommended validator file:

```txt
backend/src/validators/<feature>Validator.ts
```

Validation should cover:

- required fields;
- invalid formats;
- invalid enum values;
- basic numeric constraints.

Business validations should stay in services.

---

## Error handling

Return consistent errors.

Recommended format:

```json
{
  "message": "Resource not found",
  "statusCode": 404
}
```

For validation errors:

```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

Do not expose stack traces or database internals to the frontend.

---

## Logging

Use Pino for backend logging.

Recommended file:

```txt
backend/src/config/logger.ts
```

Log:

- server startup;
- unexpected errors;
- important business operations when useful.

Do not log:

- passwords;
- tokens;
- database URLs;
- sensitive customer data;
- raw private request bodies.

---

## Final checklist

- route created and registered;
- validator added or updated;
- controller has no complex business logic;
- service contains business rules;
- repository contains Prisma access;
- errors are consistent;
- sensitive data is not logged;
- endpoint was manually checked when possible.
