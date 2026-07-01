import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

import { EmptyState } from "../../../components/feedback/EmptyState";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import type { Product } from "../types/product";

type ProductTableProps = {
  products: Product[];
  onEdit: (product: Product) => void;
  onDeactivate: (product: Product) => void;
};

function formatMoney(value: string | null): string {
  if (!value) {
    return "-";
  }

  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(Number(value));
}

function isLowStock(product: Product): boolean {
  return product.stockQuantity <= product.minimumQuantity;
}

export function ProductTable({ products, onEdit, onDeactivate }: ProductTableProps): JSX.Element {
  const columns: ColumnDef<Product>[] = [
    {
      accessorKey: "name",
      header: "Produto",
      cell: ({ row }) => <span className="font-medium text-slate-950 dark:text-white">{row.original.name}</span>,
    },
    {
      accessorKey: "stockQuantity",
      header: "Estoque",
      cell: ({ row }) => (
        <div className="flex flex-col gap-1">
          <span>{row.original.stockQuantity}</span>
          {isLowStock(row.original) ? <Badge variant="warning">Estoque baixo</Badge> : null}
        </div>
      ),
    },
    {
      accessorKey: "minimumQuantity",
      header: "Mínimo",
    },
    {
      accessorKey: "costPrice",
      header: "Custo",
      cell: ({ row }) => formatMoney(row.original.costPrice),
    },
    {
      accessorKey: "salePrice",
      header: "Venda",
      cell: ({ row }) => formatMoney(row.original.salePrice),
    },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }) => <Badge variant={row.original.active ? "success" : "default"}>{row.original.active ? "Ativo" : "Inativo"}</Badge>,
    },
    {
      id: "actions",
      header: "Ações",
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          <Button type="button" variant="ghost" onClick={() => onEdit(row.original)}>
            <FiEdit2 className="h-4 w-4" aria-hidden="true" />
            Editar
          </Button>
          <Button type="button" variant="danger" onClick={() => onDeactivate(row.original)} disabled={!row.original.active}>
            <FiTrash2 className="h-4 w-4" aria-hidden="true" />
            Inativar
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: products,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (products.length === 0) {
    return <EmptyState title="Nenhum produto cadastrado." description="Cadastre um produto para começar a controlar o catálogo." />;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
          <thead className="bg-slate-50 dark:bg-slate-900/80">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="px-4 py-3 text-left font-semibold text-slate-600 dark:text-slate-300">
                    {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-3 text-slate-600 dark:text-slate-300">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
