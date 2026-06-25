import { Request, Response } from "express";
import { ClienteService } from "../services/ClienteService";

export class ClienteController {
  private clienteService = new ClienteService();

  index = async (_request: Request, response: Response) => {
    const clientes = await this.clienteService.list();
    return response.json(clientes);
  };

  show = async (request: Request, response: Response) => {
    const cliente = await this.clienteService.show(request.params.id);
    return response.json(cliente);
  };

  create = async (request: Request, response: Response) => {
    const cliente = await this.clienteService.create(request.body);
    return response.status(201).json(cliente);
  };

  update = async (request: Request, response: Response) => {
    const cliente = await this.clienteService.update(
      request.params.id,
      request.body
    );
    return response.json(cliente);
  };

  delete = async (request: Request, response: Response) => {
    await this.clienteService.delete(request.params.id);
    return response.status(204).send();
  };
}
