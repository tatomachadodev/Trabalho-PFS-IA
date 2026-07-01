import { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { toast } from "react-toastify";

import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { SimpleBarChart } from "../components/charts/SimpleBarChart";
import { SimpleLineChart } from "../components/charts/SimpleLineChart";
import { PageHeader } from "../components/layout/PageHeader";
import { AppointmentsReportPdf } from "../components/pdf/AppointmentsReportPdf";
import { StockReportPdf } from "../components/pdf/StockReportPdf";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { listAppointments } from "../features/appointments/services/appointmentService";
import type { Appointment } from "../features/appointments/types/appointment";
import * as reportService from "../features/reports/services/reportService";
import type { CountByDate, CountByEmployee, CountByMonth, StockMovementReport } from "../features/reports/types/report";
import type { Product } from "../features/products/types/product";
import { stockMovementTypeLabels } from "../features/stock/types/stockMovement";

type ReportState = {
  appointmentsByPeriod: CountByDate[];
  appointmentsByEmployee: CountByEmployee[];
  canceledAppointments: CountByDate[];
  customersByMonth: CountByMonth[];
  lowStockProducts: Product[];
  stockMovements: StockMovementReport[];
};

const initialReports: ReportState = {
  appointmentsByPeriod: [],
  appointmentsByEmployee: [],
  canceledAppointments: [],
  customersByMonth: [],
  lowStockProducts: [],
  stockMovements: [],
};

function isDateInPeriod(date: string, startDate: string, endDate: string): boolean {
  const normalizedDate = date.slice(0, 10);
  const isAfterStart = startDate ? normalizedDate >= startDate : true;
  const isBeforeEnd = endDate ? normalizedDate <= endDate : true;
  return isAfterStart && isBeforeEnd;
}

export function ReportsPage(): JSX.Element {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reports, setReports] = useState<ReportState>(initialReports);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const filteredAppointments = appointments.filter((appointment) => isDateInPeriod(appointment.date, startDate, endDate));

  useEffect(() => {
    let isCurrent = true;

    async function loadReports(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const period = { startDate: startDate || undefined, endDate: endDate || undefined };
        const [appointmentsByPeriod, appointmentsByEmployee, canceledAppointments, customersByMonth, lowStockProducts, stockMovements, appointmentList] = await Promise.all([
          reportService.getAppointmentsByPeriod(period),
          reportService.getAppointmentsByEmployee(period),
          reportService.getCanceledAppointments(period),
          reportService.getCustomersByMonth(),
          reportService.getLowStockProducts(),
          reportService.getStockMovements(period),
          listAppointments(),
        ]);

        if (isCurrent) {
          setReports({ appointmentsByPeriod, appointmentsByEmployee, canceledAppointments, customersByMonth, lowStockProducts, stockMovements });
          setAppointments(appointmentList);
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar relatórios.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadReports();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey, startDate, endDate]);

  return (
    <>
      <PageHeader title="Relatórios" description="Relatórios administrativos simples com filtros por período." />

      <Card className="mb-6">
        <div className="grid gap-4 md:grid-cols-3">
          <Input label="Data inicial" type="date" value={startDate} onChange={(event) => setStartDate(event.target.value)} />
          <Input label="Data final" type="date" value={endDate} onChange={(event) => setEndDate(event.target.value)} />
          <div className="flex items-end">
            <Button type="button" variant="secondary" onClick={() => { setStartDate(""); setEndDate(""); setRefreshKey((value) => value + 1); }}>
              Limpar filtros
            </Button>
          </div>
        </div>
      </Card>

      {isLoading ? <LoadingState message="Carregando relatórios..." /> : null}
      {!isLoading && hasError ? <ErrorState action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} /> : null}

      {!isLoading && !hasError ? (
        <div className="space-y-6">
          <Card>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-semibold">Exportação em PDF</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Os arquivos usam os filtros de período aplicados nesta tela.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {filteredAppointments.length > 0 ? (
                  <PDFDownloadLink
                    document={<AppointmentsReportPdf appointments={filteredAppointments} generatedAt={new Date()} startDate={startDate || undefined} endDate={endDate || undefined} />}
                    fileName="relatorio-agendamentos.pdf"
                  >
                    {({ loading }) => <Button type="button" isLoading={loading}>Exportar agendamentos</Button>}
                  </PDFDownloadLink>
                ) : (
                  <Button type="button" onClick={() => toast.error("Não há dados de agendamentos para exportar.")}>Exportar agendamentos</Button>
                )}

                {reports.stockMovements.length > 0 ? (
                  <PDFDownloadLink
                    document={<StockReportPdf movements={reports.stockMovements} generatedAt={new Date()} startDate={startDate || undefined} endDate={endDate || undefined} />}
                    fileName="relatorio-estoque.pdf"
                  >
                    {({ loading }) => <Button type="button" variant="secondary" isLoading={loading}>Exportar estoque</Button>}
                  </PDFDownloadLink>
                ) : (
                  <Button type="button" variant="secondary" onClick={() => toast.error("Não há dados de estoque para exportar.")}>Exportar estoque</Button>
                )}
              </div>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card><p className="text-sm text-slate-500">Agendamentos no período</p><strong className="mt-2 block text-3xl">{reports.appointmentsByPeriod.reduce((sum, item) => sum + item.total, 0)}</strong></Card>
            <Card><p className="text-sm text-slate-500">Cancelados no período</p><strong className="mt-2 block text-3xl">{reports.canceledAppointments.reduce((sum, item) => sum + item.total, 0)}</strong></Card>
            <Card><p className="text-sm text-slate-500">Produtos com estoque baixo</p><strong className="mt-2 block text-3xl">{reports.lowStockProducts.length}</strong></Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card><h3 className="mb-4 text-lg font-semibold">Agendamentos por período</h3><SimpleBarChart data={reports.appointmentsByPeriod} xKey="date" yKey="total" /></Card>
            <Card><h3 className="mb-4 text-lg font-semibold">Agendamentos concluídos por funcionário</h3><SimpleBarChart data={reports.appointmentsByEmployee} xKey="employeeName" yKey="total" /></Card>
            <Card><h3 className="mb-4 text-lg font-semibold">Cancelamentos por período</h3><SimpleBarChart data={reports.canceledAppointments} xKey="date" yKey="total" /></Card>
            <Card><h3 className="mb-4 text-lg font-semibold">Clientes por mês</h3><SimpleLineChart data={reports.customersByMonth} xKey="month" yKey="total" /></Card>
          </div>

          <Card>
            <h3 className="mb-4 text-lg font-semibold">Produtos com estoque baixo</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead><tr className="text-left text-slate-500"><th className="py-2">Produto</th><th>Estoque</th><th>Mínimo</th></tr></thead>
                <tbody>
                  {reports.lowStockProducts.map((product) => (
                    <tr key={product.id} className="border-t border-slate-200 dark:border-slate-800"><td className="py-2 font-medium">{product.name}</td><td>{product.stockQuantity}</td><td>{product.minimumQuantity}</td></tr>
                  ))}
                </tbody>
              </table>
              {reports.lowStockProducts.length === 0 ? <p className="py-4 text-sm text-slate-500">Nenhum produto com estoque baixo.</p> : null}
            </div>
          </Card>

          <Card>
            <h3 className="mb-4 text-lg font-semibold">Movimentações de estoque</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead><tr className="text-left text-slate-500"><th className="py-2">Produto</th><th>Tipo</th><th>Quantidade</th><th>Data</th></tr></thead>
                <tbody>
                  {reports.stockMovements.map((movement) => (
                    <tr key={movement.id} className="border-t border-slate-200 dark:border-slate-800"><td className="py-2 font-medium">{movement.product.name}</td><td>{stockMovementTypeLabels[movement.type]}</td><td>{movement.quantity}</td><td>{new Intl.DateTimeFormat("pt-BR").format(new Date(movement.createdAt))}</td></tr>
                  ))}
                </tbody>
              </table>
              {reports.stockMovements.length === 0 ? <p className="py-4 text-sm text-slate-500">Nenhuma movimentação encontrada.</p> : null}
            </div>
          </Card>
        </div>
      ) : null}
    </>
  );
}
