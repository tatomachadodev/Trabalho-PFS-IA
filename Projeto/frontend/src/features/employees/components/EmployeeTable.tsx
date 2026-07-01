import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

import { EmptyState } from "../../../components/feedback/EmptyState";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import type { Employee } from "../types/employee";
import { employeeRoleLabels } from "../types/employee";

type EmployeeTableProps = {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDeactivate: (employee: Employee) => void;
};

export function EmployeeTable({ employees, onEdit, onDeactivate }: EmployeeTableProps): JSX.Element {
  const columns: ColumnDef<Employee>[] = [
    {
      accessorKey: "name",
      header: "Nome",
      cell: ({ row }) => <span className="font-medium text-slate-950 dark:text-white">{row.original.name}</span>,
    },
    {
      accessorKey: "phone",
      header: "Telefone",
      cell: ({ row }) => row.original.phone ?? "-",
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => row.original.email ?? "-",
    },
    {
      accessorKey: "role",
      header: "Cargo",
      cell: ({ row }) => <Badge variant="info">{employeeRoleLabels[row.original.role]}</Badge>,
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
    data: employees,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (employees.length === 0) {
    return <EmptyState title="Nenhum funcionário encontrado." description="Cadastre um funcionário para começar a usar esta tela." />;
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
