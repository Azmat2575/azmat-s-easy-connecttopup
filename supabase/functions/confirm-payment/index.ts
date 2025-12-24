import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface ConfirmPaymentRequest {
  payment_id: string;
  gateway_transaction_id?: string;
  status: 'completed' | 'failed' | 'refunded';
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { payment_id, gateway_transaction_id, status }: ConfirmPaymentRequest = await req.json();

    console.log(`Confirming payment ${payment_id} with status ${status}`);

    // Get payment transaction
    const { data: payment, error: paymentError } = await supabase
      .from('payment_transactions')
      .select('*')
      .eq('id', payment_id)
      .single();

    if (paymentError || !payment) {
      console.error('Payment not found:', paymentError);
      return new Response(
        JSON.stringify({ success: false, error: 'Payment not found' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    if (payment.payment_status === 'completed') {
      return new Response(
        JSON.stringify({ success: false, error: 'Payment already completed' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Update payment status
    const gatewayResponse = {
      ...(payment.gateway_response || {}),
      confirmation_status: status,
      gateway_transaction_id,
      confirmed_at: new Date().toISOString()
    };

    const { error: updateError } = await supabase
      .from('payment_transactions')
      .update({
        payment_status: status,
        gateway_response: gatewayResponse
      })
      .eq('id', payment_id);

    if (updateError) {
      console.error('Payment update failed:', updateError);
      throw updateError;
    }

    // Update main transaction
    await supabase
      .from('transactions')
      .update({ status })
      .eq('reference_id', payment_id);

    // If completed, add funds to wallet
    if (status === 'completed') {
      const netAmount = payment.amount - (payment.fee || 0);

      // Get current wallet
      const { data: wallet, error: walletError } = await supabase
        .from('wallets')
        .select('*')
        .eq('user_id', payment.user_id)
        .single();

      if (!walletError && wallet) {
        const newBalance = (wallet.balance || 0) + netAmount;

        const { error: walletUpdateError } = await supabase
          .from('wallets')
          .update({ balance: newBalance })
          .eq('user_id', payment.user_id);

        if (walletUpdateError) {
          console.error('Wallet update failed:', walletUpdateError);
        } else {
          console.log(`Wallet updated: +${netAmount}, new balance: ${newBalance}`);
        }
      }
    }

    console.log(`Payment ${payment_id} confirmed with status ${status}`);

    return new Response(
      JSON.stringify({
        success: true,
        payment_id,
        status,
        message: status === 'completed' 
          ? 'Payment confirmed and funds added to wallet' 
          : `Payment ${status}`
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Payment confirmation error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
