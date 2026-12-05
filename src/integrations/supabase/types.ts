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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      builder_options: {
        Row: {
          id: string
          image_url: string
          name_en: string
          name_mk: string
          price: number
          sort: number
          step_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          image_url?: string
          name_en?: string
          name_mk?: string
          price?: number
          sort?: number
          step_id: string
        }
        Update: {
          id?: string
          image_url?: string
          name_en?: string
          name_mk?: string
          price?: number
          sort?: number
          step_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "builder_options_step_id_fkey"
            columns: ["step_id"]
            isOneToOne: false
            referencedRelation: "builder_steps"
            referencedColumns: ["id"]
          },
        ]
      }
      builder_steps: {
        Row: {
          id: string
          multi: boolean
          name_en: string
          name_mk: string
          sort: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          multi?: boolean
          name_en?: string
          name_mk?: string
          sort?: number
        }
        Update: {
          id?: string
          multi?: boolean
          name_en?: string
          name_mk?: string
          sort?: number
        }
        Relationships: []
      }
      gift_boxes: {
        Row: {
          active: boolean
          created_at: string
          desc_en: string
          desc_mk: string
          discount_percent: number
          id: string
          image_url: string
          name_en: string
          name_mk: string
          price: number
          sort: number
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          desc_en?: string
          desc_mk?: string
          discount_percent?: number
          id?: string
          image_url?: string
          name_en?: string
          name_mk?: string
          price?: number
          sort?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          desc_en?: string
          desc_mk?: string
          discount_percent?: number
          id?: string
          image_url?: string
          name_en?: string
          name_mk?: string
          price?: number
          sort?: number
        }
        Relationships: []
      }
      orders: {
        Row: {
          address: string
          box_id: string
          created_at: string
          custom_details: Json | null
          customer_name: string
          delivery_date: string | null
          discount_amount: number
          discount_percent: number
          email: string | null
          fulfillment: string
          gift_message: string | null
          id: string
          notes: string | null
          phone: string
          quantity: number
          status: string
          total_price: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          address: string
          box_id: string
          created_at?: string
          custom_details?: Json | null
          customer_name: string
          delivery_date?: string | null
          discount_amount?: number
          discount_percent?: number
          email?: string | null
          fulfillment?: string
          gift_message?: string | null
          id?: string
          notes?: string | null
          phone: string
          quantity?: number
          status?: string
          total_price?: number | null
          user_id?: string | null
        }
        Update: {
          address?: string
          box_id?: string
          created_at?: string
          custom_details?: Json | null
          customer_name?: string
          delivery_date?: string | null
          discount_amount?: number
          discount_percent?: number
          email?: string | null
          fulfillment?: string
          gift_message?: string | null
          id?: string
          notes?: string | null
          phone?: string
          quantity?: number
          status?: string
          total_price?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      shop_settings: {
        Row: {
          custom_discount_percent: number
          delivery_date_enabled: boolean
          email: string
          id: string
          instagram_url: string
          loyalty_discount_enabled: boolean
          loyalty_discount_every: number
          loyalty_discount_percent: number
          phone: string
          pickup_address: string
          quantity_discount_enabled: boolean
          quantity_discount_every: number
          quantity_discount_percent: number
        }
        ComputedFields: never
        Insert: {
          custom_discount_percent?: number
          delivery_date_enabled?: boolean
          email?: string
          id?: string
          instagram_url?: string
          loyalty_discount_enabled?: boolean
          loyalty_discount_every?: number
          loyalty_discount_percent?: number
          phone?: string
          pickup_address?: string
          quantity_discount_enabled?: boolean
          quantity_discount_every?: number
          quantity_discount_percent?: number
        }
        Update: {
          custom_discount_percent?: number
          delivery_date_enabled?: boolean
          email?: string
          id?: string
          instagram_url?: string
          loyalty_discount_enabled?: boolean
          loyalty_discount_every?: number
          loyalty_discount_percent?: number
          phone?: string
          pickup_address?: string
          quantity_discount_enabled?: boolean
          quantity_discount_every?: number
          quantity_discount_percent?: number
        }
        Relationships: []
      }
      site_texts: {
        Row: {
          en: string
          key: string
          mk: string
        }
        ComputedFields: never
        Insert: {
          en?: string
          key: string
          mk?: string
        }
        Update: {
          en?: string
          key?: string
          mk?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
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
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: ["admin", "user"],
    },
  },
} as const
