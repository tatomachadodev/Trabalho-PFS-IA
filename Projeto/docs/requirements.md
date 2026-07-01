# System Requirements

## 1. Overview

This system is an internal application for barbershop management.

Its purpose is to help employees organize customers, appointments, employees, product stock, and simple administrative reports.

The system will not be used directly by customers. Its usage is intended for employees, administrators, and staff responsible for the barbershop operation.

---

## 2. Objectives

The system must allow users to:

* register and consult customers;
* create, edit, and cancel appointments;
* manage barbershop employees;
* control product stock;
* view simple administrative reports;
* improve the internal daily workflow of the barbershop.

---

## 3. System users

### Administrator

A user with full access to the system.

Can:

* register customers;
* register employees;
* register products;
* create and edit appointments;
* view reports;
* manage stock.

### Employee

A user with operational access.

Can:

* consult customers;
* register customers;
* create and edit appointments;
* consult product stock.

---

## 4. Main features

## 4.1 Customers

The system must allow users to:

* create customers;
* list customers;
* search customers by name, phone, or email;
* edit customer data;
* delete or deactivate customers.

### Customer data

* name;
* phone;
* email;
* birth date;
* notes.

### Business rules

* Customer name is required.
* Customer phone is required.
* Email is optional.
* It must not be possible to create a customer without a name.
* Deletion may be logical, keeping the record in the database as inactive.
* Adminstrator can delete record in the database

---

## 4.2 Employees

The system must allow users to:

* create employees;
* list employees;
* edit employees;
* deactivate employees.
* delete employees

### Employee data

* name;
* phone;
* email;
* role;
* active/inactive status.

### Business rules

* Employee name is required.
* Inactive employees must not appear as an option in new appointments.
* One employee can be associated with multiple appointments, but not in the same schedule.

---

## 4.3 Appointments

The system must allow users to:

* create appointments;
* list appointments;
* view appointments by date;
* edit appointments;
* cancel appointments.

### Appointment data

* customer;
* assigned employee;
* date;
* time;
* service;
* status;
* notes.

### Allowed statuses

* scheduled;
* completed;
* canceled.

### Business rules

* Every appointment must be linked to a customer.
* Every appointment must be linked to an employee.
* Date and time are required.
* It must not be possible to create an appointment with an inactive employee.
* It must not be possible to create an appointment without a customer.
* Canceled appointments must remain in history.
* The system must prevent schedule conflicts for the same employee.

---

## 4.4 Product stock

The system must allow users to:

* create products;
* list products;
* edit products;
* register stock input;
* register stock output;
* view low-stock products.

### Product data

* name;
* description;
* stock quantity;
* minimum quantity;
* cost price;
* sale price;
* active/inactive status.

### Business rules

* Product name is required.
* Stock quantity cannot be negative.
* Products with a quantity less than or equal to the minimum quantity must be considered low stock.
* Stock outputs must not result in negative stock.
* Inactive products must not appear in new stock operations.

---

## 4.5 Reports

The system must allow users to view simple reports.

### Desired reports

* total appointments by period;
* completed appointments by employee;
* canceled appointments by period;
* customers registered by month;
* low-stock products;
* stock movements.

### Business rules

* Reports must allow filtering by period when applicable.
* Reports must present data in a simple and objective way.
* Complex charts are not required in the first version.
* PDF or Excel export is not required in the first version.

---

## 5. Non-functional requirements

## 5.1 Usability

* The system must be easy to use.
* Screens must have clear navigation.
* Forms must display understandable error messages.
* The layout must work well on desktop.
* Responsiveness for smaller devices is desirable, but not an initial priority.

## 5.2 Security

* Sensitive data must be stored in environment variables.
* The database connection string must not be exposed in the code.
* The system must validate data received in the backend.
* Internal errors must not expose technical details to the end user.

## 5.3 Performance

* Listings must load quickly for small and medium volumes of data.
* Queries must be simple and compatible with PostgreSQL.
* Cache implementation is not required in the first version.

## 5.4 Maintainability

* The code must be organized in layers.
* The frontend must separate pages, components, services, schemas, and types.
* The backend must separate routes, controllers, services, and repositories.
* The system must use TypeScript in both frontend and backend.

---

## 6. Out of scope for the first version

The first version does not need to include:

* mobile application;
* customer area;
* online payment;
* WhatsApp integration;
* invoice issuance;
* complete financial management;
* advanced authentication with complex permissions;
* advanced dashboard with detailed charts;
* automatic reminders;
* Google Calendar integration.

These features may be considered as future improvements.

---

## 7. Acceptance criteria

The system will be considered functional when it allows users to:

* create, list, edit, and deactivate customers;
* create, list, edit, and deactivate employees;
* create, list, edit, and cancel appointments;
* create products;
* register stock input and stock output;
* prevent negative stock;
* list low-stock products;
* view simple administrative reports;
* connect frontend and backend correctly;
* persist data in PostgreSQL using Prisma.

---

## 8. MVP priorities

### Essential

* customers;
* employees;
* appointments;
* products;
* simple stock movement.

### Important

* basic reports;
* date filters;
* form validations;
* improved admin panel design.

### Future

* login with permissions;
* automatic reminders;
* WhatsApp integration;
* report export;
* advanced dashboard.
