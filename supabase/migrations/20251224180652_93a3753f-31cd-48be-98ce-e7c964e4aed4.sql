-- Create user roles enum
CREATE TYPE public.app_role AS ENUM ('admin', 'reseller', 'user');

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  language TEXT DEFAULT 'en',
  kyc_status TEXT DEFAULT 'pending',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  UNIQUE(user_id, role)
);

-- Create wallets table
CREATE TABLE public.wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  balance DECIMAL(15,2) DEFAULT 0,
  currency TEXT DEFAULT 'PKR',
  is_frozen BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create networks table
CREATE TABLE public.networks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  profit_percentage DECIMAL(5,2) DEFAULT 5.00,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create packages table
CREATE TABLE public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  network_id UUID REFERENCES public.networks(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL, -- daily, weekly, monthly, hybrid
  category TEXT NOT NULL, -- sms, data, calls, hybrid
  base_price DECIMAL(10,2) NOT NULL,
  validity_days INTEGER DEFAULT 1,
  data_mb INTEGER,
  sms_count INTEGER,
  minutes INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create transactions table
CREATE TABLE public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  type TEXT NOT NULL, -- recharge, transfer, topup, withdrawal, commission
  status TEXT DEFAULT 'pending', -- pending, processing, completed, failed, refunded
  amount DECIMAL(15,2) NOT NULL,
  currency TEXT DEFAULT 'PKR',
  fee DECIMAL(10,2) DEFAULT 0,
  profit DECIMAL(10,2) DEFAULT 0,
  reference_id TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create recharges table
CREATE TABLE public.recharges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  transaction_id UUID REFERENCES public.transactions(id),
  phone_number TEXT NOT NULL,
  network_id UUID REFERENCES public.networks(id),
  package_id UUID REFERENCES public.packages(id),
  amount DECIMAL(10,2) NOT NULL,
  profit DECIMAL(10,2) DEFAULT 0,
  status TEXT DEFAULT 'pending',
  api_provider TEXT,
  api_response JSONB,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create money_transfers table
CREATE TABLE public.money_transfers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  transaction_id UUID REFERENCES public.transactions(id),
  sender_amount DECIMAL(15,2) NOT NULL,
  sender_currency TEXT DEFAULT 'SAR',
  receiver_amount DECIMAL(15,2) NOT NULL,
  receiver_currency TEXT DEFAULT 'PKR',
  exchange_rate DECIMAL(10,4) NOT NULL,
  fee DECIMAL(10,2) DEFAULT 0,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  receiver_method TEXT NOT NULL, -- easypaisa, jazzcash, bank
  receiver_account TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create reseller_levels table
CREATE TABLE public.reseller_levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  commission_percentage DECIMAL(5,2) DEFAULT 2.00,
  min_monthly_sales DECIMAL(15,2) DEFAULT 0,
  discount_percentage DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create reseller_profiles table
CREATE TABLE public.reseller_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  level_id UUID REFERENCES public.reseller_levels(id),
  parent_reseller_id UUID REFERENCES public.reseller_profiles(id),
  business_name TEXT,
  total_sales DECIMAL(15,2) DEFAULT 0,
  total_commission DECIMAL(15,2) DEFAULT 0,
  white_label_enabled BOOLEAN DEFAULT false,
  white_label_domain TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create exchange_rates table
CREATE TABLE public.exchange_rates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_currency TEXT NOT NULL,
  to_currency TEXT NOT NULL,
  rate DECIMAL(10,4) NOT NULL,
  admin_margin DECIMAL(5,2) DEFAULT 1.00,
  is_active BOOLEAN DEFAULT true,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(from_currency, to_currency)
);

-- Create promo_codes table
CREATE TABLE public.promo_codes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT NOT NULL, -- percentage, fixed
  discount_value DECIMAL(10,2) NOT NULL,
  max_uses INTEGER,
  used_count INTEGER DEFAULT 0,
  min_amount DECIMAL(10,2) DEFAULT 0,
  valid_from TIMESTAMPTZ DEFAULT now(),
  valid_until TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create cashback_rules table
CREATE TABLE public.cashback_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  cashback_type TEXT NOT NULL, -- percentage, fixed
  cashback_value DECIMAL(10,2) NOT NULL,
  min_transaction DECIMAL(10,2) DEFAULT 0,
  max_cashback DECIMAL(10,2),
  applicable_to TEXT, -- recharge, transfer, all
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create admin_settings table
CREATE TABLE public.admin_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Create fraud_alerts table
CREATE TABLE public.fraud_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  transaction_id UUID REFERENCES public.transactions(id),
  alert_type TEXT NOT NULL,
  severity TEXT DEFAULT 'medium',
  description TEXT,
  is_resolved BOOLEAN DEFAULT false,
  resolved_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.networks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recharges ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.money_transfers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reseller_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reseller_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exchange_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cashback_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fraud_alerts ENABLE ROW LEVEL SECURITY;

-- Create has_role function for RLS
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$$;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can view all profiles" ON public.profiles FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update all profiles" ON public.profiles FOR UPDATE USING (public.has_role(auth.uid(), 'admin'));

-- User roles policies
CREATE POLICY "Users can view own roles" ON public.user_roles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all roles" ON public.user_roles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Wallets policies
CREATE POLICY "Users can view own wallet" ON public.wallets FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all wallets" ON public.wallets FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage all wallets" ON public.wallets FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Networks policies (public read)
CREATE POLICY "Anyone can view active networks" ON public.networks FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage networks" ON public.networks FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Packages policies (public read)
CREATE POLICY "Anyone can view active packages" ON public.packages FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage packages" ON public.packages FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Transactions policies
CREATE POLICY "Users can view own transactions" ON public.transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create transactions" ON public.transactions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all transactions" ON public.transactions FOR SELECT USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage transactions" ON public.transactions FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Recharges policies
CREATE POLICY "Users can view own recharges" ON public.recharges FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create recharges" ON public.recharges FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all recharges" ON public.recharges FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Money transfers policies
CREATE POLICY "Users can view own transfers" ON public.money_transfers FOR SELECT USING (auth.uid() = sender_id);
CREATE POLICY "Users can create transfers" ON public.money_transfers FOR INSERT WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Admins can view all transfers" ON public.money_transfers FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

-- Reseller levels (public read)
CREATE POLICY "Anyone can view reseller levels" ON public.reseller_levels FOR SELECT USING (true);
CREATE POLICY "Admins can manage reseller levels" ON public.reseller_levels FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Reseller profiles policies
CREATE POLICY "Resellers can view own profile" ON public.reseller_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage reseller profiles" ON public.reseller_profiles FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Exchange rates (public read)
CREATE POLICY "Anyone can view active rates" ON public.exchange_rates FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage exchange rates" ON public.exchange_rates FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Promo codes policies
CREATE POLICY "Anyone can view active promo codes" ON public.promo_codes FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage promo codes" ON public.promo_codes FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Cashback rules (public read)
CREATE POLICY "Anyone can view active cashback rules" ON public.cashback_rules FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage cashback rules" ON public.cashback_rules FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Admin settings policies
CREATE POLICY "Admins can manage settings" ON public.admin_settings FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Fraud alerts policies
CREATE POLICY "Admins can manage fraud alerts" ON public.fraud_alerts FOR ALL USING (public.has_role(auth.uid(), 'admin'));

-- Create trigger for new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data ->> 'full_name');
  
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'user');
  
  INSERT INTO public.wallets (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Update timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_wallets_updated_at BEFORE UPDATE ON public.wallets FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
CREATE TRIGGER update_transactions_updated_at BEFORE UPDATE ON public.transactions FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();