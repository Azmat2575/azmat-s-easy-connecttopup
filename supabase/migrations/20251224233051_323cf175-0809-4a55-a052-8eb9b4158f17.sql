-- Add operators for India
INSERT INTO networks (code, name, country_id, profit_percentage, is_active) VALUES
('airtel-in', 'Airtel India', '64cf4a49-282b-4076-9090-d1a3d000fe0e', 5.00, true),
('jio', 'Jio', '64cf4a49-282b-4076-9090-d1a3d000fe0e', 5.00, true),
('vi', 'Vi (Vodafone Idea)', '64cf4a49-282b-4076-9090-d1a3d000fe0e', 5.00, true),
('bsnl', 'BSNL', '64cf4a49-282b-4076-9090-d1a3d000fe0e', 5.00, true);

-- Add operators for Bangladesh
INSERT INTO networks (code, name, country_id, profit_percentage, is_active) VALUES
('grameenphone', 'Grameenphone', '267fefcb-2ba3-40cb-9d45-659e29dfd7a3', 5.00, true),
('robi', 'Robi', '267fefcb-2ba3-40cb-9d45-659e29dfd7a3', 5.00, true),
('banglalink', 'Banglalink', '267fefcb-2ba3-40cb-9d45-659e29dfd7a3', 5.00, true),
('teletalk', 'Teletalk', '267fefcb-2ba3-40cb-9d45-659e29dfd7a3', 5.00, true);

-- Add operators for Nigeria
INSERT INTO networks (code, name, country_id, profit_percentage, is_active) VALUES
('mtn-ng', 'MTN Nigeria', '4d812a35-5095-48af-809d-3528ac28c6ce', 5.00, true),
('airtel-ng', 'Airtel Nigeria', '4d812a35-5095-48af-809d-3528ac28c6ce', 5.00, true),
('glo', 'Glo', '4d812a35-5095-48af-809d-3528ac28c6ce', 5.00, true),
('9mobile', '9mobile', '4d812a35-5095-48af-809d-3528ac28c6ce', 5.00, true);

-- Add operators for Philippines
INSERT INTO networks (code, name, country_id, profit_percentage, is_active) VALUES
('globe', 'Globe', '126a8740-cbbd-487f-b83e-55f4ff8ac71e', 5.00, true),
('smart', 'Smart', '126a8740-cbbd-487f-b83e-55f4ff8ac71e', 5.00, true),
('dito', 'DITO', '126a8740-cbbd-487f-b83e-55f4ff8ac71e', 5.00, true),
('sun', 'Sun Cellular', '126a8740-cbbd-487f-b83e-55f4ff8ac71e', 5.00, true);

-- Add packages for India operators
INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Jio ₹199 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'popular', 2.50, 42000, 9999, 100, 28),
    ('Jio ₹239 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'value', 3.00, 42000, 9999, 100, 28),
    ('Jio ₹299 Plan', '2GB/day + Unlimited Calls', 'combo', 'popular', 3.75, 56000, 9999, 100, 28),
    ('Jio ₹399 Plan', '2.5GB/day + Unlimited Calls', 'combo', 'value', 5.00, 70000, 9999, 100, 28),
    ('Jio ₹666 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'value', 8.00, 84000, 9999, 100, 56),
    ('Jio ₹149 Plan', '1GB/day + Unlimited Calls', 'combo', 'budget', 1.90, 24000, 9999, 100, 24)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'jio';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Airtel ₹179 Plan', '2GB + Unlimited Calls', 'combo', 'budget', 2.25, 2000, 9999, 100, 28),
    ('Airtel ₹265 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'popular', 3.30, 42000, 9999, 100, 28),
    ('Airtel ₹299 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'value', 3.75, 42000, 9999, 100, 28),
    ('Airtel ₹359 Plan', '2GB/day + Unlimited Calls', 'combo', 'popular', 4.50, 56000, 9999, 100, 28),
    ('Airtel ₹479 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'value', 6.00, 63000, 9999, 100, 56)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'airtel-in';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Vi ₹199 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'budget', 2.50, 42000, 9999, 100, 28),
    ('Vi ₹299 Plan', '1.5GB/day + Unlimited Calls', 'combo', 'popular', 3.75, 45000, 9999, 100, 28),
    ('Vi ₹399 Plan', '2.5GB/day + Unlimited Calls', 'combo', 'popular', 5.00, 70000, 9999, 100, 28),
    ('Vi ₹449 Plan', '4GB/day + Unlimited Calls', 'combo', 'value', 5.60, 112000, 9999, 100, 28)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'vi';

-- Add packages for Bangladesh operators
INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('GP 1GB Pack', '1GB Internet', 'data', 'budget', 0.50, 1000, 0, 0, 7),
    ('GP 3GB Pack', '3GB Internet', 'data', 'popular', 1.20, 3000, 0, 0, 30),
    ('GP 10GB Pack', '10GB Internet', 'data', 'popular', 3.00, 10000, 0, 0, 30),
    ('GP 20GB Pack', '20GB Internet', 'data', 'value', 5.00, 20000, 0, 0, 30),
    ('GP Combo 399', '5GB + 200 Min', 'combo', 'popular', 3.80, 5000, 200, 50, 30),
    ('GP Combo 599', '10GB + 500 Min', 'combo', 'value', 5.70, 10000, 500, 100, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'grameenphone';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Robi 1GB Pack', '1GB Internet', 'data', 'budget', 0.45, 1000, 0, 0, 7),
    ('Robi 5GB Pack', '5GB Internet', 'data', 'popular', 2.00, 5000, 0, 0, 30),
    ('Robi 15GB Pack', '15GB Internet', 'data', 'popular', 4.50, 15000, 0, 0, 30),
    ('Robi Combo 299', '3GB + 150 Min', 'combo', 'budget', 2.85, 3000, 150, 30, 30),
    ('Robi Combo 499', '8GB + 300 Min', 'combo', 'popular', 4.75, 8000, 300, 50, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'robi';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Banglalink 2GB Pack', '2GB Internet', 'data', 'budget', 0.80, 2000, 0, 0, 7),
    ('Banglalink 8GB Pack', '8GB Internet', 'data', 'popular', 3.00, 8000, 0, 0, 30),
    ('Banglalink Combo 199', '2GB + 100 Min', 'combo', 'budget', 1.90, 2000, 100, 20, 15),
    ('Banglalink Combo 399', '6GB + 250 Min', 'combo', 'popular', 3.80, 6000, 250, 50, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'banglalink';

-- Add packages for Nigeria operators
INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('MTN 1GB Plan', '1GB Data', 'data', 'budget', 1.50, 1000, 0, 0, 30),
    ('MTN 3GB Plan', '3GB Data', 'data', 'popular', 3.00, 3000, 0, 0, 30),
    ('MTN 10GB Plan', '10GB Data', 'data', 'popular', 7.50, 10000, 0, 0, 30),
    ('MTN 25GB Plan', '25GB Data', 'data', 'value', 15.00, 25000, 0, 0, 30),
    ('MTN 75GB Plan', '75GB Data', 'data', 'value', 30.00, 75000, 0, 0, 30),
    ('MTN XtraValue 2000', '1.5GB + Calls', 'combo', 'budget', 5.00, 1500, 200, 50, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'mtn-ng';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Airtel NG 2GB', '2GB Data', 'data', 'budget', 2.00, 2000, 0, 0, 30),
    ('Airtel NG 6GB', '6GB Data', 'data', 'popular', 4.50, 6000, 0, 0, 30),
    ('Airtel NG 10GB', '10GB Data', 'data', 'popular', 7.00, 10000, 0, 0, 30),
    ('Airtel NG SmartTalk', '1GB + 500 Min', 'combo', 'popular', 6.00, 1000, 500, 100, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'airtel-ng';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Glo 1.25GB Plan', '1.25GB Data', 'data', 'budget', 1.20, 1250, 0, 0, 14),
    ('Glo 5GB Plan', '5GB Data', 'data', 'popular', 3.50, 5000, 0, 0, 30),
    ('Glo 12GB Plan', '12GB Data', 'data', 'popular', 6.00, 12000, 0, 0, 30),
    ('Glo Infinito', '7GB + Unlimited Calls', 'combo', 'value', 8.00, 7000, 9999, 200, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'glo';

-- Add packages for Philippines operators
INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Globe GoSURF50', '1GB Data', 'data', 'budget', 1.00, 1000, 0, 0, 3),
    ('Globe GoSURF299', '5GB Data', 'data', 'popular', 6.00, 5000, 0, 0, 30),
    ('Globe GoSURF599', '10GB Data', 'data', 'popular', 12.00, 10000, 0, 0, 30),
    ('Globe GoSURF999', '20GB Data', 'data', 'value', 20.00, 20000, 0, 0, 30),
    ('Globe GoUNLI99', 'Unli Calls & Texts', 'call', 'popular', 2.00, 0, 9999, 9999, 7),
    ('Globe Go+99', '2GB + Unli Texts', 'combo', 'budget', 2.00, 2000, 0, 9999, 7)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'globe';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('Smart GIGA99', '2GB Data', 'data', 'budget', 2.00, 2000, 0, 0, 7),
    ('Smart GIGA199', '5GB Data', 'data', 'popular', 4.00, 5000, 0, 0, 30),
    ('Smart GIGA299', '8GB Data', 'data', 'popular', 6.00, 8000, 0, 0, 30),
    ('Smart GIGA599', '15GB Data', 'data', 'value', 12.00, 15000, 0, 0, 30),
    ('Smart GIGA999', '30GB Data', 'data', 'value', 20.00, 30000, 0, 0, 30),
    ('Smart Power All 99', '2GB + Unli Texts', 'combo', 'budget', 2.00, 2000, 100, 9999, 7)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'smart';

INSERT INTO packages (name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days, network_id, is_active)
SELECT 
  p.name, p.description, p.type, p.category, p.base_price, p.data_mb, p.minutes, p.sms_count, p.validity_days, n.id, true
FROM (
  VALUES
    ('DITO 99 Promo', '5GB Data', 'data', 'popular', 2.00, 5000, 0, 0, 7),
    ('DITO 199 Promo', '12GB Data', 'data', 'popular', 4.00, 12000, 0, 0, 30),
    ('DITO 299 Promo', '25GB Data', 'data', 'value', 6.00, 25000, 0, 0, 30),
    ('DITO 599 Promo', '50GB Data', 'data', 'value', 12.00, 50000, 0, 0, 30)
) AS p(name, description, type, category, base_price, data_mb, minutes, sms_count, validity_days)
CROSS JOIN networks n WHERE n.code = 'dito';