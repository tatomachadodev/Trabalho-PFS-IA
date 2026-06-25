import { Request, Response } from "express";
import { FuncionarioService } from "../services/FuncionarioService";

export class FuncionarioController {
  private funcionarioService = new FuncionarioService();

  index = async (request: Request, response: Response) => {
    const onlyActive = request.query.ativos === "true";
    const funcionarios = await this.funcionarioService.list(onlyActive);
    return response.json(funcionarios);
  };

  show = async (request: Request, response: Response) => {
    const funcionario = await this.funcionarioService.show(request.params.id);
    return response.json(funcionario);
  };

  create = async (request: Request, response: Response) => {
    const funcionario = await this.funcionarioService.create(request.body);
    return response.status(201).json(funcionario);
  };

  update = async (request: Request, response: Response) => {
    const funcionario = await this.funcionarioService.update(
      request.params.id,
      request.body
    );
    return response.json(funcionario);
  };

  delete = async (request: Request, response: Response) => {
    const funcionario = await this.funcionarioService.delete(request.params.id);
    return response.json(funcionario);
  };
}
