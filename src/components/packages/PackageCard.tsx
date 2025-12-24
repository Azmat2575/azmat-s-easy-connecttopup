import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Signal, Phone, PhoneOutgoing, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageCardProps {
  name: string;
  price: number;
  validityDays: number;
  dataMb: number | null;
  minutes: number | null;
  offnetMinutes?: number | null;
  smsCount: number | null;
  description?: string | null;
  networkCode: string;
  networkName: string;
  packageCode?: string | null;
  badge?: string;
  badgeColor?: string;
  isSelected?: boolean;
  onSelect: () => void;
}

const networkColors: Record<string, string> = {
  telenor: "border-l-[#0066b2]",
  zong: "border-l-green-500",
  ufone: "border-l-orange-500",
  jazz: "border-l-red-500",
  rox: "border-l-purple-500",
  onic: "border-l-teal-500",
};

export function PackageCard({
  name,
  price,
  validityDays,
  dataMb,
  minutes,
  offnetMinutes,
  smsCount,
  description,
  networkCode,
  networkName,
  packageCode,
  badge,
  badgeColor = "bg-orange-500",
  isSelected,
  onSelect,
}: PackageCardProps) {
  const formatData = (mb: number | null) => {
    if (!mb) return null;
    if (mb >= 1000) return `${(mb / 1000).toFixed(0)}`;
    return `${mb / 1000}`;
  };

  const formatValidity = (days: number) => {
    if (days === 1) return "1 Day Package";
    if (days === 7) return "7 Day Package";
    if (days === 30) return "30 Day Package";
    if (days === 90) return "90 Day Package";
    return `${days} Day Package`;
  };

  return (
    <Card
      className={cn(
        "relative overflow-hidden border-l-4 transition-all hover:shadow-lg bg-gradient-to-br from-white to-gray-50/50 dark:from-card dark:to-card/80",
        networkColors[networkCode] || "border-l-primary",
        isSelected && "ring-2 ring-[hsl(142,70%,40%)] shadow-lg"
      )}
    >
      {badge && (
        <Badge 
          className={cn(
            "absolute -left-1 top-4 rounded-r-full px-3 py-1 text-xs font-semibold text-white",
            badgeColor
          )}
        >
          {badge}
        </Badge>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold">
              {networkCode.toUpperCase().slice(0, 2)}
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{name}</h3>
              <p className="text-[hsl(142,70%,40%)] font-semibold text-sm">{formatValidity(validityDays)}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-foreground">Rs. {price.toFixed(0)}</div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-border my-4" />

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-2 text-center mb-4">
          <div className="flex flex-col items-center gap-1">
            <Signal className="h-5 w-5 text-blue-500" />
            <span className="text-xs text-muted-foreground">GBs</span>
            <span className="text-lg font-bold">{formatData(dataMb) || '-'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Phone className="h-5 w-5 text-green-500" />
            <span className="text-xs text-muted-foreground">Onnet Mins</span>
            <span className="text-lg font-bold">{minutes || '-'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <PhoneOutgoing className="h-5 w-5 text-blue-400" />
            <span className="text-xs text-muted-foreground">Offnet mins</span>
            <span className="text-lg font-bold">{offnetMinutes || '-'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MessageSquare className="h-5 w-5 text-green-600" />
            <span className="text-xs text-muted-foreground">SMS</span>
            <span className="text-lg font-bold">{smsCount || '-'}</span>
          </div>
        </div>

        {/* Description */}
        {description && (
          <div className="flex items-start gap-2 mb-3">
            <span className="text-[hsl(142,70%,40%)]">◆</span>
            <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
          </div>
        )}

        {/* Activation Code */}
        {packageCode && (
          <div className="flex items-center justify-between bg-muted/50 rounded-lg px-3 py-2 mb-4">
            <span className="text-xs text-muted-foreground">Dial to Subscribe:</span>
            <code className="text-sm font-bold text-primary">{packageCode}</code>
          </div>
        )}

        {/* Buy Button */}
        <Button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={cn(
            "w-full h-11 rounded-full font-semibold text-base",
            isSelected 
              ? "bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)]" 
              : "bg-[hsl(142,70%,40%)] hover:bg-[hsl(142,70%,35%)]"
          )}
        >
          {isSelected ? "Selected ✓" : "Buy Now"}
        </Button>
      </div>
    </Card>
  );
}
