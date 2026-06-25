import { AppError } from "../errors/AppError";
import {
  ProdutoData,
  ProdutoRepository,
} from "../repositories/ProdutoRepository";

type ProdutoInput = {
  nome: string;
  categoria?: string | null;
  quantidade: number | string;
  quantidadeMinima: number | string;
  preco?: number | string | null;
  descricao?: string | null;
};

export class ProdutoService {
  private produtoRepository = new ProdutoRepository();

  list() {
    return this.produtoRepository.findAll();
  }

  async show(id: string) {
    const produto = await this.produtoRepository.findById(id);

    if (!produto) {
      throw new AppError("Produto nao encontrado.", 404);
    }

    return produto;
  }

  create(input: ProdutoInput) {
    const data = this.prepareData(input);
    return this.produtoRepository.create(data);
  }

  async update(id: string, input: ProdutoInput) {
    await this.show(id);
    const data = this.prepareData(input);
    return this.produtoRepository.update(id, data);
  }

  async delete(id: string) {
    await this.show(id);
    await this.produtoRepository.delete(id);
  }

  private prepareData(input: ProdutoInput): ProdutoData {
    if (!input.nome?.trim()) {
      throw new AppError("O nome do produto e obrigatorio.");
    }

    const quantidade = Number(input.quantidade);
    const quantidadeMinima = Number(input.quantidadeMinima);
    const preco =
      input.preco === undefined || input.preco === null || input.preco === ""
        ? null
        : Number(input.preco);

    if (!Number.isFinite(quantidade) || quantidade < 0) {
      throw new AppError("A quantidade nao pode ser negativa.");
    }

    if (!Number.isFinite(quantidadeMinima) || quantidadeMinima < 0) {
      throw new AppError("A quantidade minima nao pode ser negativa.");
    }

    if (preco !== null && (!Number.isFinite(preco) || preco < 0)) {
      throw new AppError("O preco nao pode ser negativo.");
    }

    return {
      nome: input.nome.trim(),
      categoria: input.categoria?.trim() || null,
      quantidade,
      quantidadeMinima,
      preco,
      descricao: input.descricao?.trim() || null,
    };
  }
}
