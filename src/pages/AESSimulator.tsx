import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Play, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ASICMetrics from "@/components/ASICMetrics";
import RoundVisualization from "@/components/RoundVisualization";
import PerformanceChart from "@/components/PerformanceChart";

const AESSimulator = () => {
  const [keySize, setKeySize] = useState<"128" | "256">("128");
  const [plaintext, setPlaintext] = useState("");
  const [key, setKey] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<string>("");
  const [currentRound, setCurrentRound] = useState(0);

  const simulateAES = () => {
    if (!plaintext || !key) {
      toast.error("Please enter both plaintext and key");
      return;
    }

    setIsSimulating(true);
    setCurrentRound(0);

    // Simulate encryption process
    const rounds = keySize === "128" ? 10 : 14;
    let round = 0;

    const interval = setInterval(() => {
      round++;
      setCurrentRound(round);

      if (round >= rounds) {
        clearInterval(interval);
        setIsSimulating(false);
        // Generate mock ciphertext
        const mockResult = Array.from({ length: 32 }, () =>
          Math.floor(Math.random() * 16).toString(16)
        ).join("");
        setResult(mockResult);
        toast.success("Encryption complete!");
      }
    }, 500);
  };

  const exportResults = () => {
    const data = {
      algorithm: `AES-${keySize}`,
      plaintext,
      key: key.substring(0, 8) + "...",
      ciphertext: result,
      rounds: keySize === "128" ? 10 : 14,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aes-${keySize}-results.json`;
    a.click();
    toast.success("Results exported!");
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Link to="/">
          <Button variant="outline" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold neon-text">AES Encryption Simulator</h1>
          <p className="text-muted-foreground">
            Advanced Encryption Standard with hardware-level insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="tech-card p-6">
              <div className="space-y-4">
                <div>
                  <Label className="text-primary">Key Size</Label>
                  <Tabs value={keySize} onValueChange={(v) => setKeySize(v as "128" | "256")}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="128">AES-128</TabsTrigger>
                      <TabsTrigger value="256">AES-256</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div>
                  <Label htmlFor="plaintext" className="text-primary">
                    Plaintext (Hex)
                  </Label>
                  <Input
                    id="plaintext"
                    placeholder="Enter plaintext in hexadecimal..."
                    value={plaintext}
                    onChange={(e) => setPlaintext(e.target.value)}
                    className="font-mono bg-input/50"
                  />
                </div>

                <div>
                  <Label htmlFor="key" className="text-primary">
                    Encryption Key (Hex)
                  </Label>
                  <Input
                    id="key"
                    type="password"
                    placeholder={`Enter ${keySize}-bit key in hexadecimal...`}
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    className="font-mono bg-input/50"
                  />
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={simulateAES}
                    disabled={isSimulating}
                    className="flex-1 bg-primary hover:bg-primary/90"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {isSimulating ? "Simulating..." : "Start Encryption"}
                  </Button>
                  {result && (
                    <Button
                      onClick={exportResults}
                      variant="outline"
                      className="border-primary/50"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Export
                    </Button>
                  )}
                </div>

                {result && (
                  <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
                    <Label className="text-primary text-xs">Ciphertext Output</Label>
                    <p className="font-mono text-sm mt-2 break-all">{result}</p>
                  </div>
                )}
              </div>
            </Card>

            <RoundVisualization
              currentRound={currentRound}
              totalRounds={keySize === "128" ? 10 : 14}
              isActive={isSimulating}
            />

            <PerformanceChart algorithm={`AES-${keySize}`} />
          </div>

          <div className="space-y-6">
            <ASICMetrics
              algorithm={`AES-${keySize}`}
              isSimulating={isSimulating}
              currentRound={currentRound}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AESSimulator;
