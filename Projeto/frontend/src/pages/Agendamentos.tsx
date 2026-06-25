import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Message } from "../components/Message";
import { PageHeader } from "../components/PageHeader";
import { agendamentosService } from "../services/agendamentosService";
import { clientesService } from "../services/clientesService";
import { funcionariosService } from "../services/funcionariosService";
import {
  Agendamento,
  AgendamentoFormData,
  StatusAgendamento,
} from "../types/agendamento";
import { Cliente } from "../types/cliente";
import { Funcionario } from "../types/funcionario";
import { formatDate, toInputDate } from "../utils/formatters";

const initialForm: AgendamentoFormData = {
  clienteId: "",
  funcionarioId: "",
  data: "",
  horario: "",
  servico: "",
  barbeiro: "",
  status: "AGENDADO",
  observacoes: "",
};

const statusOptions: StatusAgendamento[] = [
  "AGENDADO",
  "CONCLUIDO",
  "CANCELADO",
];

export function Agendamentos() {
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AgendamentoFormData>({ defaultValues: initialForm });

  const loadData = () => {
    agendamentosService
      .list()
      .then(setAgendamentos)
      .catch((err) => setError(err.message));
    clientesService.list().then(setClientes).catch(() => undefined);
    funcionariosService.listActive().then(setFuncionarios).catch(() => undefined);
  };

  useEffect(loadData, []);

  const onSubmit = async (form: AgendamentoFormData) => {
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await agendamentosService.update(editingId, form);
        setSuccess("Agendamento atualizado com sucesso.");
      } else {
        await agendamentosService.create(form);
        setSuccess("Agendamento cadastrado com sucesso.");
      }

      reset(initialForm);
      setEditingId(null);
      loadData();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao salvar agendamento."
      );
    }
  };

  const handleEdit = (agendamento: Agendamento) => {
    setEditingId(agendamento.id);
    reset({
      clienteId: agendamento.clienteId,
      funcionarioId: agendamento.funcionarioId || "",
      data: toInputDate(agendamento.data),
      horario: agendamento.horario,
      servico: agendamento.servico,
      barbeiro: agendamento.barbeiro,
      status: agendamento.status,
      observacoes: agendamento.observacoes || "",
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja excluir este agendamento?")) return;
    await agendamentosService.remove(id);
    setSuccess("Agendamento excluido com sucesso.");
    loadData();
  };

  return (
    <>
      <PageHeader
        title="Agendamentos"
        subtitle="Controle dos horarios e status dos atendimentos."
      />
      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <section className="panel">
        <h2>{editingId ? "Editar agendamento" : "Novo agendamento"}</h2>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <label>
            Cliente
            <select
              {...register("clienteId", { required: "Cliente obrigatorio." })}
            >
              <option value="">Selecione</option>
              {clientes.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nome}
                </option>
              ))}
            </select>
            {errors.clienteId && <small>{errors.clienteId.message}</small>}
          </label>
          <label>
            Funcionario
            <select
              {...register("funcionarioId", {
                required: "Funcionario obrigatorio.",
              })}
            >
              <option value="">Selecione</option>
              {funcionarios.map((funcionario) => (
                <option key={funcionario.id} value={funcionario.id}>
                  {funcionario.nome} - {funcionario.cargo}
                </option>
              ))}
            </select>
            {errors.funcionarioId && (
              <small>{errors.funcionarioId.message}</small>
            )}
          </label>
          <label>
            Data
            <input
              type="date"
              {...register("data", { required: "Data obrigatoria." })}
            />
            {errors.data && <small>{errors.data.message}</small>}
          </label>
          <label>
            Horario
            <input
              type="time"
              {...register("horario", { required: "Horario obrigatorio." })}
            />
            {errors.horario && <small>{errors.horario.message}</small>}
          </label>
          <label>
            Servico
            <input
              {...register("servico", { required: "Servico obrigatorio." })}
            />
            {errors.servico && <small>{errors.servico.message}</small>}
          </label>
          <label>
            Status
            <select {...register("status", { required: "Status obrigatorio." })}>
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {errors.status && <small>{errors.status.message}</small>}
          </label>
          <label className="span-2">
            Observacoes
            <textarea {...register("observacoes")} />
          </label>
          <div className="form-actions span-2">
            <button type="submit">{editingId ? "Salvar" : "Cadastrar"}</button>
            {editingId && (
              <button
                className="secondary"
                type="button"
                onClick={() => {
                  setEditingId(null);
                  reset(initialForm);
                }}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="panel">
        <h2>Agendamentos cadastrados</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Cliente</th>
                <th>Data</th>
                <th>Horario</th>
                <th>Servico</th>
                <th>Funcionario</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {agendamentos.map((agendamento) => (
                <tr key={agendamento.id}>
                  <td>{agendamento.cliente?.nome || "-"}</td>
                  <td>{formatDate(agendamento.data)}</td>
                  <td>{agendamento.horario}</td>
                  <td>{agendamento.servico}</td>
                  <td>
                    {agendamento.funcionario?.nome || agendamento.barbeiro || "-"}
                  </td>
                  <td>
                    <span className={`badge ${agendamento.status.toLowerCase()}`}>
                      {agendamento.status}
                    </span>
                  </td>
                  <td className="actions">
                    <button type="button" onClick={() => handleEdit(agendamento)}>
                      Editar
                    </button>
                    <button
                      className="danger"
                      type="button"
                      onClick={() => handleDelete(agendamento.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
