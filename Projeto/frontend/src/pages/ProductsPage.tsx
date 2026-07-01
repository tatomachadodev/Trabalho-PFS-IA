import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { toast } from "react-toastify";

import { confirmToast } from "../components/feedback/ConfirmToast";
import { PageHeader } from "../components/layout/PageHeader";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { ProductForm } from "../features/products/components/ProductForm";
import { ProductTable } from "../features/products/components/ProductTable";
import * as productService from "../features/products/services/productService";
import type { Product, ProductFormValues } from "../features/products/types/product";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Não foi possível concluir a operação.";
  }

  return "Não foi possível concluir a operação.";
}

export function ProductsPage(): JSX.Element {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadProducts(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const data = await productService.listProducts({ search: search || undefined });

        if (isCurrent) {
          setProducts(data);
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar produtos.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey, search]);

  function openCreateModal(): void {
    setSelectedProduct(null);
    setIsModalOpen(true);
  }

  function openEditModal(product: Product): void {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }

  function closeModal(): void {
    if (!isSaving) {
      setIsModalOpen(false);
      setSelectedProduct(null);
    }
  }

  async function handleSubmit(data: ProductFormValues): Promise<void> {
    try {
      setIsSaving(true);

      if (selectedProduct) {
        await productService.updateProduct(selectedProduct.id, data);
        toast.success("Produto atualizado com sucesso.");
      } else {
        await productService.createProduct(data);
        toast.success("Produto cadastrado com sucesso.");
      }

      setIsModalOpen(false);
      setSelectedProduct(null);
      setRefreshKey((value) => value + 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  function handleDeactivate(product: Product): void {
    confirmToast({
      message: "Deseja realmente inativar este produto?",
      onConfirm: async () => {
        try {
          await productService.deactivateProduct(product.id);
          toast.success("Produto inativado com sucesso.");
          setRefreshKey((value) => value + 1);
        } catch (error) {
          toast.error(getErrorMessage(error));
        }
      },
    });
  }

  return (
    <>
      <PageHeader
        title="Produtos"
        description="Cadastre, consulte, edite e inative produtos da barbearia."
        action={
          <Button type="button" onClick={openCreateModal}>
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            Cadastrar produto
          </Button>
        }
      />

      <Card className="mb-5">
        <Input
          label="Buscar produto"
          placeholder="Buscar por nome ou descrição"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
          A busca é aplicada automaticamente.
        </p>
      </Card>

      {isLoading ? <LoadingState message="Carregando produtos..." /> : null}

      {!isLoading && hasError ? (
        <ErrorState action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} />
      ) : null}

      {!isLoading && !hasError ? <ProductTable products={products} onEdit={openEditModal} onDeactivate={handleDeactivate} /> : null}

      <Modal isOpen={isModalOpen} title={selectedProduct ? "Editar produto" : "Cadastrar produto"} onClose={closeModal}>
        <ProductForm product={selectedProduct} isSubmitting={isSaving} onCancel={closeModal} onSubmit={handleSubmit} />
      </Modal>
    </>
  );
}
