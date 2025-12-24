-- Add columns for tracking package source and sync status
ALTER TABLE packages ADD COLUMN IF NOT EXISTS source_url TEXT;
ALTER TABLE packages ADD COLUMN IF NOT EXISTS last_synced_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE packages ADD COLUMN IF NOT EXISTS official_price NUMERIC;
ALTER TABLE packages ADD COLUMN IF NOT EXISTS profit_margin NUMERIC DEFAULT 5;
ALTER TABLE packages ADD COLUMN IF NOT EXISTS is_official BOOLEAN DEFAULT false;
ALTER TABLE packages ADD COLUMN IF NOT EXISTS package_code TEXT;

-- Create package_sync_logs table to track sync history
CREATE TABLE IF NOT EXISTS public.package_sync_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  network_code TEXT NOT NULL,
  packages_added INTEGER DEFAULT 0,
  packages_updated INTEGER DEFAULT 0,
  packages_removed INTEGER DEFAULT 0,
  status TEXT DEFAULT 'pending',
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS on package_sync_logs
ALTER TABLE public.package_sync_logs ENABLE ROW LEVEL SECURITY;

-- Admins can manage sync logs
CREATE POLICY "Admins can manage sync logs" 
ON public.package_sync_logs 
FOR ALL 
USING (has_role(auth.uid(), 'admin'::app_role));

-- Anyone can view sync logs
CREATE POLICY "Anyone can view sync logs" 
ON public.package_sync_logs 
FOR SELECT 
USING (true);

-- Insert 30 Jazz packages
INSERT INTO packages (network_id, name, type, category, base_price, official_price, profit_margin, data_mb, minutes, sms_count, validity_days, is_active, is_official, package_code, description) VALUES
-- Jazz Daily Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Daily Hybrid', 'hybrid', 'daily', 50, 50, 5, 500, 100, 100, 1, true, true, 'JDH01', 'Daily hybrid bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Daily Net', 'data', 'daily', 35, 35, 5, 1000, 0, 0, 1, true, true, 'JDN01', 'Daily data bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Daily Unlimited', 'calls', 'daily', 25, 25, 5, 0, 300, 300, 1, true, true, 'JDU01', 'Unlimited daily calls'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Super Duper Daily', 'hybrid', 'daily', 65, 65, 5, 1000, 150, 150, 1, true, true, 'JSDD01', 'Super Duper daily'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Day Bundle', 'data', 'daily', 20, 20, 5, 200, 0, 0, 1, true, true, 'JDB01', 'Basic day bundle'),
-- Jazz Weekly Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Weekly Hybrid', 'hybrid', 'weekly', 200, 200, 5, 3000, 500, 500, 7, true, true, 'JWH01', 'Weekly hybrid bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Weekly Net', 'data', 'weekly', 150, 150, 5, 5000, 0, 0, 7, true, true, 'JWN01', 'Weekly data bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Super Duper Weekly', 'hybrid', 'weekly', 299, 299, 5, 7000, 700, 700, 7, true, true, 'JSDW01', 'Super Duper weekly'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Weekly Premium', 'hybrid', 'weekly', 350, 350, 5, 10000, 1000, 1000, 7, true, true, 'JWP01', 'Premium weekly'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Weekly Unlimited', 'calls', 'weekly', 180, 180, 5, 0, 2000, 2000, 7, true, true, 'JWU01', 'Unlimited weekly calls'),
-- Jazz Monthly Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Monthly Hybrid', 'hybrid', 'monthly', 599, 599, 5, 15000, 2000, 2000, 30, true, true, 'JMH01', 'Monthly hybrid bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Monthly Net', 'data', 'monthly', 499, 499, 5, 20000, 0, 0, 30, true, true, 'JMN01', 'Monthly data bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Super Duper Monthly', 'hybrid', 'monthly', 999, 999, 5, 30000, 3000, 3000, 30, true, true, 'JSDM01', 'Super Duper monthly'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Monthly Max', 'hybrid', 'monthly', 1299, 1299, 5, 50000, 5000, 5000, 30, true, true, 'JMM01', 'Monthly Max bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Monthly Unlimited', 'calls', 'monthly', 450, 450, 5, 0, 10000, 5000, 30, true, true, 'JMU01', 'Unlimited monthly calls'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Social Monthly', 'data', 'monthly', 199, 199, 5, 8000, 0, 0, 30, true, true, 'JSM01', 'Social media monthly'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz YouTube Monthly', 'data', 'monthly', 249, 249, 5, 12000, 0, 0, 30, true, true, 'JYM01', 'YouTube monthly bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Mega Monthly', 'hybrid', 'monthly', 1599, 1599, 5, 75000, 7500, 7500, 30, true, true, 'JMGM01', 'Mega monthly bundle'),
-- Jazz 15-Day Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 15 Day Hybrid', 'hybrid', 'bi-weekly', 350, 350, 5, 8000, 1000, 1000, 15, true, true, 'J15H01', '15-day hybrid'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 15 Day Net', 'data', 'bi-weekly', 280, 280, 5, 10000, 0, 0, 15, true, true, 'J15N01', '15-day data'),
-- Jazz 60-Day Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 60 Day Super', 'hybrid', 'bi-monthly', 1799, 1799, 5, 60000, 6000, 6000, 60, true, true, 'J60S01', '60-day super'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 60 Day Net', 'data', 'bi-monthly', 1499, 1499, 5, 80000, 0, 0, 60, true, true, 'J60N01', '60-day data'),
-- Jazz 90-Day Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 90 Day Mega', 'hybrid', 'quarterly', 2499, 2499, 5, 100000, 9000, 9000, 90, true, true, 'J90M01', '90-day mega'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz 90 Day Net', 'data', 'quarterly', 1999, 1999, 5, 120000, 0, 0, 90, true, true, 'J90N01', '90-day data'),
-- Jazz Special Packages
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Student Bundle', 'hybrid', 'monthly', 399, 399, 5, 12000, 1500, 1500, 30, true, true, 'JSTB01', 'Student bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Night Bundle', 'data', 'weekly', 99, 99, 5, 8000, 0, 0, 7, true, true, 'JNB01', 'Night data bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Gaming Bundle', 'data', 'weekly', 199, 199, 5, 15000, 0, 0, 7, true, true, 'JGB01', 'Gaming bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz WhatsApp Bundle', 'data', 'monthly', 129, 129, 5, 6000, 0, 0, 30, true, true, 'JWB01', 'WhatsApp bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz SMS Bundle', 'sms', 'weekly', 50, 50, 5, 0, 0, 1500, 7, true, true, 'JSMS01', 'SMS bundle'),
('9e47fa65-6b5f-4e45-bbd6-de414a76f33c', 'Jazz Supreme', 'hybrid', 'monthly', 1999, 1999, 5, 100000, 10000, 10000, 30, true, true, 'JSUP01', 'Supreme bundle'),

-- Insert 30 Zong packages
-- Zong Daily Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Daily Basic', 'hybrid', 'daily', 40, 40, 5, 400, 80, 80, 1, true, true, 'ZDB01', 'Daily basic bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Daily Data', 'data', 'daily', 30, 30, 5, 800, 0, 0, 1, true, true, 'ZDD01', 'Daily data bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Daily Plus', 'hybrid', 'daily', 60, 60, 5, 1000, 120, 120, 1, true, true, 'ZDP01', 'Daily plus bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Supreme Daily', 'hybrid', 'daily', 85, 85, 5, 1500, 200, 200, 1, true, true, 'ZSD01', 'Supreme daily'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Night Owl', 'data', 'daily', 25, 25, 5, 2000, 0, 0, 1, true, true, 'ZNO01', 'Night data'),
-- Zong Weekly Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Weekly Basic', 'hybrid', 'weekly', 180, 180, 5, 2500, 400, 400, 7, true, true, 'ZWB01', 'Weekly basic bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Weekly Data', 'data', 'weekly', 140, 140, 5, 4500, 0, 0, 7, true, true, 'ZWD01', 'Weekly data bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Super Weekly', 'hybrid', 'weekly', 275, 275, 5, 6000, 600, 600, 7, true, true, 'ZSW01', 'Super weekly'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Weekly Max', 'hybrid', 'weekly', 399, 399, 5, 12000, 1200, 1200, 7, true, true, 'ZWM01', 'Weekly max'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 4G Weekly', 'data', 'weekly', 199, 199, 5, 8000, 0, 0, 7, true, true, 'Z4GW01', '4G weekly'),
-- Zong Monthly Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Monthly Basic', 'hybrid', 'monthly', 549, 549, 5, 12000, 1800, 1800, 30, true, true, 'ZMB01', 'Monthly basic bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Monthly Data', 'data', 'monthly', 449, 449, 5, 18000, 0, 0, 30, true, true, 'ZMD01', 'Monthly data bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Super Monthly', 'hybrid', 'monthly', 899, 899, 5, 25000, 2500, 2500, 30, true, true, 'ZSM01', 'Super monthly'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Monthly Max', 'hybrid', 'monthly', 1199, 1199, 5, 45000, 4500, 4500, 30, true, true, 'ZMM01', 'Monthly max'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Unlimited Monthly', 'calls', 'monthly', 399, 399, 5, 0, 8000, 4000, 30, true, true, 'ZUM01', 'Unlimited monthly'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Social Monthly', 'data', 'monthly', 179, 179, 5, 7000, 0, 0, 30, true, true, 'ZSOM01', 'Social monthly'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong YouTube Monthly', 'data', 'monthly', 229, 229, 5, 10000, 0, 0, 30, true, true, 'ZYM01', 'YouTube monthly'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Mega Monthly', 'hybrid', 'monthly', 1499, 1499, 5, 70000, 7000, 7000, 30, true, true, 'ZMGM01', 'Mega monthly'),
-- Zong 15-Day Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 15 Day Hybrid', 'hybrid', 'bi-weekly', 320, 320, 5, 7000, 900, 900, 15, true, true, 'Z15H01', '15-day hybrid'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 15 Day Data', 'data', 'bi-weekly', 259, 259, 5, 9000, 0, 0, 15, true, true, 'Z15D01', '15-day data'),
-- Zong 60-Day Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 60 Day Super', 'hybrid', 'bi-monthly', 1699, 1699, 5, 55000, 5500, 5500, 60, true, true, 'Z60S01', '60-day super'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 60 Day Data', 'data', 'bi-monthly', 1399, 1399, 5, 75000, 0, 0, 60, true, true, 'Z60D01', '60-day data'),
-- Zong 90-Day Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 90 Day Mega', 'hybrid', 'quarterly', 2399, 2399, 5, 95000, 8500, 8500, 90, true, true, 'Z90M01', '90-day mega'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong 90 Day Data', 'data', 'quarterly', 1899, 1899, 5, 115000, 0, 0, 90, true, true, 'Z90D01', '90-day data'),
-- Zong Special Packages
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Student Bundle', 'hybrid', 'monthly', 379, 379, 5, 11000, 1400, 1400, 30, true, true, 'ZSTB01', 'Student bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Night Bundle', 'data', 'weekly', 89, 89, 5, 7500, 0, 0, 7, true, true, 'ZNB01', 'Night bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Gaming Bundle', 'data', 'weekly', 189, 189, 5, 14000, 0, 0, 7, true, true, 'ZGB01', 'Gaming bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong WhatsApp Bundle', 'data', 'monthly', 119, 119, 5, 5500, 0, 0, 30, true, true, 'ZWB02', 'WhatsApp bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong SMS Bundle', 'sms', 'weekly', 45, 45, 5, 0, 0, 1400, 7, true, true, 'ZSMS01', 'SMS bundle'),
('bce3dec5-bcbe-4a90-a815-362f67388556', 'Zong Supreme', 'hybrid', 'monthly', 1899, 1899, 5, 95000, 9500, 9500, 30, true, true, 'ZSUP01', 'Supreme bundle'),

-- Insert 30 Telenor packages
-- Telenor Daily Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Daily Basic', 'hybrid', 'daily', 45, 45, 5, 450, 90, 90, 1, true, true, 'TDB01', 'Daily basic'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Daily Data', 'data', 'daily', 32, 32, 5, 900, 0, 0, 1, true, true, 'TDD01', 'Daily data'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Daily Plus', 'hybrid', 'daily', 55, 55, 5, 800, 100, 100, 1, true, true, 'TDP01', 'Daily plus'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Djuice Daily', 'hybrid', 'daily', 70, 70, 5, 1200, 180, 180, 1, true, true, 'TDJD01', 'Djuice daily'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 4G Daily', 'data', 'daily', 38, 38, 5, 1500, 0, 0, 1, true, true, 'T4GD01', '4G daily'),
-- Telenor Weekly Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Weekly Basic', 'hybrid', 'weekly', 190, 190, 5, 2800, 450, 450, 7, true, true, 'TWB01', 'Weekly basic'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Weekly Data', 'data', 'weekly', 145, 145, 5, 4800, 0, 0, 7, true, true, 'TWD01', 'Weekly data'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Super Weekly', 'hybrid', 'weekly', 289, 289, 5, 6500, 650, 650, 7, true, true, 'TSW01', 'Super weekly'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Weekly Max', 'hybrid', 'weekly', 379, 379, 5, 11000, 1100, 1100, 7, true, true, 'TWM01', 'Weekly max'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 4G Weekly', 'data', 'weekly', 189, 189, 5, 7500, 0, 0, 7, true, true, 'T4GW01', '4G weekly'),
-- Telenor Monthly Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Monthly Basic', 'hybrid', 'monthly', 569, 569, 5, 14000, 1900, 1900, 30, true, true, 'TMB01', 'Monthly basic'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Monthly Data', 'data', 'monthly', 469, 469, 5, 19000, 0, 0, 30, true, true, 'TMD01', 'Monthly data'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Super Monthly', 'hybrid', 'monthly', 949, 949, 5, 28000, 2800, 2800, 30, true, true, 'TSM01', 'Super monthly'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Monthly Max', 'hybrid', 'monthly', 1249, 1249, 5, 48000, 4800, 4800, 30, true, true, 'TMM01', 'Monthly max'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Unlimited Monthly', 'calls', 'monthly', 419, 419, 5, 0, 9000, 4500, 30, true, true, 'TUM01', 'Unlimited monthly'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Social Monthly', 'data', 'monthly', 189, 189, 5, 7500, 0, 0, 30, true, true, 'TSOM01', 'Social monthly'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor YouTube Monthly', 'data', 'monthly', 239, 239, 5, 11000, 0, 0, 30, true, true, 'TYM01', 'YouTube monthly'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Mega Monthly', 'hybrid', 'monthly', 1549, 1549, 5, 72000, 7200, 7200, 30, true, true, 'TMGM01', 'Mega monthly'),
-- Telenor 15-Day Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 15 Day Hybrid', 'hybrid', 'bi-weekly', 335, 335, 5, 7500, 950, 950, 15, true, true, 'T15H01', '15-day hybrid'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 15 Day Data', 'data', 'bi-weekly', 269, 269, 5, 9500, 0, 0, 15, true, true, 'T15D01', '15-day data'),
-- Telenor 60-Day Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 60 Day Super', 'hybrid', 'bi-monthly', 1749, 1749, 5, 58000, 5800, 5800, 60, true, true, 'T60S01', '60-day super'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 60 Day Data', 'data', 'bi-monthly', 1449, 1449, 5, 78000, 0, 0, 60, true, true, 'T60D01', '60-day data'),
-- Telenor 90-Day Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 90 Day Mega', 'hybrid', 'quarterly', 2449, 2449, 5, 98000, 8800, 8800, 90, true, true, 'T90M01', '90-day mega'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor 90 Day Data', 'data', 'quarterly', 1949, 1949, 5, 118000, 0, 0, 90, true, true, 'T90D01', '90-day data'),
-- Telenor Special Packages
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Student Bundle', 'hybrid', 'monthly', 389, 389, 5, 11500, 1450, 1450, 30, true, true, 'TSTB01', 'Student bundle'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Night Bundle', 'data', 'weekly', 94, 94, 5, 7800, 0, 0, 7, true, true, 'TNB01', 'Night bundle'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Gaming Bundle', 'data', 'weekly', 194, 194, 5, 14500, 0, 0, 7, true, true, 'TGB01', 'Gaming bundle'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor WhatsApp Bundle', 'data', 'monthly', 124, 124, 5, 5800, 0, 0, 30, true, true, 'TWB02', 'WhatsApp bundle'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor SMS Bundle', 'sms', 'weekly', 48, 48, 5, 0, 0, 1450, 7, true, true, 'TSMS01', 'SMS bundle'),
('a024b4f4-280f-4a91-8363-fa91fd26b545', 'Telenor Supreme', 'hybrid', 'monthly', 1949, 1949, 5, 98000, 9800, 9800, 30, true, true, 'TSUP01', 'Supreme bundle'),

-- Insert 30 Ufone packages
-- Ufone Daily Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Daily Basic', 'hybrid', 'daily', 42, 42, 5, 420, 85, 85, 1, true, true, 'UDB01', 'Daily basic'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Daily Data', 'data', 'daily', 28, 28, 5, 750, 0, 0, 1, true, true, 'UDD01', 'Daily data'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Daily Plus', 'hybrid', 'daily', 58, 58, 5, 950, 110, 110, 1, true, true, 'UDP01', 'Daily plus'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Super Daily', 'hybrid', 'daily', 78, 78, 5, 1400, 190, 190, 1, true, true, 'USD01', 'Super daily'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 4G Daily', 'data', 'daily', 35, 35, 5, 1800, 0, 0, 1, true, true, 'U4GD01', '4G daily'),
-- Ufone Weekly Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Weekly Basic', 'hybrid', 'weekly', 175, 175, 5, 2600, 420, 420, 7, true, true, 'UWB01', 'Weekly basic'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Weekly Data', 'data', 'weekly', 135, 135, 5, 4200, 0, 0, 7, true, true, 'UWD01', 'Weekly data'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Super Weekly', 'hybrid', 'weekly', 265, 265, 5, 5800, 580, 580, 7, true, true, 'USW01', 'Super weekly'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Weekly Max', 'hybrid', 'weekly', 369, 369, 5, 10500, 1050, 1050, 7, true, true, 'UWM01', 'Weekly max'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 4G Weekly', 'data', 'weekly', 179, 179, 5, 7200, 0, 0, 7, true, true, 'U4GW01', '4G weekly'),
-- Ufone Monthly Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Monthly Basic', 'hybrid', 'monthly', 529, 529, 5, 13000, 1750, 1750, 30, true, true, 'UMB01', 'Monthly basic'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Monthly Data', 'data', 'monthly', 429, 429, 5, 17000, 0, 0, 30, true, true, 'UMD01', 'Monthly data'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Super Monthly', 'hybrid', 'monthly', 879, 879, 5, 24000, 2400, 2400, 30, true, true, 'USM01', 'Super monthly'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Monthly Max', 'hybrid', 'monthly', 1149, 1149, 5, 42000, 4200, 4200, 30, true, true, 'UMM01', 'Monthly max'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Unlimited Monthly', 'calls', 'monthly', 379, 379, 5, 0, 7500, 3800, 30, true, true, 'UUM01', 'Unlimited monthly'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Social Monthly', 'data', 'monthly', 169, 169, 5, 6800, 0, 0, 30, true, true, 'USOM01', 'Social monthly'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone YouTube Monthly', 'data', 'monthly', 219, 219, 5, 9500, 0, 0, 30, true, true, 'UYM01', 'YouTube monthly'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Mega Monthly', 'hybrid', 'monthly', 1449, 1449, 5, 68000, 6800, 6800, 30, true, true, 'UMGM01', 'Mega monthly'),
-- Ufone 15-Day Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 15 Day Hybrid', 'hybrid', 'bi-weekly', 310, 310, 5, 7200, 880, 880, 15, true, true, 'U15H01', '15-day hybrid'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 15 Day Data', 'data', 'bi-weekly', 249, 249, 5, 8800, 0, 0, 15, true, true, 'U15D01', '15-day data'),
-- Ufone 60-Day Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 60 Day Super', 'hybrid', 'bi-monthly', 1649, 1649, 5, 52000, 5200, 5200, 60, true, true, 'U60S01', '60-day super'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 60 Day Data', 'data', 'bi-monthly', 1349, 1349, 5, 72000, 0, 0, 60, true, true, 'U60D01', '60-day data'),
-- Ufone 90-Day Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 90 Day Mega', 'hybrid', 'quarterly', 2349, 2349, 5, 92000, 8200, 8200, 90, true, true, 'U90M01', '90-day mega'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone 90 Day Data', 'data', 'quarterly', 1849, 1849, 5, 112000, 0, 0, 90, true, true, 'U90D01', '90-day data'),
-- Ufone Special Packages
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Student Bundle', 'hybrid', 'monthly', 369, 369, 5, 10500, 1350, 1350, 30, true, true, 'USTB01', 'Student bundle'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Night Bundle', 'data', 'weekly', 85, 85, 5, 7200, 0, 0, 7, true, true, 'UNB01', 'Night bundle'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Gaming Bundle', 'data', 'weekly', 185, 185, 5, 13500, 0, 0, 7, true, true, 'UGB01', 'Gaming bundle'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone WhatsApp Bundle', 'data', 'monthly', 115, 115, 5, 5200, 0, 0, 30, true, true, 'UWB02', 'WhatsApp bundle'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone SMS Bundle', 'sms', 'weekly', 42, 42, 5, 0, 0, 1350, 7, true, true, 'USMS01', 'SMS bundle'),
('65422c41-df13-4d51-ba46-2e72875b74c8', 'Ufone Supreme', 'hybrid', 'monthly', 1849, 1849, 5, 92000, 9200, 9200, 30, true, true, 'USUP01', 'Supreme bundle');