-- Create countries table for international recharge
CREATE TABLE public.countries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  dial_code TEXT NOT NULL,
  flag_emoji TEXT,
  region TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.countries ENABLE ROW LEVEL SECURITY;

-- Anyone can view active countries
CREATE POLICY "Anyone can view active countries" 
ON public.countries 
FOR SELECT 
USING (is_active = true);

-- Admins can manage countries
CREATE POLICY "Admins can manage countries" 
ON public.countries 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create gift_card_categories table
CREATE TABLE public.gift_card_categories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT NOT NULL UNIQUE,
  icon TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.gift_card_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active gift card categories" 
ON public.gift_card_categories 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admins can manage gift card categories" 
ON public.gift_card_categories 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create gift_cards table
CREATE TABLE public.gift_cards (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  category_id UUID REFERENCES public.gift_card_categories(id),
  description TEXT,
  image_url TEXT,
  min_amount NUMERIC DEFAULT 10,
  max_amount NUMERIC DEFAULT 500,
  fixed_amounts JSONB,
  discount_percentage NUMERIC DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.gift_cards ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active gift cards" 
ON public.gift_cards 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Admins can manage gift cards" 
ON public.gift_cards 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Create topup_requests table for request recharge feature
CREATE TABLE public.topup_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  requester_phone TEXT NOT NULL,
  requester_name TEXT,
  recipient_phone TEXT,
  recipient_email TEXT,
  amount NUMERIC NOT NULL,
  network_id UUID REFERENCES public.networks(id),
  message TEXT,
  status TEXT DEFAULT 'pending',
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (now() + interval '7 days'),
  fulfilled_at TIMESTAMP WITH TIME ZONE,
  fulfilled_by UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.topup_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create topup requests" 
ON public.topup_requests 
FOR INSERT 
WITH CHECK (true);

CREATE POLICY "Anyone can view topup requests by phone" 
ON public.topup_requests 
FOR SELECT 
USING (true);

CREATE POLICY "Authenticated users can fulfill requests" 
ON public.topup_requests 
FOR UPDATE 
USING (auth.uid() IS NOT NULL);

-- Add country_id to networks table
ALTER TABLE public.networks ADD COLUMN IF NOT EXISTS country_id UUID REFERENCES public.countries(id);

-- Seed popular countries
INSERT INTO public.countries (name, code, dial_code, flag_emoji, region) VALUES
('Pakistan', 'PK', '+92', '🇵🇰', 'Asia'),
('India', 'IN', '+91', '🇮🇳', 'Asia'),
('Bangladesh', 'BD', '+880', '🇧🇩', 'Asia'),
('Afghanistan', 'AF', '+93', '🇦🇫', 'Asia'),
('Saudi Arabia', 'SA', '+966', '🇸🇦', 'Middle East'),
('United Arab Emirates', 'AE', '+971', '🇦🇪', 'Middle East'),
('Qatar', 'QA', '+974', '🇶🇦', 'Middle East'),
('Kuwait', 'KW', '+965', '🇰🇼', 'Middle East'),
('Oman', 'OM', '+968', '🇴🇲', 'Middle East'),
('Bahrain', 'BH', '+973', '🇧🇭', 'Middle East'),
('Philippines', 'PH', '+63', '🇵🇭', 'Asia'),
('Indonesia', 'ID', '+62', '🇮🇩', 'Asia'),
('Malaysia', 'MY', '+60', '🇲🇾', 'Asia'),
('Nepal', 'NP', '+977', '🇳🇵', 'Asia'),
('Sri Lanka', 'LK', '+94', '🇱🇰', 'Asia'),
('Nigeria', 'NG', '+234', '🇳🇬', 'Africa'),
('Kenya', 'KE', '+254', '🇰🇪', 'Africa'),
('Ghana', 'GH', '+233', '🇬🇭', 'Africa'),
('Egypt', 'EG', '+20', '🇪🇬', 'Africa'),
('South Africa', 'ZA', '+27', '🇿🇦', 'Africa'),
('United States', 'US', '+1', '🇺🇸', 'North America'),
('United Kingdom', 'GB', '+44', '🇬🇧', 'Europe'),
('Canada', 'CA', '+1', '🇨🇦', 'North America'),
('Germany', 'DE', '+49', '🇩🇪', 'Europe'),
('France', 'FR', '+33', '🇫🇷', 'Europe'),
('Mexico', 'MX', '+52', '🇲🇽', 'North America'),
('Brazil', 'BR', '+55', '🇧🇷', 'South America'),
('Turkey', 'TR', '+90', '🇹🇷', 'Europe');

-- Seed gift card categories
INSERT INTO public.gift_card_categories (name, code, icon) VALUES
('Shopping', 'shopping', 'ShoppingBag'),
('Gaming', 'gaming', 'Gamepad2'),
('Food & Dining', 'food', 'Utensils'),
('Entertainment', 'entertainment', 'Film'),
('Travel', 'travel', 'Plane'),
('Lifestyle', 'lifestyle', 'Heart');

-- Seed popular gift cards
INSERT INTO public.gift_cards (name, category_id, description, min_amount, max_amount, fixed_amounts, discount_percentage) VALUES
('Amazon Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'shopping'), 'Shop millions of products on Amazon', 10, 500, '[10, 25, 50, 100, 200, 500]', 2),
('Google Play Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'Apps, games, movies & more', 10, 100, '[10, 25, 50, 100]', 0),
('iTunes / Apple Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'entertainment'), 'Music, apps, games & more', 10, 200, '[10, 25, 50, 100, 200]', 0),
('PUBG Mobile UC', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'Get Unknown Cash for PUBG Mobile', 5, 100, '[5, 10, 25, 50, 100]', 5),
('Free Fire Diamonds', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'Get Diamonds for Free Fire', 5, 50, '[5, 10, 25, 50]', 3),
('Netflix Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'entertainment'), 'Stream movies & TV shows', 15, 100, '[15, 30, 50, 100]', 0),
('Spotify Premium', (SELECT id FROM gift_card_categories WHERE code = 'entertainment'), 'Premium music streaming', 10, 60, '[10, 30, 60]', 0),
('Steam Wallet', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'PC games and more', 10, 100, '[10, 25, 50, 100]', 2),
('PlayStation Store', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'Games and add-ons for PlayStation', 10, 100, '[10, 25, 50, 100]', 0),
('Xbox Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'gaming'), 'Games and add-ons for Xbox', 10, 100, '[10, 25, 50, 100]', 0),
('Uber Eats', (SELECT id FROM gift_card_categories WHERE code = 'food'), 'Order food delivery', 10, 100, '[10, 25, 50, 100]', 0),
('Daraz Gift Card', (SELECT id FROM gift_card_categories WHERE code = 'shopping'), 'Shop on Daraz Pakistan', 500, 10000, '[500, 1000, 2000, 5000, 10000]', 5);

-- Update Pakistan networks with country_id
UPDATE public.networks SET country_id = (SELECT id FROM countries WHERE code = 'PK') WHERE code IN ('jazz', 'telenor', 'zong', 'ufone');