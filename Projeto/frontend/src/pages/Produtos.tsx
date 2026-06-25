import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Message } from "../components/Message";
import { PageHeader } from "../components/PageHeader";
import { produtosService } from "../services/produtosService";
import { Produto, ProdutoFormData } from "../types/produto";
import { formatCurrency } from "../utils/formatters";

const initialForm: ProdutoFormData = {
  nome: "",
  categoria: "",
  quantidade: "0",
  quantidadeMinima: "0",
  preco: "",
  descricao: "",
};

export function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProdutoFormData>({ defaultValues: initialForm });

  const loadProdutos = () => {
    produtosService.list().then(setProdutos).catch((err) => setError(err.message));
  };

  useEffect(loadProdutos, []);

  const onSubmit = async (form: ProdutoFormData) => {
    setError("");
    setSuccess("");

    try {
      if (editingId) {
        await produtosService.update(editingId, form);
        setSuccess("Produto atualizado com sucesso.");
      } else {
        await produtosService.create(form);
        setSuccess("Produto cadastrado com sucesso.");
      }

      reset(initialForm);
      setEditingId(null);
      loadProdutos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao salvar produto.");
    }
  };

  const handleEdit = (produto: Produto) => {
    setEditingId(produto.id);
    reset({
      nome: produto.nome,
      categoria: produto.categoria || "",
      quantidade: String(produto.quantidade),
      quantidadeMinima: String(produto.quantidadeMinima),
      preco: produto.preco ? String(produto.preco) : "",
      descricao: produto.descricao || "",
    });
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Deseja excluir este produto?")) return;
    await produtosService.remove(id);
    setSuccess("Produto excluido com sucesso.");
    loadProdutos();
  };

  return (
    <>
      <PageHeader
        title="Produtos"
        subtitle="Controle simples dos produtos e alertas de estoque baixo."
      />
      <Message type="error" text={error} />
      <Message type="success" text={success} />

      <section className="panel">
        <h2>{editingId ? "Editar produto" : "Novo produto"}</h2>
        <form className="form-grid" onSubmit={handleSubmit(onSubmit)}>
          <label>
            Nome
            <input {...register("nome", { required: "Nome obrigatorio." })} />
            {errors.nome && <small>{errors.nome.message}</small>}
          </label>
          <label>
            Categoria
            <input {...register("categoria")} />
          </label>
          <label>
            Quantidade
            <input
              type="number"
              {...register("quantidade", {
                required: "Quantidade obrigatoria.",
                min: { value: 0, message: "Quantidade nao pode ser negativa." },
              })}
            />
            {errors.quantidade && <small>{errors.quantidade.message}</small>}
          </label>
          <label>
            Quantidade minima
            <input
              type="number"
              {...register("quantidadeMinima", {
                required: "Quantidade minima obrigatoria.",
                min: { value: 0, message: "Quantidade minima invalida." },
              })}
            />
            {errors.quantidadeMinima && (
              <small>{errors.quantidadeMinima.message}</small>
            )}
          </label>
          <label>
            Preco
            <input
              type="number"
              step="0.01"
              {...register("preco", {
                min: { value: 0, message: "Preco nao pode ser negativo." },
              })}
            />
            {errors.preco && <small>{errors.preco.message}</small>}
          </label>
          <label className="span-2">
            Descricao
            <textarea {...register("descricao")} />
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
        <h2>Produtos cadastrados</h2>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Categoria</th>
                <th>Quantidade</th>
                <th>Minimo</th>
                <th>Preco</th>
                <th>Acoes</th>
              </tr>
            </thead>
            <tbody>
              {produtos.map((produto) => {
                const estoqueBaixo =
                  produto.quantidade <= produto.quantidadeMinima;

                return (
                  <tr key={produto.id} className={estoqueBaixo ? "low-stock" : ""}>
                    <td>{produto.nome}</td>
                    <td>{produto.categoria || "-"}</td>
                    <td>{produto.quantidade}</td>
                    <td>{produto.quantidadeMinima}</td>
                    <td>{formatCurrency(produto.preco)}</td>
                    <td className="actions">
                      <button type="button" onClick={() => handleEdit(produto)}>
                        Editar
                      </button>
                      <button
                        className="danger"
                        type="button"
                        onClick={() => handleDelete(produto.id)}
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
