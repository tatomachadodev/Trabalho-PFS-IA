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
import { CustomerForm } from "../features/customers/components/CustomerForm";
import { CustomerTable } from "../features/customers/components/CustomerTable";
import * as customerService from "../features/customers/services/customerService";
import type { Customer, CustomerFormValues } from "../features/customers/types/customer";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Não foi possível concluir a operação.";
  }

  return "Não foi possível concluir a operação.";
}

export function CustomersPage(): JSX.Element {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadCustomers(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const data = await customerService.listCustomers({ search: search || undefined });

        if (isCurrent) {
          setCustomers(data);
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar clientes.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadCustomers();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey, search]);

  function openCreateModal(): void {
    setSelectedCustomer(null);
    setIsModalOpen(true);
  }

  function openEditModal(customer: Customer): void {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  }

  function closeModal(): void {
    if (!isSaving) {
      setIsModalOpen(false);
      setSelectedCustomer(null);
    }
  }

  async function handleSubmit(data: CustomerFormValues): Promise<void> {
    try {
      setIsSaving(true);

      if (selectedCustomer) {
        await customerService.updateCustomer(selectedCustomer.id, data);
        toast.success("Cliente atualizado com sucesso.");
      } else {
        await customerService.createCustomer(data);
        toast.success("Cliente cadastrado com sucesso.");
      }

      setIsModalOpen(false);
      setSelectedCustomer(null);
      setRefreshKey((value) => value + 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  function handleDeactivate(customer: Customer): void {
    confirmToast({
      message: "Deseja realmente inativar este cliente?",
      onConfirm: async () => {
        try {
          await customerService.deactivateCustomer(customer.id);
          toast.success("Cliente inativado com sucesso.");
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
        title="Clientes"
        description="Cadastre, consulte, edite e inative clientes da barbearia."
        action={
          <Button type="button" onClick={openCreateModal}>
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            Cadastrar cliente
          </Button>
        }
      />

      <Card className="mb-5">
        <Input
          label="Buscar cliente"
          placeholder="Buscar por nome, telefone ou email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
          A busca é aplicada automaticamente.
        </p>
      </Card>

      {isLoading ? <LoadingState message="Carregando clientes..." /> : null}

      {!isLoading && hasError ? (
        <ErrorState action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} />
      ) : null}

      {!isLoading && !hasError ? (
        <CustomerTable customers={customers} onEdit={openEditModal} onDeactivate={handleDeactivate} />
      ) : null}

      <Modal isOpen={isModalOpen} title={selectedCustomer ? "Editar cliente" : "Cadastrar cliente"} onClose={closeModal}>
        <CustomerForm customer={selectedCustomer} isSubmitting={isSaving} onCancel={closeModal} onSubmit={handleSubmit} />
      </Modal>
    </>
  );
}
