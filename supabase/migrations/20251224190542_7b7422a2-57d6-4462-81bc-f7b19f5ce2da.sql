-- Function to check and upgrade reseller level based on sales
CREATE OR REPLACE FUNCTION public.check_reseller_level_upgrade()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  reseller_record RECORD;
  new_level_record RECORD;
BEGIN
  -- Get the reseller profile for this user
  SELECT rp.*, rl.min_monthly_sales as current_min_sales
  INTO reseller_record
  FROM reseller_profiles rp
  LEFT JOIN reseller_levels rl ON rp.level_id = rl.id
  WHERE rp.user_id = NEW.user_id;
  
  -- If no reseller profile found, exit
  IF reseller_record.id IS NULL THEN
    RETURN NEW;
  END IF;
  
  -- Find the highest level this reseller qualifies for based on total_sales
  SELECT *
  INTO new_level_record
  FROM reseller_levels
  WHERE min_monthly_sales <= reseller_record.total_sales
  ORDER BY min_monthly_sales DESC
  LIMIT 1;
  
  -- If found a qualifying level and it's different from current, upgrade
  IF new_level_record.id IS NOT NULL AND 
     (reseller_record.level_id IS NULL OR new_level_record.id != reseller_record.level_id) AND
     new_level_record.min_monthly_sales > COALESCE(reseller_record.current_min_sales, 0) THEN
    
    UPDATE reseller_profiles
    SET level_id = new_level_record.id,
        updated_at = now()
    WHERE id = reseller_record.id;
    
    -- Log the upgrade in transactions as a notification marker
    INSERT INTO transactions (user_id, type, amount, status, metadata)
    VALUES (
      NEW.user_id,
      'level_upgrade',
      0,
      'completed',
      jsonb_build_object(
        'previous_level', reseller_record.level_id,
        'new_level', new_level_record.id,
        'new_level_name', new_level_record.name,
        'triggered_by_transaction', NEW.id
      )
    );
  END IF;
  
  RETURN NEW;
END;
$$;

-- Function to update reseller total_sales when a transaction completes
CREATE OR REPLACE FUNCTION public.update_reseller_sales()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Only process completed transactions
  IF NEW.status = 'completed' AND (OLD.status IS NULL OR OLD.status != 'completed') THEN
    -- Update reseller's total_sales
    UPDATE reseller_profiles
    SET total_sales = total_sales + NEW.amount,
        total_commission = total_commission + COALESCE(NEW.profit, 0)
    WHERE user_id = NEW.user_id;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger for updating reseller sales after transaction
DROP TRIGGER IF EXISTS trigger_update_reseller_sales ON transactions;
CREATE TRIGGER trigger_update_reseller_sales
  AFTER INSERT OR UPDATE ON transactions
  FOR EACH ROW
  EXECUTE FUNCTION update_reseller_sales();

-- Create trigger for checking level upgrade after sales update
DROP TRIGGER IF EXISTS trigger_check_reseller_level ON transactions;
CREATE TRIGGER trigger_check_reseller_level
  AFTER INSERT OR UPDATE ON transactions
  FOR EACH ROW
  EXECUTE FUNCTION check_reseller_level_upgrade();

-- Add updated_at column to reseller_profiles if not exists
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'reseller_profiles' AND column_name = 'updated_at'
  ) THEN
    ALTER TABLE reseller_profiles ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE DEFAULT now();
  END IF;
END $$;