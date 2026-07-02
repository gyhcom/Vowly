export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      events: {
        Row: {
          id: string;
          slug: string;
          owner_token: string;
          couple_name: string | null;
          bride_name: string | null;
          groom_name: string | null;
          wedding_date: string | null;
          venue_name: string | null;
          venue_address: string | null;
          greeting_message: string | null;
          theme: string | null;
          cover_image_url: string | null;
          plan: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          slug: string;
          owner_token?: string;
          couple_name?: string | null;
          bride_name?: string | null;
          groom_name?: string | null;
          wedding_date?: string | null;
          venue_name?: string | null;
          venue_address?: string | null;
          greeting_message?: string | null;
          theme?: string | null;
          cover_image_url?: string | null;
          plan?: string | null;
          created_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["events"]["Insert"]>;
        Relationships: [];
      };
      responses: {
        Row: {
          id: string;
          event_id: string | null;
          guest_name: string;
          status: "attending" | "declined" | "unsure";
          plus_one_count: number | null;
          meal_option: string | null;
          message: string | null;
          created_at: string | null;
        };
        Insert: {
          id?: string;
          event_id?: string | null;
          guest_name: string;
          status: "attending" | "declined" | "unsure";
          plus_one_count?: number | null;
          meal_option?: string | null;
          message?: string | null;
          created_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["responses"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "responses_event_id_fkey";
            columns: ["event_id"];
            isOneToOne: false;
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
