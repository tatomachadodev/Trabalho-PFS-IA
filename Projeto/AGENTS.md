## Project overview

This project is an internal barbershop management system used by employees and administrators.

The system is responsible for managing:

- customers;
- appointments;
- employees;
- product stock;
- stock movements;
- simple administrative reports.

The system is not customer-facing.

---

## Main stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- React Icons
- React Router DOM
- React Hook Form
- React Spring
- React-toastify
- Zustand
- Zod
- react-big-calendar
- @tanstack/react-table
- Recharts
- @react-pdf/renderer

### Backend

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Zod
- Pino
- Neon as the cloud database provider

---

## Expected repository structure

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
│   │   └── utils/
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
│   │   └── schema.prisma
│   └── package.json
│
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── database.md
│   └── ui-patterns.md
│
└── AGENTS.md
```

---

## General rules for agents

1. Check the existing structure before creating new files.
2. Preserve the project architecture.
3. Do not rename folders, routes, entities, or components unless necessary.
4. Do not remove working code without explaining why.
5. Prefer small, focused, reviewable changes.
6. When creating a feature, keep frontend and backend compatible.
7. Use TypeScript with explicit typing whenever possible.
8. Avoid `any`, except when there is a clear reason.
9. Never expose credentials, tokens, or database URLs in the code.
10. Use environment variables for sensitive configuration.
11. Keep code, folders, functions, components, entities, and API resources in English.
12. Keep user-facing interface text in Portuguese.

---

## Frontend standards

### Components

- Reusable components must go in `frontend/src/components`.
- Full pages must go in `frontend/src/pages`.
- Feature-specific components may go in `frontend/src/features/<feature>/components`.
- Components must be small and focused.
- Avoid heavy business logic inside JSX.

### Features

Use the `features` folder when a domain becomes large enough to justify grouping its own components, schemas, services, and types.

Recommended examples:

```txt
features/
├── customers/
├── employees/
├── appointments/
├── products/
├── stock/
└── reports/
```

### Forms

- Use React Hook Form for form state.
- Use Zod for validation.
- Keep schemas in `src/schemas` or in the related feature folder.
- Show clear validation messages to the user.
- User-facing validation messages must be written in Portuguese.

### Routes

- Use React Router DOM.
- Keep route definitions centralized in `frontend/src/routes`.
- Avoid duplicated navigation logic inside pages.

### Styling

- Use Tailwind CSS.
- Support light and dark mode.
- Avoid inline styles unless strictly necessary.
- Keep the UI clean, modern, and consistent.
- Prioritize desktop usage, but avoid breaking smaller screens.

### State management

- Use Zustand for shared UI or application state.
- Do not use Zustand for simple local form state.
- Forms should use React Hook Form.

Recommended Zustand use cases:

- theme state;
- sidebar/menu state;
- shared filters;
- selected appointment date;
- authenticated user state, if authentication is implemented later.

### API communication

- API calls must go in `frontend/src/services` or in feature-specific service files.
- Do not call `fetch` or `axios` directly inside pages when avoidable.
- Centralize the API base URL in configuration.
- Use `VITE_API_URL` for the frontend API URL.

### Calendar

Use `react-big-calendar` for appointment calendar views.

Recommended usage:

- daily appointment view;
- weekly appointment view;
- appointment overview by employee;
- visual schedule management.

Do not replace every appointment list with a calendar. Tables may still be used when a tabular view is clearer.

### Tables

Use `@tanstack/react-table` for structured list screens.

Recommended usage:

- customers table;
- employees table;
- appointments table;
- products table;
- stock movements table;
- reports tables.

### Charts

Use Recharts for dashboard and report charts.

Recommended usage:

- appointments by period;
- appointments by employee;
- customers registered by month;
- low-stock product summaries;
- stock movement summaries.

Avoid complex charts in the first version.

### PDF generation

Use `@react-pdf/renderer` for simple PDF reports.

Recommended usage:

- appointments report;
- stock report;
- low-stock products report;
- customers report.

PDF export should be treated as an important enhancement, but not as a blocker for the first functional MVP.

### Notifications and confirmations

Use React-toastify for:

- success messages;
- error messages;
- warning messages;
- simple destructive action confirmations.

Do not use SweetAlert2.

For delete, deactivate, and cancel actions, use a custom confirmation toast.

---

## Backend standards

### Organization

- `routes`: define API endpoints.
- `controllers`: receive requests and return responses.
- `services`: contain business rules.
- `repositories`: access the database through Prisma.
- `middlewares`: handle cross-cutting concerns.
- `validators`: contain Zod request validation schemas.
- `config`: contains configuration such as logger and environment helpers.

### Rules

- Controllers must not contain complex business logic.
- Services must not depend directly on HTTP details.
- Repositories must concentrate Prisma access.
- Validate input before saving data.
- Use consistent error handling.
- Keep business rules in services.

### API

Use REST whenever possible.

Recommended endpoint style:

```txt
GET    /customers
GET    /customers/:id
POST   /customers
PUT    /customers/:id
DELETE /customers/:id

GET    /appointments
POST   /appointments
PUT    /appointments/:id
DELETE /appointments/:id
```

### Validation

Use Zod in the backend for request validation.

Frontend validation improves UX, but backend validation protects the system and database.

### Logging

Use Pino for backend logging.

Recommended usage:

- server startup logs;
- request logs, if middleware is implemented;
- unexpected error logs;
- important business operation logs.

Do not log:

- passwords;
- tokens;
- database URLs;
- private customer data;
- raw request bodies containing sensitive information.

Recommended file:

```txt
backend/src/config/logger.ts
```

---

## Database

- Use Prisma ORM.
- Main database file: `backend/prisma/schema.prisma`.
- Generate migrations when changing the schema.
- Do not edit old migrations unless explicitly requested.
- Use clear English names for models and fields.

Main expected entities:

- Customer
- Employee
- Appointment
- Product
- StockMovement

---

## Useful commands

### Frontend

```bash
cd frontend
npm install
npm run dev
npm run build
npm run lint
```

### Backend

```bash
cd backend
npm install
npm run dev
npm run build
npm run lint
```

### Prisma

```bash
cd backend
npx prisma generate
npx prisma migrate dev
npx prisma studio
```

---

## New feature workflow

When creating a new feature, follow this order:

1. Check existing entities and feature structure.
2. Update or create the Prisma model if needed.
3. Create or update migration.
4. Create repository.
5. Create service.
6. Create controller.
7. Register routes.
8. Create backend validators.
9. Create frontend API service.
10. Create frontend schemas and types.
11. Create page and components.
12. Connect forms, lists, actions, and feedback.
13. Test the full flow manually.

---

## Before finishing a task

Whenever possible:

1. Run lint.
2. Run build.
3. Check TypeScript errors.
4. Test the changed flow manually.
5. Summarize changed files.
6. Mention commands that failed or were not executed.
