import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Cpu, Zap, Activity, Clock } from "lucide-react";

interface ASICMetricsProps {
  algorithm: string;
  isSimulating: boolean;
  currentRound: number;
  mode?: "encrypt" | "decrypt";
}

const ASICMetrics = ({ algorithm, isSimulating, currentRound, mode = "encrypt" }: ASICMetricsProps) => {
  const getMetrics = () => {
    if (algorithm.includes("AES-128")) {
      return {
        gates: "245,827",
        area: "3.84",
        power: "142.3",
        frequency: "2.1",
        latency: isSimulating ? `${currentRound * 0.8}` : "8.2",
      };
    } else if (algorithm.includes("AES-256")) {
      return {
        gates: "318,492",
        area: "4.92",
        power: "186.7",
        frequency: "1.8",
        latency: isSimulating ? `${currentRound * 0.9}` : "12.6",
      };
    } else {
      // SHA-256
      return {
        gates: "192,384",
        area: "3.21",
        power: "128.4",
        frequency: "2.4",
        latency: isSimulating ? `${currentRound * 0.15}` : "9.6",
      };
    }
  };

  const metrics = getMetrics();

  return (
    <Card className="tech-card p-6">
      <h3 className="text-xl font-bold text-primary mb-6">
        ASIC Metrics {mode === "decrypt" && <span className="text-sm text-tech-green ml-2">(Decryption)</span>}
      </h3>
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Gate Count</span>
            </div>
            <span className="text-lg font-bold text-primary">{metrics.gates}</span>
          </div>
          <Progress value={75} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-secondary" />
              <span className="text-sm text-muted-foreground">Area (mm²)</span>
            </div>
            <span className="text-lg font-bold text-secondary">{metrics.area}</span>
          </div>
          <Progress value={60} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-tech-green" />
              <span className="text-sm text-muted-foreground">Power (mW)</span>
            </div>
            <span className="text-lg font-bold text-tech-green">{metrics.power}</span>
          </div>
          <Progress value={65} className="h-2" />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Frequency (GHz)</span>
            </div>
            <span className="text-lg font-bold text-accent">{metrics.frequency}</span>
          </div>
          <Progress value={70} className="h-2" />
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Latency (ns)</span>
            <span className={`text-2xl font-bold ${isSimulating ? "animate-pulse-glow text-primary" : "text-foreground"}`}>
              {metrics.latency}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <div className="text-center p-3 bg-primary/10 rounded-lg border border-primary/30">
            <p className="text-xs text-muted-foreground mb-1">Technology</p>
            <p className="text-sm font-bold text-primary">28nm CMOS</p>
          </div>
          <div className="text-center p-3 bg-secondary/10 rounded-lg border border-secondary/30">
            <p className="text-xs text-muted-foreground mb-1">Pipeline</p>
            <p className="text-sm font-bold text-secondary">4-stage</p>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default ASICMetrics;
