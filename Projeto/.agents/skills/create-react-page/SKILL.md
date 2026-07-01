---
name: create-react-page
description: Use when creating or updating a React page with routing, layout, components, services, forms, loading states, empty states, error states, toasts, animations, and dark mode support.
---

# Create React Page

## Purpose

Create or update a React page following the project UI and frontend architecture.

Use this skill when the user asks for:

- a new page;
- a page redesign;
- connecting a page to backend data;
- adding forms, tables, cards, or actions to a screen.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/architecture.md`
- `docs/ui-patterns.md`
- `docs/requirements.md`

Check existing pages and components before creating new ones.

---

## Page structure

Pages should compose existing components and feature logic.

Recommended page location:

```txt
frontend/src/pages/<PageName>.tsx
```

Feature-specific components should go in:

```txt
frontend/src/features/<feature>/components/
```

Reusable components should go in:

```txt
frontend/src/components/
```

---

## Implementation order

1. Check existing routes.
2. Create or update the page.
3. Create or reuse layout components.
4. Create feature-specific components if needed.
5. Connect API services.
6. Add loading state.
7. Add empty state.
8. Add error state.
9. Add toast feedback.
10. Add route registration.
11. Ensure light and dark mode compatibility.
12. Add subtle React Spring animation only when useful.

---

## Layout rules

Use the existing application layout.

Preferred structure:

```txt
AppLayout
├── Sidebar
├── Header
└── MainContent
    ├── PageHeader
    └── PageContent
```

Pages should have:

- clear title;
- optional description;
- primary action;
- main content area.

---

## UI rules

Use:

- Tailwind CSS for styling;
- React Icons for icons;
- React-toastify for user feedback;
- React Spring for subtle animations;
- Zustand only for shared state.

Do not use:

- SweetAlert2;
- Framer Motion;
- heavy UI framework components unless already adopted.

---

## Forms

If the page includes forms:

- use React Hook Form;
- use Zod;
- show field-level validation messages;
- show success/error toast after submit;
- disable submit while saving.

User-facing form text must be in Portuguese.

---

## Data loading

For async data:

- show loading state;
- show error state if request fails;
- show empty state if list is empty;
- avoid blank screens.

---

## Dark mode

Every new page must support light and dark mode.

Avoid hardcoded colors that break dark mode.

Prefer design tokens, Tailwind dark variants, or CSS variables already used by the project.

---

## Animation

Use React Spring only for useful and subtle animations.

Good use cases:

- page entrance fade;
- card entrance;
- collapsible filters;
- modal entrance.

Avoid animating large tables or critical confirmation flows.

---

## Final checklist

- page is registered in routes;
- page uses existing layout;
- user-facing text is in Portuguese;
- code names are in English;
- loading, empty, and error states exist;
- toasts are used for feedback;
- dark mode works;
- no duplicated layout logic was created.
