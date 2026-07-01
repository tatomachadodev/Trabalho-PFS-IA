---
name: create-table-screen
description: Use when creating or updating a structured list screen using @tanstack/react-table, including columns, filters, row actions, status badges, loading, empty, error states, and destructive action confirmations.
---

# Create Table Screen

## Purpose

Create or update a structured table screen using `@tanstack/react-table`.

Use this skill for list screens such as:

- customers;
- employees;
- appointments;
- products;
- stock movements;
- reports.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/ui-patterns.md`
- `docs/architecture.md`
- `docs/requirements.md`

Check whether a reusable table component already exists.

---

## Recommended locations

Shared table components:

```txt
frontend/src/components/tables/
```

Feature-specific tables:

```txt
frontend/src/features/<feature>/components/<Feature>Table.tsx
```

Example:

```txt
frontend/src/features/customers/components/CustomerTable.tsx
```

---

## Implementation order

1. Define the row type.
2. Define table columns.
3. Add readable headers.
4. Add cell formatting.
5. Add status badges when needed.
6. Add row actions.
7. Add loading state.
8. Add empty state.
9. Add error state.
10. Add optional search/filter.
11. Add destructive action confirmation using React-toastify.
12. Ensure dark mode support.

---

## Table rules

Tables should include:

- clear column names;
- readable spacing;
- hover state;
- status badges;
- accessible action buttons;
- loading state;
- empty state;
- error state;
- horizontal overflow handling when needed.

Avoid:

- too many visible actions per row;
- large unformatted cells;
- raw technical values shown to the user;
- hardcoded colors that break dark mode.

---

## Row actions

Common row actions:

- View;
- Edit;
- Deactivate;
- Delete;
- Cancel, for appointments.

Destructive actions must use confirmation.

Do not use SweetAlert2.

Use React-toastify with a custom confirmation toast.

---

## Status badges

Use badges for statuses.

Examples:

```txt
Active      → Ativo
Inactive    → Inativo
Scheduled   → Agendado
Completed   → Concluído
Canceled    → Cancelado
Low stock   → Estoque baixo
```

---

## Filters

Add simple filters only when useful.

Good examples:

- search by customer name;
- filter employees by status;
- filter appointments by date;
- filter products by low stock;
- filter stock movements by type.

Avoid overengineering filter systems in the first version.

---

## Empty states

Every table must have an empty state.

Examples:

```txt
Nenhum cliente cadastrado.
Nenhum funcionário encontrado.
Nenhum agendamento encontrado.
Nenhum produto cadastrado.
Nenhuma movimentação encontrada.
```

When useful, include a primary action button.

---

## Final checklist

- table uses `@tanstack/react-table`;
- row type is typed;
- columns are readable;
- actions are accessible;
- destructive actions require confirmation;
- loading state exists;
- empty state exists;
- error state exists;
- dark mode works;
- visible text is in Portuguese.
