import { useState, useRef, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft, Play, Download, Lock, Unlock, File } from "lucide-react";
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileResult, setFileResult] = useState<Blob | null>(null);
  const [fileName, setFileName] = useState("");
  const [jsonResultsFile, setJsonResultsFile] = useState<File | null>(null);
  const [jsonEncryptedData, setJsonEncryptedData] = useState<string>("");
  const [jsonInputText, setJsonInputText] = useState<string>("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<string>("");
  const [currentRound, setCurrentRound] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonFileInputRef = useRef<HTMLInputElement>(null);

  // Convert plain text key to CryptoKey
  const importKey = async (keyString: string): Promise<CryptoKey> => {
    const encoder = new TextEncoder();
    const keyData = encoder.encode(keyString);
    
    // Pad or truncate key to required length
    const keyLength = keySize === "128" ? 16 : 32;
    const paddedKey = new Uint8Array(keyLength);
    paddedKey.set(keyData.slice(0, keyLength));
    
    return await crypto.subtle.importKey(
      "raw",
      paddedKey,
      { name: "AES-GCM", length: keySize === "128" ? 128 : 256 },
      false,
      ["encrypt", "decrypt"]
    );
  };

  const simulateAES = async () => {
    if (!key) {
      toast.error("Please enter an encryption key");
      return;
    }

    if (!inputText && !selectedFile && !jsonResultsFile) {
      toast.error(`Please enter ${mode === "encrypt" ? "plaintext" : "ciphertext"}, upload a file, or upload a JSON results file`);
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
        
        if (jsonResultsFile || inputText) {
          // Text encryption/decryption (including JSON results)
          handleTextOperation();
        } else if (selectedFile) {
          // File encryption/decryption
          handleFileOperation();
        }
      }
    }, 500);
  };

  const handleTextOperationWithData = useCallback(async (dataToDecrypt: string) => {
    try {
      const cryptoKey = await importKey(key);
      const decoder = new TextDecoder();

      // Decrypt
      const hexData = dataToDecrypt.replace(/\s/g, '');
      if (!/^[0-9a-fA-F]+$/.test(hexData)) {
        toast.error("Ciphertext must be in hexadecimal format");
        setIsSimulating(false);
        return;
      }
      
      const bytes = new Uint8Array(
        hexData.match(/.{1,2}/g)?.map(byte => parseInt(byte, 16)) || []
      );
      
      if (bytes.length < 13) {
        toast.error("Invalid ciphertext format");
        setIsSimulating(false);
        return;
      }
      
      const iv = bytes.slice(0, 12);
      const encrypted = bytes.slice(12);
      
      const decrypted = await crypto.subtle.decrypt(
        { name: "AES-GCM", iv },
        cryptoKey,
        encrypted
      );
      
      const decryptedText = decoder.decode(decrypted);
      setResult(decryptedText);
      toast.success("Decryption complete!");
    } catch (error) {
      toast.error(`Operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsSimulating(false);
    }
  }, [key, keySize]);

  const handleTextOperation = async () => {
    try {
      const cryptoKey = await importKey(key);
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      if (mode === "encrypt") {
        const data = encoder.encode(inputText);
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          cryptoKey,
          data
        );
        
        // Combine IV and encrypted data as hex
        const combined = new Uint8Array(iv.length + encrypted.byteLength);
        combined.set(iv);
        combined.set(new Uint8Array(encrypted), iv.length);
        
        const hexResult = Array.from(combined)
          .map(b => b.toString(16).padStart(2, '0'))
          .join('');
        setResult(hexResult);
        toast.success("Encryption complete!");
      } else {
        // Decrypt
        const hexData = inputText.replace(/\s/g, '');
        if (!/^[0-9a-fA-F]+$/.test(hexData)) {
          toast.error("Ciphertext must be in hexadecimal format");
          return;
        }
        
        const bytes = new Uint8Array(
          hexData.match(/.{1,2}/g)?.map(byte => parseInt(byte, 16)) || []
        );
        
        if (bytes.length < 13) {
          toast.error("Invalid ciphertext format");
          return;
        }
        
        const iv = bytes.slice(0, 12);
        const encrypted = bytes.slice(12);
        
        const decrypted = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv },
          cryptoKey,
          encrypted
        );
        
        const decryptedText = decoder.decode(decrypted);
        setResult(decryptedText);
        toast.success("Decryption complete!");
      }
    } catch (error) {
      toast.error(`Operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsSimulating(false);
    }
  };

  const handleFileOperation = async () => {
    if (!selectedFile) return;

    try {
      const cryptoKey = await importKey(key);
      const fileBuffer = await selectedFile.arrayBuffer();

      if (mode === "encrypt") {
        const iv = crypto.getRandomValues(new Uint8Array(12));
        const encrypted = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          cryptoKey,
          fileBuffer
        );
        
        // Combine IV and encrypted data
        const combined = new Uint8Array(iv.length + encrypted.byteLength);
        combined.set(iv);
        combined.set(new Uint8Array(encrypted), iv.length);
        
        const blob = new Blob([combined], { type: 'application/octet-stream' });
        setFileResult(blob);
        setFileName(selectedFile.name + '.encrypted');
        toast.success("File encryption complete!");
      } else {
        // Decrypt file
        const bytes = new Uint8Array(fileBuffer);
        
        if (bytes.length < 13) {
          toast.error("Invalid encrypted file format");
          return;
        }
        
        const iv = bytes.slice(0, 12);
        const encrypted = bytes.slice(12);
        
        const decrypted = await crypto.subtle.decrypt(
          { name: "AES-GCM", iv },
          cryptoKey,
          encrypted
        );
        
        // Try to determine original file type
        const decryptedBlob = new Blob([decrypted]);
        setFileResult(decryptedBlob);
        setFileName(selectedFile.name.replace(/\.encrypted$/, '') || 'decrypted_file');
        toast.success("File decryption complete!");
      }
    } catch (error) {
      toast.error(`File operation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      setIsSimulating(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setInputText(""); // Clear text input when file is selected
      setFileResult(null);
      setResult("");
      setJsonResultsFile(null); // Clear JSON file when regular file is selected
    }
  };

  const handleJsonDecryption = useCallback(async () => {
    if (!jsonEncryptedData || !key) return;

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
        
        // Perform actual decryption using the JSON encrypted data
        handleTextOperationWithData(jsonEncryptedData);
      }
    }, 500);
  }, [jsonEncryptedData, key, keySize, handleTextOperationWithData]);

  // Auto-decrypt when JSON file is loaded and key is entered
  useEffect(() => {
    if (jsonResultsFile && jsonEncryptedData && key && mode === "decrypt" && !isSimulating) {
      // Small delay to avoid immediate execution on key change
      const timer = setTimeout(() => {
        handleJsonDecryption();
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [key, jsonResultsFile, jsonEncryptedData, mode, keySize, isSimulating, handleJsonDecryption]);

  const handleJsonResultsFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const jsonData = JSON.parse(text);

      // Validate JSON structure
      if (!jsonData.algorithm || !jsonData.output) {
        toast.error("Invalid JSON results file format");
        return;
      }

      // Extract algorithm and set key size
      const algorithmMatch = jsonData.algorithm.match(/AES-(\d+)/);
      if (algorithmMatch) {
        const size = algorithmMatch[1] as "128" | "256";
        setKeySize(size);
      }

      // Set mode to decrypt
      setMode("decrypt");

      // Store the encrypted data from JSON
      setJsonEncryptedData(jsonData.output);
      
      // Store the input text from JSON (original plaintext)
      setJsonInputText(jsonData.input || "");
      
      // Populate ciphertext with the output (show the hex data)
      setInputText(jsonData.output);

      // Clear other inputs
      setSelectedFile(null);
      setFileResult(null);
      setResult("");

      // Store the JSON file reference
      setJsonResultsFile(file);

      toast.success(`Loaded JSON results file. Algorithm: ${jsonData.algorithm}. Enter your key to decrypt.`);
    } catch (error) {
      toast.error(`Failed to parse JSON file: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const downloadFile = () => {
    if (fileResult) {
      const url = URL.createObjectURL(fileResult);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
      toast.success("File downloaded!");
    }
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
                        setFileResult(null);
                        setJsonResultsFile(null);
                        setJsonEncryptedData("");
                        setJsonInputText("");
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
                  <Label htmlFor="key" className="text-primary">
                    {mode === "encrypt" ? "Encryption" : "Decryption"} Key
                  </Label>
                  <Input
                    id="key"
                    type="text"
                    placeholder="Enter encryption key..."
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    className="bg-input/50"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Enter plain text key (will be padded/truncated to {keySize === "128" ? "16" : "32"} bytes for AES-{keySize})
                  </p>
                </div>

                <div>
                  <Label htmlFor="inputText" className="text-primary">
                    {mode === "encrypt" ? "Plaintext" : "Ciphertext"} (Text Input)
                  </Label>
                  <Input
                    id="inputText"
                    placeholder={mode === "encrypt" 
                      ? "Enter plaintext..." 
                      : "Enter ciphertext (hex format)..."
                    }
                    value={inputText}
                    onChange={(e) => {
                      setInputText(e.target.value);
                      setSelectedFile(null); // Clear file when text is entered
                      setJsonResultsFile(null); // Clear JSON file when text is entered
                      setJsonEncryptedData(""); // Clear JSON encrypted data
                      setJsonInputText(""); // Clear JSON input text
                      setFileResult(null);
                    }}
                    className="bg-input/50"
                    disabled={!!selectedFile || !!jsonResultsFile}
                  />
                </div>

                <div>
                  <Label htmlFor="fileInput" className="text-primary">
                    {mode === "encrypt" ? "Upload File to Encrypt" : "Upload File to Decrypt"}
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="fileInput"
                      ref={fileInputRef}
                      type="file"
                      onChange={handleFileSelect}
                      className="bg-input/50 cursor-pointer"
                      disabled={!!inputText || !!jsonResultsFile}
                    />
                    {selectedFile && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <File className="h-4 w-4" />
                        <span className="truncate max-w-[200px]">{selectedFile.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedFile(null);
                            setFileResult(null);
                            if (fileInputRef.current) {
                              fileInputRef.current.value = '';
                            }
                          }}
                          className="h-6 px-2"
                        >
                          ×
                        </Button>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {inputText || jsonResultsFile ? "Clear inputs to enable file upload" : "Select a file to encrypt or decrypt"}
                  </p>
                </div>

                <div>
                  <Label htmlFor="jsonFileInput" className="text-primary">
                    Upload JSON Results File
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="jsonFileInput"
                      ref={jsonFileInputRef}
                      type="file"
                      accept=".json"
                      onChange={handleJsonResultsFileSelect}
                      className="bg-input/50 cursor-pointer"
                      disabled={!!inputText || !!selectedFile}
                    />
                    {jsonResultsFile && (
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <File className="h-4 w-4" />
                        <span className="truncate max-w-[200px]">{jsonResultsFile.name}</span>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setJsonResultsFile(null);
                            setJsonEncryptedData("");
                            setJsonInputText("");
                            setInputText("");
                            setResult("");
                            if (jsonFileInputRef.current) {
                              jsonFileInputRef.current.value = '';
                            }
                          }}
                          className="h-6 px-2"
                        >
                          ×
                        </Button>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Upload a JSON results file to view the original text and decrypt the encrypted data
                  </p>
                </div>

                {jsonResultsFile && jsonEncryptedData && (
                  <div className="space-y-4">
                    {jsonInputText && (
                      <div className="p-4 border rounded-lg bg-tech-blue/10 border-tech-blue/30">
                        <Label className="text-xs text-tech-blue">
                          Original Input Text from JSON
                        </Label>
                        <p className="text-sm mt-2 break-words text-tech-blue/90">
                          {jsonInputText}
                        </p>
                      </div>
                    )}
                    <div className="p-4 border rounded-lg bg-primary/10 border-primary/30">
                      <Label className="text-xs text-primary">
                        Encrypted Data from JSON (Hex)
                      </Label>
                      <p className="font-mono text-sm mt-2 break-all text-primary/80">
                        {jsonEncryptedData}
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">
                        Enter your encryption key above to automatically decrypt this data
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex space-x-4">
                  <Button
                    onClick={simulateAES}
                    disabled={isSimulating || (!inputText && !selectedFile && !jsonResultsFile)}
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
                      Export Text
                    </Button>
                  )}
                  {fileResult && (
                    <Button
                      onClick={downloadFile}
                      variant="outline"
                      className="border-tech-green/50"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download File
                    </Button>
                  )}
                </div>

                {result && (
                  <div className={`p-4 border rounded-lg ${mode === "encrypt" ? "bg-primary/10 border-primary/30" : "bg-tech-green/10 border-tech-green/30"}`}>
                    <Label className={`text-xs ${mode === "encrypt" ? "text-primary" : "text-tech-green"}`}>
                      {mode === "encrypt" ? "Ciphertext Output (Hex)" : "Plaintext Output"}
                    </Label>
                    <p className={`text-sm mt-2 break-all ${mode === "encrypt" ? "font-mono" : ""}`}>{result}</p>
                  </div>
                )}

                {fileResult && (
                  <div className={`p-4 border rounded-lg ${mode === "encrypt" ? "bg-primary/10 border-primary/30" : "bg-tech-green/10 border-tech-green/30"}`}>
                    <Label className={`text-xs ${mode === "encrypt" ? "text-primary" : "text-tech-green"}`}>
                      {mode === "encrypt" ? "Encrypted File Ready" : "Decrypted File Ready"}
                    </Label>
                    <div className="flex items-center gap-2 mt-2">
                      <File className="h-4 w-4" />
                      <span className="text-sm">{fileName}</span>
                      <span className="text-xs text-muted-foreground">
                        ({(fileResult.size / 1024).toFixed(2)} KB)
                      </span>
                    </div>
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
