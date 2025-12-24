import { cn } from "@/lib/utils";

interface Network {
  id: string;
  code: string;
  name: string;
  logo_url?: string | null;
}

interface NetworkSelectorProps {
  networks: Network[];
  selected: string | null;
  onSelect: (id: string | null) => void;
}

const networkStyles: Record<string, { bg: string; text: string }> = {
  telenor: { bg: "bg-gradient-to-br from-blue-500 to-blue-600", text: "text-white" },
  zong: { bg: "bg-gradient-to-br from-green-500 to-green-600", text: "text-white" },
  ufone: { bg: "bg-gradient-to-br from-orange-400 to-orange-500", text: "text-white" },
  jazz: { bg: "bg-gradient-to-br from-red-500 to-red-600", text: "text-white" },
  rox: { bg: "bg-gradient-to-br from-purple-500 to-purple-600", text: "text-white" },
  onic: { bg: "bg-gradient-to-br from-teal-400 to-teal-500", text: "text-white" },
};

export function NetworkSelector({ networks, selected, onSelect }: NetworkSelectorProps) {
  return (
    <div className="flex gap-4 overflow-x-auto py-4 px-1 no-scrollbar">
      {networks.map((network) => {
        const style = networkStyles[network.code] || { 
          bg: "bg-muted", 
          text: "text-foreground"
        };
        const isSelected = selected === network.id;
        
        return (
          <button
            key={network.id}
            onClick={() => onSelect(isSelected ? null : network.id)}
            className={cn(
              "flex flex-col items-center gap-2 min-w-[64px] transition-all",
              "focus:outline-none"
            )}
          >
            <div
              className={cn(
                "w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-md",
                style.bg,
                isSelected 
                  ? "ring-[3px] ring-[hsl(142,70%,40%)] ring-offset-2 scale-110" 
                  : "hover:scale-105"
              )}
            >
              {network.logo_url ? (
                <img 
                  src={network.logo_url} 
                  alt={network.name} 
                  className="w-8 h-8 object-contain"
                />
              ) : (
                <span className={cn("text-xs font-bold tracking-tight", style.text)}>
                  {network.code.toUpperCase()}
                </span>
              )}
            </div>
            <span className={cn(
              "text-xs font-medium",
              isSelected ? "text-[hsl(142,70%,40%)] font-semibold" : "text-muted-foreground"
            )}>
              {network.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
