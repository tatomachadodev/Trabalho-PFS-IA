import type { ColumnDef } from "@tanstack/react-table";
import { flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";
import { FiCheckCircle, FiEdit2, FiXCircle } from "react-icons/fi";

import { EmptyState } from "../../../components/feedback/EmptyState";
import { Badge } from "../../../components/ui/Badge";
import { Button } from "../../../components/ui/Button";
import type { Appointment, AppointmentStatus } from "../types/appointment";
import { appointmentStatusLabels } from "../types/appointment";

type AppointmentTableProps = {
  appointments: Appointment[];
  onEdit: (appointment: Appointment) => void;
  onComplete: (appointment: Appointment) => void;
  onCancel: (appointment: Appointment) => void;
};

const statusVariants: Record<AppointmentStatus, "default" | "success" | "warning" | "danger" | "info"> = {
  SCHEDULED: "info",
  COMPLETED: "success",
  CANCELED: "danger",
};

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(value));
}

export function AppointmentTable({ appointments, onEdit, onComplete, onCancel }: AppointmentTableProps): JSX.Element {
  const columns: ColumnDef<Appointment>[] = [
    { accessorKey: "customer.name", header: "Cliente", cell: ({ row }) => <span className="font-medium text-slate-950 dark:text-white">{row.original.customer.name}</span> },
    { accessorKey: "employee.name", header: "Funcionário", cell: ({ row }) => row.original.employee.name },
    { accessorKey: "date", header: "Data", cell: ({ row }) => formatDate(row.original.date) },
    { accessorKey: "time", header: "Horário" },
    { accessorKey: "service", header: "Serviço" },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => <Badge variant={statusVariants[row.original.status]}>{appointmentStatusLabels[row.original.status]}</Badge>,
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
          <Button type="button" variant="success" onClick={() => onComplete(row.original)} disabled={row.original.status !== "SCHEDULED"}>
            <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
            Concluir
          </Button>
          <Button type="button" variant="danger" onClick={() => onCancel(row.original)} disabled={row.original.status === "CANCELED"}>
            <FiXCircle className="h-4 w-4" aria-hidden="true" />
            Cancelar
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({ data: appointments, columns, getCoreRowModel: getCoreRowModel() });

  if (appointments.length === 0) {
    return <EmptyState title="Nenhum agendamento encontrado." description="Crie um agendamento para começar a organizar a agenda." />;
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
