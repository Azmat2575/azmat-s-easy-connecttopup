-- Payment Transactions Table for tracking wallet top-ups
CREATE TABLE IF NOT EXISTS public.payment_transactions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'PKR',
  payment_method VARCHAR(50) NOT NULL,
  payment_status VARCHAR(20) DEFAULT 'pending',
  gateway_reference VARCHAR(255),
  gateway_response JSONB,
  fee DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Reseller Commission Transactions
CREATE TABLE IF NOT EXISTS public.reseller_commissions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  reseller_id UUID REFERENCES public.reseller_profiles(id),
  transaction_id UUID REFERENCES public.transactions(id),
  commission_amount DECIMAL(10,2) NOT NULL,
  commission_percentage DECIMAL(5,2) NOT NULL,
  transaction_type VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- API Provider Settings
CREATE TABLE IF NOT EXISTS public.api_providers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(50) UNIQUE NOT NULL,
  api_base_url TEXT,
  is_active BOOLEAN DEFAULT false,
  priority INTEGER DEFAULT 1,
  settings JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Insert default providers
INSERT INTO public.api_providers (name, code, api_base_url, is_active, priority) VALUES
  ('Reloadly', 'reloadly', 'https://topups.reloadly.com', false, 1),
  ('Ding', 'ding', 'https://api.dingconnect.com', false, 2),
  ('MobileLoad', 'mobileload', 'https://api.mobileload.com', false, 3)
ON CONFLICT (code) DO NOTHING;

-- Enable RLS
ALTER TABLE public.payment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reseller_commissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.api_providers ENABLE ROW LEVEL SECURITY;

-- Payment transactions policies
CREATE POLICY "Users can view their own payment transactions" 
ON public.payment_transactions FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own payment transactions" 
ON public.payment_transactions FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can view all payment transactions" 
ON public.payment_transactions FOR SELECT 
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can manage all payment transactions" 
ON public.payment_transactions FOR ALL 
USING (has_role(auth.uid(), 'admin'));

-- Reseller commissions policies
CREATE POLICY "Resellers can view their own commissions" 
ON public.reseller_commissions FOR SELECT 
USING (EXISTS (
  SELECT 1 FROM public.reseller_profiles 
  WHERE id = reseller_id AND user_id = auth.uid()
));

CREATE POLICY "Admins can manage all commissions" 
ON public.reseller_commissions FOR ALL 
USING (has_role(auth.uid(), 'admin'));

-- API providers policies
CREATE POLICY "Admins can manage api providers" 
ON public.api_providers FOR ALL 
USING (has_role(auth.uid(), 'admin'));

CREATE POLICY "Everyone can view active api providers" 
ON public.api_providers FOR SELECT 
USING (is_active = true);

-- Trigger for updated_at
CREATE TRIGGER update_payment_transactions_updated_at
  BEFORE UPDATE ON public.payment_transactions
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_api_providers_updated_at
  BEFORE UPDATE ON public.api_providers
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at();