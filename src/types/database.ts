export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          updated_at: string | null
          username: string | null
          full_name: string | null
          avatar_url: string | null
          is_anonymous: boolean
          anonymous_username: string | null
          university_email: string
          is_online: boolean
          last_seen: string | null
          created_at: string
        }
        Insert: {
          id: string
          updated_at?: string | null
          username?: string | null
          full_name?: string | null
          avatar_url?: string | null
          is_anonymous?: boolean
          anonymous_username?: string | null
          university_email: string
          is_online?: boolean
          last_seen?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          updated_at?: string | null
          username?: string | null
          full_name?: string | null
          avatar_url?: string | null
          is_anonymous?: boolean
          anonymous_username?: string | null
          university_email?: string
          is_online?: boolean
          last_seen?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      rooms: {
        Row: {
          id: string
          name: string
          description: string | null
          is_private: boolean
          created_by: string
          created_at: string
          updated_at: string | null
          max_participants: number | null
          room_type: 'general' | 'academic' | 'social' | 'anonymous'
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          is_private?: boolean
          created_by: string
          created_at?: string
          updated_at?: string | null
          max_participants?: number | null
          room_type?: 'general' | 'academic' | 'social' | 'anonymous'
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          is_private?: boolean
          created_by?: string
          created_at?: string
          updated_at?: string | null
          max_participants?: number | null
          room_type?: 'general' | 'academic' | 'social' | 'anonymous'
        }
        Relationships: [
          {
            foreignKeyName: "rooms_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
      messages: {
        Row: {
          id: string
          content: string
          user_id: string
          room_id: string
          created_at: string
          updated_at: string | null
          is_edited: boolean
          reply_to_id: string | null
          message_type: 'text' | 'image' | 'file' | 'system'
          metadata: Json | null
        }
        Insert: {
          id?: string
          content: string
          user_id: string
          room_id: string
          created_at?: string
          updated_at?: string | null
          is_edited?: boolean
          reply_to_id?: string | null
          message_type?: 'text' | 'image' | 'file' | 'system'
          metadata?: Json | null
        }
        Update: {
          id?: string
          content?: string
          user_id?: string
          room_id?: string
          created_at?: string
          updated_at?: string | null
          is_edited?: boolean
          reply_to_id?: string | null
          message_type?: 'text' | 'image' | 'file' | 'system'
          metadata?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_reply_to_id_fkey"
            columns: ["reply_to_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          }
        ]
      }
      room_participants: {
        Row: {
          id: string
          room_id: string
          user_id: string
          joined_at: string
          role: 'member' | 'moderator' | 'admin'
          is_muted: boolean
          is_banned: boolean
        }
        Insert: {
          id?: string
          room_id: string
          user_id: string
          joined_at?: string
          role?: 'member' | 'moderator' | 'admin'
          is_muted?: boolean
          is_banned?: boolean
        }
        Update: {
          id?: string
          room_id?: string
          user_id?: string
          joined_at?: string
          role?: 'member' | 'moderator' | 'admin'
          is_muted?: boolean
          is_banned?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "room_participants_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "rooms"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_participants_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}