import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SlidersHorizontal, Calendar, ArrowUpDown } from "lucide-react";

interface FilterDropdownsProps {
  type: string;
  validity: string;
  sortBy: string;
  onTypeChange: (value: string) => void;
  onValidityChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

export function FilterDropdowns({
  type,
  validity,
  sortBy,
  onTypeChange,
  onValidityChange,
  onSortChange,
}: FilterDropdownsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto py-2 no-scrollbar">
      {/* Type Filter */}
      <Select value={type} onValueChange={onTypeChange}>
        <SelectTrigger className="min-w-[100px] h-10 bg-background border-border rounded-lg">
          <SlidersHorizontal className="h-4 w-4 mr-2 text-[hsl(142,70%,40%)]" />
          <SelectValue placeholder="Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="data">Data</SelectItem>
          <SelectItem value="call">Calls</SelectItem>
          <SelectItem value="hybrid">Hybrid</SelectItem>
          <SelectItem value="social">Social</SelectItem>
        </SelectContent>
      </Select>

      {/* Validity Filter */}
      <Select value={validity} onValueChange={onValidityChange}>
        <SelectTrigger className="min-w-[110px] h-10 bg-background border-border rounded-lg">
          <Calendar className="h-4 w-4 mr-2 text-[hsl(142,70%,40%)]" />
          <SelectValue placeholder="Validity" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Validity</SelectItem>
          <SelectItem value="1">Daily</SelectItem>
          <SelectItem value="7">Weekly</SelectItem>
          <SelectItem value="30">Monthly</SelectItem>
          <SelectItem value="90">90 Days</SelectItem>
        </SelectContent>
      </Select>

      {/* Sort By */}
      <Select value={sortBy} onValueChange={onSortChange}>
        <SelectTrigger className="min-w-[100px] h-10 bg-background border-border rounded-lg">
          <ArrowUpDown className="h-4 w-4 mr-2 text-[hsl(142,70%,40%)]" />
          <SelectValue placeholder="Price" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="price-asc">Price: Low to High</SelectItem>
          <SelectItem value="price-desc">Price: High to Low</SelectItem>
          <SelectItem value="data-desc">Data: High to Low</SelectItem>
          <SelectItem value="validity-desc">Validity: Longest</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
