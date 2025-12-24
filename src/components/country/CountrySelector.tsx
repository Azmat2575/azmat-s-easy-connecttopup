import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, ChevronDown, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface Country {
  id: string;
  code: string;
  name: string;
  dial_code: string;
  flag_emoji: string | null;
  region: string | null;
}

interface CountrySelectorProps {
  countries: Country[];
  selected: Country | null;
  onSelect: (country: Country) => void;
  placeholder?: string;
  className?: string;
  variant?: "button" | "inline";
}

const popularCountryCodes = ["PK", "IN", "BD", "PH", "NG", "EG", "SA", "AE", "GB", "US"];

export function CountrySelector({
  countries,
  selected,
  onSelect,
  placeholder = "Select a country",
  className,
  variant = "button"
}: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const popularCountries = useMemo(() => {
    return countries.filter(c => popularCountryCodes.includes(c.code));
  }, [countries]);

  const groupedCountries = useMemo(() => {
    const filtered = countries.filter(c =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.dial_code.includes(search)
    );

    const groups: Record<string, Country[]> = {};
    filtered.forEach(country => {
      const region = country.region || "Other";
      if (!groups[region]) groups[region] = [];
      groups[region].push(country);
    });

    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [countries, search]);

  const handleSelect = (country: Country) => {
    onSelect(country);
    setOpen(false);
    setSearch("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "justify-between min-w-[180px] h-14 px-4",
            className
          )}
        >
          {selected ? (
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selected.flag_emoji}</span>
              <span className="font-medium">{selected.name}</span>
            </div>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Select Country</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search country or dial code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-10"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="h-4 w-4 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Popular Countries */}
          {!search && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Popular Countries
              </p>
              <div className="grid grid-cols-2 gap-2">
                {popularCountries.slice(0, 6).map(country => (
                  <button
                    key={country.id}
                    onClick={() => handleSelect(country)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border transition-colors hover:bg-accent text-left",
                      selected?.id === country.id && "border-primary bg-primary/5"
                    )}
                  >
                    <span className="text-xl">{country.flag_emoji}</span>
                    <div className="overflow-hidden">
                      <p className="font-medium truncate text-sm">{country.name}</p>
                      <p className="text-xs text-muted-foreground">{country.dial_code}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* All Countries */}
          <ScrollArea className="h-[300px]">
            <div className="space-y-4 pr-4">
              {groupedCountries.map(([region, regionCountries]) => (
                <div key={region} className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider sticky top-0 bg-background py-1">
                    {region}
                  </p>
                  <div className="space-y-1">
                    {regionCountries.map(country => (
                      <button
                        key={country.id}
                        onClick={() => handleSelect(country)}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-lg transition-colors hover:bg-accent text-left",
                          selected?.id === country.id && "bg-primary/10"
                        )}
                      >
                        <span className="text-xl">{country.flag_emoji}</span>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{country.name}</p>
                        </div>
                        <span className="text-sm text-muted-foreground">{country.dial_code}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
