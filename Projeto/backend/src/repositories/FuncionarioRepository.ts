import { prisma } from "../prisma/prismaClient";

const db = prisma as any;

export type FuncionarioData = {
  nome: string;
  telefone: string;
  email?: string | null;
  cargo: string;
  ativo?: boolean;
};

export class FuncionarioRepository {
  findAll() {
    return db.funcionario.findMany({
      orderBy: [{ ativo: "desc" }, { nome: "asc" }],
    });
  }

  findActive() {
    return db.funcionario.findMany({
      where: { ativo: true },
      orderBy: { nome: "asc" },
    });
  }

  findById(id: string) {
    return db.funcionario.findUnique({
      where: { id },
    });
  }

  create(data: FuncionarioData) {
    return db.funcionario.create({ data });
  }

  update(id: string, data: FuncionarioData) {
    return db.funcionario.update({
      where: { id },
      data,
    });
  }

  deactivate(id: string) {
    return db.funcionario.update({
      where: { id },
      data: { ativo: false },
    });
  }

  countActive() {
    return db.funcionario.count({
      where: { ativo: true },
    });
  }
}
