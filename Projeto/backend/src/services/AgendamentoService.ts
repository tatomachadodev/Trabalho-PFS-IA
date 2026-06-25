import { AppError } from "../errors/AppError";
import {
  AgendamentoData,
  AgendamentoRepository,
  StatusAgendamento,
} from "../repositories/AgendamentoRepository";
import { ClienteRepository } from "../repositories/ClienteRepository";
import { FuncionarioRepository } from "../repositories/FuncionarioRepository";

type AgendamentoInput = {
  clienteId: string;
  funcionarioId?: string;
  data: string;
  horario: string;
  servico: string;
  barbeiro?: string;
  status?: StatusAgendamento;
  observacoes?: string | null;
};

const statusPermitidos: StatusAgendamento[] = [
  "AGENDADO",
  "CONCLUIDO",
  "CANCELADO",
];

export class AgendamentoService {
  private agendamentoRepository = new AgendamentoRepository();
  private clienteRepository = new ClienteRepository();
  private funcionarioRepository = new FuncionarioRepository();

  list() {
    return this.agendamentoRepository.findAll();
  }

  async show(id: string) {
    const agendamento = await this.agendamentoRepository.findById(id);

    if (!agendamento) {
      throw new AppError("Agendamento nao encontrado.", 404);
    }

    return agendamento;
  }

  async create(input: AgendamentoInput) {
    const data = await this.prepareData(input);
    const conflict = await this.agendamentoRepository.findConflict(
      data.data,
      data.horario,
      data.barbeiro
    );

    if (conflict) {
      throw new AppError(
        "Ja existe um agendamento para esse dia, horario e barbeiro."
      );
    }

    return this.agendamentoRepository.create(data);
  }

  async update(id: string, input: AgendamentoInput) {
    await this.show(id);
    const data = await this.prepareData(input);
    const conflict = await this.agendamentoRepository.findConflict(
      data.data,
      data.horario,
      data.barbeiro,
      id
    );

    if (conflict) {
      throw new AppError(
        "Ja existe um agendamento para esse dia, horario e barbeiro."
      );
    }

    return this.agendamentoRepository.update(id, data);
  }

  async delete(id: string) {
    await this.show(id);
    await this.agendamentoRepository.delete(id);
  }

  private async prepareData(input: AgendamentoInput): Promise<AgendamentoData> {
    if (!input.clienteId?.trim()) {
      throw new AppError("O cliente do agendamento e obrigatorio.");
    }

    if (!input.data?.trim()) {
      throw new AppError("A data do agendamento e obrigatoria.");
    }

    if (!input.horario?.trim()) {
      throw new AppError("O horario do agendamento e obrigatorio.");
    }

    if (!input.servico?.trim()) {
      throw new AppError("O servico do agendamento e obrigatorio.");
    }

    if (!input.funcionarioId?.trim() && !input.barbeiro?.trim()) {
      throw new AppError("O funcionario do agendamento e obrigatorio.");
    }

    const cliente = await this.clienteRepository.findById(input.clienteId);

    if (!cliente) {
      throw new AppError("Cliente informado nao encontrado.", 404);
    }

    const funcionario = input.funcionarioId
      ? await this.funcionarioRepository.findById(input.funcionarioId)
      : null;

    if (input.funcionarioId && !funcionario) {
      throw new AppError("Funcionario informado nao encontrado.", 404);
    }

    if (funcionario && !funcionario.ativo) {
      throw new AppError("Funcionario informado esta inativo.");
    }

    const status = input.status || "AGENDADO";

    if (!statusPermitidos.includes(status)) {
      throw new AppError("Status de agendamento invalido.");
    }

    return {
      clienteId: input.clienteId,
      funcionarioId: input.funcionarioId || null,
      data: this.parseDate(input.data),
      horario: input.horario.trim(),
      servico: input.servico.trim(),
      barbeiro: funcionario?.nome || input.barbeiro?.trim() || "",
      status,
      observacoes: input.observacoes?.trim() || null,
    };
  }

  private parseDate(value: string) {
    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      throw new AppError("A data do agendamento e invalida.");
    }

    return date;
  }
}
