import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface RoundVisualizationProps {
  currentRound: number;
  totalRounds: number;
  isActive: boolean;
  mode?: "encrypt" | "decrypt";
}

const RoundVisualization = ({
  currentRound,
  totalRounds,
  isActive,
  mode = "encrypt",
}: RoundVisualizationProps) => {
  const progress = (currentRound / totalRounds) * 100;
  const isDecrypt = mode === "decrypt";

  return (
    <Card className="tech-card p-6">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className={`text-xl font-bold ${isDecrypt ? "text-tech-green" : "text-primary"}`}>
            {isDecrypt ? "Inverse Round Progress" : "Round Progress"}
          </h3>
          <span className="text-sm text-muted-foreground">
            {currentRound} / {totalRounds} rounds
          </span>
        </div>

        <Progress value={progress} className="h-3" />

        <div className="grid grid-cols-4 gap-2 mt-6">
          {Array.from({ length: Math.min(totalRounds, 16) }).map((_, i) => {
            const roundNum = i + 1;
            const isComplete = roundNum <= currentRound;
            const isCurrent = roundNum === currentRound;

            return (
              <div
                key={i}
                className={`
                  p-3 rounded-lg border text-center transition-all duration-300
                  ${
                    isCurrent && isActive
                      ? "border-primary bg-primary/20 cyber-border animate-pulse-glow"
                      : isComplete
                      ? "border-tech-green bg-tech-green/10"
                      : "border-border bg-card/50"
                  }
                `}
              >
                <span
                  className={`text-xs font-mono ${
                    isComplete ? "text-tech-green" : "text-muted-foreground"
                  }`}
                >
                  R{roundNum}
                </span>
              </div>
            );
          })}
        </div>

        {isActive && (
          <div className={`mt-6 p-4 rounded-lg border ${isDecrypt ? "bg-tech-green/5 border-tech-green/20" : "bg-primary/5 border-primary/20"}`}>
            <div className="flex items-center space-x-3">
              <div className={`w-2 h-2 rounded-full animate-pulse ${isDecrypt ? "bg-tech-green" : "bg-primary"}`} />
              <span className={`text-sm font-mono ${isDecrypt ? "text-tech-green" : "text-primary"}`}>
                Processing {isDecrypt ? "inverse " : ""}round {currentRound}...
                {isDecrypt && <span className="ml-2 text-xs">(InvSubBytes, InvShiftRows, InvMixColumns)</span>}
              </span>
            </div>
          </div>
        )}

        {currentRound === totalRounds && !isActive && (
          <div className="mt-6 p-4 bg-tech-green/10 rounded-lg border border-tech-green/30">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-tech-green rounded-full" />
              <span className="text-sm text-tech-green font-mono">Simulation complete!</span>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};

export default RoundVisualization;
