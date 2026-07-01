import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type SimpleLineChartProps<T extends Record<string, string | number>> = {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
};

export function SimpleLineChart<T extends Record<string, string | number>>({ data, xKey, yKey }: SimpleLineChartProps<T>): JSX.Element {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
          <XAxis dataKey={String(xKey)} tick={{ fill: "var(--color-muted)" }} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--color-muted)" }} />
          <Tooltip contentStyle={{ background: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-text)" }} />
          <Line type="monotone" dataKey={String(yKey)} stroke="var(--color-primary)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
