import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const useResellerProfile = () => {
  const { user, isReseller } = useAuth();
  
  return useQuery({
    queryKey: ['reseller-profile', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      const { data, error } = await supabase
        .from('reseller_profiles')
        .select(`
          *,
          reseller_levels (*)
        `)
        .eq('user_id', user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && isReseller
  });
};

export const useResellerWallet = () => {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['reseller-wallet', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      const { data, error } = await supabase
        .from('wallets')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });
};

export const useResellerTransactions = () => {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['reseller-transactions', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(50);
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });
};

export const useSubResellers = () => {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['sub-resellers', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      
      // First get the reseller profile id
      const { data: resellerProfile } = await supabase
        .from('reseller_profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();
      
      if (!resellerProfile) return [];
      
      const { data, error } = await supabase
        .from('reseller_profiles')
        .select(`
          *,
          profiles:user_id (full_name, email, phone),
          reseller_levels (name, commission_percentage)
        `)
        .eq('parent_reseller_id', resellerProfile.id);
      
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id
  });
};

export const useResellerStats = () => {
  const { user } = useAuth();
  
  return useQuery({
    queryKey: ['reseller-stats', user?.id],
    queryFn: async () => {
      if (!user?.id) return null;
      
      // Get this month's transactions
      const startOfMonth = new Date();
      startOfMonth.setDate(1);
      startOfMonth.setHours(0, 0, 0, 0);
      
      const { data: monthlyTxns } = await supabase
        .from('transactions')
        .select('amount, profit, type')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .gte('created_at', startOfMonth.toISOString());
      
      // Get today's transactions
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      
      const { data: dailyTxns } = await supabase
        .from('transactions')
        .select('amount, profit')
        .eq('user_id', user.id)
        .eq('status', 'completed')
        .gte('created_at', startOfDay.toISOString());
      
      const monthlyRevenue = monthlyTxns?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;
      const monthlyProfit = monthlyTxns?.reduce((sum, t) => sum + Number(t.profit || 0), 0) || 0;
      const dailyRevenue = dailyTxns?.reduce((sum, t) => sum + Number(t.amount), 0) || 0;
      const dailyProfit = dailyTxns?.reduce((sum, t) => sum + Number(t.profit || 0), 0) || 0;
      const totalTransactions = monthlyTxns?.length || 0;
      
      return {
        monthlyRevenue,
        monthlyProfit,
        dailyRevenue,
        dailyProfit,
        totalTransactions
      };
    },
    enabled: !!user?.id
  });
};

export const useUpdateWhiteLabelSettings = () => {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  
  return useMutation({
    mutationFn: async ({ domain, enabled }: { domain: string; enabled: boolean }) => {
      const { error } = await supabase
        .from('reseller_profiles')
        .update({
          white_label_domain: domain,
          white_label_enabled: enabled
        })
        .eq('user_id', user?.id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reseller-profile'] });
    }
  });
};
