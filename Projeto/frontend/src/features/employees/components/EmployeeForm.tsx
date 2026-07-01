import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { employeeSchema, type EmployeeSchema } from "../schemas/employeeSchema";
import type { Employee, EmployeeFormValues } from "../types/employee";
import { employeeRoleLabels } from "../types/employee";

type EmployeeFormProps = {
  employee?: Employee | null;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (data: EmployeeFormValues) => Promise<void>;
};

function getDefaultValues(employee?: Employee | null): EmployeeFormValues {
  return {
    name: employee?.name ?? "",
    phone: employee?.phone ?? "",
    email: employee?.email ?? "",
    role: employee?.role ?? "BARBER",
    active: employee?.active ?? true,
  };
}

export function EmployeeForm({ employee, isSubmitting, onCancel, onSubmit }: EmployeeFormProps): JSX.Element {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeSchema>({
    resolver: zodResolver(employeeSchema),
    defaultValues: getDefaultValues(employee),
  });

  useEffect(() => {
    reset(getDefaultValues(employee));
  }, [employee, reset]);

  async function handleFormSubmit(data: EmployeeSchema): Promise<void> {
    await onSubmit(data);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <Input label="Nome" placeholder="Nome do funcionário" error={errors.name?.message} {...register("name")} />
      <Input label="Telefone" placeholder="(00) 00000-0000" error={errors.phone?.message} {...register("phone")} />
      <Input label="Email" type="email" placeholder="funcionario@email.com" error={errors.email?.message} {...register("email")} />
      <Select label="Cargo" error={errors.role?.message} {...register("role")}>
        {Object.entries(employeeRoleLabels).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </Select>

      <Controller
        name="active"
        control={control}
        render={({ field }) => (
          <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              checked={field.value ?? true}
              onChange={(event) => field.onChange(event.target.checked)}
            />
            Funcionário ativo
          </label>
        )}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {employee ? "Salvar alterações" : "Cadastrar funcionário"}
        </Button>
      </div>
    </form>
  );
}
