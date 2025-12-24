export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_settings: {
        Row: {
          id: string
          key: string
          updated_at: string | null
          value: Json
        }
        Insert: {
          id?: string
          key: string
          updated_at?: string | null
          value: Json
        }
        Update: {
          id?: string
          key?: string
          updated_at?: string | null
          value?: Json
        }
        Relationships: []
      }
      api_providers: {
        Row: {
          api_base_url: string | null
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          name: string
          priority: number | null
          settings: Json | null
          updated_at: string | null
        }
        Insert: {
          api_base_url?: string | null
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          priority?: number | null
          settings?: Json | null
          updated_at?: string | null
        }
        Update: {
          api_base_url?: string | null
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          priority?: number | null
          settings?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      bill_categories: {
        Row: {
          code: string
          created_at: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        Insert: {
          code: string
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          code?: string
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      bill_payments: {
        Row: {
          amount: number
          api_response: Json | null
          consumer_name: string | null
          consumer_number: string
          created_at: string | null
          fee: number | null
          id: string
          provider_id: string | null
          status: string | null
          transaction_id: string | null
          user_id: string
        }
        Insert: {
          amount: number
          api_response?: Json | null
          consumer_name?: string | null
          consumer_number: string
          created_at?: string | null
          fee?: number | null
          id?: string
          provider_id?: string | null
          status?: string | null
          transaction_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          api_response?: Json | null
          consumer_name?: string | null
          consumer_number?: string
          created_at?: string | null
          fee?: number | null
          id?: string
          provider_id?: string | null
          status?: string | null
          transaction_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bill_payments_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "bill_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bill_payments_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      bill_providers: {
        Row: {
          category_id: string | null
          code: string
          created_at: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
        }
        Insert: {
          category_id?: string | null
          code: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
        }
        Update: {
          category_id?: string | null
          code?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "bill_providers_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "bill_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      cashback_rules: {
        Row: {
          applicable_to: string | null
          cashback_type: string
          cashback_value: number
          created_at: string | null
          id: string
          is_active: boolean | null
          max_cashback: number | null
          min_transaction: number | null
          name: string
        }
        Insert: {
          applicable_to?: string | null
          cashback_type: string
          cashback_value: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_cashback?: number | null
          min_transaction?: number | null
          name: string
        }
        Update: {
          applicable_to?: string | null
          cashback_type?: string
          cashback_value?: number
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          max_cashback?: number | null
          min_transaction?: number | null
          name?: string
        }
        Relationships: []
      }
      countries: {
        Row: {
          code: string
          created_at: string | null
          dial_code: string
          flag_emoji: string | null
          id: string
          is_active: boolean | null
          name: string
          region: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          dial_code: string
          flag_emoji?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          region?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          dial_code?: string
          flag_emoji?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          region?: string | null
        }
        Relationships: []
      }
      daily_rewards: {
        Row: {
          amount: number
          claimed_at: string | null
          id: string
          reward_type: string
          user_id: string
        }
        Insert: {
          amount: number
          claimed_at?: string | null
          id?: string
          reward_type: string
          user_id: string
        }
        Update: {
          amount?: number
          claimed_at?: string | null
          id?: string
          reward_type?: string
          user_id?: string
        }
        Relationships: []
      }
      exchange_rates: {
        Row: {
          admin_margin: number | null
          from_currency: string
          id: string
          is_active: boolean | null
          rate: number
          to_currency: string
          updated_at: string | null
        }
        Insert: {
          admin_margin?: number | null
          from_currency: string
          id?: string
          is_active?: boolean | null
          rate: number
          to_currency: string
          updated_at?: string | null
        }
        Update: {
          admin_margin?: number | null
          from_currency?: string
          id?: string
          is_active?: boolean | null
          rate?: number
          to_currency?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      fraud_alerts: {
        Row: {
          alert_type: string
          created_at: string | null
          description: string | null
          id: string
          is_resolved: boolean | null
          resolved_by: string | null
          severity: string | null
          transaction_id: string | null
          user_id: string | null
        }
        Insert: {
          alert_type: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_resolved?: boolean | null
          resolved_by?: string | null
          severity?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Update: {
          alert_type?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_resolved?: boolean | null
          resolved_by?: string | null
          severity?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fraud_alerts_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      gift_card_categories: {
        Row: {
          code: string
          created_at: string | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: string
        }
        Insert: {
          code: string
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name: string
        }
        Update: {
          code?: string
          created_at?: string | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
        }
        Relationships: []
      }
      gift_cards: {
        Row: {
          category_id: string | null
          created_at: string | null
          description: string | null
          discount_percentage: number | null
          fixed_amounts: Json | null
          id: string
          image_url: string | null
          is_active: boolean | null
          max_amount: number | null
          min_amount: number | null
          name: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          discount_percentage?: number | null
          fixed_amounts?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          max_amount?: number | null
          min_amount?: number | null
          name: string
        }
        Update: {
          category_id?: string | null
          created_at?: string | null
          description?: string | null
          discount_percentage?: number | null
          fixed_amounts?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          max_amount?: number | null
          min_amount?: number | null
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "gift_cards_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "gift_card_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      kyc_documents: {
        Row: {
          created_at: string | null
          document_type: string
          document_url: string | null
          id: string
          rejection_reason: string | null
          status: string | null
          user_id: string
          verified_at: string | null
          verified_by: string | null
        }
        Insert: {
          created_at?: string | null
          document_type: string
          document_url?: string | null
          id?: string
          rejection_reason?: string | null
          status?: string | null
          user_id: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string | null
          document_type?: string
          document_url?: string | null
          id?: string
          rejection_reason?: string | null
          status?: string | null
          user_id?: string
          verified_at?: string | null
          verified_by?: string | null
        }
        Relationships: []
      }
      loan_types: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          interest_rate: number
          is_active: boolean | null
          max_amount: number
          min_amount: number
          name: string
          tenure_days: number
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          interest_rate: number
          is_active?: boolean | null
          max_amount: number
          min_amount: number
          name: string
          tenure_days: number
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          interest_rate?: number
          is_active?: boolean | null
          max_amount?: number
          min_amount?: number
          name?: string
          tenure_days?: number
        }
        Relationships: []
      }
      money_transfers: {
        Row: {
          created_at: string | null
          exchange_rate: number
          fee: number | null
          id: string
          receiver_account: string | null
          receiver_amount: number
          receiver_currency: string | null
          receiver_method: string
          receiver_name: string
          receiver_phone: string
          sender_amount: number
          sender_currency: string | null
          sender_id: string | null
          status: string | null
          transaction_id: string | null
        }
        Insert: {
          created_at?: string | null
          exchange_rate: number
          fee?: number | null
          id?: string
          receiver_account?: string | null
          receiver_amount: number
          receiver_currency?: string | null
          receiver_method: string
          receiver_name: string
          receiver_phone: string
          sender_amount: number
          sender_currency?: string | null
          sender_id?: string | null
          status?: string | null
          transaction_id?: string | null
        }
        Update: {
          created_at?: string | null
          exchange_rate?: number
          fee?: number | null
          id?: string
          receiver_account?: string | null
          receiver_amount?: number
          receiver_currency?: string | null
          receiver_method?: string
          receiver_name?: string
          receiver_phone?: string
          sender_amount?: number
          sender_currency?: string | null
          sender_id?: string | null
          status?: string | null
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "money_transfers_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      networks: {
        Row: {
          code: string
          country_id: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          profit_percentage: number | null
        }
        Insert: {
          code: string
          country_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          profit_percentage?: number | null
        }
        Update: {
          code?: string
          country_id?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          profit_percentage?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "networks_country_id_fkey"
            columns: ["country_id"]
            isOneToOne: false
            referencedRelation: "countries"
            referencedColumns: ["id"]
          },
        ]
      }
      package_sync_logs: {
        Row: {
          created_at: string | null
          error_message: string | null
          id: string
          network_code: string
          packages_added: number | null
          packages_removed: number | null
          packages_updated: number | null
          status: string | null
        }
        Insert: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          network_code: string
          packages_added?: number | null
          packages_removed?: number | null
          packages_updated?: number | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          id?: string
          network_code?: string
          packages_added?: number | null
          packages_removed?: number | null
          packages_updated?: number | null
          status?: string | null
        }
        Relationships: []
      }
      packages: {
        Row: {
          base_price: number
          category: string
          created_at: string | null
          data_mb: number | null
          description: string | null
          id: string
          is_active: boolean | null
          is_official: boolean | null
          last_synced_at: string | null
          minutes: number | null
          name: string
          network_id: string | null
          official_price: number | null
          package_code: string | null
          profit_margin: number | null
          sms_count: number | null
          source_url: string | null
          type: string
          validity_days: number | null
        }
        Insert: {
          base_price: number
          category: string
          created_at?: string | null
          data_mb?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_official?: boolean | null
          last_synced_at?: string | null
          minutes?: number | null
          name: string
          network_id?: string | null
          official_price?: number | null
          package_code?: string | null
          profit_margin?: number | null
          sms_count?: number | null
          source_url?: string | null
          type: string
          validity_days?: number | null
        }
        Update: {
          base_price?: number
          category?: string
          created_at?: string | null
          data_mb?: number | null
          description?: string | null
          id?: string
          is_active?: boolean | null
          is_official?: boolean | null
          last_synced_at?: string | null
          minutes?: number | null
          name?: string
          network_id?: string | null
          official_price?: number | null
          package_code?: string | null
          profit_margin?: number | null
          sms_count?: number | null
          source_url?: string | null
          type?: string
          validity_days?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "packages_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "networks"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          fee: number | null
          gateway_reference: string | null
          gateway_response: Json | null
          id: string
          payment_method: string
          payment_status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          fee?: number | null
          gateway_reference?: string | null
          gateway_response?: Json | null
          id?: string
          payment_method: string
          payment_status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          fee?: number | null
          gateway_reference?: string | null
          gateway_response?: Json | null
          id?: string
          payment_method?: string
          payment_status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          kyc_status: string | null
          language: string | null
          phone: string | null
          referral_code: string | null
          referred_by: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email: string
          full_name?: string | null
          id: string
          is_active?: boolean | null
          kyc_status?: string | null
          language?: string | null
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          kyc_status?: string | null
          language?: string | null
          phone?: string | null
          referral_code?: string | null
          referred_by?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string | null
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean | null
          max_uses: number | null
          min_amount: number | null
          used_count: number | null
          valid_from: string | null
          valid_until: string | null
        }
        Insert: {
          code: string
          created_at?: string | null
          discount_type: string
          discount_value: number
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          min_amount?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Update: {
          code?: string
          created_at?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          min_amount?: number | null
          used_count?: number | null
          valid_from?: string | null
          valid_until?: string | null
        }
        Relationships: []
      }
      recharges: {
        Row: {
          amount: number
          api_provider: string | null
          api_response: Json | null
          created_at: string | null
          id: string
          network_id: string | null
          package_id: string | null
          phone_number: string
          profit: number | null
          status: string | null
          transaction_id: string | null
          user_id: string | null
        }
        Insert: {
          amount: number
          api_provider?: string | null
          api_response?: Json | null
          created_at?: string | null
          id?: string
          network_id?: string | null
          package_id?: string | null
          phone_number: string
          profit?: number | null
          status?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          api_provider?: string | null
          api_response?: Json | null
          created_at?: string | null
          id?: string
          network_id?: string | null
          package_id?: string | null
          phone_number?: string
          profit?: number | null
          status?: string | null
          transaction_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "recharges_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "networks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recharges_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recharges_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          bonus_amount: number | null
          completed_at: string | null
          created_at: string | null
          id: string
          referred_id: string
          referrer_id: string
          status: string | null
        }
        Insert: {
          bonus_amount?: number | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          referred_id: string
          referrer_id: string
          status?: string | null
        }
        Update: {
          bonus_amount?: number | null
          completed_at?: string | null
          created_at?: string | null
          id?: string
          referred_id?: string
          referrer_id?: string
          status?: string | null
        }
        Relationships: []
      }
      reseller_commissions: {
        Row: {
          commission_amount: number
          commission_percentage: number
          created_at: string | null
          id: string
          paid_at: string | null
          reseller_id: string | null
          status: string | null
          transaction_id: string | null
          transaction_type: string
        }
        Insert: {
          commission_amount: number
          commission_percentage: number
          created_at?: string | null
          id?: string
          paid_at?: string | null
          reseller_id?: string | null
          status?: string | null
          transaction_id?: string | null
          transaction_type: string
        }
        Update: {
          commission_amount?: number
          commission_percentage?: number
          created_at?: string | null
          id?: string
          paid_at?: string | null
          reseller_id?: string | null
          status?: string | null
          transaction_id?: string | null
          transaction_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "reseller_commissions_reseller_id_fkey"
            columns: ["reseller_id"]
            isOneToOne: false
            referencedRelation: "reseller_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reseller_commissions_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      reseller_levels: {
        Row: {
          commission_percentage: number | null
          created_at: string | null
          discount_percentage: number | null
          id: string
          min_monthly_sales: number | null
          name: string
        }
        Insert: {
          commission_percentage?: number | null
          created_at?: string | null
          discount_percentage?: number | null
          id?: string
          min_monthly_sales?: number | null
          name: string
        }
        Update: {
          commission_percentage?: number | null
          created_at?: string | null
          discount_percentage?: number | null
          id?: string
          min_monthly_sales?: number | null
          name?: string
        }
        Relationships: []
      }
      reseller_profiles: {
        Row: {
          business_name: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          level_id: string | null
          parent_reseller_id: string | null
          total_commission: number | null
          total_sales: number | null
          updated_at: string | null
          user_id: string | null
          white_label_domain: string | null
          white_label_enabled: boolean | null
        }
        Insert: {
          business_name?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          level_id?: string | null
          parent_reseller_id?: string | null
          total_commission?: number | null
          total_sales?: number | null
          updated_at?: string | null
          user_id?: string | null
          white_label_domain?: string | null
          white_label_enabled?: boolean | null
        }
        Update: {
          business_name?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          level_id?: string | null
          parent_reseller_id?: string | null
          total_commission?: number | null
          total_sales?: number | null
          updated_at?: string | null
          user_id?: string | null
          white_label_domain?: string | null
          white_label_enabled?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "reseller_profiles_level_id_fkey"
            columns: ["level_id"]
            isOneToOne: false
            referencedRelation: "reseller_levels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reseller_profiles_parent_reseller_id_fkey"
            columns: ["parent_reseller_id"]
            isOneToOne: false
            referencedRelation: "reseller_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      savings_pockets: {
        Row: {
          created_at: string | null
          current_amount: number | null
          daily_profit_rate: number | null
          id: string
          is_active: boolean | null
          name: string
          target_amount: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          current_amount?: number | null
          daily_profit_rate?: number | null
          id?: string
          is_active?: boolean | null
          name: string
          target_amount?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          current_amount?: number | null
          daily_profit_rate?: number | null
          id?: string
          is_active?: boolean | null
          name?: string
          target_amount?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      savings_transactions: {
        Row: {
          amount: number
          balance_after: number
          created_at: string | null
          id: string
          pocket_id: string
          type: string
        }
        Insert: {
          amount: number
          balance_after: number
          created_at?: string | null
          id?: string
          pocket_id: string
          type: string
        }
        Update: {
          amount?: number
          balance_after?: number
          created_at?: string | null
          id?: string
          pocket_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "savings_transactions_pocket_id_fkey"
            columns: ["pocket_id"]
            isOneToOne: false
            referencedRelation: "savings_pockets"
            referencedColumns: ["id"]
          },
        ]
      }
      topup_requests: {
        Row: {
          amount: number
          created_at: string | null
          expires_at: string | null
          fulfilled_at: string | null
          fulfilled_by: string | null
          id: string
          message: string | null
          network_id: string | null
          recipient_email: string | null
          recipient_phone: string | null
          requester_name: string | null
          requester_phone: string
          status: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          expires_at?: string | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          message?: string | null
          network_id?: string | null
          recipient_email?: string | null
          recipient_phone?: string | null
          requester_name?: string | null
          requester_phone: string
          status?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          expires_at?: string | null
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          message?: string | null
          network_id?: string | null
          recipient_email?: string | null
          recipient_phone?: string | null
          requester_name?: string | null
          requester_phone?: string
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "topup_requests_network_id_fkey"
            columns: ["network_id"]
            isOneToOne: false
            referencedRelation: "networks"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          amount: number
          created_at: string | null
          currency: string | null
          fee: number | null
          id: string
          metadata: Json | null
          profit: number | null
          reference_id: string | null
          status: string | null
          type: string
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          amount: number
          created_at?: string | null
          currency?: string | null
          fee?: number | null
          id?: string
          metadata?: Json | null
          profit?: number | null
          reference_id?: string | null
          status?: string | null
          type: string
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          amount?: number
          created_at?: string | null
          currency?: string | null
          fee?: number | null
          id?: string
          metadata?: Json | null
          profit?: number | null
          reference_id?: string | null
          status?: string | null
          type?: string
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_loans: {
        Row: {
          amount: number
          applied_at: string | null
          approved_at: string | null
          approved_by: string | null
          disbursed_at: string | null
          due_date: string | null
          id: string
          interest_amount: number | null
          loan_type_id: string | null
          rejection_reason: string | null
          repaid_at: string | null
          status: string | null
          tenure_days: number
          total_payable: number
          user_id: string
        }
        Insert: {
          amount: number
          applied_at?: string | null
          approved_at?: string | null
          approved_by?: string | null
          disbursed_at?: string | null
          due_date?: string | null
          id?: string
          interest_amount?: number | null
          loan_type_id?: string | null
          rejection_reason?: string | null
          repaid_at?: string | null
          status?: string | null
          tenure_days: number
          total_payable: number
          user_id: string
        }
        Update: {
          amount?: number
          applied_at?: string | null
          approved_at?: string | null
          approved_by?: string | null
          disbursed_at?: string | null
          due_date?: string | null
          id?: string
          interest_amount?: number | null
          loan_type_id?: string | null
          rejection_reason?: string | null
          repaid_at?: string | null
          status?: string | null
          tenure_days?: number
          total_payable?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_loans_loan_type_id_fkey"
            columns: ["loan_type_id"]
            isOneToOne: false
            referencedRelation: "loan_types"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallets: {
        Row: {
          balance: number | null
          created_at: string | null
          currency: string | null
          id: string
          is_frozen: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          balance?: number | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_frozen?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          balance?: number | null
          created_at?: string | null
          currency?: string | null
          id?: string
          is_frozen?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "reseller" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "reseller", "user"],
    },
  },
} as const
