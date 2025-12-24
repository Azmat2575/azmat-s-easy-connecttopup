import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { Country } from "./CountrySelector";

interface InternationalPhoneInputProps {
  countries: Country[];
  selectedCountry: Country | null;
  onCountryChange: (country: Country) => void;
  phoneNumber: string;
  onPhoneChange: (phone: string) => void;
  placeholder?: string;
  className?: string;
}

const popularCountryCodes = ["PK", "IN", "BD", "PH", "NG", "EG", "SA", "AE", "GB", "US"];

export function InternationalPhoneInput({
  countries,
  selectedCountry,
  onCountryChange,
  phoneNumber,
  onPhoneChange,
  placeholder = "Enter phone number",
  className
}: InternationalPhoneInputProps) {
  const [countryDialogOpen, setCountryDialogOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredCountries = countries.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.dial_code.includes(search)
  );

  const popularCountries = countries.filter(c => 
    popularCountryCodes.includes(c.code)
  );

  return (
    <div className={cn("flex gap-2", className)}>
      {/* Country Selector */}
      <Dialog open={countryDialogOpen} onOpenChange={setCountryDialogOpen}>
        <DialogTrigger asChild>
          <Button
            variant="outline"
            className="h-14 px-3 gap-2 shrink-0 min-w-[100px]"
          >
            <span className="text-2xl">{selectedCountry?.flag_emoji || "🌍"}</span>
            <span className="text-sm font-medium">{selectedCountry?.dial_code || ""}</span>
            <ChevronDown className="h-4 w-4 opacity-50" />
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Select Country</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <Input
              placeholder="Search country..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {!search && (
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground uppercase">
                  Popular
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {popularCountries.slice(0, 8).map(country => (
                    <button
                      key={country.id}
                      onClick={() => {
                        onCountryChange(country);
                        setCountryDialogOpen(false);
                        setSearch("");
                      }}
                      className={cn(
                        "flex items-center gap-2 p-3 rounded-lg border text-left hover:bg-accent transition-colors",
                        selectedCountry?.id === country.id && "border-primary bg-primary/5"
                      )}
                    >
                      <span className="text-xl">{country.flag_emoji}</span>
                      <div className="min-w-0">
                        <p className="font-medium truncate text-sm">{country.name}</p>
                        <p className="text-xs text-muted-foreground">{country.dial_code}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <ScrollArea className="h-[250px]">
              <div className="space-y-1 pr-4">
                {filteredCountries.map(country => (
                  <button
                    key={country.id}
                    onClick={() => {
                      onCountryChange(country);
                      setCountryDialogOpen(false);
                      setSearch("");
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent text-left transition-colors",
                      selectedCountry?.id === country.id && "bg-primary/10"
                    )}
                  >
                    <span className="text-xl">{country.flag_emoji}</span>
                    <span className="flex-1 font-medium">{country.name}</span>
                    <span className="text-sm text-muted-foreground">{country.dial_code}</span>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* Phone Input */}
      <Input
        type="tel"
        placeholder={placeholder}
        value={phoneNumber}
        onChange={(e) => onPhoneChange(e.target.value)}
        className="h-14 text-lg flex-1"
      />
    </div>
  );
}
