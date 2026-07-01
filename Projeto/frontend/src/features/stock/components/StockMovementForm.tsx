import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { Select } from "../../../components/ui/Select";
import { Textarea } from "../../../components/ui/Textarea";
import type { Product } from "../../products/types/product";
import { stockMovementSchema, type StockMovementSchema } from "../schemas/stockMovementSchema";
import type { StockMovementFormValues, StockMovementType } from "../types/stockMovement";

type StockMovementFormProps = {
  type: StockMovementType;
  products: Product[];
  isSubmitting: boolean;
  onSubmit: (data: StockMovementFormValues) => Promise<boolean>;
};

export function StockMovementForm({ type, products, isSubmitting, onSubmit }: StockMovementFormProps): JSX.Element {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StockMovementSchema>({
    resolver: zodResolver(stockMovementSchema),
    defaultValues: {
      productId: "",
      quantity: 1,
      reason: "",
    },
  });

  useEffect(() => {
    reset({ productId: "", quantity: 1, reason: "" });
  }, [type, reset]);

  async function handleFormSubmit(data: StockMovementSchema): Promise<void> {
    const shouldReset = await onSubmit(data);
    if (shouldReset) {
      reset({ productId: "", quantity: 1, reason: "" });
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(handleFormSubmit)}>
      <Select label="Produto" error={errors.productId?.message} {...register("productId")}>
        <option value="">Selecione um produto</option>
        {products.map((product) => (
          <option key={product.id} value={product.id}>
            {product.name} - estoque atual: {product.stockQuantity}
          </option>
        ))}
      </Select>
      <Input label="Quantidade" type="number" min="1" step="1" error={errors.quantity?.message} {...register("quantity")} />
      <Textarea label="Motivo" placeholder="Informe o motivo da movimentação" error={errors.reason?.message} {...register("reason")} />
      <Button type="submit" variant={type === "INPUT" ? "success" : "danger"} isLoading={isSubmitting} disabled={products.length === 0}>
        {type === "INPUT" ? "Registrar entrada" : "Registrar saída"}
      </Button>
    </form>
  );
}
