import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Filter, X, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface PackageFiltersProps {
  onFiltersChange: (filters: PackageFilterState) => void;
  networks: { id: string; code: string; name: string }[];
  maxPrice: number;
  maxData: number;
}

export interface PackageFilterState {
  priceRange: [number, number];
  dataRange: [number, number];
  validity: string;
  network: string;
  type: string;
}

const validityOptions = [
  { value: "all", label: "All Validity" },
  { value: "1", label: "Daily (1 day)" },
  { value: "7", label: "Weekly (7 days)" },
  { value: "15", label: "15 Days" },
  { value: "30", label: "Monthly (30 days)" },
  { value: "60", label: "60 Days" },
  { value: "90", label: "90 Days" },
];

const typeOptions = [
  { value: "all", label: "All Types" },
  { value: "data", label: "Data Only" },
  { value: "calls", label: "Calls Only" },
  { value: "sms", label: "SMS Only" },
  { value: "hybrid", label: "Hybrid" },
];

const networkColors: Record<string, string> = {
  jazz: "bg-red-500",
  zong: "bg-green-500",
  telenor: "bg-blue-500",
  ufone: "bg-orange-500",
};

export function PackageFilters({ 
  onFiltersChange, 
  networks, 
  maxPrice = 3000, 
  maxData = 150000 
}: PackageFiltersProps) {
  const [filters, setFilters] = useState<PackageFilterState>({
    priceRange: [0, maxPrice],
    dataRange: [0, maxData],
    validity: "all",
    network: "all",
    type: "all",
  });

  const [showFilters, setShowFilters] = useState(true);

  const updateFilters = (newFilters: Partial<PackageFilterState>) => {
    const updated = { ...filters, ...newFilters };
    setFilters(updated);
    onFiltersChange(updated);
  };

  const resetFilters = () => {
    const reset: PackageFilterState = {
      priceRange: [0, maxPrice],
      dataRange: [0, maxData],
      validity: "all",
      network: "all",
      type: "all",
    };
    setFilters(reset);
    onFiltersChange(reset);
  };

  const hasActiveFilters = 
    filters.priceRange[0] > 0 || 
    filters.priceRange[1] < maxPrice || 
    filters.dataRange[0] > 0 || 
    filters.dataRange[1] < maxData || 
    filters.validity !== "all" || 
    filters.network !== "all" || 
    filters.type !== "all";

  const formatData = (mb: number) => {
    if (mb >= 1000) return `${(mb / 1000).toFixed(0)} GB`;
    return `${mb} MB`;
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-primary" />
          <h3 className="font-semibold">Smart Filters</h3>
          {hasActiveFilters && (
            <Badge variant="secondary" className="text-xs">
              Active
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="h-8 text-xs"
            >
              <RotateCcw className="h-3 w-3 mr-1" />
              Reset
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="h-8"
          >
            {showFilters ? <X className="h-4 w-4" /> : <Filter className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {showFilters && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Network Filter */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground">Network</Label>
            <div className="flex flex-wrap gap-1">
              <Badge
                variant={filters.network === "all" ? "default" : "outline"}
                className="cursor-pointer text-xs"
                onClick={() => updateFilters({ network: "all" })}
              >
                All
              </Badge>
              {networks.map((network) => (
                <Badge
                  key={network.id}
                  variant={filters.network === network.id ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer text-xs",
                    filters.network === network.id && networkColors[network.code]
                  )}
                  onClick={() => updateFilters({ network: network.id })}
                >
                  {network.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground">Type</Label>
            <Select
              value={filters.type}
              onValueChange={(value) => updateFilters({ type: value })}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {typeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Validity Filter */}
          <div className="space-y-2">
            <Label className="text-xs font-medium text-muted-foreground">Validity</Label>
            <Select
              value={filters.validity}
              onValueChange={(value) => updateFilters({ validity: value })}
            >
              <SelectTrigger className="h-9">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {validityOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-muted-foreground">Price Range</Label>
              <span className="text-xs text-muted-foreground">
                PKR {filters.priceRange[0]} - {filters.priceRange[1]}
              </span>
            </div>
            <Slider
              value={filters.priceRange}
              min={0}
              max={maxPrice}
              step={50}
              onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
              className="py-2"
            />
          </div>

          {/* Data Range */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-muted-foreground">Data Range</Label>
              <span className="text-xs text-muted-foreground">
                {formatData(filters.dataRange[0])} - {formatData(filters.dataRange[1])}
              </span>
            </div>
            <Slider
              value={filters.dataRange}
              min={0}
              max={maxData}
              step={1000}
              onValueChange={(value) => updateFilters({ dataRange: value as [number, number] })}
              className="py-2"
            />
          </div>
        </div>
      )}
    </Card>
  );
}
