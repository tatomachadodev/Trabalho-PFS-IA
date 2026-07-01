import { isAxiosError } from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { confirmToast } from "../components/feedback/ConfirmToast";
import { PageHeader } from "../components/layout/PageHeader";
import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import * as productService from "../features/products/services/productService";
import type { Product } from "../features/products/types/product";
import { StockMovementForm } from "../features/stock/components/StockMovementForm";
import { StockMovementTable } from "../features/stock/components/StockMovementTable";
import * as stockMovementService from "../features/stock/services/stockMovementService";
import type { StockMovement, StockMovementFormValues } from "../features/stock/types/stockMovement";

function getErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message ?? "Erro ao registrar movimentação de estoque.";
  }

  return "Erro ao registrar movimentação de estoque.";
}

export function StockPage(): JSX.Element {
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [lowStockProducts, setLowStockProducts] = useState<Product[]>([]);
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isInputSubmitting, setIsInputSubmitting] = useState(false);
  const [isOutputSubmitting, setIsOutputSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadStockData(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const [movementData, lowStockData, productData] = await Promise.all([
          stockMovementService.listStockMovements(),
          stockMovementService.listLowStockProducts(),
          productService.listProducts(),
        ]);

        if (isCurrent) {
          setMovements(movementData);
          setLowStockProducts(lowStockData);
          setActiveProducts(productData.filter((product) => product.active).sort((first, second) => first.name.localeCompare(second.name)));
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar estoque.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadStockData();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey]);

  async function refreshStock(): Promise<void> {
    setRefreshKey((value) => value + 1);
  }

  async function handleStockInput(data: StockMovementFormValues): Promise<boolean> {
    try {
      setIsInputSubmitting(true);
      await stockMovementService.registerStockInput(data);
      toast.success("Entrada de estoque registrada.");
      await refreshStock();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    } finally {
      setIsInputSubmitting(false);
    }
  }

  async function submitStockOutput(data: StockMovementFormValues): Promise<boolean> {
    try {
      setIsOutputSubmitting(true);
      await stockMovementService.registerStockOutput(data);
      toast.success("Saída de estoque registrada.");
      await refreshStock();
      return true;
    } catch (error) {
      toast.error(getErrorMessage(error));
      return false;
    } finally {
      setIsOutputSubmitting(false);
    }
  }

  async function handleStockOutput(data: StockMovementFormValues): Promise<boolean> {
    confirmToast({
      message: "Deseja realmente registrar esta saída de estoque?",
      onConfirm: () => {
        void submitStockOutput(data);
      },
    });
    return false;
  }

  return (
    <>
      <PageHeader title="Estoque" description="Registre entradas e saídas, acompanhe o histórico e veja produtos com estoque baixo." />

      {isLoading ? <LoadingState message="Carregando estoque..." /> : null}

      {!isLoading && hasError ? (
        <ErrorState title="Erro ao carregar estoque." action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} />
      ) : null}

      {!isLoading && !hasError ? (
        <div className="space-y-6">
          <Card>
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-semibold text-slate-950 dark:text-white">Produtos com estoque baixo</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Produtos com quantidade menor ou igual ao mínimo configurado.</p>
              </div>
              <Badge variant={lowStockProducts.length > 0 ? "warning" : "success"}>{lowStockProducts.length} item(ns)</Badge>
            </div>
            {lowStockProducts.length > 0 ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {lowStockProducts.map((product) => (
                  <div key={product.id} className="rounded-xl border border-amber-200 bg-amber-50 p-3 dark:border-amber-900 dark:bg-amber-950/30">
                    <p className="font-medium text-amber-950 dark:text-amber-100">{product.name}</p>
                    <p className="mt-1 text-sm text-amber-800 dark:text-amber-200">
                      Estoque: {product.stockQuantity} / mínimo: {product.minimumQuantity}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-600 dark:text-slate-300">Nenhum produto com estoque baixo.</p>
            )}
          </Card>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <h3 className="mb-4 text-lg font-semibold text-slate-950 dark:text-white">Registrar entrada</h3>
              <StockMovementForm type="INPUT" products={activeProducts} isSubmitting={isInputSubmitting} onSubmit={handleStockInput} />
            </Card>
            <Card>
              <h3 className="mb-4 text-lg font-semibold text-slate-950 dark:text-white">Registrar saída</h3>
              <StockMovementForm type="OUTPUT" products={activeProducts} isSubmitting={isOutputSubmitting} onSubmit={handleStockOutput} />
            </Card>
          </div>

          <section>
            <h3 className="mb-4 text-lg font-semibold text-slate-950 dark:text-white">Histórico de movimentações</h3>
            <StockMovementTable movements={movements} />
          </section>
        </div>
      ) : null}
    </>
  );
}
