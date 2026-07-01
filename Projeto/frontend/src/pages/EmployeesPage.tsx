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
import { EmployeeForm } from "../features/employees/components/EmployeeForm";
import { EmployeeTable } from "../features/employees/components/EmployeeTable";
import * as employeeService from "../features/employees/services/employeeService";
import type { Employee, EmployeeFormValues } from "../features/employees/types/employee";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Não foi possível concluir a operação.";
  }

  return "Não foi possível concluir a operação.";
}

export function EmployeesPage(): JSX.Element {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadEmployees(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const data = await employeeService.listEmployees({ search: search || undefined });

        if (isCurrent) {
          setEmployees(data);
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar funcionários.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadEmployees();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey, search]);

  function openCreateModal(): void {
    setSelectedEmployee(null);
    setIsModalOpen(true);
  }

  function openEditModal(employee: Employee): void {
    setSelectedEmployee(employee);
    setIsModalOpen(true);
  }

  function closeModal(): void {
    if (!isSaving) {
      setIsModalOpen(false);
      setSelectedEmployee(null);
    }
  }

  async function handleSubmit(data: EmployeeFormValues): Promise<void> {
    try {
      setIsSaving(true);

      if (selectedEmployee) {
        await employeeService.updateEmployee(selectedEmployee.id, data);
        toast.success("Funcionário atualizado com sucesso.");
      } else {
        await employeeService.createEmployee(data);
        toast.success("Funcionário cadastrado com sucesso.");
      }

      setIsModalOpen(false);
      setSelectedEmployee(null);
      setRefreshKey((value) => value + 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  function handleDeactivate(employee: Employee): void {
    confirmToast({
      message: "Deseja realmente inativar este funcionário?",
      onConfirm: async () => {
        try {
          await employeeService.deactivateEmployee(employee.id);
          toast.success("Funcionário inativado com sucesso.");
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
        title="Funcionários"
        description="Cadastre, consulte, edite e inative funcionários da barbearia."
        action={
          <Button type="button" onClick={openCreateModal}>
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            Cadastrar funcionário
          </Button>
        }
      />

      <Card className="mb-5">
        <Input
          label="Buscar funcionário"
          placeholder="Buscar por nome, telefone ou email"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <p className="mt-2 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
          A busca é aplicada automaticamente.
        </p>
      </Card>

      {isLoading ? <LoadingState message="Carregando funcionários..." /> : null}

      {!isLoading && hasError ? (
        <ErrorState action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} />
      ) : null}

      {!isLoading && !hasError ? <EmployeeTable employees={employees} onEdit={openEditModal} onDeactivate={handleDeactivate} /> : null}

      <Modal isOpen={isModalOpen} title={selectedEmployee ? "Editar funcionário" : "Cadastrar funcionário"} onClose={closeModal}>
        <EmployeeForm employee={selectedEmployee} isSubmitting={isSaving} onCancel={closeModal} onSubmit={handleSubmit} />
      </Modal>
    </>
  );
}
