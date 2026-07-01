---
name: implement-stock-flow
description: Use when implementing product stock behavior, including products, stock input, stock output, stock movements, low-stock detection, validation, tables, and reports.
---

# Implement Stock Flow

## Purpose

Implement product stock behavior with correct business rules.

Use this skill for:

- product stock control;
- stock input;
- stock output;
- stock movement history;
- low-stock products;
- stock reports.

This is not a simple CRUD flow. Stock operations must preserve history and prevent invalid quantities.

---

## Read before starting

Read:

- `AGENTS.md`
- `docs/requirements.md`
- `docs/architecture.md`
- `docs/database.md`
- `docs/ui-patterns.md`

Check existing Product and StockMovement models before changing schema.

---

## Main entities

The stock flow uses:

- Product;
- StockMovement.

Recommended stock movement types:

```txt
INPUT
OUTPUT
```

---

## Product rules

Products must have:

```txt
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

Rules:

- product name is required;
- stock quantity cannot be negative;
- minimum quantity cannot be negative;
- inactive products must not appear in new stock operations;
- products with stockQuantity less than or equal to minimumQuantity are low stock.

---

## Stock movement rules

Stock movements must have:

```txt
productId
type
quantity
reason
createdAt
```

Rules:

- stock movement must be linked to a product;
- quantity must be greater than zero;
- INPUT increases product quantity;
- OUTPUT decreases product quantity;
- OUTPUT must not result in negative stock;
- stock movements should not be physically deleted.

---

## Backend implementation order

1. Check Product and StockMovement Prisma models.
2. Create or update stock movement validator.
3. Create or update product repository.
4. Create or update stock movement repository.
5. Create stock service methods:
   - register input;
   - register output;
   - list movements;
   - list low-stock products.
6. Ensure stock output validates available quantity.
7. Use database transaction when updating product quantity and creating movement.
8. Add controller methods.
9. Add routes.
10. Add Pino logs for important stock operations when useful.

---

## Transaction rule

Stock update and movement creation should happen in one transaction.

Example behavior:

```txt
register stock output
  ↓
check product exists and is active
  ↓
check quantity > 0
  ↓
check stockQuantity - quantity >= 0
  ↓
create StockMovement
  ↓
update Product.stockQuantity
```

If any step fails, no partial update should remain.

---

## Frontend implementation order

1. Create product types.
2. Create stock movement types.
3. Create product and stock schemas with Zod.
4. Create product service methods.
5. Create stock movement service methods.
6. Create product table using `@tanstack/react-table`.
7. Create stock input/output form.
8. Create low-stock badge.
9. Create stock movement table.
10. Add toast feedback.
11. Add confirmation toast for critical stock output if needed.

---

## UI rules

Products page should show:

- product name;
- stock quantity;
- minimum quantity;
- low-stock status;
- active/inactive status;
- row actions.

Stock movement page or section should show:

- product;
- movement type;
- quantity;
- reason;
- date.

Low-stock products should be visually highlighted.

User-facing texts must be in Portuguese.

---

## Error feedback

Use React-toastify for errors such as:

```txt
Estoque insuficiente para esta saída.
Produto inativo não pode receber movimentações.
Quantidade deve ser maior que zero.
Erro ao registrar movimentação de estoque.
```

Do not expose raw backend errors to the user.

---

## Reports

Stock data should support reports such as:

- low-stock products;
- stock movements by period;
- stock movements by product;
- stock input/output summary.

Use Recharts only for simple visual summaries.

Use React PDF for export when requested.

---

## Final checklist

- stock input increases product quantity;
- stock output decreases product quantity;
- negative stock is impossible;
- stock movement history is preserved;
- inactive products cannot receive movements;
- low-stock products are correctly identified;
- table displays products and movements;
- toast feedback works;
- backend uses transaction for stock operation;
- backend validation exists;
- frontend validation exists.
