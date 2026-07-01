import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { FiCalendar, FiList, FiPlus } from "react-icons/fi";
import { toast } from "react-toastify";

import { confirmToast } from "../components/feedback/ConfirmToast";
import { PageHeader } from "../components/layout/PageHeader";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { Button } from "../components/ui/Button";
import { Modal } from "../components/ui/Modal";
import { AppointmentCalendar } from "../features/appointments/components/AppointmentCalendar";
import { AppointmentForm } from "../features/appointments/components/AppointmentForm";
import { AppointmentTable } from "../features/appointments/components/AppointmentTable";
import * as appointmentService from "../features/appointments/services/appointmentService";
import type { Appointment, AppointmentFormValues } from "../features/appointments/types/appointment";
import * as customerService from "../features/customers/services/customerService";
import type { Customer } from "../features/customers/types/customer";
import * as employeeService from "../features/employees/services/employeeService";
import type { Employee } from "../features/employees/types/employee";

type ViewMode = "table" | "calendar";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Não foi possível concluir a operação.";
  }

  return "Não foi possível concluir a operação.";
}

export function AppointmentsPage(): JSX.Element {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("calendar");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadAppointments(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const [appointmentData, customerData, employeeData] = await Promise.all([
          appointmentService.listAppointments(),
          customerService.listCustomers(),
          employeeService.listEmployees(),
        ]);

        if (isCurrent) {
          setAppointments(appointmentData);
          setCustomers(customerData.filter((customer) => customer.active));
          setEmployees(employeeData.filter((employee) => employee.active));
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar agendamentos.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadAppointments();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey]);

  function openCreateModal(): void {
    setSelectedAppointment(null);
    setIsModalOpen(true);
  }

  function openEditModal(appointment: Appointment): void {
    setSelectedAppointment(appointment);
    setIsModalOpen(true);
  }

  function closeModal(): void {
    if (!isSaving) {
      setIsModalOpen(false);
      setSelectedAppointment(null);
    }
  }

  async function handleSubmit(data: AppointmentFormValues): Promise<void> {
    try {
      setIsSaving(true);

      if (selectedAppointment) {
        await appointmentService.updateAppointment(selectedAppointment.id, data);
        toast.success("Agendamento atualizado com sucesso.");
      } else {
        await appointmentService.createAppointment(data);
        toast.success("Agendamento criado com sucesso.");
      }

      setIsModalOpen(false);
      setSelectedAppointment(null);
      setRefreshKey((value) => value + 1);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  }

  function handleComplete(appointment: Appointment): void {
    confirmToast({
      message: "Deseja marcar este agendamento como concluído?",
      confirmLabel: "Concluir",
      onConfirm: async () => {
        try {
          await appointmentService.completeAppointment(appointment.id);
          toast.success("Agendamento concluído com sucesso.");
          setRefreshKey((value) => value + 1);
        } catch (error) {
          toast.error(getErrorMessage(error));
        }
      },
    });
  }

  function handleCancel(appointment: Appointment): void {
    confirmToast({
      message: "Deseja cancelar este agendamento?",
      confirmLabel: "Cancelar agendamento",
      onConfirm: async () => {
        try {
          await appointmentService.cancelAppointment(appointment.id);
          toast.success("Agendamento cancelado com sucesso.");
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
        title="Agendamentos"
        description="Crie, edite, conclua e cancele agendamentos com validação de conflito por funcionário."
        action={
          <Button type="button" onClick={openCreateModal}>
            <FiPlus className="h-4 w-4" aria-hidden="true" />
            Criar agendamento
          </Button>
        }
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <Button type="button" variant={viewMode === "calendar" ? "primary" : "secondary"} onClick={() => setViewMode("calendar")}>
          <FiCalendar className="h-4 w-4" aria-hidden="true" />
          Calendário
        </Button>
        <Button type="button" variant={viewMode === "table" ? "primary" : "secondary"} onClick={() => setViewMode("table")}>
          <FiList className="h-4 w-4" aria-hidden="true" />
          Tabela
        </Button>
      </div>

      {isLoading ? <LoadingState message="Carregando agendamentos..." /> : null}

      {!isLoading && hasError ? (
        <ErrorState title="Erro ao carregar agendamentos." action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} />
      ) : null}

      {!isLoading && !hasError && viewMode === "calendar" ? (
        <AppointmentCalendar appointments={appointments} onSelectAppointment={openEditModal} />
      ) : null}

      {!isLoading && !hasError && viewMode === "table" ? (
        <AppointmentTable appointments={appointments} onEdit={openEditModal} onComplete={handleComplete} onCancel={handleCancel} />
      ) : null}

      <Modal isOpen={isModalOpen} title={selectedAppointment ? "Editar agendamento" : "Criar agendamento"} onClose={closeModal}>
        <AppointmentForm
          appointment={selectedAppointment}
          customers={customers}
          employees={employees}
          isSubmitting={isSaving}
          onCancel={closeModal}
          onSubmit={handleSubmit}
        />
      </Modal>
    </>
  );
}
