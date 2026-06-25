import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Message } from "../components/Message";
import { PageHeader } from "../components/PageHeader";
import { funcionariosService } from "../services/funcionariosService";
import { Funcionario, FuncionarioFormData } from "../types/funcionario";

const initialForm: FuncionarioFormData = {
  nome: "",
  telefone: "",
  email: "",
  cargo: "Barbeiro",
  ativo: true,
};

export function Funcionarios() {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FuncionarioFormData>({ defaultValues: initialForm });

  const loadFuncionarios = () => {
    funcionariosService
      .list()
      .then(setFuncionarios)
      .catch((err) => setError(err.message));
  };

  useEffect(loadFuncionarios, []);

  const onSubmit = async (form: FuncionarioFormData) => {
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await funcionariosService.update(editingId, form);
        setSuccess("Funcionario atualizado com sucesso.");
      } else {
        await funcionariosService.create(form);
        setSuccess("Funcionario cadastrado com sucesso.");
      }

      reset(initialForm);
      setEditingId(null);
      loadFuncionarios();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Erro ao salvar funcionario."
      );
    }
  };

  const handleEdit = (funcionario: Funcionario) => {
    setEditingId(funcionario.id);
    reset({
      nome: funcionario.nome,
      telefone: funcionario.telefone,
      email: funcionario.email || "",
      cargo: funcionario.cargo,
      ativo: funcionario.ativo,
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja inativar este funcionario?")) return;
    await funcionariosService.remove(id);
    setSuccess("Funcionario inativado com sucesso.");
    loadFuncionarios();
  };

  return (
    <>
      <PageHeader
        title="Funcionarios"
        subtitle="Cadastro dos profissionais e colaboradores da barbearia."
      />
      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <section className="panel">
        <h2>{editingId ? "Editar funcionario" : "Novo funcionario"}</h2>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <label>
            Nome
            <input {...register("nome", { required: "Nome obrigatorio." })} />
            {errors.nome && <small>{errors.nome.message}</small>}
          </label>
          <label>
            Telefone
            <input
              {...register("telefone", { required: "Telefone obrigatorio." })}
            />
            {errors.telefone && <small>{errors.telefone.message}</small>}
          </label>
          <label>
            Email
            <input type="email" {...register("email")} />
          </label>
          <label>
            Cargo
            <select {...register("cargo", { required: "Cargo obrigatorio." })}>
              <option value="Barbeiro">Barbeiro</option>
              <option value="Atendente">Atendente</option>
              <option value="Gerente">Gerente</option>
            </select>
            {errors.cargo && <small>{errors.cargo.message}</small>}
          </label>
          <label className="checkbox-field">
            <input type="checkbox" {...register("ativo")} />
            Ativo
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
        <h2>Funcionarios cadastrados</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Cargo</th>
                <th>Status</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {funcionarios.map((funcionario) => (
                <tr key={funcionario.id}>
                  <td>{funcionario.nome}</td>
                  <td>{funcionario.telefone}</td>
                  <td>{funcionario.email || "-"}</td>
                  <td>{funcionario.cargo}</td>
                  <td>
                    <span
                      className={`badge ${funcionario.ativo ? "concluido" : "cancelado"}`}
                    >
                      {funcionario.ativo ? "ATIVO" : "INATIVO"}
                    </span>
                  </td>
                  <td className="actions">
                    <button type="button" onClick={() => handleEdit(funcionario)}>
                      Editar
                    </button>
                    {funcionario.ativo && (
                      <button
                        className="danger"
                        type="button"
                        onClick={() => handleDelete(funcionario.id)}
                      >
                        Inativar
                      </button>
                    )}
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
