import { Card } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface PerformanceChartProps {
  algorithm: string;
}

const PerformanceChart = ({ algorithm }: PerformanceChartProps) => {
  const throughputData = [
    { round: 0, value: 0 },
    { round: 2, value: 1.2 },
    { round: 4, value: 1.8 },
    { round: 6, value: 2.1 },
    { round: 8, value: 2.3 },
    { round: 10, value: 2.4 },
  ];

  const powerData = [
    { component: "Core", hw: 95, sw: 280 },
    { component: "Memory", hw: 32, sw: 120 },
    { component: "I/O", hw: 15, sw: 45 },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-primary/30 p-3 rounded-lg shadow-lg">
          <p className="text-sm font-mono text-muted-foreground">{label}</p>
          <p className="text-sm font-bold text-primary">
            {payload[0].value.toFixed(2)} Gbps
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="tech-card p-6">
      <h3 className="text-xl font-bold text-primary mb-6">Performance Analysis</h3>

      <Tabs defaultValue="throughput" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="throughput">Throughput</TabsTrigger>
          <TabsTrigger value="power">Power Comparison</TabsTrigger>
        </TabsList>

        <TabsContent value="throughput" className="space-y-4">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={throughputData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="round"
                stroke="hsl(var(--muted-foreground))"
                label={{ value: "Round", position: "insideBottom", offset: -5 }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                label={{ value: "Gbps", angle: -90, position: "insideLeft" }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--primary))", r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground text-center">
            Throughput progression across {algorithm} rounds
          </p>
        </TabsContent>

        <TabsContent value="power" className="space-y-4">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={powerData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="component" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: "mW", angle: -90, position: "insideLeft" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--primary) / 0.3)",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Bar dataKey="hw" fill="hsl(var(--primary))" name="Hardware" />
              <Bar dataKey="sw" fill="hsl(var(--secondary))" name="Software" />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground text-center">
            Power consumption: Hardware ASIC vs Software implementation
          </p>
        </TabsContent>
      </Tabs>
    </Card>
  );
};

export default PerformanceChart;
