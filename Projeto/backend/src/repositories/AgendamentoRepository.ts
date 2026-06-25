import { prisma } from "../prisma/prismaClient";

const db = prisma as any;

export type StatusAgendamento = "AGENDADO" | "CONCLUIDO" | "CANCELADO";

export type AgendamentoData = {
  clienteId: string;
  funcionarioId?: string | null;
  data: Date;
  horario: string;
  servico: string;
  barbeiro: string;
  status: StatusAgendamento;
  observacoes?: string | null;
};

export class AgendamentoRepository {
  findAll() {
    return db.agendamento.findMany({
      include: { cliente: true, funcionario: true },
      orderBy: [{ data: "asc" }, { horario: "asc" }],
    });
  }

  findById(id: string) {
    return db.agendamento.findUnique({
      where: { id },
      include: { cliente: true, funcionario: true },
    });
  }

  findConflict(data: Date, horario: string, barbeiro: string, ignoreId?: string) {
    return db.agendamento.findFirst({
      where: {
        data,
        horario,
        barbeiro,
        id: ignoreId ? { not: ignoreId } : undefined,
      },
    });
  }

  create(data: AgendamentoData) {
    return db.agendamento.create({
      data,
      include: { cliente: true, funcionario: true },
    });
  }

  update(id: string, data: AgendamentoData) {
    return db.agendamento.update({
      where: { id },
      data,
      include: { cliente: true, funcionario: true },
    });
  }

  delete(id: string) {
    return db.agendamento.delete({
      where: { id },
    });
  }

  count() {
    return db.agendamento.count();
  }

  countToday(start: Date, end: Date) {
    return db.agendamento.count({
      where: {
        data: {
          gte: start,
          lt: end,
        },
      },
    });
  }

  findUpcoming(today: Date) {
    return db.agendamento.findMany({
      where: {
        data: { gte: today },
        status: "AGENDADO",
      },
      include: { cliente: true, funcionario: true },
      orderBy: [{ data: "asc" }, { horario: "asc" }],
      take: 5,
    });
  }

  findReport(filters: {
    dataInicial?: Date;
    dataFinal?: Date;
    status?: StatusAgendamento;
    funcionarioId?: string;
  }) {
    return db.agendamento.findMany({
      where: {
        data:
          filters.dataInicial || filters.dataFinal
            ? {
                gte: filters.dataInicial,
                lte: filters.dataFinal,
              }
            : undefined,
        status: filters.status,
        funcionarioId: filters.funcionarioId,
      },
      include: { cliente: true, funcionario: true },
      orderBy: [{ data: "asc" }, { horario: "asc" }],
    });
  }
}
