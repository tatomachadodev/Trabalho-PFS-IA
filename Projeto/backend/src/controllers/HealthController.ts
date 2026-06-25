import { Request, Response } from "express";

export class HealthController {
  show(_request: Request, response: Response) {
    return response.json({
      message: "API do Sistema Interno de Barbearia funcionando com sucesso.",
    });
  }
}

