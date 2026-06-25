import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Message } from "../components/Message";
import { PageHeader } from "../components/PageHeader";
import { clientesService } from "../services/clientesService";
import { Cliente, ClienteFormData } from "../types/cliente";

const initialForm: ClienteFormData = {
  nome: "",
  telefone: "",
  email: "",
  observacoes: "",
};

export function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClienteFormData>({ defaultValues: initialForm });

  const loadClientes = () => {
    clientesService.list().then(setClientes).catch((err) => setError(err.message));
  };

  useEffect(loadClientes, []);

  const onSubmit = async (form: ClienteFormData) => {
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await clientesService.update(editingId, form);
        setSuccess("Cliente atualizado com sucesso.");
      } else {
        await clientesService.create(form);
        setSuccess("Cliente cadastrado com sucesso.");
      }

      reset(initialForm);
      setEditingId(null);
      loadClientes();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar cliente.");
    }
  };

  const handleEdit = (cliente: Cliente) => {
    setEditingId(cliente.id);
    reset({
      nome: cliente.nome,
      telefone: cliente.telefone,
      email: cliente.email || "",
      observacoes: cliente.observacoes || "",
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja excluir este cliente?")) return;
    await clientesService.remove(id);
    setSuccess("Cliente excluido com sucesso.");
    loadClientes();
  };

  return (
    <>
      <PageHeader
        title="Clientes"
        subtitle="Cadastro e consulta dos clientes da barbearia."
      />
      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <section className="panel">
        <h2>{editingId ? "Editar cliente" : "Novo cliente"}</h2>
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
        <h2>Clientes cadastrados</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Telefone</th>
                <th>Email</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((cliente) => (
                <tr key={cliente.id}>
                  <td>{cliente.nome}</td>
                  <td>{cliente.telefone}</td>
                  <td>{cliente.email || "-"}</td>
                  <td className="actions">
                    <button type="button" onClick={() => handleEdit(cliente)}>
                      Editar
                    </button>
                    <button
                      className="danger"
                      type="button"
                      onClick={() => handleDelete(cliente.id)}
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
