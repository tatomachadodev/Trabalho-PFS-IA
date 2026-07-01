import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import { stockMovementTypeLabels } from "../../features/stock/types/stockMovement";
import type { StockMovementReport } from "../../features/reports/types/report";

type StockReportPdfProps = {
  movements: StockMovementReport[];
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
  productCell: { width: "28%" },
  typeCell: { width: "14%" },
  quantityCell: { width: "14%" },
  reasonCell: { width: "26%" },
  dateCell: { width: "18%", borderRightWidth: 0 },
  empty: { padding: 10, color: "#64748b" },
  footer: { position: "absolute", bottom: 18, left: 32, right: 32, color: "#64748b", fontSize: 9, textAlign: "center" },
});

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(value));
}

function formatDateTime(value: string): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(new Date(value));
}

function formatFilters(startDate?: string, endDate?: string): string {
  if (startDate && endDate) return `${formatDate(startDate)} até ${formatDate(endDate)}`;
  if (startDate) return `A partir de ${formatDate(startDate)}`;
  if (endDate) return `Até ${formatDate(endDate)}`;
  return "Todos os períodos";
}

export function StockReportPdf({ movements, generatedAt, startDate, endDate }: StockReportPdfProps): JSX.Element {
  const totalInputs = movements.filter((movement) => movement.type === "INPUT").reduce((sum, movement) => sum + movement.quantity, 0);
  const totalOutputs = movements.filter((movement) => movement.type === "OUTPUT").reduce((sum, movement) => sum + movement.quantity, 0);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.systemName}>Sistema Interno da Barbearia</Text>
          <Text style={styles.title}>Relatório de Estoque</Text>
          <Text style={styles.meta}>Gerado em: {new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(generatedAt)}</Text>
          <Text style={styles.meta}>Período: {formatFilters(startDate, endDate)}</Text>
        </View>

        <View style={styles.summary}>
          <Text>Total de movimentações: {movements.length}</Text>
          <Text>Total de entradas: {totalInputs}</Text>
          <Text>Total de saídas: {totalOutputs}</Text>
        </View>

        <View style={styles.table}>
          <View style={[styles.row, styles.headerRow]}>
            <Text style={[styles.cell, styles.productCell]}>Produto</Text>
            <Text style={[styles.cell, styles.typeCell]}>Tipo</Text>
            <Text style={[styles.cell, styles.quantityCell]}>Quantidade</Text>
            <Text style={[styles.cell, styles.reasonCell]}>Motivo</Text>
            <Text style={[styles.cell, styles.dateCell]}>Data</Text>
          </View>
          {movements.length > 0 ? movements.map((movement) => (
            <View key={movement.id} style={styles.row} wrap={false}>
              <Text style={[styles.cell, styles.productCell]}>{movement.product.name}</Text>
              <Text style={[styles.cell, styles.typeCell]}>{stockMovementTypeLabels[movement.type]}</Text>
              <Text style={[styles.cell, styles.quantityCell]}>{movement.quantity}</Text>
              <Text style={[styles.cell, styles.reasonCell]}>{movement.reason ?? "-"}</Text>
              <Text style={[styles.cell, styles.dateCell]}>{formatDateTime(movement.createdAt)}</Text>
            </View>
          )) : <Text style={styles.empty}>Nenhuma movimentação encontrada.</Text>}
        </View>

        <Text style={styles.footer} render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`} fixed />
      </Page>
    </Document>
  );
}
