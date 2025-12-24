
-- First, ensure networks exist
INSERT INTO public.networks (code, name, is_active) VALUES
('jazz', 'Jazz', true),
('telenor', 'Telenor', true),
('zong', 'Zong', true),
('ufone', 'Ufone', true)
ON CONFLICT (code) DO NOTHING;

-- Clear existing official packages to avoid duplicates
DELETE FROM public.packages WHERE is_official = true;

-- Insert Jazz Daily Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Jazz Day Bundle', 25, 20, 300, 300, 1, 'daily', 'hybrid', '*114*14#'),
  ('Jazz Super GupShup', 50, 1000, 1440, 50, 1, 'daily', 'hybrid', '*699#'),
  ('Jazz Super Plus Bundle', 52, 500, 505, 500, 1, 'daily', 'hybrid', '*234#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'jazz';

-- Insert Jazz Weekly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Jazz Weekly WFH', 160, 12000, 5000, 0, 7, 'weekly', 'hybrid', '*475#'),
  ('Jazz Weekly Hybrid', 173, 1000, 1060, 1000, 7, 'weekly', 'hybrid', '*407#'),
  ('Jazz Weekly GupShup', 200, 100, 1060, 1000, 7, 'weekly', 'hybrid', '*660#'),
  ('Jazz Weekly GupShup Plus', 230, 100, 1060, 1000, 7, 'weekly', 'hybrid', '*661#'),
  ('Jazz Super Woman Bundle', 230, 12000, 5000, 0, 7, 'weekly', 'data', '*778#'),
  ('Jazz Weekly All Network', 242, 3000, 1090, 1000, 7, 'weekly', 'hybrid', '*700*7#'),
  ('Jazz Weekly Social Plus', 250, 8000, 525, 500, 7, 'weekly', 'data', '*455#'),
  ('Jazz Weekly Premium Plus', 380, 5000, 1100, 1000, 7, 'weekly', 'hybrid', '*601#'),
  ('Jazz Weekly Mega', 398, 10000, 5120, 5000, 7, 'weekly', 'hybrid', '*430#'),
  ('Jazz Weekly Super Duper', 399, 10000, 5120, 5000, 7, 'weekly', 'hybrid', '*505#'),
  ('Jazz Weekly Super Plus', 399, 10000, 5120, 5000, 7, 'weekly', 'hybrid', '*5050#'),
  ('Jazz Weekly AIO', 400, 5000, 1090, 1000, 7, 'weekly', 'hybrid', '*700*77#'),
  ('Jazz Weekly Mega Plus', 425, 30000, 6150, 6000, 7, 'weekly', 'hybrid', '*432#'),
  ('Jazz Weekly Social', 430, 10000, 1100, 1000, 7, 'weekly', 'data', '*617#'),
  ('Jazz Weekly Super Max', 480, 30000, 6150, 6000, 7, 'weekly', 'hybrid', '*5010#'),
  ('Jazz Weekly Super', 500, 10000, 1120, 1000, 7, 'weekly', 'hybrid', '*5070#'),
  ('Jazz Weekly Super Offer', 550, 15000, 1150, 1000, 7, 'weekly', 'hybrid', '*5012#'),
  ('Jazz Weekly Max', 600, 30000, 1150, 1000, 7, 'weekly', 'data', '*5013#'),
  ('Jazz Weekly Star', 600, 20000, 1150, 1000, 7, 'weekly', 'hybrid', '*5014#'),
  ('Jazz Weekly Freedom', 650, 50000, 1300, 1000, 7, 'weekly', 'data', '*5015#'),
  ('Jazz Weekly X', 650, 100000, 1500, 1000, 7, 'weekly', 'data', '*5016#'),
  ('Jazz Weekly X Plus', 700, 100000, 2600, 2000, 7, 'weekly', 'data', '*5017#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'jazz';

-- Insert Jazz Monthly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Jazz Monthly Social Plus', 340, 10000, 350, 1000, 30, 'monthly', 'hybrid', '*456#'),
  ('Jazz Mahana Bachat', 450, 6000, 350, 1000, 30, 'monthly', 'hybrid', '*1100#'),
  ('Jazz Monthly Gaming & Social', 500, 10000, 350, 1000, 30, 'monthly', 'hybrid', '*457#'),
  ('Jazz Monthly YouTube & Social', 600, 10000, 350, 300, 30, 'monthly', 'data', '*458#'),
  ('Jazz Monthly Video Basic', 700, 10000, 600, 500, 30, 'monthly', 'hybrid', '*459#'),
  ('Jazz Monthly Video & Social', 900, 15000, 600, 500, 30, 'monthly', 'hybrid', '*460#'),
  ('Jazz Super Duper Card', 1000, 2000, 2150, 2000, 30, 'monthly', 'hybrid', '*706#'),
  ('Jazz Monthly Video Plus', 1000, 20000, 600, 500, 30, 'monthly', 'hybrid', '*461#'),
  ('Jazz Monthly Super Duper Plus', 1200, 30000, 10500, 10000, 30, 'monthly', 'hybrid', '*707#'),
  ('Jazz Monthly Video Extreme', 1300, 35000, 3300, 3000, 30, 'monthly', 'hybrid', '*462#'),
  ('Jazz Monthly Supreme', 1400, 25000, 3500, 3000, 30, 'monthly', 'hybrid', '*708#'),
  ('Jazz Monthly Super Duper', 1500, 15000, 3300, 3000, 30, 'monthly', 'hybrid', '*709#'),
  ('Jazz Monthly Video Ultimate', 1800, 80000, 3500, 3000, 30, 'monthly', 'data', '*463#'),
  ('Jazz Monthly Premium Plus', 1800, 25000, 3500, 3000, 30, 'monthly', 'hybrid', '*710#'),
  ('Jazz We5 Video & Social', 1999, 60000, 3300, 3000, 30, 'monthly', 'hybrid', '*464#'),
  ('Jazz Monthly Max', 2200, 50000, 3500, 3000, 30, 'monthly', 'hybrid', '*711#'),
  ('Jazz Monthly X', 2300, 200000, 4000, 3000, 30, 'monthly', 'data', '*712#'),
  ('Jazz Monthly Freedom', 2500, 100000, 3750, 3000, 30, 'monthly', 'data', '*713#'),
  ('Jazz Monthly X Plus', 2600, 200000, 6500, 5000, 30, 'monthly', 'data', '*714#'),
  ('Jazz We5 Super Offer', 2999, 60000, 11000, 10000, 30, 'monthly', 'hybrid', '*465#'),
  ('Jazz Monthly World', 5000, 200000, 6500, 5000, 30, 'monthly', 'hybrid', '*715#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'jazz';

-- Insert Telenor Daily Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Telenor Good Time Offer', 6, 250, 9999, 0, 1, 'daily', 'hybrid', '*345*772#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'telenor';

-- Insert Telenor Weekly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Telenor Apna Shehar Urban', 99, 4000, 520, 0, 7, 'weekly', 'hybrid', '*345*99#'),
  ('Telenor Weekly Social Pack', 150, 5000, 110, 0, 7, 'weekly', 'data', '*345*150#'),
  ('Telenor Easy Card 170', 179, 1500, 1060, 750, 7, 'weekly', 'hybrid', '*345*170#'),
  ('Telenor CPO Offer', 180, 420, 1500, 0, 7, 'weekly', 'call', '*345*180#'),
  ('Telenor Easy Card Plus 180', 197, 2000, 1560, 750, 7, 'weekly', 'hybrid', '*345*1800#'),
  ('Telenor Sahulat Offer', 199, 450, 1070, 700, 7, 'weekly', 'hybrid', '*345*199#'),
  ('Telenor Weekly Easy Card Mega', 298, 8000, 2085, 1000, 7, 'weekly', 'hybrid', '*345*298#'),
  ('Telenor Weekly Easy Card Max', 300, 3000, 2625, 2500, 7, 'weekly', 'hybrid', '*345*300#'),
  ('Telenor Easy Card 300', 320, 20000, 5100, 5000, 7, 'weekly', 'hybrid', '*345*3000#'),
  ('Telenor Weekly Extreme Bundle', 350, 40000, 7700, 3500, 7, 'weekly', 'hybrid', '*345*370#'),
  ('Telenor Weekly Extreme Plus', 400, 80000, 15300, 7500, 7, 'weekly', 'hybrid', '*345*400#'),
  ('Telenor Easy Card Mega Plus', 400, 80000, 15300, 7500, 7, 'weekly', 'hybrid', '*345*4000#'),
  ('Telenor Weekly AIO', 418, 8000, 3180, 3000, 7, 'weekly', 'hybrid', '*345*418#'),
  ('Telenor Weekly Extreme', 460, 25000, 7850, 7500, 7, 'weekly', 'hybrid', '*345*460#'),
  ('Telenor Weekly AIO Plus', 499, 15000, 5250, 5000, 7, 'weekly', 'hybrid', '*345*499#'),
  ('Telenor Weekly Ultimate', 519, 50000, 50500, 10000, 7, 'weekly', 'hybrid', '*345*519#'),
  ('Telenor Weekly Prime', 550, 100000, 21000, 15000, 7, 'weekly', 'hybrid', '*345*550#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'telenor';

-- Insert Telenor Monthly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Telenor Social All In One', 349, 6000, 275, 0, 30, 'monthly', 'data', '*345*349#'),
  ('Telenor Social All in One Plus', 430, 10000, 450, 0, 30, 'monthly', 'data', '*345*430#'),
  ('Telenor Monthly YouTube & Social', 497, 10000, 450, 0, 30, 'monthly', 'data', '*345*497#'),
  ('Telenor Monthly Chappar Phaar', 499, 2000, 2000, 0, 30, 'monthly', 'call', '*345*4990#'),
  ('Telenor Easy Card 550', 600, 3000, 825, 250, 30, 'monthly', 'hybrid', '*345*5500#'),
  ('Telenor Easy Card 700', 896, 12000, 3200, 1750, 30, 'monthly', 'hybrid', '*345*700#'),
  ('Telenor Easy Card 750', 897, 16000, 3800, 1750, 30, 'monthly', 'hybrid', '*345*750#'),
  ('Telenor Easy Card 1100', 1049, 36000, 7600, 10000, 30, 'monthly', 'hybrid', '*345*1100#'),
  ('Telenor Monthly Easy Card', 1298, 10000, 5400, 2500, 30, 'monthly', 'hybrid', '*345*850#'),
  ('Telenor Monthly Easy Card Plus', 1299, 25000, 5500, 5000, 30, 'monthly', 'hybrid', '*345*8500#'),
  ('Telenor Monthly Super Plus', 1496, 36000, 600, 0, 30, 'monthly', 'data', '*345*1496#'),
  ('Telenor Monthly Extreme', 1497, 25000, 8100, 5000, 30, 'monthly', 'hybrid', '*345*1497#'),
  ('Telenor Monthly Extreme Plus', 1599, 60000, 10700, 7000, 30, 'monthly', 'hybrid', '*345*1599#'),
  ('Telenor Monthly Extreme Pro Max', 1800, 100000, 5800, 10000, 30, 'monthly', 'data', '*345*1800#'),
  ('Telenor Monthly Ultimate', 1999, 200000, 11200, 20000, 30, 'monthly', 'hybrid', '*345*1999#'),
  ('Telenor Monthly Prime', 2300, 300000, 251500, 200000, 30, 'monthly', 'hybrid', '*345*2300#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'telenor';

-- Insert Zong Daily Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Zong 2 Hour Non Stop', 14, 1000, 9999, 0, 1, 'daily', 'hybrid', '*0014#'),
  ('Zong Shandaar Daily', 17, 50, 9999, 800, 1, 'daily', 'hybrid', '*6464#'),
  ('Zong Daily Supreme', 120, 2000, 1010, 1000, 1, 'daily', 'hybrid', '*7088#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'zong';

-- Insert Zong Weekly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Zong Gilgit Baltistan Offer', 110, 4000, 1040, 1000, 7, 'weekly', 'hybrid', '*6699#'),
  ('Zong Shandaar Haftawaar', 120, 500, 540, 500, 7, 'weekly', 'hybrid', '*6600#'),
  ('Zong Weekly Super', 250, 4000, 5060, 0, 7, 'weekly', 'hybrid', '*6565#'),
  ('Zong Weekly Social', 270, 5000, 520, 500, 7, 'weekly', 'data', '*6464*1#'),
  ('Zong Weekly AIO', 300, 4000, 5060, 5000, 7, 'weekly', 'hybrid', '*7000#'),
  ('Zong Weekly Stay at Home', 300, 10000, 1000, 0, 7, 'weekly', 'data', '*7070#'),
  ('Zong Super Weekly Plus', 350, 8000, 5060, 5000, 7, 'weekly', 'hybrid', '*7001#'),
  ('Zong Apna Sher Max', 380, 12000, 3100, 3000, 7, 'weekly', 'hybrid', '*7002#'),
  ('Zong Apna Shehr Supreme', 400, 20000, 4150, 4000, 7, 'weekly', 'hybrid', '*7003#'),
  ('Zong Super Weekly Max', 420, 20000, 5100, 0, 7, 'weekly', 'data', '*7004#'),
  ('Zong Apna Shehr Extreme', 420, 25000, 4180, 4000, 7, 'weekly', 'hybrid', '*7005#'),
  ('Zong Apna Shehr Ultra', 440, 35000, 5200, 5000, 7, 'weekly', 'hybrid', '*7006#'),
  ('Zong Weekly HLO', 450, 15000, 5100, 5000, 7, 'weekly', 'hybrid', '*7007#'),
  ('Zong Weekly Premium', 500, 30000, 5180, 5000, 7, 'weekly', 'hybrid', '*7272#'),
  ('Zong Weekly Super Star', 520, 80000, 11000, 10000, 7, 'weekly', 'hybrid', '*7373#'),
  ('Zong Weekly Pro', 550, 40000, 5250, 5000, 7, 'weekly', 'hybrid', '*7374#'),
  ('Zong Weekly Pro Plus', 570, 60000, 6600, 6000, 7, 'weekly', 'hybrid', '*7375#'),
  ('Zong Weekly Digital Max', 600, 100000, 11000, 10000, 7, 'weekly', 'hybrid', '*7376#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'zong';

-- Insert Zong Monthly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Zong Shandaar Mahana', 305, 1000, 1100, 1000, 30, 'monthly', 'hybrid', '*6600*30#'),
  ('Zong Monthly WhatsApp Plus', 400, 7000, 250, 200, 30, 'monthly', 'data', '*464#'),
  ('Zong Monthly Social Plus', 550, 20000, 600, 500, 30, 'monthly', 'data', '*8080#'),
  ('Zong Monthly Social', 600, 12000, 300, 250, 30, 'monthly', 'data', '*8081#'),
  ('Zong Monthly Social Max', 750, 30000, 600, 500, 30, 'monthly', 'data', '*8082#'),
  ('Zong Monthly Supreme', 1200, 20000, 5500, 5000, 30, 'monthly', 'hybrid', '*8585#'),
  ('Zong Monthly Super', 1299, 30000, 5450, 5000, 30, 'monthly', 'hybrid', '*6868#'),
  ('Zong Monthly Super Card', 1300, 10000, 5300, 5000, 30, 'monthly', 'hybrid', '*6800#'),
  ('Zong Monthly Supreme Plus', 1600, 30000, 5600, 5000, 30, 'monthly', 'hybrid', '*8586#'),
  ('Zong Monthly Pro', 1800, 50000, 10600, 10000, 30, 'monthly', 'hybrid', '*7088*1#'),
  ('Zong Monthly Digital Max Basic', 2000, 100000, 11000, 10000, 30, 'monthly', 'hybrid', '*7089#'),
  ('Zong Family Bundle', 2000, 40000, 15600, 15000, 30, 'monthly', 'hybrid', '*7090#'),
  ('Zong Monthly Pro Max Basic', 2100, 200000, 22000, 20000, 30, 'monthly', 'hybrid', '*7091#'),
  ('Zong Monthly Digital Max Plus', 2100, 100000, 11000, 10000, 30, 'monthly', 'hybrid', '*7092#'),
  ('Zong Monthly Pro Max Plus', 2200, 200000, 22000, 20000, 30, 'monthly', 'hybrid', '*7093#'),
  ('Zong Monthly Pro Global', 2500, 200000, 22000, 20000, 30, 'monthly', 'hybrid', '*7094#'),
  ('Zong MY3 Family Sharing', 3800, 120000, 11000, 10000, 30, 'monthly', 'hybrid', '*7095#'),
  ('Zong MY4 Family Sharing', 4500, 160000, 17600, 16000, 30, 'monthly', 'hybrid', '*7096#'),
  ('Zong MY5 Family Sharing', 5300, 200000, 22000, 20000, 30, 'monthly', 'hybrid', '*7097#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'zong';

-- Insert Ufone Daily Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Ufone Daily Pakistan', 21, 10, 100, 0, 1, 'daily', 'call', '*5010#'),
  ('Ufone UPower Rs.80', 80, 250, 210, 200, 1, 'daily', 'hybrid', '*6080#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'ufone';

-- Insert Ufone Weekly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Ufone UPower Rs.120', 120, 500, 520, 500, 7, 'weekly', 'hybrid', '*6120#'),
  ('Ufone Weekly Pakistan', 122, 100, 700, 0, 7, 'weekly', 'call', '*5020#'),
  ('Ufone Best Weekly', 140, 2000, 1000, 0, 7, 'weekly', 'hybrid', '*5030#'),
  ('Ufone UPower Rs.150', 150, 2000, 1050, 1000, 7, 'weekly', 'hybrid', '*6150#'),
  ('Ufone UPower 180', 180, 4000, 1050, 1000, 7, 'weekly', 'hybrid', '*6180#'),
  ('Ufone Weekly Social', 190, 6000, 225, 200, 7, 'weekly', 'data', '*5040#'),
  ('Ufone Weekly Budget', 199, 2000, 220, 200, 7, 'weekly', 'hybrid', '*5050#'),
  ('Ufone Weekly Video', 200, 6000, 225, 200, 7, 'weekly', 'data', '*5060#'),
  ('Ufone Exclusive Weekly', 260, 10000, 2600, 2500, 7, 'weekly', 'hybrid', '*5070#'),
  ('Ufone Upower 280', 280, 10000, 1600, 0, 7, 'weekly', 'hybrid', '*6280#'),
  ('Ufone UPower 300', 300, 4000, 5100, 2000, 7, 'weekly', 'hybrid', '*6300#'),
  ('Ufone Upower 350', 350, 8000, 5200, 0, 7, 'weekly', 'hybrid', '*6350#'),
  ('Ufone UPower 400', 400, 10000, 5300, 2500, 7, 'weekly', 'hybrid', '*6400#'),
  ('Ufone Weekly Max', 450, 15000, 5150, 0, 7, 'weekly', 'data', '*5080#'),
  ('Ufone Upower Plus', 500, 25000, 5250, 0, 7, 'weekly', 'data', '*6500#'),
  ('Ufone Sab Se Bari', 500, 25000, 5250, 0, 7, 'weekly', 'data', '*5090#'),
  ('Ufone Weekly Digital', 530, 60000, 7600, 7000, 7, 'weekly', 'hybrid', '*5100#'),
  ('Ufone Sab Se Bari Plus', 530, 40000, 5250, 5000, 7, 'weekly', 'hybrid', '*5110#'),
  ('Ufone Weekly Grand', 550, 100000, 11000, 7000, 7, 'weekly', 'hybrid', '*5120#'),
  ('Ufone Weekly Mega', 600, 150000, 11000, 10000, 7, 'weekly', 'hybrid', '*5130#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'ufone';

-- Insert Ufone Monthly Packages
INSERT INTO public.packages (name, base_price, data_mb, minutes, sms_count, validity_days, category, type, network_id, package_code, is_official, is_active)
SELECT 
  p.name, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, p.category, p.type,
  n.id, p.package_code, true, true
FROM (VALUES
  ('Ufone Monthly WhatsApp & Facebook', 300, 6000, 140, 150, 30, 'monthly', 'data', '*4200#'),
  ('Ufone Social Champion', 400, 6000, 170, 150, 30, 'monthly', 'data', '*4201#'),
  ('Ufone Monthly Pakistan', 460, 400, 4000, 0, 30, 'monthly', 'call', '*5200#'),
  ('Ufone Social Hero', 600, 12000, 350, 300, 30, 'monthly', 'data', '*4202#'),
  ('Ufone Social Plus', 650, 15000, 600, 500, 30, 'monthly', 'data', '*4203#'),
  ('Ufone Social Extreme', 700, 25000, 600, 500, 30, 'monthly', 'data', '*4204#'),
  ('Ufone Super Card Plus', 720, 10000, 2225, 4200, 30, 'monthly', 'hybrid', '*4205#'),
  ('Ufone Super Card 899', 899, 20000, 6450, 6000, 30, 'monthly', 'hybrid', '*4206#'),
  ('Ufone Social Infinity', 1299, 30000, 3300, 3000, 30, 'monthly', 'hybrid', '*4207#'),
  ('Ufone Super Plus', 1399, 7000, 5300, 5000, 30, 'monthly', 'hybrid', '*4208#'),
  ('Ufone Super Card Max', 1499, 20000, 5850, 5500, 30, 'monthly', 'hybrid', '*4209#'),
  ('Ufone Super Card Grand', 1599, 30000, 6450, 6000, 30, 'monthly', 'hybrid', '*4210#'),
  ('Ufone Super Card Premium', 1699, 50000, 6500, 6000, 30, 'monthly', 'hybrid', '*4211#'),
  ('Ufone Super Card Gold', 1799, 80000, 8100, 5000, 30, 'monthly', 'hybrid', '*4212#'),
  ('Ufone Azaadi Offer', 1947, 200000, 11000, 10000, 30, 'monthly', 'hybrid', '*4213#'),
  ('Ufone Digital Grand', 2000, 100000, 11000, 10000, 30, 'monthly', 'hybrid', '*4214#'),
  ('Ufone Digital Mega', 2200, 200000, 11000, 10000, 30, 'monthly', 'hybrid', '*4215#'),
  ('Ufone Digital Plus', 2500, 200000, 12000, 10000, 30, 'monthly', 'hybrid', '*4216#'),
  ('Ufone Super 5', 4400, 200000, 22000, 20000, 30, 'monthly', 'hybrid', '*4217#')
) AS p(name, base_price, data_mb, minutes, sms_count, validity_days, category, type, package_code)
CROSS JOIN public.networks n WHERE n.code = 'ufone';
