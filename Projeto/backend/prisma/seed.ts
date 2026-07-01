import bcrypt from "bcrypt";
import { AppointmentStatus, EmployeeRole, StockMovementType, UserRole } from "@prisma/client";

import { prisma } from "../src/config/prisma";

async function main(): Promise<void> {
  const existingCustomer = await prisma.customer.findFirst();

  if (existingCustomer) {
    console.log("Banco já possui dados de clientes. Pulando seed.");
    return;
  }

  const existingAdmin = await prisma.user.findFirst({ where: { role: UserRole.ADMIN } });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("12345678", 12);

    await prisma.user.create({
      data: { name: "Administrador", email: "admin@barbearia.com", passwordHash, role: UserRole.ADMIN },
    });

    console.log("Admin criado: admin@barbearia.com / 12345678");
  } else {
    console.log("Admin já existente. Reaproveitando.");
  }

  const customers = await Promise.all([
    prisma.customer.create({ data: { name: "Carlos Silva", phone: "(11) 99999-0001", email: "carlos@email.com", birthDate: new Date("1990-05-12"), notes: "Prefere cortes modernos" } }),
    prisma.customer.create({ data: { name: "Mariana Oliveira", phone: "(11) 99999-0002", email: "mariana@email.com", birthDate: new Date("1995-08-22"), notes: "Alérgica a produtos com química" } }),
    prisma.customer.create({ data: { name: "João Santos", phone: "(11) 99999-0003", email: "joao@email.com", birthDate: new Date("1988-11-03") } }),
    prisma.customer.create({ data: { name: "Ana Costa", phone: "(11) 99999-0004", email: "ana@email.com", birthDate: new Date("2000-01-15"), notes: "Cliente VIP" } }),
    prisma.customer.create({ data: { name: "Pedro Almeida", phone: "(11) 99999-0005", email: "pedro@email.com", birthDate: new Date("1975-07-30") } }),
    prisma.customer.create({ data: { name: "Fernanda Lima", phone: "(11) 99999-0006", email: "fernanda@email.com", birthDate: new Date("1998-03-18") } }),
    prisma.customer.create({ data: { name: "Lucas Pereira", phone: "(11) 99999-0007", email: "lucas@email.com", birthDate: new Date("1992-09-25"), active: false } }),
    prisma.customer.create({ data: { name: "Juliana Martins", phone: "(11) 99999-0008", email: "juliana@email.com", birthDate: new Date("1985-12-01") } }),
    prisma.customer.create({ data: { name: "Rafael Souza", phone: "(11) 99999-0009", email: "rafael@email.com" } }),
    prisma.customer.create({ data: { name: "Camila Rocha", phone: "(11) 99999-0010", email: "camila@email.com", birthDate: new Date("2002-06-14") } }),
  ]);

  console.log(`${customers.length} clientes criados.`);

  const employees = await Promise.all([
    prisma.employee.create({ data: { name: "Ricardo Barbearia", phone: "(11) 98888-0001", email: "ricardo@barbearia.com", role: EmployeeRole.BARBER } }),
    prisma.employee.create({ data: { name: "Thiago Cortes", phone: "(11) 98888-0002", email: "thiago@barbearia.com", role: EmployeeRole.BARBER } }),
    prisma.employee.create({ data: { name: "Gabriel Estilo", phone: "(11) 98888-0003", email: "gabriel@barbearia.com", role: EmployeeRole.BARBER } }),
    prisma.employee.create({ data: { name: "Administrativo", phone: "(11) 98888-0004", email: "adm@barbearia.com", role: EmployeeRole.ADMINISTRATOR, active: true } }),
    prisma.employee.create({ data: { name: "Aline Ajudante", phone: "(11) 98888-0005", email: "aline@barbearia.com", role: EmployeeRole.ASSISTANT, active: true } }),
    prisma.employee.create({ data: { name: "Marcos Ausente", phone: "(11) 98888-0006", email: "marcos@barbearia.com", role: EmployeeRole.BARBER, active: false } }),
  ]);

  console.log(`${employees.length} funcionários criados.`);

  const products = await Promise.all([
    prisma.product.create({ data: { name: "Pomada Modeladora", description: "Fixação forte com brilho", stockQuantity: 25, minimumQuantity: 5, costPrice: 12.5, salePrice: 39.9 } }),
    prisma.product.create({ data: { name: "Shampoo Profissional", description: "Shampoo neutro para todos os tipos de cabelo", stockQuantity: 18, minimumQuantity: 10, costPrice: 18.0, salePrice: 49.9 } }),
    prisma.product.create({ data: { name: "Condicionador", description: "Condicionador hidratante", stockQuantity: 12, minimumQuantity: 8, costPrice: 16.0, salePrice: 44.9 } }),
    prisma.product.create({ data: { name: "Óleo Capilar", description: "Óleo reparador de pontas", stockQuantity: 3, minimumQuantity: 5, costPrice: 22.0, salePrice: 59.9 } }),
    prisma.product.create({ data: { name: "Gel Fixador", description: "Gel de fixação ultra forte", stockQuantity: 40, minimumQuantity: 10, costPrice: 8.0, salePrice: 29.9 } }),
    prisma.product.create({ data: { name: "Cera Modeladora", description: "Cera com acabamento natural", stockQuantity: 2, minimumQuantity: 5, costPrice: 14.0, salePrice: 37.9 } }),
    prisma.product.create({ data: { name: "Máquina de Cortar Cabelo", description: "Máquina profissional", stockQuantity: 6, minimumQuantity: 2, costPrice: 150.0, salePrice: 399.9, active: true } }),
    prisma.product.create({ data: { name: "Tesoura Profissional", description: "Tesoura de aço inox", stockQuantity: 4, minimumQuantity: 2, costPrice: 80.0, salePrice: 199.9 } }),
    prisma.product.create({ data: { name: "Pente Profissional", description: "Pente de madeira", stockQuantity: 0, minimumQuantity: 5, costPrice: 5.0, salePrice: 15.9, active: false } }),
    prisma.product.create({ data: { name: "Toalhas Descartáveis", description: "Pacote com 50 unidades", stockQuantity: 7, minimumQuantity: 10, costPrice: 25.0, salePrice: 59.9 } }),
  ]);

  console.log(`${products.length} produtos criados.`);

  const movements = await Promise.all([
    prisma.stockMovement.create({ data: { productId: products[0].id, type: StockMovementType.INPUT, quantity: 50, reason: "Compra inicial" } }),
    prisma.stockMovement.create({ data: { productId: products[1].id, type: StockMovementType.INPUT, quantity: 30, reason: "Compra inicial" } }),
    prisma.stockMovement.create({ data: { productId: products[4].id, type: StockMovementType.INPUT, quantity: 60, reason: "Compra inicial" } }),
    prisma.stockMovement.create({ data: { productId: products[0].id, type: StockMovementType.OUTPUT, quantity: 25, reason: "Uso em clientes" } }),
    prisma.stockMovement.create({ data: { productId: products[1].id, type: StockMovementType.OUTPUT, quantity: 12, reason: "Venda avulsa" } }),
    prisma.stockMovement.create({ data: { productId: products[2].id, type: StockMovementType.INPUT, quantity: 20, reason: "Reposição de estoque" } }),
    prisma.stockMovement.create({ data: { productId: products[3].id, type: StockMovementType.INPUT, quantity: 10, reason: "Compra mensal" } }),
    prisma.stockMovement.create({ data: { productId: products[3].id, type: StockMovementType.OUTPUT, quantity: 7, reason: "Uso em clientes" } }),
    prisma.stockMovement.create({ data: { productId: products[5].id, type: StockMovementType.INPUT, quantity: 15, reason: "Compra inicial" } }),
    prisma.stockMovement.create({ data: { productId: products[5].id, type: StockMovementType.OUTPUT, quantity: 13, reason: "Venda" } }),
  ]);

  console.log(`${movements.length} movimentações criadas.`);

  const today = new Date();
  const twoWeeksAgo = new Date(today);
  twoWeeksAgo.setDate(today.getDate() - 14);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);

  function appointmentDate(base: Date, daysOffset: number): string {
    const date = new Date(base);
    date.setDate(date.getDate() + daysOffset);
    return date.toISOString().slice(0, 10);
  }

  const appointments = await Promise.all([
    prisma.appointment.create({ data: { customerId: customers[0].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, -3)), time: "09:00", service: "Corte masculino", status: AppointmentStatus.COMPLETED } }),
    prisma.appointment.create({ data: { customerId: customers[1].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, -3)), time: "10:00", service: "Escova", status: AppointmentStatus.COMPLETED } }),
    prisma.appointment.create({ data: { customerId: customers[2].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, -2)), time: "14:00", service: "Barba", status: AppointmentStatus.COMPLETED } }),
    prisma.appointment.create({ data: { customerId: customers[3].id, employeeId: employees[2].id, date: new Date(appointmentDate(today, -2)), time: "15:30", service: "Corte feminino", status: AppointmentStatus.COMPLETED } }),
    prisma.appointment.create({ data: { customerId: customers[4].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, -1)), time: "11:00", service: "Corte e barba", status: AppointmentStatus.COMPLETED } }),
    prisma.appointment.create({ data: { customerId: customers[0].id, employeeId: employees[2].id, date: new Date(appointmentDate(today, -1)), time: "16:00", service: "Hidratação", status: AppointmentStatus.CANCELED, canceledAt: new Date(appointmentDate(today, -1)) } }),
    prisma.appointment.create({ data: { customerId: customers[5].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, 0)), time: "09:00", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[6].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, 0)), time: "09:30", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[2].id, employeeId: employees[2].id, date: new Date(appointmentDate(today, 0)), time: "10:00", service: "Barba" } }),
    prisma.appointment.create({ data: { customerId: customers[7].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, 0)), time: "11:00", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[8].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, 0)), time: "14:00", service: "Corte e barba" } }),
    prisma.appointment.create({ data: { customerId: customers[9].id, employeeId: employees[2].id, date: new Date(appointmentDate(today, 0)), time: "15:00", service: "Escova" } }),
    prisma.appointment.create({ data: { customerId: customers[1].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, 1)), time: "08:00", service: "Corte feminino" } }),
    prisma.appointment.create({ data: { customerId: customers[3].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, 1)), time: "09:00", service: "Hidratação" } }),
    prisma.appointment.create({ data: { customerId: customers[5].id, employeeId: employees[2].id, date: new Date(appointmentDate(today, 1)), time: "10:30", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[0].id, employeeId: employees[0].id, date: new Date(appointmentDate(today, 2)), time: "09:00", service: "Corte e barba" } }),
    prisma.appointment.create({ data: { customerId: customers[4].id, employeeId: employees[1].id, date: new Date(appointmentDate(today, 2)), time: "13:00", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[7].id, employeeId: employees[2].id, date: new Date(appointmentDate(nextWeek, 0)), time: "09:00", service: "Corte masculino" } }),
    prisma.appointment.create({ data: { customerId: customers[8].id, employeeId: employees[0].id, date: new Date(appointmentDate(nextWeek, 0)), time: "10:00", service: "Barba" } }),
    prisma.appointment.create({ data: { customerId: customers[9].id, employeeId: employees[1].id, date: new Date(appointmentDate(nextWeek, 0)), time: "11:00", service: "Corte e barba" } }),
  ]);

  console.log(`${appointments.length} agendamentos criados.`);
  console.log("Seed concluído com sucesso!");
}

main()
  .catch((error) => {
    console.error("Erro ao executar seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
