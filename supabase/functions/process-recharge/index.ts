import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface RechargeRequest {
  phone_number: string;
  package_id: string;
  network_id: string;
  user_id: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { phone_number, package_id, network_id, user_id }: RechargeRequest = await req.json();

    console.log(`Processing recharge for ${phone_number}, package: ${package_id}`);

    // Get package details
    const { data: pkg, error: pkgError } = await supabase
      .from('packages')
      .select('*, networks(*)')
      .eq('id', package_id)
      .single();

    if (pkgError || !pkg) {
      console.error('Package not found:', pkgError);
      return new Response(
        JSON.stringify({ success: false, error: 'Package not found' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Calculate prices
    const basePrice = pkg.base_price;
    const profitMargin = pkg.profit_margin || 5;
    const finalPrice = basePrice + (basePrice * profitMargin / 100);
    const profit = finalPrice - basePrice;

    // Check user wallet balance
    const { data: wallet, error: walletError } = await supabase
      .from('wallets')
      .select('*')
      .eq('user_id', user_id)
      .single();

    if (walletError || !wallet) {
      console.error('Wallet not found:', walletError);
      return new Response(
        JSON.stringify({ success: false, error: 'Wallet not found' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (wallet.balance < finalPrice) {
      return new Response(
        JSON.stringify({ success: false, error: 'Insufficient balance', required: finalPrice, available: wallet.balance }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Get active API provider
    const { data: provider } = await supabase
      .from('api_providers')
      .select('*')
      .eq('is_active', true)
      .order('priority', { ascending: true })
      .limit(1)
      .single();

    let apiResponse: any = { status: 'simulated', message: 'No active API provider configured' };
    let rechargeStatus = 'completed';

    // If Reloadly is configured and active
    if (provider?.code === 'reloadly') {
      const reloadlyClientId = Deno.env.get('RELOADLY_CLIENT_ID');
      const reloadlySecret = Deno.env.get('RELOADLY_CLIENT_SECRET');

      if (reloadlyClientId && reloadlySecret) {
        try {
          // Get access token
          const tokenResponse = await fetch('https://auth.reloadly.com/oauth/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              client_id: reloadlyClientId,
              client_secret: reloadlySecret,
              grant_type: 'client_credentials',
              audience: 'https://topups.reloadly.com'
            })
          });

          const tokenData = await tokenResponse.json();

          if (tokenData.access_token) {
            // Process topup
            const topupResponse = await fetch('https://topups.reloadly.com/topups', {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${tokenData.access_token}`,
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                operatorId: pkg.package_code,
                amount: basePrice,
                useLocalAmount: true,
                customIdentifier: `recharge_${Date.now()}`,
                recipientPhone: {
                  countryCode: 'PK',
                  number: phone_number.replace(/\D/g, '')
                }
              })
            });

            apiResponse = await topupResponse.json();
            
            if (!topupResponse.ok) {
              rechargeStatus = 'failed';
              console.error('Reloadly API error:', apiResponse);
            }
          }
        } catch (apiError) {
          console.error('Reloadly API call failed:', apiError);
          apiResponse = { error: 'API call failed', details: String(apiError) };
          rechargeStatus = 'failed';
        }
      }
    }

    // Create transaction
    const { data: transaction, error: txnError } = await supabase
      .from('transactions')
      .insert({
        user_id,
        type: 'recharge',
        amount: finalPrice,
        profit,
        status: rechargeStatus,
        currency: 'PKR',
        metadata: { phone_number, package_name: pkg.name, network: pkg.networks?.name }
      })
      .select()
      .single();

    if (txnError) {
      console.error('Transaction creation failed:', txnError);
      throw txnError;
    }

    // Create recharge record
    const { error: rechargeError } = await supabase
      .from('recharges')
      .insert({
        user_id,
        transaction_id: transaction.id,
        network_id,
        package_id,
        phone_number,
        amount: finalPrice,
        profit,
        status: rechargeStatus,
        api_provider: provider?.code || 'manual',
        api_response: apiResponse
      });

    if (rechargeError) {
      console.error('Recharge record creation failed:', rechargeError);
    }

    // Deduct from wallet if successful
    if (rechargeStatus === 'completed') {
      const { error: walletUpdateError } = await supabase
        .from('wallets')
        .update({ balance: wallet.balance - finalPrice })
        .eq('user_id', user_id);

      if (walletUpdateError) {
        console.error('Wallet update failed:', walletUpdateError);
      }

      // Check for reseller commission
      const { data: resellerProfile } = await supabase
        .from('reseller_profiles')
        .select('*, reseller_levels(*)')
        .eq('user_id', user_id)
        .single();

      if (resellerProfile && resellerProfile.reseller_levels) {
        const commissionPercentage = resellerProfile.reseller_levels.commission_percentage || 0;
        const commissionAmount = (finalPrice * commissionPercentage) / 100;

        if (commissionAmount > 0) {
          await supabase.from('reseller_commissions').insert({
            reseller_id: resellerProfile.id,
            transaction_id: transaction.id,
            commission_amount: commissionAmount,
            commission_percentage: commissionPercentage,
            transaction_type: 'recharge',
            status: 'pending'
          });
        }
      }
    }

    console.log(`Recharge ${rechargeStatus} for ${phone_number}`);

    return new Response(
      JSON.stringify({
        success: rechargeStatus === 'completed',
        transaction_id: transaction.id,
        status: rechargeStatus,
        amount: finalPrice,
        api_response: apiResponse
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Recharge processing error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
