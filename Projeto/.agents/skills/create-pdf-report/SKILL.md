---
name: create-pdf-report
description: Use when creating simple PDF exports with @react-pdf/renderer for appointments, stock, low-stock products, customers, or administrative summaries.
---

# Create PDF Report

## Purpose

Create a simple PDF report using `@react-pdf/renderer`.

Use this skill for:

- appointments report;
- stock movements report;
- low-stock products report;
- customer summary report;
- administrative report export.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/requirements.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/ui-patterns.md`

Check existing report services and report components before creating a PDF.

---

## Recommended location

PDF components should go in:

```txt
frontend/src/components/pdf/
```

Feature-specific PDF files may go in:

```txt
frontend/src/features/reports/components/
```

Examples:

```txt
frontend/src/components/pdf/AppointmentsReportPdf.tsx
frontend/src/components/pdf/StockReportPdf.tsx
frontend/src/components/pdf/LowStockProductsReportPdf.tsx
```

---

## Data source

PDF reports should use structured report data returned by the backend.

The frontend is responsible for rendering the PDF document.

Server-side PDF generation is not required for the first version.

---

## PDF structure

Every PDF should include:

- report title;
- barbershop/system name;
- generation date;
- applied filters, when applicable;
- report summary;
- simple table or list;
- page numbers, when useful.

---

## Text language

Use Portuguese for all user-facing PDF text.

Use English for:

- component names;
- functions;
- types;
- variables.

Examples:

```txt
Relatório de Agendamentos
Gerado em
Período
Cliente
Funcionário
Serviço
Status
```

---

## Styling rules

PDF styling should be simple.

Use:

- clear typography;
- consistent spacing;
- readable table layout;
- simple borders;
- neutral colors.

Avoid:

- overly complex design;
- large images;
- unnecessary charts in the PDF;
- too many colors;
- layout that breaks with longer text.

---

## Export behavior

The UI may provide a button such as:

```txt
Exportar PDF
```

The button should:

- use the current filters;
- generate the document from current report data;
- show error feedback if data is unavailable.

---

## Recommended reports

### Appointments report

Fields:

```txt
date/time
customer
employee
service
status
```

### Stock report

Fields:

```txt
product
movement type
quantity
reason
date
```

### Low-stock products report

Fields:

```txt
product
current quantity
minimum quantity
status
```

---

## Final checklist

- PDF component created;
- PDF uses structured report data;
- visible text is in Portuguese;
- generated PDF includes title and generation date;
- applied filters are visible when relevant;
- export button works;
- error toast appears if export fails;
- layout remains readable with real data.
