import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import type { Customer } from "../../customers/types/customer";
import type { Employee } from "../../employees/types/employee";
import { appointmentSchema, type AppointmentSchema } from "../schemas/appointmentSchema";
import type { Appointment, AppointmentFormValues } from "../types/appointment";
import { appointmentStatusLabels } from "../types/appointment";

type AppointmentFormProps = {
  appointment?: Appointment | null;
  customers: Customer[];
  employees: Employee[];
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (data: AppointmentFormValues) => Promise<void>;
};

function dateToInputValue(value: string | undefined): string {
  return value ? value.slice(0, 10) : "";
}

function getDefaultValues(appointment?: Appointment | null): AppointmentFormValues {
  return {
    customerId: appointment?.customerId ?? "",
    employeeId: appointment?.employeeId ?? "",
    date: dateToInputValue(appointment?.date),
    time: appointment?.time ?? "",
    service: appointment?.service ?? "",
    status: appointment?.status ?? "SCHEDULED",
    notes: appointment?.notes ?? "",
  };
}

export function AppointmentForm({ appointment, customers, employees, isSubmitting, onCancel, onSubmit }: AppointmentFormProps): JSX.Element {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AppointmentSchema>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: getDefaultValues(appointment),
  });

  useEffect(() => {
    reset(getDefaultValues(appointment));
  }, [appointment, reset]);

  async function handleFormSubmit(data: AppointmentSchema): Promise<void> {
    await onSubmit(data);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <Select label="Cliente" error={errors.customerId?.message} {...register("customerId")}>
        <option value="">Selecione um cliente</option>
        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.name}
          </option>
        ))}
      </Select>
      <Select label="Funcionário" error={errors.employeeId?.message} {...register("employeeId")}>
        <option value="">Selecione um funcionário</option>
        {employees.map((employee) => (
          <option key={employee.id} value={employee.id}>
            {employee.name}
          </option>
        ))}
      </Select>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Data" type="date" error={errors.date?.message} {...register("date")} />
        <Input label="Horário" type="time" error={errors.time?.message} {...register("time")} />
      </div>
      <Input label="Serviço" placeholder="Ex.: Corte, barba, sobrancelha" error={errors.service?.message} {...register("service")} />
      <Select label="Status" error={errors.status?.message} {...register("status")}>
        {Object.entries(appointmentStatusLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>
      <Textarea label="Observações" placeholder="Informações adicionais do agendamento" error={errors.notes?.message} {...register("notes")} />
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {appointment ? "Salvar alterações" : "Criar agendamento"}
        </Button>
      </div>
    </form>
  );
}
