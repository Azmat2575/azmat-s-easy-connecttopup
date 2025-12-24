import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface Country {
  id: string;
  code: string;
  name: string;
  dial_code: string;
  flag_emoji: string | null;
  region: string | null;
  is_active: boolean;
}

export function useCountries() {
  return useQuery({
    queryKey: ["countries"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("countries")
        .select("*")
        .eq("is_active", true)
        .order("name");

      if (error) throw error;
      return data as Country[];
    },
  });
}

export function useNetworksByCountry(countryId: string | null) {
  return useQuery({
    queryKey: ["networks-by-country", countryId],
    queryFn: async () => {
      if (!countryId) return [];
      
      const { data, error } = await supabase
        .from("networks")
        .select("*")
        .eq("country_id", countryId)
        .eq("is_active", true)
        .order("name");

      if (error) throw error;
      return data;
    },
    enabled: !!countryId,
  });
}
