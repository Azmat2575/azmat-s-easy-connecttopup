import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Gift, Star, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const prizes = [
  { label: "5 PKR", value: 5, color: "bg-primary" },
  { label: "10 PKR", value: 10, color: "bg-success" },
  { label: "Try Again", value: 0, color: "bg-muted" },
  { label: "25 PKR", value: 25, color: "bg-accent" },
  { label: "50 PKR", value: 50, color: "bg-warning" },
  { label: "Try Again", value: 0, color: "bg-muted" },
  { label: "100 PKR", value: 100, color: "bg-destructive" },
  { label: "5 PKR", value: 5, color: "bg-primary" },
];

export function SpinWheel() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [canSpin, setCanSpin] = useState(true);
  const [lastWin, setLastWin] = useState<number | null>(null);

  const handleSpin = () => {
    if (!canSpin || isSpinning) return;

    setIsSpinning(true);
    setLastWin(null);
    
    // Random rotation (at least 5 full spins + random position)
    const spins = 5 + Math.random() * 3;
    const segmentAngle = 360 / prizes.length;
    const randomPrizeIndex = Math.floor(Math.random() * prizes.length);
    const targetRotation = spins * 360 + randomPrizeIndex * segmentAngle;
    
    setRotation(prev => prev + targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = prizes[randomPrizeIndex];
      setLastWin(prize.value);
      
      if (prize.value > 0) {
        toast.success(`🎉 Congratulations! You won PKR ${prize.value}!`);
      } else {
        toast.info("Better luck next time! Try again tomorrow.");
      }
      
      setCanSpin(false);
    }, 4000);
  };

  return (
    <Card className="p-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-warning/20 to-transparent rounded-bl-full" />
      <Sparkles className="absolute top-3 right-3 h-5 w-5 text-warning animate-pulse" />

      <div className="flex items-center gap-2 mb-4">
        <Star className="h-5 w-5 text-warning" />
        <h3 className="font-semibold">Spin & Win</h3>
        <Badge variant="secondary" className="ml-auto">1 Free Spin</Badge>
      </div>

      {/* Wheel Container */}
      <div className="relative w-48 h-48 mx-auto mb-4">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
          <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-t-[20px] border-l-transparent border-r-transparent border-t-primary" />
        </div>
        
        {/* Wheel */}
        <div 
          className={cn(
            "w-full h-full rounded-full border-4 border-primary/20 relative overflow-hidden",
            isSpinning && "transition-transform duration-[4000ms] ease-out"
          )}
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {prizes.map((prize, index) => {
            const angle = (360 / prizes.length) * index;
            return (
              <div
                key={index}
                className={cn(
                  "absolute w-1/2 h-1/2 origin-bottom-right",
                  prize.color
                )}
                style={{
                  transform: `rotate(${angle}deg) skewY(${90 - 360 / prizes.length}deg)`,
                  transformOrigin: '0% 100%',
                  left: '50%',
                  top: '0',
                }}
              >
                <span 
                  className="absolute text-xs font-bold text-primary-foreground whitespace-nowrap"
                  style={{
                    transform: `skewY(${-(90 - 360 / prizes.length)}deg) rotate(${45 / 2}deg)`,
                    left: '20%',
                    top: '40%',
                  }}
                >
                  {prize.label}
                </span>
              </div>
            );
          })}
        </div>
        
        {/* Center Button */}
        <button
          onClick={handleSpin}
          disabled={!canSpin || isSpinning}
          className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
            "w-16 h-16 rounded-full bg-primary text-primary-foreground",
            "font-bold text-sm shadow-lg",
            "hover:scale-105 transition-transform",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            isSpinning && "animate-pulse"
          )}
        >
          {isSpinning ? "..." : "SPIN"}
        </button>
      </div>

      {lastWin !== null && (
        <div className={cn(
          "text-center p-3 rounded-lg",
          lastWin > 0 ? "bg-success/10 text-success" : "bg-muted"
        )}>
          {lastWin > 0 
            ? `🎉 You won PKR ${lastWin}!` 
            : "Try again tomorrow for another chance!"
          }
        </div>
      )}

      {!canSpin && (
        <p className="text-xs text-center text-muted-foreground mt-2">
          Next free spin available in 23h 45m
        </p>
      )}
    </Card>
  );
}