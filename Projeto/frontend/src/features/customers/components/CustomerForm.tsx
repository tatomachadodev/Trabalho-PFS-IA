import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Textarea } from "../../../components/ui/Textarea";
import { customerSchema, type CustomerSchema } from "../schemas/customerSchema";
import type { Customer, CustomerFormValues } from "../types/customer";

type CustomerFormProps = {
  customer?: Customer | null;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (data: CustomerFormValues) => Promise<void>;
};

function toDateInputValue(value: string | null | undefined): string {
  if (!value) {
    return "";
  }

  return value.slice(0, 10);
}

function getDefaultValues(customer?: Customer | null): CustomerFormValues {
  return {
    name: customer?.name ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    birthDate: toDateInputValue(customer?.birthDate),
    notes: customer?.notes ?? "",
  };
}

export function CustomerForm({ customer, isSubmitting, onCancel, onSubmit }: CustomerFormProps): JSX.Element {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CustomerSchema>({
    resolver: zodResolver(customerSchema),
    defaultValues: getDefaultValues(customer),
  });

  useEffect(() => {
    reset(getDefaultValues(customer));
  }, [customer, reset]);

  async function handleFormSubmit(data: CustomerSchema): Promise<void> {
    await onSubmit(data);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <Input label="Nome" placeholder="Nome do cliente" error={errors.name?.message} {...register("name")} />
      <Input label="Telefone" placeholder="(00) 00000-0000" error={errors.phone?.message} {...register("phone")} />
      <Input label="Email" type="email" placeholder="cliente@email.com" error={errors.email?.message} {...register("email")} />
      <Input label="Data de nascimento" type="date" error={errors.birthDate?.message} {...register("birthDate")} />
      <Textarea label="Observações" placeholder="Preferências, histórico ou informações importantes" error={errors.notes?.message} {...register("notes")} />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {customer ? "Salvar alterações" : "Cadastrar cliente"}
        </Button>
      </div>
    </form>
  );
}
