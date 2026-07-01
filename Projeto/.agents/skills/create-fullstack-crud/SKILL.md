---
name: create-fullstack-crud
description: Use when creating a complete full stack CRUD feature with backend API, Prisma access, frontend page, forms, validation, table, toasts, and delete/deactivate flows.
---

# Create Full Stack CRUD

## Purpose

Create a complete CRUD feature following the project architecture.

Use this skill for domain features such as:

- customers;
- employees;
- products;
- simple administrative resources.

Do not use this skill for flows that are not simple CRUD, such as appointment calendar behavior, stock movement rules, or report dashboards. Use the specific skills for those cases.

---

## Read before starting

Read these files first:

- `AGENTS.md`
- `docs/requirements.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/ui-patterns.md`

Check whether the feature already exists before creating new files.

---

## Expected backend flow

Follow this order:

1. Check the existing Prisma model.
2. Add or update the Prisma model if needed.
3. Create or update the backend Zod validator.
4. Create or update the repository.
5. Create or update the service.
6. Create or update the controller.
7. Create or update the route file.
8. Register the route in the backend app/server.
9. Add consistent error handling.
10. Add Pino logs only where useful.

---

## Expected frontend flow

Follow this order:

1. Create or update TypeScript types.
2. Create or update Zod schemas.
3. Create or update API service functions.
4. Create or update the feature form with React Hook Form and Zod.
5. Create or update the table using `@tanstack/react-table` when the list is structured.
6. Add loading, empty, and error states.
7. Add React-toastify success and error feedback.
8. Add confirmation toast for destructive actions.
9. Connect the page to the application route.

---

## Naming rules

Use English for:

- folders;
- files;
- components;
- functions;
- variables;
- API routes;
- database models;
- database fields.

Use Portuguese for:

- labels;
- buttons;
- validation messages;
- toast messages;
- visible interface text.

---

## Backend structure

Recommended backend files:

```txt
backend/src/
├── routes/<feature>Routes.ts
├── controllers/<feature>Controller.ts
├── services/<feature>Service.ts
├── repositories/<feature>Repository.ts
└── validators/<feature>Validator.ts
```

Example for customers:

```txt
backend/src/
├── routes/customerRoutes.ts
├── controllers/customerController.ts
├── services/customerService.ts
├── repositories/customerRepository.ts
└── validators/customerValidator.ts
```

---

## Frontend structure

Recommended frontend files:

```txt
frontend/src/features/<feature>/
├── components/
├── services/
├── schemas/
└── types/
```

Example for customers:

```txt
frontend/src/features/customers/
├── components/CustomerForm.tsx
├── components/CustomerTable.tsx
├── services/customerService.ts
├── schemas/customerSchema.ts
└── types/customer.ts
```

The page may stay in:

```txt
frontend/src/pages/CustomersPage.tsx
```

---

## Validation rules

Use Zod in both frontend and backend.

Frontend validation improves user experience.

Backend validation protects the system and database.

Do not rely only on frontend validation.

---

## Table rules

Use `@tanstack/react-table` for structured list screens.

Tables should include:

- readable columns;
- row actions;
- status badges when relevant;
- loading state;
- empty state;
- optional search/filter;
- destructive action confirmation.

---

## Toast feedback

Use React-toastify for:

- create success;
- update success;
- delete/deactivate success;
- backend validation errors;
- unexpected API errors;
- destructive action confirmation.

Do not use SweetAlert2.

---

## Delete rules

Prefer logical deletion when records have historical relationships.

Use permanent deletion only when:

- requirements explicitly allow it;
- relational constraints are respected;
- the action is intended for administrator use.

Destructive actions must require confirmation.

---

## Final checklist

Before finishing:

- verify backend route is registered;
- verify frontend route/page is reachable;
- verify form validation works;
- verify table displays data;
- verify create/update/delete flow works;
- verify destructive actions require confirmation;
- verify toast feedback works;
- run lint/build when possible;
- mention any command that failed or was not executed.
