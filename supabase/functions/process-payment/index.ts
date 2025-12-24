import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.89.0";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface PaymentRequest {
  user_id: string;
  amount: number;
  payment_method: 'easypaisa' | 'jazzcash' | 'bank_transfer';
  account_number?: string;
  transaction_id?: string;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { user_id, amount, payment_method, account_number, transaction_id }: PaymentRequest = await req.json();

    console.log(`Processing ${payment_method} payment of ${amount} for user ${user_id}`);

    // Validate minimum amount
    if (amount < 100) {
      return new Response(
        JSON.stringify({ success: false, error: 'Minimum deposit amount is PKR 100' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Calculate fee based on payment method
    let fee = 0;
    if (payment_method === 'bank_transfer') {
      fee = amount * 0.01; // 1% for bank transfers
    } else {
      fee = amount * 0.015; // 1.5% for mobile wallets
    }

    // For now, we'll simulate the payment gateway integration
    // In production, you would integrate with actual Easypaisa/JazzCash APIs
    let gatewayResponse: any = {
      status: 'pending',
      message: 'Payment gateway integration pending configuration',
      reference: `SIM_${Date.now()}`
    };

    let paymentStatus = 'pending';

    // Easypaisa Integration (when credentials are available)
    if (payment_method === 'easypaisa') {
      const easypaisaMerchantId = Deno.env.get('EASYPAISA_MERCHANT_ID');
      const easypaisaSecretKey = Deno.env.get('EASYPAISA_SECRET_KEY');

      if (easypaisaMerchantId && easypaisaSecretKey) {
        try {
          // Easypaisa API integration would go here
          // This is a placeholder for the actual API call
          console.log('Easypaisa credentials found, would process payment');
          gatewayResponse = {
            status: 'initiated',
            gateway: 'easypaisa',
            merchant_id: easypaisaMerchantId,
            amount,
            reference: `EP_${Date.now()}`
          };
        } catch (apiError) {
          console.error('Easypaisa API error:', apiError);
          gatewayResponse = { error: 'Easypaisa API call failed', details: String(apiError) };
        }
      }
    }

    // JazzCash Integration (when credentials are available)
    if (payment_method === 'jazzcash') {
      const jazzcashMerchantId = Deno.env.get('JAZZCASH_MERCHANT_ID');
      const jazzcashPassword = Deno.env.get('JAZZCASH_PASSWORD');
      const jazzcashSalt = Deno.env.get('JAZZCASH_INTEGRITY_SALT');

      if (jazzcashMerchantId && jazzcashPassword && jazzcashSalt) {
        try {
          // JazzCash API integration would go here
          // This is a placeholder for the actual API call
          console.log('JazzCash credentials found, would process payment');
          gatewayResponse = {
            status: 'initiated',
            gateway: 'jazzcash',
            merchant_id: jazzcashMerchantId,
            amount,
            reference: `JC_${Date.now()}`
          };
        } catch (apiError) {
          console.error('JazzCash API error:', apiError);
          gatewayResponse = { error: 'JazzCash API call failed', details: String(apiError) };
        }
      }
    }

    // Create payment transaction record
    const { data: paymentTxn, error: paymentError } = await supabase
      .from('payment_transactions')
      .insert({
        user_id,
        amount,
        currency: 'PKR',
        payment_method,
        payment_status: paymentStatus,
        gateway_reference: gatewayResponse.reference,
        gateway_response: gatewayResponse,
        fee
      })
      .select()
      .single();

    if (paymentError) {
      console.error('Payment record creation failed:', paymentError);
      throw paymentError;
    }

    // Create main transaction record
    const { data: transaction, error: txnError } = await supabase
      .from('transactions')
      .insert({
        user_id,
        type: 'deposit',
        amount: amount - fee,
        fee,
        status: paymentStatus,
        currency: 'PKR',
        reference_id: paymentTxn.id,
        metadata: {
          payment_method,
          gateway_reference: gatewayResponse.reference
        }
      })
      .select()
      .single();

    if (txnError) {
      console.error('Transaction creation failed:', txnError);
      throw txnError;
    }

    // For simulation purposes, auto-complete the payment after a delay
    // In production, this would be handled by a webhook from the payment gateway
    if (gatewayResponse.status === 'pending') {
      // Update to processing
      await supabase
        .from('payment_transactions')
        .update({ payment_status: 'processing' })
        .eq('id', paymentTxn.id);
    }

    console.log(`Payment ${paymentStatus} - Reference: ${gatewayResponse.reference}`);

    return new Response(
      JSON.stringify({
        success: true,
        payment_id: paymentTxn.id,
        transaction_id: transaction.id,
        status: paymentStatus,
        amount,
        fee,
        net_amount: amount - fee,
        gateway_reference: gatewayResponse.reference,
        payment_method,
        instructions: getPaymentInstructions(payment_method, amount, gatewayResponse.reference)
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Payment processing error:', error);
    return new Response(
      JSON.stringify({ success: false, error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

function getPaymentInstructions(method: string, amount: number, reference: string): string {
  switch (method) {
    case 'easypaisa':
      return `Send PKR ${amount} to our Easypaisa account: 03XX-XXXXXXX with reference: ${reference}`;
    case 'jazzcash':
      return `Send PKR ${amount} to our JazzCash account: 03XX-XXXXXXX with reference: ${reference}`;
    case 'bank_transfer':
      return `Transfer PKR ${amount} to our bank account (details will be provided) with reference: ${reference}`;
    default:
      return 'Payment method not configured';
  }
}
