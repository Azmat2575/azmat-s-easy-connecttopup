import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const useAdminTransactions = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['admin-transactions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      
      if (error) throw error;
      return data;
    },
    enabled: isAdmin
  });
};

export const useAdminUsers = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => {
      const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return profiles;
    },
    enabled: isAdmin
  });
};

export const useAdminRecharges = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['admin-recharges'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('recharges')
        .select('*, networks(name, code), packages(name)')
        .order('created_at', { ascending: false })
        .limit(100);
      
      if (error) throw error;
      return data;
    },
    enabled: isAdmin
  });
};

export const useAdminTransfers = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['admin-transfers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('money_transfers')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100);
      
      if (error) throw error;
      return data;
    },
    enabled: isAdmin
  });
};

export const useAdminStats = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      
      const [transactionsRes, usersRes, rechargesRes, transfersRes] = await Promise.all([
        supabase.from('transactions').select('amount, profit, status, created_at'),
        supabase.from('profiles').select('id, created_at'),
        supabase.from('recharges').select('amount, profit, status, created_at'),
        supabase.from('money_transfers').select('sender_amount, fee, status, created_at')
      ]);
      
      const transactions = transactionsRes.data || [];
      const users = usersRes.data || [];
      const recharges = rechargesRes.data || [];
      const transfers = transfersRes.data || [];
      
      const totalRevenue = transactions.reduce((sum, t) => sum + Number(t.amount), 0);
      const totalProfit = transactions.reduce((sum, t) => sum + Number(t.profit), 0);
      const todayTransactions = transactions.filter(t => t.created_at.startsWith(today)).length;
      const todayProfit = transactions
        .filter(t => t.created_at.startsWith(today))
        .reduce((sum, t) => sum + Number(t.profit), 0);
      
      const successfulRecharges = recharges.filter(r => r.status === 'completed').length;
      const pendingRecharges = recharges.filter(r => r.status === 'pending').length;
      
      return {
        totalUsers: users.length,
        totalTransactions: transactions.length,
        totalRevenue,
        totalProfit,
        todayTransactions,
        todayProfit,
        successfulRecharges,
        pendingRecharges,
        totalTransfers: transfers.length
      };
    },
    enabled: isAdmin
  });
};

export const useNetworkProfitMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ networkId, profitPercentage }: { networkId: string; profitPercentage: number }) => {
      const { error } = await supabase
        .from('networks')
        .update({ profit_percentage: profitPercentage })
        .eq('id', networkId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['networks'] });
    }
  });
};

export const useExchangeRateMutation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, rate, adminMargin }: { id: string; rate: number; adminMargin: number }) => {
      const { error } = await supabase
        .from('exchange_rates')
        .update({ rate, admin_margin: adminMargin, updated_at: new Date().toISOString() })
        .eq('id', id);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exchange-rates'] });
    }
  });
};

export const useExchangeRates = () => {
  return useQuery({
    queryKey: ['exchange-rates'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('exchange_rates')
        .select('*')
        .eq('is_active', true);
      
      if (error) throw error;
      return data;
    }
  });
};

export const useFraudAlerts = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['fraud-alerts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('fraud_alerts')
        .select('*')
        .eq('is_resolved', false)
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: isAdmin
  });
};

export const useResellers = () => {
  const { isAdmin } = useAuth();
  
  return useQuery({
    queryKey: ['resellers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reseller_profiles')
        .select('*, profiles(full_name, email), reseller_levels(name, commission_percentage)')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      return data;
    },
    enabled: isAdmin
  });
};

export const useResellerLevels = () => {
  return useQuery({
    queryKey: ['reseller-levels'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('reseller_levels')
        .select('*')
        .order('min_monthly_sales');
      
      if (error) throw error;
      return data;
    }
  });
};
