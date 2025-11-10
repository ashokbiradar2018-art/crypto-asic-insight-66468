import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Play, Download, Lock, Unlock } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import ASICMetrics from "@/components/ASICMetrics";
import RoundVisualization from "@/components/RoundVisualization";
import PerformanceChart from "@/components/PerformanceChart";

const AESSimulator = () => {
  const [keySize, setKeySize] = useState<"128" | "256">("128");
  const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
  const [inputText, setInputText] = useState("");
  const [key, setKey] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<string>("");
  const [currentRound, setCurrentRound] = useState(0);

  const simulateAES = () => {
    if (!inputText || !key) {
      toast.error(`Please enter both ${mode === "encrypt" ? "plaintext" : "ciphertext"} and key`);
      return;
    }

    // Validate key size
    const expectedKeyLength = keySize === "128" ? 32 : 64; // hex characters
    if (key.replace(/\s/g, '').length !== expectedKeyLength) {
      toast.error(`Key must be ${expectedKeyLength} hex characters for AES-${keySize}`);
      return;
    }

    // Validate ciphertext format for decryption
    if (mode === "decrypt" && !/^[0-9a-fA-F\s]+$/.test(inputText)) {
      toast.error("Ciphertext must be in hexadecimal format");
      return;
    }

    setIsSimulating(true);
    setCurrentRound(0);

    // Simulate encryption/decryption process
    const rounds = keySize === "128" ? 10 : 14;
    let round = 0;

    const interval = setInterval(() => {
      round++;
      setCurrentRound(round);

      if (round >= rounds) {
        clearInterval(interval);
        setIsSimulating(false);
        
        if (mode === "encrypt") {
          // Generate mock ciphertext
          const mockResult = Array.from({ length: 32 }, () =>
            Math.floor(Math.random() * 16).toString(16)
          ).join("");
          setResult(mockResult);
          toast.success("Encryption complete!");
        } else {
          // Generate mock plaintext (simulate decryption)
          const mockPlaintext = "Decrypted: " + Buffer.from(inputText.substring(0, 16), 'hex').toString('utf-8').replace(/[^\x20-\x7E]/g, '?');
          setResult(mockPlaintext);
          toast.success("Decryption complete!");
        }
      }
    }, 500);
  };

  const exportResults = () => {
    const data = {
      algorithm: `AES-${keySize}`,
      mode: mode,
      input: mode === "encrypt" ? inputText : "***",
      key: key.substring(0, 8) + "...",
      output: result,
      rounds: keySize === "128" ? 10 : 14,
      timestamp: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aes-${keySize}-${mode}-results.json`;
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
          <h1 className="text-4xl font-bold neon-text">
            AES {mode === "encrypt" ? "Encryption" : "Decryption"} Simulator
          </h1>
          <p className="text-muted-foreground">
            Advanced Encryption Standard with hardware-level insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="tech-card p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <div className="flex items-center gap-3">
                    {mode === "encrypt" ? (
                      <Lock className="h-5 w-5 text-primary" />
                    ) : (
                      <Unlock className="h-5 w-5 text-tech-green" />
                    )}
                    <div>
                      <Label className="text-sm font-semibold">Operation Mode</Label>
                      <p className="text-xs text-muted-foreground">
                        {mode === "encrypt" ? "Encrypting data" : "Decrypting data"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-medium ${mode === "encrypt" ? "text-primary" : "text-muted-foreground"}`}>
                      Encrypt
                    </span>
                    <Switch
                      checked={mode === "decrypt"}
                      onCheckedChange={(checked) => {
                        setMode(checked ? "decrypt" : "encrypt");
                        setResult("");
                        setCurrentRound(0);
                      }}
                    />
                    <span className={`text-sm font-medium ${mode === "decrypt" ? "text-tech-green" : "text-muted-foreground"}`}>
                      Decrypt
                    </span>
                  </div>
                </div>

                <div>
                  <Label className="text-primary">Algorithm & Key Size</Label>
                  <Tabs value={keySize} onValueChange={(v) => setKeySize(v as "128" | "256")}>
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="128">AES-128</TabsTrigger>
                      <TabsTrigger value="256">AES-256</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

                <div>
                  <Label htmlFor="inputText" className="text-primary">
                    {mode === "encrypt" ? "Plaintext (Hex)" : "Ciphertext (Hex)"}
                  </Label>
                  <Input
                    id="inputText"
                    placeholder={mode === "encrypt" 
                      ? "Enter plaintext in hexadecimal..." 
                      : "Enter ciphertext in hexadecimal..."
                    }
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="font-mono bg-input/50"
                  />
                </div>

                <div>
                  <Label htmlFor="key" className="text-primary">
                    {mode === "encrypt" ? "Encryption" : "Decryption"} Key (Hex)
                  </Label>
                  <Input
                    id="key"
                    type="password"
                    placeholder={`Enter ${keySize}-bit key (${keySize === "128" ? "32" : "64"} hex chars)...`}
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    className="font-mono bg-input/50"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Required length: {keySize === "128" ? "32" : "64"} hexadecimal characters
                  </p>
                </div>

                <div className="flex space-x-4">
                  <Button
                    onClick={simulateAES}
                    disabled={isSimulating}
                    className={`flex-1 ${mode === "encrypt" ? "bg-primary hover:bg-primary/90" : "bg-tech-green hover:bg-tech-green/90"}`}
                  >
                    <Play className="mr-2 h-4 w-4" />
                    {isSimulating ? "Processing..." : mode === "encrypt" ? "Start Encryption" : "Start Decryption"}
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
                  <div className={`p-4 border rounded-lg ${mode === "encrypt" ? "bg-primary/10 border-primary/30" : "bg-tech-green/10 border-tech-green/30"}`}>
                    <Label className={`text-xs ${mode === "encrypt" ? "text-primary" : "text-tech-green"}`}>
                      {mode === "encrypt" ? "Ciphertext Output" : "Plaintext Output"}
                    </Label>
                    <p className="font-mono text-sm mt-2 break-all">{result}</p>
                  </div>
                )}
              </div>
            </Card>

            <RoundVisualization
              currentRound={currentRound}
              totalRounds={keySize === "128" ? 10 : 14}
              isActive={isSimulating}
              mode={mode}
            />

            <PerformanceChart algorithm={`AES-${keySize}`} />
          </div>

          <div className="space-y-6">
            <ASICMetrics
              algorithm={`AES-${keySize}`}
              isSimulating={isSimulating}
              currentRound={currentRound}
              mode={mode}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AESSimulator;
