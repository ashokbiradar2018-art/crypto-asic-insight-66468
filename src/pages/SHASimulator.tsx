import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ArrowLeft, Play, Download, Lock, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ASICMetrics from "@/components/ASICMetrics";
import RoundVisualization from "@/components/RoundVisualization";
import PerformanceChart from "@/components/PerformanceChart";

const SHASimulator = () => {
  const [message, setMessage] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [hash, setHash] = useState<string>("");
  const [currentRound, setCurrentRound] = useState(0);

  const simulateSHA256 = () => {
    if (!message) {
      toast.error("Please enter a message to hash");
      return;
    }

    setIsSimulating(true);
    setCurrentRound(0);

    // Simulate SHA-256 64 rounds
    let round = 0;
    const interval = setInterval(() => {
      round++;
      setCurrentRound(round);

      if (round >= 64) {
        clearInterval(interval);
        setIsSimulating(false);
        // Generate mock hash
        const mockHash = Array.from({ length: 64 }, () =>
          Math.floor(Math.random() * 16).toString(16)
        ).join("");
        setHash(mockHash);
        toast.success("Hashing complete!");
      }
    }, 80);
  };

  const exportResults = () => {
    const data = {
      algorithm: "SHA-256",
      message: message.substring(0, 100) + (message.length > 100 ? "..." : ""),
      hash,
      rounds: 64,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sha256-results.json";
    a.click();
    toast.success("Results exported!");
  };

  return (
    <TooltipProvider>
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Link to="/">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold neon-text">SHA-256 Hash Simulator</h1>
          <p className="text-muted-foreground">
            Secure Hash Algorithm with 256-bit output
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="tech-card p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-secondary/5 rounded-lg border border-secondary/20">
                  <div className="flex items-center gap-3">
                    <Lock className="h-5 w-5 text-secondary" />
                    <div>
                      <Label className="text-sm font-semibold">Operation Mode</Label>
                      <p className="text-xs text-muted-foreground">
                        One-way cryptographic hash
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-secondary">
                      Hash
                    </span>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="relative">
                          <Switch
                            disabled={true}
                            checked={false}
                            className="opacity-50 cursor-not-allowed"
                          />
                          <AlertCircle className="h-4 w-4 text-muted-foreground absolute -top-1 -right-1" />
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs text-sm">
                          SHA-256 hashing is irreversible – decryption not supported.
                          Hash functions are one-way cryptographic operations.
                        </p>
                      </TooltipContent>
                    </Tooltip>
                    <span className="text-sm font-medium text-muted-foreground line-through">
                      Decrypt
                    </span>
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-primary">
                    Input Message
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Enter any message to hash..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="font-mono bg-input/50 min-h-32"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    {message.length} characters ({message.length * 8} bits)
                  </p>
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={simulateSHA256}
                    disabled={isSimulating}
                    className="flex-1 bg-secondary hover:bg-secondary/90"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {isSimulating ? "Hashing..." : "Generate Hash"}
                  </Button>
                  {hash && (
                    <Button
                      onClick={exportResults}
                      variant="outline"
                      className="border-secondary/50"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  )}
                </div>

                {hash && (
                  <div className="p-4 bg-secondary/10 border border-secondary/30 rounded-lg">
                    <Label className="text-secondary text-xs">SHA-256 Hash Output</Label>
                    <p className="font-mono text-sm mt-2 break-all">{hash}</p>
                  </div>
                )}
              </div>
            </Card>

            <RoundVisualization
              currentRound={currentRound}
              totalRounds={64}
              isActive={isSimulating}
            />

            <PerformanceChart algorithm="SHA-256" />
          </div>

          <div className="space-y-6">
            <ASICMetrics
              algorithm="SHA-256"
              isSimulating={isSimulating}
              currentRound={currentRound}
            />
          </div>
        </div>
      </div>
    </div>
    </TooltipProvider>
  );
};

export default SHASimulator;
