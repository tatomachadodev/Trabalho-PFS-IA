import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Textarea } from "../../../components/ui/Textarea";
import { productSchema, type ProductSchema } from "../schemas/productSchema";
import type { Product, ProductFormValues } from "../types/product";

type ProductFormProps = {
  product?: Product | null;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (data: ProductFormValues) => Promise<void>;
};

function decimalToInputValue(value: string | null | undefined): number | undefined {
  if (value === null || value === undefined || value === "") {
    return undefined;
  }

  return Number(value);
}

function getDefaultValues(product?: Product | null): ProductFormValues {
  return {
    name: product?.name ?? "",
    description: product?.description ?? "",
    stockQuantity: product?.stockQuantity ?? 0,
    minimumQuantity: product?.minimumQuantity ?? 0,
    costPrice: decimalToInputValue(product?.costPrice),
    salePrice: decimalToInputValue(product?.salePrice),
    active: product?.active ?? true,
  };
}

export function ProductForm({ product, isSubmitting, onCancel, onSubmit }: ProductFormProps): JSX.Element {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductSchema>({
    resolver: zodResolver(productSchema),
    defaultValues: getDefaultValues(product),
  });

  useEffect(() => {
    reset(getDefaultValues(product));
  }, [product, reset]);

  async function handleFormSubmit(data: ProductSchema): Promise<void> {
    await onSubmit(data);
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <Input label="Nome" placeholder="Nome do produto" error={errors.name?.message} {...register("name")} />
      <Textarea label="Descrição" placeholder="Descrição do produto" error={errors.description?.message} {...register("description")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Quantidade em estoque" type="number" min="0" step="1" error={errors.stockQuantity?.message} {...register("stockQuantity")} />
        <Input label="Quantidade mínima" type="number" min="0" step="1" error={errors.minimumQuantity?.message} {...register("minimumQuantity")} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Preço de custo" type="number" min="0" step="0.01" error={errors.costPrice?.message} {...register("costPrice")} />
        <Input label="Preço de venda" type="number" min="0" step="0.01" error={errors.salePrice?.message} {...register("salePrice")} />
      </div>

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
            Produto ativo
          </label>
        )}
      />

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {product ? "Salvar alterações" : "Cadastrar produto"}
        </Button>
      </div>
    </form>
  );
}
