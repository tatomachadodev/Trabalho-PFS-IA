import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { appointmentStatusLabels, type Appointment } from "../../features/appointments/types/appointment";

type AppointmentsReportPdfProps = {
  appointments: Appointment[];
  generatedAt: Date;
  startDate?: string;
  endDate?: string;
};

const styles = StyleSheet.create({
  page: { padding: 32, fontSize: 10, color: "#0f172a", fontFamily: "Helvetica" },
  header: { marginBottom: 18 },
  systemName: { fontSize: 10, color: "#64748b", marginBottom: 4 },
  title: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  meta: { color: "#475569", marginBottom: 3 },
  summary: { padding: 10, backgroundColor: "#f1f5f9", borderRadius: 6, marginBottom: 14 },
  table: { borderWidth: 1, borderColor: "#cbd5e1" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#e2e8f0" },
  headerRow: { backgroundColor: "#e2e8f0", fontWeight: "bold" },
  cell: { padding: 6, borderRightWidth: 1, borderRightColor: "#e2e8f0" },
  dateCell: { width: "18%" },
  customerCell: { width: "22%" },
  employeeCell: { width: "22%" },
  serviceCell: { width: "23%" },
  statusCell: { width: "15%", borderRightWidth: 0 },
  empty: { padding: 10, color: "#64748b" },
  footer: { position: "absolute", bottom: 18, left: 32, right: 32, color: "#64748b", fontSize: 9, textAlign: "center" },
});

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(value));
}

function formatFilters(startDate?: string, endDate?: string): string {
  if (startDate && endDate) return `${formatDate(startDate)} até ${formatDate(endDate)}`;
  if (startDate) return `A partir de ${formatDate(startDate)}`;
  if (endDate) return `Até ${formatDate(endDate)}`;
  return "Todos os períodos";
}

export function AppointmentsReportPdf({ appointments, generatedAt, startDate, endDate }: AppointmentsReportPdfProps): JSX.Element {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.systemName}>Sistema Interno da Barbearia</Text>
          <Text style={styles.title}>Relatório de Agendamentos</Text>
          <Text style={styles.meta}>Gerado em: {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(generatedAt)}</Text>
          <Text style={styles.meta}>Período: {formatFilters(startDate, endDate)}</Text>
        </View>

        <View style={styles.summary}>
          <Text>Total de agendamentos no relatório: {appointments.length}</Text>
        </View>

        <View style={styles.table}>
          <View style={[styles.row, styles.headerRow]}>
            <Text style={[styles.cell, styles.dateCell]}>Data/Hora</Text>
            <Text style={[styles.cell, styles.customerCell]}>Cliente</Text>
            <Text style={[styles.cell, styles.employeeCell]}>Funcionário</Text>
            <Text style={[styles.cell, styles.serviceCell]}>Serviço</Text>
            <Text style={[styles.cell, styles.statusCell]}>Status</Text>
          </View>
          {appointments.length > 0 ? appointments.map((appointment) => (
            <View key={appointment.id} style={styles.row} wrap={false}>
              <Text style={[styles.cell, styles.dateCell]}>{formatDate(appointment.date)} {appointment.time}</Text>
              <Text style={[styles.cell, styles.customerCell]}>{appointment.customer.name}</Text>
              <Text style={[styles.cell, styles.employeeCell]}>{appointment.employee.name}</Text>
              <Text style={[styles.cell, styles.serviceCell]}>{appointment.service}</Text>
              <Text style={[styles.cell, styles.statusCell]}>{appointmentStatusLabels[appointment.status]}</Text>
            </View>
          )) : <Text style={styles.empty}>Nenhum agendamento encontrado.</Text>}
        </View>

        <Text style={styles.footer} render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`} fixed />
      </Page>
    </Document>
  );
}
