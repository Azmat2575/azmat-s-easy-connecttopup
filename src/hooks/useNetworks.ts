import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface Network {
  id: string;
  code: string;
  name: string;
  logo_url: string | null;
  is_active: boolean;
  profit_percentage: number | null;
  country_id: string | null;
}

export const useNetworks = () => {
  return useQuery({
    queryKey: ['networks'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('networks')
        .select('*')
        .eq('is_active', true)
        .order('name');
      
      if (error) throw error;
      return data as Network[];
    }
  });
};

export const usePackages = (networkId?: string, type?: string) => {
  return useQuery({
    queryKey: ['packages', networkId, type],
    queryFn: async () => {
      let query = supabase
        .from('packages')
        .select('*, networks(name, code)')
        .eq('is_active', true);
      
      if (networkId) {
        query = query.eq('network_id', networkId);
      }
      
      if (type) {
        query = query.eq('type', type);
      }
      
      const { data, error } = await query.order('base_price');
      
      if (error) throw error;
      return data;
    }
  });
};
