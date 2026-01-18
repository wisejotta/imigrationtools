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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      booking_requests: {
        Row: {
          airline: string
          arrival_airport: string
          booking_data: Json
          booking_reference: string
          created_at: string
          departure_airport: string
          departure_date: string
          flight_number: string
          id: string
          nationality: string
          paid_at: string | null
          passenger_email: string
          passenger_name: string
          passport_number: string
          payment_link: string | null
          status: Database["public"]["Enums"]["booking_status"]
          transit_airports: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          airline: string
          arrival_airport: string
          booking_data: Json
          booking_reference: string
          created_at?: string
          departure_airport: string
          departure_date: string
          flight_number: string
          id?: string
          nationality: string
          paid_at?: string | null
          passenger_email: string
          passenger_name: string
          passport_number: string
          payment_link?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          transit_airports?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          airline?: string
          arrival_airport?: string
          booking_data?: Json
          booking_reference?: string
          created_at?: string
          departure_airport?: string
          departure_date?: string
          flight_number?: string
          id?: string
          nationality?: string
          paid_at?: string | null
          passenger_email?: string
          passenger_name?: string
          passport_number?: string
          payment_link?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          transit_airports?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          created_at: string
          id: string
          is_read: boolean
          parcel_request_id: string
          recipient_id: string
          sender_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_read?: boolean
          parcel_request_id: string
          recipient_id: string
          sender_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_read?: boolean
          parcel_request_id?: string
          recipient_id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests_public"
            referencedColumns: ["id"]
          },
        ]
      }
      parcel_payments: {
        Row: {
          amount_cents: number
          created_at: string
          currency: string
          id: string
          paid_at: string | null
          parcel_request_id: string
          payment_link: string | null
          released_at: string | null
          sender_id: string
          status: string
          stripe_payment_intent_id: string | null
          traveler_id: string
          updated_at: string
        }
        Insert: {
          amount_cents: number
          created_at?: string
          currency?: string
          id?: string
          paid_at?: string | null
          parcel_request_id: string
          payment_link?: string | null
          released_at?: string | null
          sender_id: string
          status?: string
          stripe_payment_intent_id?: string | null
          traveler_id: string
          updated_at?: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          currency?: string
          id?: string
          paid_at?: string | null
          parcel_request_id?: string
          payment_link?: string | null
          released_at?: string | null
          sender_id?: string
          status?: string
          stripe_payment_intent_id?: string | null
          traveler_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parcel_payments_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parcel_payments_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests_public"
            referencedColumns: ["id"]
          },
        ]
      }
      parcel_requests: {
        Row: {
          created_at: string
          delivered_at: string | null
          delivery_address: string | null
          delivery_location: string
          desired_date: string
          destination_airport: string
          dimensions: string | null
          id: string
          in_transit_at: string | null
          item_category: string
          item_description: string
          notes: string | null
          offered_price: number | null
          origin_airport: string
          picked_up_at: string | null
          pickup_address: string | null
          pickup_location: string
          status: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id: string | null
          updated_at: string
          user_id: string
          weight_kg: number
        }
        Insert: {
          created_at?: string
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_location: string
          desired_date: string
          destination_airport: string
          dimensions?: string | null
          id?: string
          in_transit_at?: string | null
          item_category: string
          item_description: string
          notes?: string | null
          offered_price?: number | null
          origin_airport: string
          picked_up_at?: string | null
          pickup_address?: string | null
          pickup_location: string
          status?: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id?: string | null
          updated_at?: string
          user_id: string
          weight_kg: number
        }
        Update: {
          created_at?: string
          delivered_at?: string | null
          delivery_address?: string | null
          delivery_location?: string
          desired_date?: string
          destination_airport?: string
          dimensions?: string | null
          id?: string
          in_transit_at?: string | null
          item_category?: string
          item_description?: string
          notes?: string | null
          offered_price?: number | null
          origin_airport?: string
          picked_up_at?: string | null
          pickup_address?: string | null
          pickup_location?: string
          status?: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id?: string | null
          updated_at?: string
          user_id?: string
          weight_kg?: number
        }
        Relationships: [
          {
            foreignKeyName: "parcel_requests_traveler_capacity_id_fkey"
            columns: ["traveler_capacity_id"]
            isOneToOne: false
            referencedRelation: "traveler_capacity"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          id_document_url: string | null
          passport_url: string | null
          phone: string | null
          updated_at: string
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          id_document_url?: string | null
          passport_url?: string | null
          phone?: string | null
          updated_at?: string
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          id_document_url?: string | null
          passport_url?: string | null
          phone?: string | null
          updated_at?: string
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
          verified_at?: string | null
        }
        Relationships: []
      }
      reviews: {
        Row: {
          comment: string | null
          created_at: string
          id: string
          parcel_request_id: string
          rating: number
          reviewed_user_id: string
          reviewer_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string
          id?: string
          parcel_request_id: string
          rating: number
          reviewed_user_id: string
          reviewer_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string
          id?: string
          parcel_request_id?: string
          rating?: number
          reviewed_user_id?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_parcel_request_id_fkey"
            columns: ["parcel_request_id"]
            isOneToOne: false
            referencedRelation: "parcel_requests_public"
            referencedColumns: ["id"]
          },
        ]
      }
      traveler_capacity: {
        Row: {
          airline: string
          arrival_airport: string
          capacity_type: Database["public"]["Enums"]["capacity_type"]
          created_at: string
          departure_airport: string
          departure_date: string
          flight_number: string | null
          id: string
          is_active: boolean | null
          max_weight_kg: number | null
          notes: string | null
          price_per_kg: number | null
          transit_airports: string[] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          airline: string
          arrival_airport: string
          capacity_type: Database["public"]["Enums"]["capacity_type"]
          created_at?: string
          departure_airport: string
          departure_date: string
          flight_number?: string | null
          id?: string
          is_active?: boolean | null
          max_weight_kg?: number | null
          notes?: string | null
          price_per_kg?: number | null
          transit_airports?: string[] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          airline?: string
          arrival_airport?: string
          capacity_type?: Database["public"]["Enums"]["capacity_type"]
          created_at?: string
          departure_airport?: string
          departure_date?: string
          flight_number?: string | null
          id?: string
          is_active?: boolean | null
          max_weight_kg?: number | null
          notes?: string | null
          price_per_kg?: number | null
          transit_airports?: string[] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      parcel_requests_public: {
        Row: {
          created_at: string | null
          delivered_at: string | null
          delivery_address: string | null
          delivery_location: string | null
          desired_date: string | null
          destination_airport: string | null
          dimensions: string | null
          id: string | null
          in_transit_at: string | null
          item_category: string | null
          item_description: string | null
          notes: string | null
          offered_price: number | null
          origin_airport: string | null
          picked_up_at: string | null
          pickup_address: string | null
          pickup_location: string | null
          status: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id: string | null
          updated_at: string | null
          user_id: string | null
          weight_kg: number | null
        }
        Insert: {
          created_at?: string | null
          delivered_at?: string | null
          delivery_address?: never
          delivery_location?: string | null
          desired_date?: string | null
          destination_airport?: string | null
          dimensions?: string | null
          id?: string | null
          in_transit_at?: string | null
          item_category?: string | null
          item_description?: string | null
          notes?: string | null
          offered_price?: number | null
          origin_airport?: string | null
          picked_up_at?: string | null
          pickup_address?: never
          pickup_location?: string | null
          status?: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          weight_kg?: number | null
        }
        Update: {
          created_at?: string | null
          delivered_at?: string | null
          delivery_address?: never
          delivery_location?: string | null
          desired_date?: string | null
          destination_airport?: string | null
          dimensions?: string | null
          id?: string | null
          in_transit_at?: string | null
          item_category?: string | null
          item_description?: string | null
          notes?: string | null
          offered_price?: number | null
          origin_airport?: string | null
          picked_up_at?: string | null
          pickup_address?: never
          pickup_location?: string | null
          status?: Database["public"]["Enums"]["parcel_request_status"] | null
          traveler_capacity_id?: string | null
          updated_at?: string | null
          user_id?: string | null
          weight_kg?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "parcel_requests_traveler_capacity_id_fkey"
            columns: ["traveler_capacity_id"]
            isOneToOne: false
            referencedRelation: "traveler_capacity"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles_public: {
        Row: {
          created_at: string | null
          full_name: string | null
          id: string | null
          verification_status:
            | Database["public"]["Enums"]["verification_status"]
            | null
        }
        Insert: {
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
        }
        Update: {
          created_at?: string | null
          full_name?: string | null
          id?: string | null
          verification_status?:
            | Database["public"]["Enums"]["verification_status"]
            | null
        }
        Relationships: []
      }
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
      booking_status: "pending" | "paid" | "cancelled"
      capacity_type: "two_suitcases" | "one_suitcase" | "parcels_only"
      parcel_request_status:
        | "pending"
        | "matched"
        | "in_transit"
        | "delivered"
        | "cancelled"
      verification_status: "pending" | "verified" | "rejected"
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
      app_role: ["admin", "user"],
      booking_status: ["pending", "paid", "cancelled"],
      capacity_type: ["two_suitcases", "one_suitcase", "parcels_only"],
      parcel_request_status: [
        "pending",
        "matched",
        "in_transit",
        "delivered",
        "cancelled",
      ],
      verification_status: ["pending", "verified", "rejected"],
    },
  },
} as const
