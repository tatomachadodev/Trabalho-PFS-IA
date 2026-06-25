import { Request, Response } from "express";
import { RelatorioService } from "../services/RelatorioService";

export class RelatorioController {
  private relatorioService = new RelatorioService();

  resumo = async (_request: Request, response: Response) => {
    const data = await this.relatorioService.resumo();
    return response.json(data);
  };

  agendamentos = async (request: Request, response: Response) => {
    const data = await this.relatorioService.agendamentos({
      dataInicial: request.query.dataInicial as string | undefined,
      dataFinal: request.query.dataFinal as string | undefined,
      status: request.query.status as any,
      funcionarioId: request.query.funcionarioId as string | undefined,
    });

    return response.json(data);
  };

  produtosEstoqueBaixo = async (_request: Request, response: Response) => {
    const data = await this.relatorioService.produtosEstoqueBaixo();
    return response.json(data);
  };

  clientes = async (_request: Request, response: Response) => {
    const data = await this.relatorioService.clientes();
    return response.json(data);
  };
}
