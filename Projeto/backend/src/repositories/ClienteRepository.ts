import { prisma } from "../prisma/prismaClient";

export type ClienteData = {
  nome: string;
  telefone: string;
  email?: string | null;
  observacoes?: string | null;
};

export class ClienteRepository {
  findAll() {
    return prisma.cliente.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return prisma.cliente.findUnique({
      where: { id },
    });
  }

  create(data: ClienteData) {
    return prisma.cliente.create({ data });
  }

  update(id: string, data: ClienteData) {
    return prisma.cliente.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return prisma.cliente.delete({
      where: { id },
    });
  }

  count() {
    return prisma.cliente.count();
  }
}
