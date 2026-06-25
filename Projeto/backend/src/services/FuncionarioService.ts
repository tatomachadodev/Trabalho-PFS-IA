import { AppError } from "../errors/AppError";
import {
  FuncionarioData,
  FuncionarioRepository,
} from "../repositories/FuncionarioRepository";

export class FuncionarioService {
  private funcionarioRepository = new FuncionarioRepository();

  list(onlyActive = false) {
    return onlyActive
      ? this.funcionarioRepository.findActive()
      : this.funcionarioRepository.findAll();
  }

  async show(id: string) {
    const funcionario = await this.funcionarioRepository.findById(id);

    if (!funcionario) {
      throw new AppError("Funcionario nao encontrado.", 404);
    }

    return funcionario;
  }

  create(data: FuncionarioData) {
    this.validate(data);
    return this.funcionarioRepository.create(this.normalize(data));
  }

  async update(id: string, data: FuncionarioData) {
    await this.show(id);
    this.validate(data);
    return this.funcionarioRepository.update(id, this.normalize(data));
  }

  async delete(id: string) {
    await this.show(id);
    return this.funcionarioRepository.deactivate(id);
  }

  private validate(data: FuncionarioData) {
    if (!data.nome?.trim()) {
      throw new AppError("O nome do funcionario e obrigatorio.");
    }

    if (!data.telefone?.trim()) {
      throw new AppError("O telefone do funcionario e obrigatorio.");
    }

    if (!data.cargo?.trim()) {
      throw new AppError("O cargo do funcionario e obrigatorio.");
    }
  }

  private normalize(data: FuncionarioData) {
    return {
      nome: data.nome.trim(),
      telefone: data.telefone.trim(),
      email: data.email?.trim() || null,
      cargo: data.cargo.trim(),
      ativo: data.ativo ?? true,
    };
  }
}
