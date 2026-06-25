import { Request, Response } from "express";
import { ProdutoService } from "../services/ProdutoService";

export class ProdutoController {
  private produtoService = new ProdutoService();

  index = async (_request: Request, response: Response) => {
    const produtos = await this.produtoService.list();
    return response.json(produtos);
  };

  show = async (request: Request, response: Response) => {
    const produto = await this.produtoService.show(request.params.id);
    return response.json(produto);
  };

  create = async (request: Request, response: Response) => {
    const produto = await this.produtoService.create(request.body);
    return response.status(201).json(produto);
  };

  update = async (request: Request, response: Response) => {
    const produto = await this.produtoService.update(
      request.params.id,
      request.body
    );
    return response.json(produto);
  };

  delete = async (request: Request, response: Response) => {
    await this.produtoService.delete(request.params.id);
    return response.status(204).send();
  };
}
