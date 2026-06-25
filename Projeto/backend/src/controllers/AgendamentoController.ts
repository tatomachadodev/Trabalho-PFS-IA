import { Request, Response } from "express";
import { AgendamentoService } from "../services/AgendamentoService";

export class AgendamentoController {
  private agendamentoService = new AgendamentoService();

  index = async (_request: Request, response: Response) => {
    const agendamentos = await this.agendamentoService.list();
    return response.json(agendamentos);
  };

  show = async (request: Request, response: Response) => {
    const agendamento = await this.agendamentoService.show(request.params.id);
    return response.json(agendamento);
  };

  create = async (request: Request, response: Response) => {
    const agendamento = await this.agendamentoService.create(request.body);
    return response.status(201).json(agendamento);
  };

  update = async (request: Request, response: Response) => {
    const agendamento = await this.agendamentoService.update(
      request.params.id,
      request.body
    );
    return response.json(agendamento);
  };

  delete = async (request: Request, response: Response) => {
    await this.agendamentoService.delete(request.params.id);
    return response.status(204).send();
  };
}
