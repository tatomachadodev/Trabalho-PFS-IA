import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { ErrorState } from "../components/feedback/ErrorState";
import { LoadingState } from "../components/feedback/LoadingState";
import { PageHeader } from "../components/layout/PageHeader";
import { SimpleBarChart } from "../components/charts/SimpleBarChart";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import * as reportService from "../features/reports/services/reportService";
import type { CountByDate, DashboardSummary } from "../features/reports/types/report";

export function DashboardPage(): JSX.Element {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [appointmentsByPeriod, setAppointmentsByPeriod] = useState<CountByDate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    async function loadDashboard(): Promise<void> {
      try {
        setIsLoading(true);
        setHasError(false);
        const [summaryData, appointmentsData] = await Promise.all([
          reportService.getDashboardSummary(),
          reportService.getAppointmentsByPeriod({}),
        ]);

        if (isCurrent) {
          setSummary(summaryData);
          setAppointmentsByPeriod(appointmentsData);
        }
      } catch {
        if (isCurrent) {
          setHasError(true);
          toast.error("Erro ao carregar dashboard.");
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false);
        }
      }
    }

    loadDashboard();

    return () => {
      isCurrent = false;
    };
  }, [refreshKey]);

  return (
    <>
      <PageHeader title="Dashboard" description="Resumo operacional da barbearia." />
      {isLoading ? <LoadingState message="Carregando dashboard..." /> : null}
      {!isLoading && hasError ? <ErrorState action={<Button type="button" onClick={() => setRefreshKey((value) => value + 1)}>Tentar novamente</Button>} /> : null}
      {!isLoading && !hasError && summary ? (
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Card><p className="text-sm text-slate-500">Clientes ativos</p><strong className="mt-2 block text-3xl">{summary.totalCustomers}</strong></Card>
            <Card><p className="text-sm text-slate-500">Funcionários ativos</p><strong className="mt-2 block text-3xl">{summary.activeEmployees}</strong></Card>
            <Card><p className="text-sm text-slate-500">Agendamentos hoje</p><strong className="mt-2 block text-3xl">{summary.todayAppointments}</strong></Card>
            <Card><p className="text-sm text-slate-500">Estoque baixo</p><strong className="mt-2 block text-3xl">{summary.lowStockProductsCount}</strong></Card>
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <Card>
              <h3 className="mb-4 text-lg font-semibold">Agendamentos por período</h3>
              <SimpleBarChart data={appointmentsByPeriod} xKey="date" yKey="total" />
            </Card>
            <Card>
              <h3 className="mb-4 text-lg font-semibold">Próximos agendamentos</h3>
              <div className="space-y-3">
                {summary.nextAppointments.length > 0 ? summary.nextAppointments.map((appointment) => (
                  <div key={appointment.id} className="rounded-xl border border-slate-200 p-3 dark:border-slate-800">
                    <p className="font-medium">{appointment.customer.name} - {appointment.service}</p>
                    <p className="text-sm text-slate-500">{appointment.date.slice(0, 10)} às {appointment.time} com {appointment.employee.name}</p>
                  </div>
                )) : <p className="text-sm text-slate-500">Nenhum próximo agendamento.</p>}
              </div>
            </Card>
          </div>
        </div>
      ) : null}
    </>
  );
}
