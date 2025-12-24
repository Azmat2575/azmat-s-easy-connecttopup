import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface NetworkConfig {
  code: string
  name: string
  sourceUrl: string
}

const networkConfigs: NetworkConfig[] = [
  { code: 'jazz', name: 'Jazz', sourceUrl: 'https://jazz.com.pk/packages' },
  { code: 'zong', name: 'Zong', sourceUrl: 'https://zong.com.pk/packages' },
  { code: 'telenor', name: 'Telenor', sourceUrl: 'https://telenor.com.pk/packages' },
  { code: 'ufone', name: 'Ufone', sourceUrl: 'https://ufone.com/packages' },
]

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { networkCode, forceSync } = await req.json().catch(() => ({}))

    console.log('Package sync started', { networkCode, forceSync })

    // Get networks to sync
    let networksToSync = networkConfigs
    if (networkCode) {
      networksToSync = networkConfigs.filter(n => n.code === networkCode.toLowerCase())
    }

    const syncResults = []

    for (const network of networksToSync) {
      console.log(`Syncing packages for ${network.name}...`)

      // Create sync log entry
      const { data: syncLog, error: logError } = await supabase
        .from('package_sync_logs')
        .insert({
          network_code: network.code,
          status: 'in_progress'
        })
        .select()
        .single()

      if (logError) {
        console.error('Failed to create sync log:', logError)
        continue
      }

      try {
        // Get existing packages for this network
        const { data: existingPackages, error: fetchError } = await supabase
          .from('packages')
          .select('id, package_code, base_price, is_active')
          .eq('is_official', true)
          .eq('network_id', (await supabase
            .from('networks')
            .select('id')
            .eq('code', network.code)
            .single()).data?.id)

        if (fetchError) {
          throw fetchError
        }

        // In production, this would fetch from actual network APIs
        // For now, we update the last_synced_at timestamp
        const { data: networkData } = await supabase
          .from('networks')
          .select('id')
          .eq('code', network.code)
          .single()

        if (networkData) {
          // Update last_synced_at for all official packages of this network
          await supabase
            .from('packages')
            .update({ last_synced_at: new Date().toISOString() })
            .eq('network_id', networkData.id)
            .eq('is_official', true)

          // Update sync log with success
          await supabase
            .from('package_sync_logs')
            .update({
              status: 'completed',
              packages_updated: existingPackages?.length || 0
            })
            .eq('id', syncLog.id)

          syncResults.push({
            network: network.name,
            status: 'success',
            packagesUpdated: existingPackages?.length || 0
          })
        }
      } catch (error) {
        console.error(`Sync failed for ${network.name}:`, error)
        
        // Update sync log with failure
        await supabase
          .from('package_sync_logs')
          .update({
            status: 'failed',
            error_message: error instanceof Error ? error.message : 'Unknown error'
          })
          .eq('id', syncLog.id)

        syncResults.push({
          network: network.name,
          status: 'failed',
          error: error instanceof Error ? error.message : 'Unknown error'
        })
      }
    }

    console.log('Package sync completed', syncResults)

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Package sync completed',
        results: syncResults,
        syncedAt: new Date().toISOString()
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch (error) {
    console.error('Sync packages error:', error)
    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to sync packages'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})
