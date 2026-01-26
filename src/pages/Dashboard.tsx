import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Lock, Hash, Activity, Cpu, Zap, BarChart3, Wifi } from "lucide-react";

const Dashboard = () => {
  const algorithms = [
    {
      id: "aes",
      name: "AES Encryption",
      icon: Lock,
      description: "Advanced Encryption Standard simulation with 128/256-bit key support",
      color: "text-primary",
    },
    {
      id: "sha",
      name: "SHA-256 Hashing",
      icon: Hash,
      description: "Secure Hash Algorithm 256-bit cryptographic hash function",
      color: "text-secondary",
    },
    {
      id: "iot",
      name: "IoT Device Monitor",
      icon: Wifi,
      description: "Real-time monitoring and management of IoT devices (In Progress)",
      color: "text-accent",
    },
  ];

  const metrics = [
    { label: "Gate Count", value: "245K", icon: Cpu, change: "+5.2%" },
    { label: "Power (mW)", value: "142", icon: Zap, change: "-2.1%" },
    { label: "Area (mm²)", value: "3.8", icon: Activity, change: "+0.8%" },
    { label: "Throughput", value: "2.4 Gbps", icon: BarChart3, change: "+12%" },
  ];

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 py-12">
          <h1 className="text-5xl font-bold neon-text tracking-wider">
            CRYPTO<span className="text-primary">ASIC</span> ANALYTICS
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Advanced cryptographic algorithm simulation and ASIC-level hardware analysis
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {metrics.map((metric) => (
            <Card key={metric.label} className="tech-card p-6 hover:cyber-border transition-all duration-300">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                  <p className="text-3xl font-bold text-primary">{metric.value}</p>
                  <p className="text-xs text-tech-green mt-2">{metric.change}</p>
                </div>
                <metric.icon className="w-8 h-8 text-primary opacity-50" />
              </div>
            </Card>
          ))}
        </div>

        {/* Algorithm Selection */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-primary">Select Algorithm</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {algorithms.map((algo) => (
              <Link key={algo.id} to={`/${algo.id}`}>
                <Card className="tech-card p-8 hover:cyber-border transition-all duration-300 cursor-pointer group">
                  <div className="flex items-start space-x-4">
                    <div className="p-4 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <algo.icon className={`w-8 h-8 ${algo.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {algo.name}
                      </h3>
                      <p className="text-muted-foreground">{algo.description}</p>
                      <Button className="mt-4 bg-primary/20 hover:bg-primary/30 border border-primary/50">
                        Launch Simulator →
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="tech-card p-6">
            <h3 className="text-lg font-bold text-primary mb-2">Step-by-Step Visualization</h3>
            <p className="text-sm text-muted-foreground">
              Watch each round of encryption unfold with detailed state transitions
            </p>
          </Card>
          <Card className="tech-card p-6">
            <h3 className="text-lg font-bold text-secondary mb-2">ASIC Metrics</h3>
            <p className="text-sm text-muted-foreground">
              Real-time hardware analysis including gate counts, area, and power consumption
            </p>
          </Card>
          <Card className="tech-card p-6">
            <h3 className="text-lg font-bold text-accent mb-2">Performance Comparison</h3>
            <p className="text-sm text-muted-foreground">
              Compare different configurations and optimize for your use case
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
