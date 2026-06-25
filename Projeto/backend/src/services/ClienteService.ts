import { AppError } from "../errors/AppError";
import {
  ClienteData,
  ClienteRepository,
} from "../repositories/ClienteRepository";

export class ClienteService {
  private clienteRepository = new ClienteRepository();

  list() {
    return this.clienteRepository.findAll();
  }

  async show(id: string) {
    const cliente = await this.clienteRepository.findById(id);

    if (!cliente) {
      throw new AppError("Cliente nao encontrado.", 404);
    }

    return cliente;
  }

  create(data: ClienteData) {
    this.validate(data);
    return this.clienteRepository.create(this.normalize(data));
  }

  async update(id: string, data: ClienteData) {
    await this.show(id);
    this.validate(data);
    return this.clienteRepository.update(id, this.normalize(data));
  }

  async delete(id: string) {
    await this.show(id);
    await this.clienteRepository.delete(id);
  }

  private validate(data: ClienteData) {
    if (!data.nome?.trim()) {
      throw new AppError("O nome do cliente e obrigatorio.");
    }

    if (!data.telefone?.trim()) {
      throw new AppError("O telefone do cliente e obrigatorio.");
    }
  }

  private normalize(data: ClienteData) {
    return {
      nome: data.nome.trim(),
      telefone: data.telefone.trim(),
      email: data.email?.trim() || null,
      observacoes: data.observacoes?.trim() || null,
    };
  }
}
