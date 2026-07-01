## 1. Overview

This document defines the UI and interaction patterns for the barbershop management system.

The system should look like a modern internal admin dashboard, with a clean interface, smooth interactions, clear feedback, and support for light and dark mode.

The UI must be simple enough for daily operational use, but polished enough to avoid a generic or outdated template appearance.

---

## 2. Main UI technologies

The frontend uses:

- React
- TypeScript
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

---

## 3. Visual direction

The system should follow a modern dashboard style.

### Main principles

- clean layout;
- strong visual hierarchy;
- soft shadows;
- rounded corners;
- readable tables;
- clear forms;
- smooth but subtle animations;
- responsive layout when possible;
- light and dark mode support;
- Portuguese texts for the final user;
- English names for code, folders, components, functions, and variables.

### Avoid

- outdated admin template appearance;
- excessive colors;
- heavy animations;
- modal overuse;
- unnecessary visual noise;
- inline styles;
- inconsistent button styles;
- duplicated layout logic;
- SweetAlert2;
- Framer Motion, because React Spring is already selected.

---

## 4. Layout structure

The recommended layout is composed of:

- sidebar navigation;
- top header;
- main content area;
- page title section;
- cards, tables, forms, calendar, charts, and reports.

Example structure:

```txt
AppLayout
├── Sidebar
├── Header
└── MainContent
    ├── PageHeader
    ├── ContentGrid
    └── PageContent
```

Recommended folder:

```txt
frontend/src/components/layout/
├── AppLayout.tsx
├── Sidebar.tsx
├── Header.tsx
├── PageHeader.tsx
└── MainContent.tsx
```

---

## 5. Theme system

The system must support light and dark mode.

Use Tailwind CSS with class-based dark mode.

Recommended Tailwind configuration:

```ts
darkMode: "class"
```

The root HTML element should receive or remove the `dark` class.

Example:

```html
<html class="dark">
```

Use Zustand to control the selected theme.

Recommended values:

```ts
type ThemeMode = "light" | "dark";
```

The selected theme should be persisted in `localStorage`.

User-facing labels:

```txt
Modo claro
Modo escuro
```

---

## 6. Color system

Use a neutral and professional color palette.

### Light mode

Recommended direction:

- background: soft off-white;
- surface: white;
- border: light gray;
- text: dark slate;
- muted text: gray;
- primary: modern blue, teal, or indigo;
- danger: red;
- success: green;
- warning: amber.

### Dark mode

Recommended direction:

- background: near black or dark slate;
- surface: slightly lighter dark slate;
- border: dark gray;
- text: near white;
- muted text: gray;
- primary: softer blue, teal, or indigo;
- danger: soft red;
- success: soft green;
- warning: soft amber.

Suggested CSS variables:

```css
:root {
  --color-background: #f8fafc;
  --color-surface: #ffffff;
  --color-border: #e2e8f0;
  --color-text: #0f172a;
  --color-muted: #64748b;
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-danger: #dc2626;
  --color-success: #16a34a;
  --color-warning: #d97706;
}

.dark {
  --color-background: #020617;
  --color-surface: #0f172a;
  --color-border: #1e293b;
  --color-text: #f8fafc;
  --color-muted: #94a3b8;
  --color-primary: #60a5fa;
  --color-primary-hover: #3b82f6;
  --color-danger: #f87171;
  --color-success: #4ade80;
  --color-warning: #fbbf24;
}
```

---

## 7. Sidebar

The sidebar should be the main navigation element for desktop.

Expected items:

- Dashboard
- Customers
- Employees
- Appointments
- Products
- Stock
- Reports
- Settings, if needed

Behavior:

- The active route must be visually highlighted.
- Icons should use React Icons.
- Sidebar can be collapsible in future versions.
- On smaller screens, the sidebar may become a drawer menu.

---

## 8. Header

The header should contain contextual information and quick actions.

Possible elements:

- current page title;
- theme toggle;
- user/profile area, if authentication is implemented;
- quick action button, when useful.

The header should remain simple. Avoid placing too many actions in the top area.

---

## 9. Cards

Cards should be used for dashboard metrics, summaries, and grouped information.

Use cards for:

- total customers;
- appointments today;
- low-stock products;
- completed appointments;
- reports summary;
- dashboard shortcuts.

Cards may have subtle hover animations with React Spring, especially when clickable.

Recommended animation:

- slight upward movement;
- slight shadow change;
- short duration.

---

## 10. Calendar pattern

Use `react-big-calendar` for the appointments screen.

Recommended page:

```txt
AppointmentsPage
```

Recommended component:

```txt
AppointmentCalendar
```

The appointments page may provide two views:

- calendar view;
- table view.

Calendar view is better for visual schedule management.

Table view is better for searching, filtering, and administrative actions.

Recommended labels in Portuguese:

```txt
Hoje
Dia
Semana
Mês
Agendado
Concluído
Cancelado
```

Appointment events should visually communicate status.

Recommended status mapping:

```txt
SCHEDULED  → Agendado
COMPLETED  → Concluído
CANCELED   → Cancelado
```

---

## 11. Table pattern

Use `@tanstack/react-table` for main list screens.

Recommended screens:

- Customers;
- Employees;
- Appointments;
- Products;
- Stock movements;
- Reports.

Tables should include:

- clear headers;
- status badges;
- row actions;
- loading state;
- empty state;
- optional filters;
- confirmation toast for destructive actions.

Avoid overengineering tables in the first version.

Recommended row actions:

- View
- Edit
- Deactivate
- Delete, only when allowed
- Cancel, for appointments

Destructive actions must require confirmation.

---

## 12. Chart pattern

Use Recharts for dashboard and reports.

Recommended charts:

- appointments by period;
- appointments by employee;
- customers registered by month;
- stock movement by type;
- low-stock products summary.

Charts should be simple, readable, and useful.

Avoid charts that are only decorative.

Charts must support dark mode readability.

---

## 13. PDF pattern

Use `@react-pdf/renderer` for PDF exports.

Recommended reports:

- appointments report;
- stock movement report;
- low-stock products report.

PDF documents should have:

- title;
- generation date;
- applied filters;
- simple table or summary;
- barbershop/system name.

User-facing PDF text should be written in Portuguese.

Code and component names must stay in English.

Recommended folder:

```txt
frontend/src/components/pdf/
```

Example components:

```txt
AppointmentsReportPdf.tsx
StockReportPdf.tsx
LowStockProductsReportPdf.tsx
```

---

## 14. Forms

Forms should be simple and consistent.

Use:

- React Hook Form;
- Zod;
- React-toastify for success/error feedback.

Form rules:

- Required fields must be visually clear.
- Validation messages must appear near the field.
- Backend validation errors must be displayed clearly.
- Submit buttons must show loading state when needed.
- Avoid very long forms in a single block.

Recommended form structure:

```txt
Form
├── FieldGroup
├── Input
├── Select
├── Textarea
├── ErrorMessage
└── FormActions
```

User-facing messages must be written in Portuguese.

Examples:

```txt
Nome é obrigatório.
Cliente cadastrado com sucesso.
Erro ao salvar cliente.
Agendamento cancelado com sucesso.
```

---

## 15. Buttons

Buttons must follow a clear hierarchy.

Recommended variants:

- primary;
- secondary;
- ghost;
- danger;
- success;
- icon.

Rules:

- Primary: main action on the screen.
- Secondary: alternative action.
- Ghost: low-emphasis action.
- Danger: destructive action.
- Icon: compact actions in tables or cards.
- Do not use danger buttons for non-destructive actions.
- Destructive actions must require confirmation.
- Buttons must have loading and disabled states when necessary.
- Icon-only buttons must have accessible labels.

---

## 16. Badges

Badges should be used for statuses and small visual indicators.

Appointment statuses:

```txt
Scheduled  → Agendado
Completed  → Concluído
Canceled   → Cancelado
```

Product status:

```txt
Active      → Ativo
Inactive    → Inativo
Low stock   → Estoque baixo
```

Employee status:

```txt
Active      → Ativo
Inactive    → Inativo
```

Badges should support light and dark mode.

---

## 17. Toast notifications

Use React-toastify for notifications.

Use toast notifications for:

- success feedback;
- validation feedback;
- API error feedback;
- warning messages;
- confirmation prompts for simple destructive actions.

Success examples:

```txt
Cliente cadastrado com sucesso.
Funcionário atualizado com sucesso.
Produto removido com sucesso.
Entrada de estoque registrada.
```

Error examples:

```txt
Erro ao carregar dados.
Erro ao salvar cliente.
Não foi possível concluir a operação.
```

Warning examples:

```txt
Este produto está com estoque baixo.
Este funcionário já possui agendamento neste horário.
```

Rules:

- Keep toast messages short.
- Do not stack too many notifications.
- Do not use toast for long explanations.
- Do not expose technical error details to the user.
- Use Portuguese for user-facing toast messages.

---

## 18. Delete and destructive action confirmations

Do not use SweetAlert2.

Use React-toastify with a custom confirmation toast for simple destructive actions.

When the user clicks a destructive action:

1. Show a custom toast with a confirmation message.
2. Display two actions inside the toast:
   - Confirm
   - Cancel
3. Only execute the destructive operation after confirmation.
4. Dismiss the toast after the user chooses an action.
5. Show a success or error toast after the operation.

Example confirmation messages:

```txt
Deseja realmente excluir este cliente?
Deseja realmente inativar este funcionário?
Deseja cancelar este agendamento?
Deseja remover este produto?
```

Example action labels:

```txt
Confirmar
Cancelar
```

Recommended helper:

```txt
frontend/src/components/feedback/ConfirmToast.tsx
```

Example API:

```ts
confirmToast({
  message: "Deseja realmente excluir este cliente?",
  confirmLabel: "Confirmar",
  cancelLabel: "Cancelar",
  onConfirm: () => deleteCustomer(customerId),
});
```

Important rule:

Toast confirmation should only be used for simple confirmations.

If the action requires detailed explanation, multiple fields, or extra context, use a custom modal instead.

---

## 19. Modals

Modals should be used only when the interaction requires focus.

Use modals for:

- create forms when appropriate;
- edit forms when appropriate;
- detailed information;
- actions requiring more context than a toast confirmation.

Avoid using modals for every small action.

Modal rules:

- Must have a clear title.
- Must have a visible close button.
- Must close with Escape when possible.
- Must support dark mode.
- Must not be used for simple success/error messages.

---

## 20. React Spring usage

Use React Spring for subtle animations and transitions.

Recommended use cases:

- page transition fade;
- card hover effect;
- sidebar open/close animation;
- modal entrance/exit;
- collapsible filter area;
- empty state entrance;
- dashboard metric entrance.

Avoid:

- animating large tables unnecessarily;
- heavy page transitions;
- slow animations;
- animations that block user actions;
- excessive bounce effects;
- animation on critical confirmation flows.

Animation principles:

- Keep animations fast.
- Keep animations subtle.
- Use motion to clarify state changes.
- Do not use motion only for decoration.
- Respect usability over visual effect.

Recommended duration:

```txt
150ms to 250ms
```

---

## 21. Loading states

Every async operation should have a clear loading state.

Recommended patterns:

- button loading state for form submission;
- table skeleton for list loading;
- card skeleton for dashboard metrics;
- disabled actions while saving;
- small inline spinner when needed.

Avoid blocking the entire page unless the operation affects the full screen.

---

## 22. Empty states

Every list page should have an empty state.

Examples:

```txt
Nenhum cliente cadastrado.
Nenhum agendamento encontrado.
Nenhum produto em estoque.
Nenhuma movimentação encontrada.
```

Empty states may include a primary action.

Examples:

```txt
Cadastrar cliente
Criar agendamento
Adicionar produto
```

---

## 23. Error states

Error states should be clear and recoverable.

Examples:

```txt
Erro ao carregar clientes.
Erro ao carregar agendamentos.
Erro ao buscar produtos.
```

When possible, provide a retry action.

Example:

```txt
Tentar novamente
```

Do not show raw backend stack traces or technical messages to the final user.

---

## 24. Dashboard pattern

The dashboard should summarize the current operational state.

Recommended sections:

- appointments today;
- total customers;
- active employees;
- low-stock products;
- next appointments;
- quick actions;
- simple charts.

Recommended layout:

```txt
DashboardPage
├── MetricCards
├── TodayAppointments
├── LowStockProducts
├── DashboardCharts
└── QuickActions
```

The dashboard should be useful, not decorative.

---

## 25. Customers page pattern

Recommended sections:

- page title;
- create customer button;
- search input;
- customers table;
- status badges;
- row actions.

Main actions:

- create customer;
- edit customer;
- deactivate customer;
- delete customer, if administrator deletion is implemented.

Destructive actions must use confirmation.

---

## 26. Employees page pattern

Recommended sections:

- page title;
- create employee button;
- employees table;
- role badge;
- status badge;
- row actions.

Main actions:

- create employee;
- edit employee;
- deactivate employee;
- delete employee, if allowed.

Inactive employees must be visually identifiable.

---

## 27. Appointments page pattern

Recommended sections:

- page title;
- create appointment button;
- date filter;
- calendar view;
- table view;
- status badges;
- row actions.

Main actions:

- create appointment;
- edit appointment;
- mark as completed;
- cancel appointment.

Canceling an appointment must require confirmation.

Appointment conflict warnings should be displayed using toast notifications when returned by the backend.

---

## 28. Products and stock page pattern

Recommended sections:

- page title;
- create product button;
- products table;
- low-stock badge;
- stock quantity;
- row actions;
- stock movement table.

Main actions:

- create product;
- edit product;
- register stock input;
- register stock output;
- deactivate product;
- delete product, if allowed.

Stock output must show an error toast when the backend rejects the operation because it would result in negative stock.

---

## 29. Reports page pattern

Reports should be simple in the first version.

Recommended sections:

- date filters;
- report cards;
- simple tables;
- simple charts;
- low-stock list;
- appointments by period;
- appointments by employee;
- PDF export button for selected reports.

Avoid complex charts in the first version unless explicitly requested.

---

## 30. Accessibility

The UI should follow basic accessibility practices.

Rules:

- buttons must have readable labels;
- icon-only buttons must have `aria-label`;
- inputs must have labels;
- validation errors must be associated with fields;
- color should not be the only way to indicate status;
- focus states must be visible;
- dark mode must preserve contrast;
- toast confirmations must have clear button labels.

---

## 31. Responsiveness

The first version should prioritize desktop usage.

However, the layout should not break on smaller screens.

Recommended behavior:

- sidebar may collapse;
- tables may become horizontally scrollable;
- forms should stack vertically;
- dashboard cards should adapt to available width;
- calendar view may be simplified on smaller screens.

---

## 32. Recommended component structure

```txt
frontend/src/components/
├── layout/
│   ├── AppLayout.tsx
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── PageHeader.tsx
│
├── ui/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Textarea.tsx
│   ├── Card.tsx
│   ├── Badge.tsx
│   ├── Table.tsx
│   └── Modal.tsx
│
├── feedback/
│   ├── ConfirmToast.tsx
│   ├── LoadingState.tsx
│   ├── EmptyState.tsx
│   └── ErrorState.tsx
│
├── calendar/
│   └── CalendarLegend.tsx
│
├── charts/
│   ├── AppointmentsChart.tsx
│   └── StockChart.tsx
│
└── pdf/
    ├── AppointmentsReportPdf.tsx
    └── StockReportPdf.tsx
```

Feature-specific components may stay inside `features`.

Example:

```txt
frontend/src/features/customers/components/CustomerForm.tsx
frontend/src/features/customers/components/CustomerTable.tsx
frontend/src/features/appointments/components/AppointmentCalendar.tsx
```

---

## 33. Final UI rules

- Use modern, clean, and consistent visual patterns.
- Support light and dark mode from the beginning.
- Use React-toastify for feedback and simple confirmations.
- Use React Spring only for subtle and useful animations.
- Use react-big-calendar for appointment calendar views.
- Use @tanstack/react-table for structured list screens.
- Use Recharts for dashboard and report charts.
- Use @react-pdf/renderer for PDF exports.
- Avoid SweetAlert2.
- Avoid Framer Motion.
- Avoid unnecessary modal libraries.
- Keep interface text in Portuguese.
- Keep code structure in English.
- Prefer reusable components over duplicated UI.
- Preserve usability over visual complexity.
