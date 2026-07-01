import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type SimpleBarChartProps<T extends Record<string, string | number>> = {
  data: T[];
  xKey: keyof T;
  yKey: keyof T;
};

export function SimpleBarChart<T extends Record<string, string | number>>({ data, xKey, yKey }: SimpleBarChartProps<T>): JSX.Element {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <BarChart data={data}>
          <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" />
          <XAxis dataKey={String(xKey)} tick={{ fill: "var(--color-muted)" }} />
          <YAxis allowDecimals={false} tick={{ fill: "var(--color-muted)" }} />
          <Tooltip contentStyle={{ background: "var(--color-surface)", borderColor: "var(--color-border)", color: "var(--color-text)" }} />
          <Bar dataKey={String(yKey)} fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
