---
name: create-calendar-view
description: Use when creating or updating appointment calendar views with react-big-calendar, including event mapping, status styling, date navigation, appointment actions, and conflict-aware UI feedback.
---

# Create Calendar View

## Purpose

Create or update appointment calendar views using `react-big-calendar`.

Use this skill for:

- appointment calendar page;
- daily schedule view;
- weekly schedule view;
- monthly appointment overview;
- appointment event rendering;
- appointment status visualization.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/requirements.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/ui-patterns.md`

Check the existing appointment model before implementing calendar logic.

---

## Recommended component location

```txt
frontend/src/features/appointments/components/AppointmentCalendar.tsx
```

Optional related files:

```txt
frontend/src/features/appointments/components/AppointmentCalendarToolbar.tsx
frontend/src/features/appointments/components/AppointmentEvent.tsx
frontend/src/features/appointments/utils/mapAppointmentToCalendarEvent.ts
```

---

## Data requirements

The calendar should use appointments with:

```txt
id
customerId
employeeId
customerName
employeeName
service
status
startsAt
endsAt
notes
```

If the backend still uses separate `date` and `time`, convert them into JavaScript `Date` objects before passing data to the calendar.

Preferred database fields:

```txt
startsAt
endsAt
```

---

## Calendar event shape

Use a typed event shape.

```ts
type CalendarEvent = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: {
    appointmentId: string;
    customerId: string;
    employeeId: string;
    status: "SCHEDULED" | "COMPLETED" | "CANCELED";
  };
};
```

Recommended title format:

```txt
Customer name - Service
```

The visible UI should be in Portuguese.

---

## Supported views

Recommended views:

- day;
- week;
- month.

Labels should be in Portuguese:

```txt
Hoje
Dia
Semana
Mês
Anterior
Próximo
```

---

## Status display

Appointment statuses:

```txt
SCHEDULED  → Agendado
COMPLETED  → Concluído
CANCELED   → Cancelado
```

Events should visually communicate their status.

Do not rely only on color. Use labels, badges, icons, or tooltips when useful.

---

## Appointment actions

Calendar events may allow:

- view details;
- edit appointment;
- mark as completed;
- cancel appointment.

Canceling an appointment must require confirmation.

Use React-toastify confirmation, not SweetAlert2.

---

## Conflict behavior

The backend is responsible for enforcing appointment conflict rules.

The frontend should:

- display backend conflict errors clearly;
- show a warning toast when the selected employee already has an appointment in that time range;
- not silently override existing appointments.

Conflict rule:

```txt
For the same employee:
new.startsAt < existing.endsAt
AND
new.endsAt > existing.startsAt
AND
existing.status != CANCELED
```

---

## UX rules

The calendar should be useful, not decorative.

Avoid:

- heavy animations inside the calendar;
- too much information in each event card;
- unreadable event labels;
- relying only on color;
- complex drag-and-drop unless explicitly requested.

---

## Final checklist

- calendar displays appointments;
- event mapping is typed;
- dates are converted correctly;
- day/week/month views work;
- labels are in Portuguese;
- status is visually clear;
- cancel action requires confirmation;
- backend conflict errors show toast feedback;
- dark mode is supported as much as the library allows.
