-- Bill Payments System Tables
CREATE TABLE public.bill_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text NOT NULL UNIQUE,
  icon text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.bill_providers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES public.bill_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  code text NOT NULL,
  logo_url text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.bill_payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  provider_id uuid REFERENCES public.bill_providers(id),
  consumer_number text NOT NULL,
  consumer_name text,
  amount numeric NOT NULL,
  fee numeric DEFAULT 0,
  status text DEFAULT 'pending',
  transaction_id uuid REFERENCES public.transactions(id),
  api_response jsonb,
  created_at timestamp with time zone DEFAULT now()
);

-- Loans & Savings System Tables
CREATE TABLE public.loan_types (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  min_amount numeric NOT NULL,
  max_amount numeric NOT NULL,
  interest_rate numeric NOT NULL,
  tenure_days integer NOT NULL,
  description text,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.user_loans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  loan_type_id uuid REFERENCES public.loan_types(id),
  amount numeric NOT NULL,
  interest_amount numeric DEFAULT 0,
  total_payable numeric NOT NULL,
  tenure_days integer NOT NULL,
  status text DEFAULT 'pending', -- pending, approved, rejected, disbursed, repaid, overdue
  applied_at timestamp with time zone DEFAULT now(),
  approved_at timestamp with time zone,
  approved_by uuid,
  disbursed_at timestamp with time zone,
  due_date timestamp with time zone,
  repaid_at timestamp with time zone,
  rejection_reason text
);

CREATE TABLE public.savings_pockets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name text NOT NULL,
  target_amount numeric DEFAULT 0,
  current_amount numeric DEFAULT 0,
  daily_profit_rate numeric DEFAULT 0.01, -- 0.01% daily
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.savings_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pocket_id uuid REFERENCES public.savings_pockets(id) ON DELETE CASCADE NOT NULL,
  type text NOT NULL, -- deposit, withdraw, profit
  amount numeric NOT NULL,
  balance_after numeric NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- KYC Verification Table
CREATE TABLE public.kyc_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  document_type text NOT NULL, -- cnic_front, cnic_back, selfie
  document_url text,
  status text DEFAULT 'pending', -- pending, approved, rejected
  verified_by uuid,
  verified_at timestamp with time zone,
  rejection_reason text,
  created_at timestamp with time zone DEFAULT now()
);

-- Daily Rewards / Earn System
CREATE TABLE public.daily_rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  reward_type text NOT NULL, -- daily_checkin, spin, referral
  amount numeric NOT NULL,
  claimed_at timestamp with time zone DEFAULT now()
);

CREATE TABLE public.referrals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  referred_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  bonus_amount numeric DEFAULT 0,
  status text DEFAULT 'pending', -- pending, completed
  created_at timestamp with time zone DEFAULT now(),
  completed_at timestamp with time zone,
  UNIQUE(referred_id)
);

-- Add referral_code to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referral_code text UNIQUE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS referred_by uuid REFERENCES auth.users(id);

-- Enable RLS
ALTER TABLE public.bill_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bill_providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bill_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.loan_types ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.savings_pockets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.savings_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.kyc_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

-- RLS Policies
-- Bill Categories & Providers (Public Read)
CREATE POLICY "Anyone can view bill categories" ON public.bill_categories FOR SELECT USING (is_active = true);
CREATE POLICY "Anyone can view bill providers" ON public.bill_providers FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage bill categories" ON public.bill_categories FOR ALL USING (has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage bill providers" ON public.bill_providers FOR ALL USING (has_role(auth.uid(), 'admin'));

-- Bill Payments
CREATE POLICY "Users can create bill payments" ON public.bill_payments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own bill payments" ON public.bill_payments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all bill payments" ON public.bill_payments FOR SELECT USING (has_role(auth.uid(), 'admin'));

-- Loan Types (Public Read)
CREATE POLICY "Anyone can view loan types" ON public.loan_types FOR SELECT USING (is_active = true);
CREATE POLICY "Admins can manage loan types" ON public.loan_types FOR ALL USING (has_role(auth.uid(), 'admin'));

-- User Loans
CREATE POLICY "Users can apply for loans" ON public.user_loans FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view own loans" ON public.user_loans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all loans" ON public.user_loans FOR ALL USING (has_role(auth.uid(), 'admin'));

-- Savings Pockets
CREATE POLICY "Users can manage own savings" ON public.savings_pockets FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all savings" ON public.savings_pockets FOR SELECT USING (has_role(auth.uid(), 'admin'));

-- Savings Transactions
CREATE POLICY "Users can view own savings transactions" ON public.savings_transactions FOR SELECT 
  USING (EXISTS (SELECT 1 FROM savings_pockets WHERE id = pocket_id AND user_id = auth.uid()));
CREATE POLICY "Users can create savings transactions" ON public.savings_transactions FOR INSERT 
  WITH CHECK (EXISTS (SELECT 1 FROM savings_pockets WHERE id = pocket_id AND user_id = auth.uid()));

-- KYC Documents
CREATE POLICY "Users can manage own kyc" ON public.kyc_documents FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Admins can manage all kyc" ON public.kyc_documents FOR ALL USING (has_role(auth.uid(), 'admin'));

-- Daily Rewards
CREATE POLICY "Users can view own rewards" ON public.daily_rewards FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can claim rewards" ON public.daily_rewards FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins can view all rewards" ON public.daily_rewards FOR SELECT USING (has_role(auth.uid(), 'admin'));

-- Referrals
CREATE POLICY "Users can view own referrals" ON public.referrals FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_id);
CREATE POLICY "Admins can manage referrals" ON public.referrals FOR ALL USING (has_role(auth.uid(), 'admin'));

-- Insert default bill categories
INSERT INTO public.bill_categories (name, code, icon) VALUES
  ('Electricity', 'electricity', 'Zap'),
  ('Gas', 'gas', 'Flame'),
  ('Water', 'water', 'Droplet'),
  ('Internet', 'internet', 'Wifi'),
  ('Mobile Postpaid', 'mobile', 'Smartphone');

-- Insert default loan types
INSERT INTO public.loan_types (name, min_amount, max_amount, interest_rate, tenure_days, description) VALUES
  ('Mini Loan', 500, 5000, 5, 30, 'Quick cash for emergencies'),
  ('Standard Loan', 5000, 25000, 8, 60, 'For medium expenses'),
  ('Premium Loan', 25000, 100000, 10, 90, 'For larger needs');

-- Trigger for savings updated_at
CREATE TRIGGER update_savings_pockets_updated_at
  BEFORE UPDATE ON public.savings_pockets
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();

-- Function to generate referral code
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.referral_code := upper(substring(md5(random()::text) from 1 for 8));
  RETURN NEW;
END;
$$;

-- Trigger to auto-generate referral code for new profiles
CREATE TRIGGER generate_profile_referral_code
  BEFORE INSERT ON public.profiles
  FOR EACH ROW
  WHEN (NEW.referral_code IS NULL)
  EXECUTE FUNCTION public.generate_referral_code();