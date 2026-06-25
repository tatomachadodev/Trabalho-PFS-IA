import { prisma } from "../prisma/prismaClient";

export type ProdutoData = {
  nome: string;
  categoria?: string | null;
  quantidade: number;
  quantidadeMinima: number;
  preco?: number | null;
  descricao?: string | null;
};

export class ProdutoRepository {
  findAll() {
    return prisma.produto.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return prisma.produto.findUnique({
      where: { id },
    });
  }

  create(data: ProdutoData) {
    return prisma.produto.create({ data });
  }

  update(id: string, data: ProdutoData) {
    return prisma.produto.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return prisma.produto.delete({
      where: { id },
    });
  }

  count() {
    return prisma.produto.count();
  }

  findLowStock() {
    return prisma.produto.findMany({
      where: {
        quantidade: {
          lte: prisma.produto.fields.quantidadeMinima,
        },
      },
      orderBy: { nome: "asc" },
    });
  }
}
