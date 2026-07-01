import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";

import { EmptyState } from "../../../components/feedback/EmptyState";
import { Badge } from "../../../components/ui/Badge";
import type { StockMovement } from "../types/stockMovement";
import { stockMovementTypeLabels } from "../types/stockMovement";

type StockMovementTableProps = {
  movements: StockMovement[];
};

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

export function StockMovementTable({ movements }: StockMovementTableProps): JSX.Element {
  const columns: ColumnDef<StockMovement>[] = [
    {
      accessorKey: "product.name",
      header: "Produto",
      cell: ({ row }) => <span className="font-medium text-slate-950 dark:text-white">{row.original.product.name}</span>,
    },
    {
      accessorKey: "type",
      header: "Tipo",
      cell: ({ row }) => (
        <Badge variant={row.original.type === "INPUT" ? "success" : "warning"}>{stockMovementTypeLabels[row.original.type]}</Badge>
      ),
    },
    {
      accessorKey: "quantity",
      header: "Quantidade",
    },
    {
      accessorKey: "reason",
      header: "Motivo",
      cell: ({ row }) => row.original.reason ?? "-",
    },
    {
      accessorKey: "createdAt",
      header: "Data",
      cell: ({ row }) => formatDateTime(row.original.createdAt),
    },
  ];

  const table = useReactTable({
    data: movements,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (movements.length === 0) {
    return <EmptyState title="Nenhuma movimentação encontrada." description="Registre uma entrada ou saída para iniciar o histórico." />;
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
