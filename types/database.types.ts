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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          content: string | null
          created_at: string | null
          end_time: string
          id: string
          title: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string | null
          end_time: string
          id?: string
          title: string
        }
        Update: {
          content?: string | null
          created_at?: string | null
          end_time?: string
          id?: string
          title?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      attendance_change_requests: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by: string | null
          from_status: Database["public"]["Enums"]["attendanceStatus"]
          id: string
          reason: string | null
          rehearsal_id: number
          reject_reason: string | null
          requested_by: string
          status: Database["public"]["Enums"]["attendanceChangeRequestStatus"]
          target_user_id: string
          to_status: Database["public"]["Enums"]["attendanceStatus"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          from_status: Database["public"]["Enums"]["attendanceStatus"]
          id?: string
          reason?: string | null
          rehearsal_id: number
          reject_reason?: string | null
          requested_by: string
          status?: Database["public"]["Enums"]["attendanceChangeRequestStatus"]
          target_user_id: string
          to_status: Database["public"]["Enums"]["attendanceStatus"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          from_status?: Database["public"]["Enums"]["attendanceStatus"]
          id?: string
          reason?: string | null
          rehearsal_id?: number
          reject_reason?: string | null
          requested_by?: string
          status?: Database["public"]["Enums"]["attendanceChangeRequestStatus"]
          target_user_id?: string
          to_status?: Database["public"]["Enums"]["attendanceStatus"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_change_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_decided_by_fkey"
            columns: ["decided_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_rehearsal_id_fkey"
            columns: ["rehearsal_id"]
            isOneToOne: false
            referencedRelation: "rehearsals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_requested_by_fkey"
            columns: ["requested_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_change_requests_target_user_id_fkey"
            columns: ["target_user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      attendances: {
        Row: {
          id: number
          rehearsal_id: number
          sign_in_time: string | null
          status: Database["public"]["Enums"]["attendanceStatus"] | null
          updated_at: string | null
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: never
          rehearsal_id: number
          sign_in_time?: string | null
          status?: Database["public"]["Enums"]["attendanceStatus"] | null
          updated_at?: string | null
          updated_by?: string | null
          user_id: string
        }
        Update: {
          id?: never
          rehearsal_id?: number
          sign_in_time?: string | null
          status?: Database["public"]["Enums"]["attendanceStatus"] | null
          updated_at?: string | null
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendances_rehearsal_id_fkey"
            columns: ["rehearsal_id"]
            isOneToOne: false
            referencedRelation: "rehearsals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendances_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendances_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendances_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendances_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      client_error_logs: {
        Row: {
          app_version: string | null
          client_id: string
          created_at: string
          detail: Json | null
          event: string
          id: number
          level: string
          message: string | null
          page: string | null
          platform: string | null
          received_at: string
          source: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_version?: string | null
          client_id?: string
          created_at?: string
          detail?: Json | null
          event: string
          id?: never
          level?: string
          message?: string | null
          page?: string | null
          platform?: string | null
          received_at?: string
          source: string
          user_id?: string | null
        }
        Update: {
          app_version?: string | null
          client_id?: string
          created_at?: string
          detail?: Json | null
          event?: string
          id?: never
          level?: string
          message?: string | null
          page?: string | null
          platform?: string | null
          received_at?: string
          source?: string
          user_id?: string | null
        }
        Relationships: []
      }
      feedback: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          is_anonymous: boolean
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_anonymous?: boolean
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_anonymous?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "feedback_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      import_config: {
        Row: {
          field_mapping: NonNullable<Json>
          id: number
          instrument_map: NonNullable<Json>
          updated_at: string | null
          year: number
        }
        ComputedFields: never
        Insert: {
          field_mapping?: NonNullable<Json>
          id?: number
          instrument_map?: NonNullable<Json>
          updated_at?: string | null
          year?: number
        }
        Update: {
          field_mapping?: NonNullable<Json>
          id?: number
          instrument_map?: NonNullable<Json>
          updated_at?: string | null
          year?: number
        }
        Relationships: []
      }
      instrument_principals: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          instrument: string
          principal_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          instrument: string
          principal_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          instrument?: string
          principal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "instrument_principals_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instrument_principals_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instrument_principals_instrument_fkey"
            columns: ["instrument"]
            isOneToOne: true
            referencedRelation: "sections"
            referencedColumns: ["name"]
          },
          {
            foreignKeyName: "instrument_principals_principal_id_fkey"
            columns: ["principal_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instrument_principals_principal_id_fkey"
            columns: ["principal_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      leadership_positions: {
        Row: {
          appointed_at: string
          appointed_by: string | null
          position: Database["public"]["Enums"]["leadershipPosition"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          appointed_at?: string
          appointed_by?: string | null
          position: Database["public"]["Enums"]["leadershipPosition"]
          user_id: string
        }
        Update: {
          appointed_at?: string
          appointed_by?: string | null
          position?: Database["public"]["Enums"]["leadershipPosition"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leadership_positions_appointed_by_fkey"
            columns: ["appointed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leadership_positions_appointed_by_fkey"
            columns: ["appointed_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leadership_positions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leadership_positions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      leave_requests: {
        Row: {
          attachment_url: string | null
          created_at: string
          id: string
          reason: string
          rehearsal_id: number
          reject_reason: string | null
          status: Database["public"]["Enums"]["leaveStatus"]
          target_status: Database["public"]["Enums"]["attendanceStatus"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          created_at?: string
          id?: string
          reason: string
          rehearsal_id: number
          reject_reason?: string | null
          status?: Database["public"]["Enums"]["leaveStatus"]
          target_status?: Database["public"]["Enums"]["attendanceStatus"]
          updated_at?: string
          user_id: string
        }
        Update: {
          attachment_url?: string | null
          created_at?: string
          id?: string
          reason?: string
          rehearsal_id?: number
          reject_reason?: string | null
          status?: Database["public"]["Enums"]["leaveStatus"]
          target_status?: Database["public"]["Enums"]["attendanceStatus"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "leave_requests_rehearsal_id_fkey"
            columns: ["rehearsal_id"]
            isOneToOne: false
            referencedRelation: "rehearsals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leave_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      lunar_month_starts: {
        Row: {
          day_count: number
          is_leap: boolean
          lunar_year: number
          month: number
          start_date: string
        }
        ComputedFields: never
        Insert: {
          day_count: number
          is_leap?: boolean
          lunar_year: number
          month: number
          start_date: string
        }
        Update: {
          day_count?: number
          is_leap?: boolean
          lunar_year?: number
          month?: number
          start_date?: string
        }
        Relationships: []
      }
      member_info: {
        Row: {
          college: string | null
          created_at: string | null
          email: string | null
          full_name: string
          grade: string | null
          id: string
          instrument_code: number | null
          instrument_name: string | null
        }
        ComputedFields: never
        Insert: {
          college?: string | null
          created_at?: string | null
          email?: string | null
          full_name: string
          grade?: string | null
          id?: string
          instrument_code?: number | null
          instrument_name?: string | null
        }
        Update: {
          college?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string
          grade?: string | null
          id?: string
          instrument_code?: number | null
          instrument_name?: string | null
        }
        Relationships: []
      }
      member_reactions: {
        Row: {
          flowers_count: number
          likes_count: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          flowers_count?: number
          likes_count?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          flowers_count?: number
          likes_count?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "member_reactions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          category: Database["public"]["Enums"]["notificationCategory"]
          content: string
          created_at: string
          id: string
          kind: string | null
          meta: Json | null
          read_at: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category: Database["public"]["Enums"]["notificationCategory"]
          content: string
          created_at?: string
          id?: string
          kind?: string | null
          meta?: Json | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          category?: Database["public"]["Enums"]["notificationCategory"]
          content?: string
          created_at?: string
          id?: string
          kind?: string | null
          meta?: Json | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          author_id: string
          contact_info: string | null
          content: string | null
          created_at: string | null
          current_sections: string | null
          id: string
          image_url: string | null
          is_locked: boolean
          locked_by: string | null
          missing_sections: string | null
          title: string
          type: Database["public"]["Enums"]["postType"]
        }
        ComputedFields: never
        Insert: {
          author_id: string
          contact_info?: string | null
          content?: string | null
          created_at?: string | null
          current_sections?: string | null
          id?: string
          image_url?: string | null
          is_locked?: boolean
          locked_by?: string | null
          missing_sections?: string | null
          title: string
          type?: Database["public"]["Enums"]["postType"]
        }
        Update: {
          author_id?: string
          contact_info?: string | null
          content?: string | null
          created_at?: string | null
          current_sections?: string | null
          id?: string
          image_url?: string | null
          is_locked?: boolean
          locked_by?: string | null
          missing_sections?: string | null
          title?: string
          type?: Database["public"]["Enums"]["postType"]
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      president_capabilities: {
        Row: {
          capability: string
          granted_at: string
          granted_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capability: string
          granted_at?: string
          granted_by?: string | null
          user_id: string
        }
        Update: {
          capability?: string
          granted_at?: string
          granted_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "president_capabilities_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "president_capabilities_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "president_capabilities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "president_capabilities_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          birthday: string | null
          college: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          hide_birthday: boolean
          hide_college: boolean
          hide_email: boolean
          hide_join_date: boolean
          hide_phone: boolean
          id: string
          instrument: string | null
          is_in_orchestra: boolean | null
          is_principal: boolean
          is_section_leader: boolean
          join_date: string | null
          phone_number: string | null
          role: Database["public"]["Enums"]["profileRole"] | null
          session_started_at: string | null
          session_token: string | null
          status: Database["public"]["Enums"]["profileStatus"] | null
          wechat_openid: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          birthday?: string | null
          college?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          hide_birthday?: boolean
          hide_college?: boolean
          hide_email?: boolean
          hide_join_date?: boolean
          hide_phone?: boolean
          id: string
          instrument?: string | null
          is_in_orchestra?: boolean | null
          is_principal?: boolean
          is_section_leader?: boolean
          join_date?: string | null
          phone_number?: string | null
          role?: Database["public"]["Enums"]["profileRole"] | null
          session_started_at?: string | null
          session_token?: string | null
          status?: Database["public"]["Enums"]["profileStatus"] | null
          wechat_openid?: string | null
        }
        Update: {
          avatar_url?: string | null
          birthday?: string | null
          college?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          hide_birthday?: boolean
          hide_college?: boolean
          hide_email?: boolean
          hide_join_date?: boolean
          hide_phone?: boolean
          id?: string
          instrument?: string | null
          is_in_orchestra?: boolean | null
          is_principal?: boolean
          is_section_leader?: boolean
          join_date?: string | null
          phone_number?: string | null
          role?: Database["public"]["Enums"]["profileRole"] | null
          session_started_at?: string | null
          session_token?: string | null
          status?: Database["public"]["Enums"]["profileStatus"] | null
          wechat_openid?: string | null
        }
        Relationships: []
      }
      rehearsal_locations: {
        Row: {
          active: boolean
          address: string | null
          created_at: string
          id: string
          lat: number
          lng: number
          name: string
          radius_m: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          lat: number
          lng: number
          name: string
          radius_m?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          lat?: number
          lng?: number
          name?: string
          radius_m?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      rehearsal_repertoire: {
        Row: {
          content: string | null
          created_at: string
          id: string
          rehearsal_id: number
          sheet_music_id: string | null
          sort_order: number
          title: string
        }
        ComputedFields: never
        Insert: {
          content?: string | null
          created_at?: string
          id?: string
          rehearsal_id: number
          sheet_music_id?: string | null
          sort_order?: number
          title: string
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: string
          rehearsal_id?: number
          sheet_music_id?: string | null
          sort_order?: number
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "rehearsal_repertoire_rehearsal_id_fkey"
            columns: ["rehearsal_id"]
            isOneToOne: false
            referencedRelation: "rehearsals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rehearsal_repertoire_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rehearsal_repertoire_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["score_id"]
          },
          {
            foreignKeyName: "rehearsal_repertoire_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["score_id"]
          },
        ]
      }
      rehearsals: {
        Row: {
          checkin_lat: number | null
          checkin_lng: number | null
          checkin_radius_m: number | null
          created_at: string | null
          date: string | null
          end_time: string | null
          id: number
          location: string | null
          repertoire: string | null
          sign_in_code: string | null
          start_time: string | null
          target_section: string[] | null
          time: string | null
          title: string | null
          type: string | null
          updated_at: string
          updated_fields: string | null
        }
        ComputedFields: never
        Insert: {
          checkin_lat?: number | null
          checkin_lng?: number | null
          checkin_radius_m?: number | null
          created_at?: string | null
          date?: string | null
          end_time?: string | null
          id?: never
          location?: string | null
          repertoire?: string | null
          sign_in_code?: string | null
          start_time?: string | null
          target_section?: string[] | null
          time?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string
          updated_fields?: string | null
        }
        Update: {
          checkin_lat?: number | null
          checkin_lng?: number | null
          checkin_radius_m?: number | null
          created_at?: string | null
          date?: string | null
          end_time?: string | null
          id?: never
          location?: string | null
          repertoire?: string | null
          sign_in_code?: string | null
          start_time?: string | null
          target_section?: string[] | null
          time?: string | null
          title?: string | null
          type?: string | null
          updated_at?: string
          updated_fields?: string | null
        }
        Relationships: []
      }
      schedule_groups: {
        Row: {
          author_id: string | null
          created_at: string | null
          id: string
          monthly_day: number | null
          monthly_end_month: number | null
          monthly_end_year: number | null
          monthly_start_month: number | null
          monthly_start_year: number | null
          repeat_mode: string
          title: string
          updated_at: string | null
          weekly_day: number | null
          weekly_end_date: string | null
          weekly_end_month: number | null
          weekly_end_week: number | null
          weekly_end_year: number | null
          weekly_start_date: string | null
          weekly_start_month: number | null
          weekly_start_week: number | null
          weekly_start_year: number | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string | null
          id?: string
          monthly_day?: number | null
          monthly_end_month?: number | null
          monthly_end_year?: number | null
          monthly_start_month?: number | null
          monthly_start_year?: number | null
          repeat_mode: string
          title: string
          updated_at?: string | null
          weekly_day?: number | null
          weekly_end_date?: string | null
          weekly_end_month?: number | null
          weekly_end_week?: number | null
          weekly_end_year?: number | null
          weekly_start_date?: string | null
          weekly_start_month?: number | null
          weekly_start_week?: number | null
          weekly_start_year?: number | null
        }
        Update: {
          author_id?: string | null
          created_at?: string | null
          id?: string
          monthly_day?: number | null
          monthly_end_month?: number | null
          monthly_end_year?: number | null
          monthly_start_month?: number | null
          monthly_start_year?: number | null
          repeat_mode?: string
          title?: string
          updated_at?: string | null
          weekly_day?: number | null
          weekly_end_date?: string | null
          weekly_end_month?: number | null
          weekly_end_week?: number | null
          weekly_end_year?: number | null
          weekly_start_date?: string | null
          weekly_start_month?: number | null
          weekly_start_week?: number | null
          weekly_start_year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "schedule_groups_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedule_groups_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_notification_deliveries: {
        Row: {
          created_at: string
          occurrence_date: string
          schedule_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          occurrence_date: string
          schedule_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          occurrence_date?: string
          schedule_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_notification_deliveries_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "scheduled_notifications"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_notification_deliveries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_notification_deliveries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      scheduled_notifications: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          enabled: boolean
          id: string
          kind: string
          lunar_day: number | null
          lunar_day_last: boolean
          lunar_month: number | null
          repeat_yearly: boolean
          send_at: string | null
          send_time: string
          sent_at: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          kind: string
          lunar_day?: number | null
          lunar_day_last?: boolean
          lunar_month?: number | null
          repeat_yearly?: boolean
          send_at?: string | null
          send_time?: string
          sent_at?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          enabled?: boolean
          id?: string
          kind?: string
          lunar_day?: number | null
          lunar_day_last?: boolean
          lunar_month?: number | null
          repeat_yearly?: boolean
          send_at?: string | null
          send_time?: string
          sent_at?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "scheduled_notifications_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "scheduled_notifications_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      schedules: {
        Row: {
          author_id: string | null
          created_at: string | null
          end_time: string | null
          group_id: string | null
          id: number
          rehearsal_id: number | null
          start_time: string
          title: string | null
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string | null
          end_time?: string | null
          group_id?: string | null
          id?: never
          rehearsal_id?: number | null
          start_time: string
          title?: string | null
        }
        Update: {
          author_id?: string | null
          created_at?: string | null
          end_time?: string | null
          group_id?: string | null
          id?: never
          rehearsal_id?: number | null
          start_time?: string
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "schedules_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedules_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedules_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "schedule_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "schedules_rehearsal_id_fkey"
            columns: ["rehearsal_id"]
            isOneToOne: false
            referencedRelation: "rehearsals"
            referencedColumns: ["id"]
          },
        ]
      }
      section_group_members: {
        Row: {
          group_name: string
          member_name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          group_name: string
          member_name: string
          sort_order: number
        }
        Update: {
          group_name?: string
          member_name?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "section_group_members_group_name_fkey"
            columns: ["group_name"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["name"]
          },
          {
            foreignKeyName: "section_group_members_member_name_fkey"
            columns: ["member_name"]
            isOneToOne: false
            referencedRelation: "sections"
            referencedColumns: ["name"]
          },
        ]
      }
      section_leaders: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          leader_id: string
          section: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          leader_id: string
          section: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          leader_id?: string
          section?: string
        }
        Relationships: [
          {
            foreignKeyName: "section_leaders_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_leaders_assigned_by_fkey"
            columns: ["assigned_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_leaders_leader_id_fkey"
            columns: ["leader_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_leaders_leader_id_fkey"
            columns: ["leader_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_leaders_section_fkey"
            columns: ["section"]
            isOneToOne: true
            referencedRelation: "sections"
            referencedColumns: ["name"]
          },
        ]
      }
      section_member_preferences: {
        Row: {
          preferred_sub_part: number | null
          updated_at: string
          updated_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          preferred_sub_part?: number | null
          updated_at?: string
          updated_by?: string | null
          user_id: string
        }
        Update: {
          preferred_sub_part?: number | null
          updated_at?: string
          updated_by?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "section_member_preferences_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_member_preferences_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_member_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "section_member_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sections: {
        Row: {
          can_lead: boolean
          can_principal: boolean
          created_at: string
          kind: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          can_lead?: boolean
          can_principal?: boolean
          created_at?: string
          kind: string
          name: string
          sort_order: number
        }
        Update: {
          can_lead?: boolean
          can_principal?: boolean
          created_at?: string
          kind?: string
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      sheet_music: {
        Row: {
          composer: string | null
          created_at: string | null
          created_by: string | null
          id: string
          notes: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          composer?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          notes?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          composer?: string | null
          created_at?: string | null
          created_by?: string | null
          id?: string
          notes?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_annotation_history: {
        Row: {
          file_id: string
          page: number
          replaced_at: string
          strokes: NonNullable<Json>
          user_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          file_id: string
          page: number
          replaced_at?: string
          strokes: NonNullable<Json>
          user_id: string
          version?: never
        }
        Update: {
          file_id?: string
          page?: number
          replaced_at?: string
          strokes?: NonNullable<Json>
          user_id?: string
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_annotation_history_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_history_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
        ]
      }
      sheet_music_annotation_shares: {
        Row: {
          created_at: string
          display_name: string
          id: string
          owner_id: string | null
          owner_name: string
          source_file_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id?: string
          owner_id?: string | null
          owner_name: string
          source_file_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          owner_id?: string | null
          owner_name?: string
          source_file_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_annotation_shares_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_source_file_id_fkey"
            columns: ["source_file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_source_file_id_fkey"
            columns: ["source_file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
        ]
      }
      sheet_music_annotations: {
        Row: {
          file_id: string
          page: number
          strokes: NonNullable<Json>
          updated_at: string
          user_id: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          file_id: string
          page: number
          strokes?: NonNullable<Json>
          updated_at?: string
          user_id: string
          version?: never
        }
        Update: {
          file_id?: string
          page?: number
          strokes?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_annotations_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotations_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
        ]
      }
      sheet_music_files: {
        Row: {
          created_at: string | null
          file_name: string
          file_size: number | null
          id: string
          instrument: string | null
          page_count: number | null
          part_id: string | null
          storage_path: string
          sub_parts: number[]
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_name: string
          file_size?: number | null
          id?: string
          instrument?: string | null
          page_count?: number | null
          part_id?: string | null
          storage_path: string
          sub_parts?: number[]
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_size?: number | null
          id?: string
          instrument?: string | null
          page_count?: number | null
          part_id?: string | null
          storage_path?: string
          sub_parts?: number[]
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_files_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_files_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_parts: {
        Row: {
          created_at: string | null
          id: string
          section: string
          sheet_music_id: string | null
          sort_order: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          section: string
          sheet_music_id?: string | null
          sort_order?: number | null
        }
        Update: {
          created_at?: string | null
          id?: string
          section?: string
          sheet_music_id?: string | null
          sort_order?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_parts_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_parts_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["score_id"]
          },
          {
            foreignKeyName: "sheet_music_parts_sheet_music_id_fkey"
            columns: ["sheet_music_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["score_id"]
          },
        ]
      }
      sheet_music_print_copies: {
        Row: {
          copies: number
          file_id: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          copies: number
          file_id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          copies?: number
          file_id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_print_copies_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: true
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_print_copies_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: true
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
          {
            foreignKeyName: "sheet_music_print_copies_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_print_copies_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_share_annotation_history: {
        Row: {
          page: number
          replaced_at: string
          replaced_by: string | null
          share_id: string
          strokes: NonNullable<Json>
          version: string
        }
        ComputedFields: never
        Insert: {
          page: number
          replaced_at?: string
          replaced_by?: string | null
          share_id: string
          strokes: NonNullable<Json>
          version?: never
        }
        Update: {
          page?: number
          replaced_at?: string
          replaced_by?: string | null
          share_id?: string
          strokes?: NonNullable<Json>
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_share_annotation_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotation_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotation_history_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["share_id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotation_history_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_shares"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_share_annotations: {
        Row: {
          page: number
          share_id: string
          source_page_count: number | null
          strokes: NonNullable<Json>
          updated_at: string
          updated_by: string | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          page: number
          share_id: string
          source_page_count?: number | null
          strokes?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          version?: never
        }
        Update: {
          page?: number
          share_id?: string
          source_page_count?: number | null
          strokes?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_share_annotations_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["share_id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotations_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_shares"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotations_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_share_annotations_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_share_user_annotation_history: {
        Row: {
          page: number
          replaced_at: string
          share_id: string
          strokes: NonNullable<Json>
          user_id: string
          version: string
        }
        ComputedFields: never
        Insert: {
          page: number
          replaced_at?: string
          share_id: string
          strokes: NonNullable<Json>
          user_id: string
          version?: never
        }
        Update: {
          page?: number
          replaced_at?: string
          share_id?: string
          strokes?: NonNullable<Json>
          user_id?: string
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_share_user_annotation_history_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["share_id"]
          },
          {
            foreignKeyName: "sheet_music_share_user_annotation_history_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_shares"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_share_user_annotations: {
        Row: {
          page: number
          share_id: string
          strokes: NonNullable<Json>
          updated_at: string
          user_id: string
          version: string | null
        }
        ComputedFields: never
        Insert: {
          page: number
          share_id: string
          strokes?: NonNullable<Json>
          updated_at?: string
          user_id: string
          version?: never
        }
        Update: {
          page?: number
          share_id?: string
          strokes?: NonNullable<Json>
          updated_at?: string
          user_id?: string
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_share_user_annotations_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_share_files"
            referencedColumns: ["share_id"]
          },
          {
            foreignKeyName: "sheet_music_share_user_annotations_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_annotation_shares"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_shared_annotation_history: {
        Row: {
          file_id: string
          page: number
          replaced_at: string
          replaced_by: string | null
          strokes: NonNullable<Json>
          version: string
        }
        ComputedFields: never
        Insert: {
          file_id: string
          page: number
          replaced_at?: string
          replaced_by?: string | null
          strokes: NonNullable<Json>
          version?: never
        }
        Update: {
          file_id?: string
          page?: number
          replaced_at?: string
          replaced_by?: string | null
          strokes?: NonNullable<Json>
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_shared_annotation_history_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotation_history_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotation_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotation_history_replaced_by_fkey"
            columns: ["replaced_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_shared_annotations: {
        Row: {
          file_id: string
          page: number
          source_page_count: number | null
          strokes: NonNullable<Json>
          updated_at: string
          updated_by: string | null
          version: string | null
        }
        ComputedFields: never
        Insert: {
          file_id: string
          page: number
          source_page_count?: number | null
          strokes?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          version?: never
        }
        Update: {
          file_id?: string
          page?: number
          source_page_count?: number | null
          strokes?: NonNullable<Json>
          updated_at?: string
          updated_by?: string | null
          version?: never
        }
        Relationships: [
          {
            foreignKeyName: "sheet_music_shared_annotations_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotations_file_id_fkey"
            columns: ["file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotations_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_shared_annotations_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      system_notifications: {
        Row: {
          content: string
          created_at: string
          id: string
          publisher_id: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          publisher_id?: string | null
          title: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          publisher_id?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "system_notifications_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "system_notifications_publisher_id_fkey"
            columns: ["publisher_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
        ]
      }
      user_devices: {
        Row: {
          created_at: string
          deleted_at: string | null
          device_id: string
          last_seen_at: string
          name: string
          platform: string | null
          token: string
          trusted: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          device_id: string
          last_seen_at?: string
          name?: string
          platform?: string | null
          token?: string
          trusted?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          device_id?: string
          last_seen_at?: string
          name?: string
          platform?: string | null
          token?: string
          trusted?: boolean
          user_id?: string
        }
        Relationships: []
      }
      verification_codes: {
        Row: {
          code: string
          created_at: string | null
          expires_at: string
          id: number
          purpose: string
          target_email: string
          used: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          expires_at: string
          id?: never
          purpose: string
          target_email: string
          used?: boolean | null
          user_id: string
        }
        Update: {
          code?: string
          created_at?: string | null
          expires_at?: string
          id?: never
          purpose?: string
          target_email?: string
          used?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      profiles_roster: {
        Row: {
          avatar_url: string | null
          birthday: string | null
          college: string | null
          created_at: string | null
          email: string | null
          flowers_count: number | null
          full_name: string | null
          hide_birthday: boolean | null
          hide_college: boolean | null
          hide_email: boolean | null
          hide_join_date: boolean | null
          hide_phone: boolean | null
          id: string | null
          instrument: string | null
          is_in_orchestra: boolean | null
          is_principal: boolean | null
          is_section_leader: boolean | null
          join_date: string | null
          leadership_position:
            | Database["public"]["Enums"]["leadershipPosition"]
            | null
          likes_count: number | null
          phone_number: string | null
          role: Database["public"]["Enums"]["profileRole"] | null
          status: Database["public"]["Enums"]["profileStatus"] | null
        }
        ComputedFields: never
        Relationships: []
      }
      sheet_music_annotation_share_files: {
        Row: {
          created_at: string | null
          file_name: string | null
          file_size: number | null
          owner_id: string | null
          owner_name: string | null
          page_count: number | null
          part_id: string | null
          score_id: string | null
          section: string | null
          share_id: string | null
          source_file_id: string | null
          storage_path: string | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "sheet_music_annotation_shares_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles_roster"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_source_file_id_fkey"
            columns: ["source_file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_files"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sheet_music_annotation_shares_source_file_id_fkey"
            columns: ["source_file_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_shared_score_files"
            referencedColumns: ["file_id"]
          },
          {
            foreignKeyName: "sheet_music_files_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "sheet_music_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      sheet_music_shared_score_files: {
        Row: {
          annotated_pages: number | null
          file_id: string | null
          file_instrument: string | null
          file_name: string | null
          page_count: number | null
          score_id: string | null
          section: string | null
          source_page_count: number | null
          sub_parts: number[] | null
          title: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      add_member_reactions: {
        Args: { p_flowers?: number; p_likes?: number; p_target_user_id: string }
        Returns: Json
      }
      admin_assign_leadership_position: {
        Args: {
          p_actor_id: string
          p_position: Database["public"]["Enums"]["leadershipPosition"]
          p_user_id: string
        }
        Returns: undefined
      }
      admin_decide_attendance_change_request: {
        Args: {
          p_actor_id: string
          p_approve: boolean
          p_force: boolean
          p_reject_reason: string
          p_request_id: string
        }
        Returns: Json
      }
      admin_grant_capability: {
        Args: { p_actor_id: string; p_capability: string; p_user_id: string }
        Returns: undefined
      }
      admin_remove_leadership_position: {
        Args: {
          p_actor_id: string
          p_position: Database["public"]["Enums"]["leadershipPosition"]
          p_user_id: string
        }
        Returns: undefined
      }
      admin_remove_president: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: undefined
      }
      admin_remove_principal: {
        Args: { p_actor_id: string; p_instrument: string }
        Returns: undefined
      }
      admin_remove_principal_checked: {
        Args: {
          p_actor_id: string
          p_expected_principal_id: string
          p_instrument: string
        }
        Returns: undefined
      }
      admin_remove_section_leader: {
        Args: { p_actor_id: string; p_section: string }
        Returns: undefined
      }
      admin_remove_section_leader_checked: {
        Args: {
          p_actor_id: string
          p_expected_leader_id: string
          p_section: string
        }
        Returns: undefined
      }
      admin_remove_vice_president: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: undefined
      }
      admin_revoke_capability: {
        Args: { p_actor_id: string; p_capability: string; p_user_id: string }
        Returns: undefined
      }
      admin_set_president: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: undefined
      }
      admin_set_principal: {
        Args: {
          p_actor_id: string
          p_instrument: string
          p_principal_id: string
        }
        Returns: undefined
      }
      admin_set_section_leader: {
        Args: { p_actor_id: string; p_leader_id: string; p_section: string }
        Returns: undefined
      }
      admin_set_vice_president: {
        Args: { p_actor_id: string; p_user_id: string }
        Returns: undefined
      }
      archive_share_user_annotation: {
        Args: { p_page: number; p_share_id: string; p_strokes: Json }
        Returns: undefined
      }
      archive_shared_sheet_music_annotation: {
        Args: { p_file_id: string; p_page: number; p_strokes: Json }
        Returns: undefined
      }
      archive_sheet_music_annotation: {
        Args: { p_file_id: string; p_page: number; p_strokes: Json }
        Returns: undefined
      }
      assert_admin_actor: { Args: { p_actor_id: string }; Returns: undefined }
      can_edit_shared_annotation: {
        Args: { p_file_id: string }
        Returns: boolean
      }
      can_manage_member_attendance: {
        Args: { p_member: string }
        Returns: boolean
      }
      can_manage_rehearsal_attendance: {
        Args: { p_rehearsal_id: number }
        Returns: boolean
      }
      can_manage_sheet_music: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      can_push_shared_annotation: {
        Args: { p_share_id: string }
        Returns: boolean
      }
      can_set_preference: { Args: { p_member: string }; Returns: boolean }
      can_view_member_attendance: {
        Args: { p_member: string }
        Returns: boolean
      }
      can_view_rehearsal_attendance: {
        Args: { p_rehearsal_id: number }
        Returns: boolean
      }
      cancel_attendance_change_request: {
        Args: { p_request_id: string }
        Returns: undefined
      }
      cancel_leave_on_sign_in: {
        Args: { p_rehearsal_id: number }
        Returns: {
          attachment_path: string
          previous_status: Database["public"]["Enums"]["leaveStatus"]
          request_id: string
          status: Database["public"]["Enums"]["leaveStatus"]
        }[]
      }
      check_data_versions: { Args: Record<PropertyKey, never>; Returns: Json }
      check_email_taken: {
        Args: { p_email: string; p_exclude_user_id: string }
        Returns: boolean
      }
      cleanup_client_error_logs: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      compute_rehearsal_attendance: {
        Args: { p_rehearsal_id: number }
        Returns: {
          status: Database["public"]["Enums"]["attendanceStatus"]
          user_id: string
        }[]
      }
      create_attendance_change_request: {
        Args: {
          p_reason?: string
          p_rehearsal_id: number
          p_target_user_id: string
          p_to_status: Database["public"]["Enums"]["attendanceStatus"]
        }
        Returns: string
      }
      create_rehearsal_with_repertoire: {
        Args: { p_pieces?: Json; p_rehearsal: Json }
        Returns: number
      }
      create_shared_annotation_share: {
        Args: { p_source_file_id: string }
        Returns: {
          created: boolean
          display_name: string
          share_id: string
        }[]
      }
      decide_attendance_change_request_core: {
        Args: {
          p_actor_id: string
          p_approve: boolean
          p_force: boolean
          p_reject_reason: string
          p_request_id: string
        }
        Returns: Json
      }
      delete_device: {
        Args: { p_device_id: string; p_self_device_id: string }
        Returns: undefined
      }
      delete_schedule_booking: {
        Args: { p_reason?: string; p_schedule_id: number }
        Returns: Json
      }
      dispatch_scheduled_notifications: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      ensure_attendance_roster: {
        Args: { p_rehearsal_ids?: number[] }
        Returns: number
      }
      fill_attendance_roster: {
        Args: { p_rehearsal_ids?: number[] }
        Returns: number
      }
      get_my_profile_entry: {
        Args: Record<PropertyKey, never>
        Returns: {
          email: string
          full_name: string
          status: Database["public"]["Enums"]["profileStatus"]
        }[]
      }
      get_my_session: {
        Args: Record<PropertyKey, never>
        Returns: {
          session_started_at: string
          session_token: string
        }[]
      }
      get_my_session_v2: {
        Args: { p_device_id: string }
        Returns: {
          deleted_at: string
          last_seen_at: string
          token: string
          trusted: boolean
        }[]
      }
      get_score_print_plan: {
        Args: { p_score_id: string }
        Returns: {
          assigned_members: number
          auto_copies: number
          copies: number
          file_id: string
          file_name: string
          file_size: number
          kind: string
          manual_copies: number
          part_id: string
          section: string
          section_members: number
          storage_path: string
          sub_parts: number[]
        }[]
      }
      get_section_leave_requests: {
        Args: { p_include_canceled?: boolean; p_rehearsal_id?: number }
        Returns: {
          created_at: string
          rehearsal_id: number
          request_id: string
          status: Database["public"]["Enums"]["leaveStatus"]
          user_id: string
        }[]
      }
      has_capability: { Args: { p_capability: string }; Returns: boolean }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_valid_sub_parts: { Args: { nums: number[] }; Returns: boolean }
      led_sections: { Args: { p_leader: string }; Returns: string[] }
      list_my_devices: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          device_id: string
          last_seen_at: string
          name: string
          platform: string
          trusted: boolean
        }[]
      }
      list_rehearsal_locations: {
        Args: Record<PropertyKey, never>
        Returns: {
          address: string
          id: string
          lat: number
          lng: number
          name: string
          radius_m: number
        }[]
      }
      log_client_errors: { Args: { rows: Json }; Returns: undefined }
      my_capabilities: { Args: Record<PropertyKey, never>; Returns: string[] }
      my_leadership_position: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      my_leadership_roles: {
        Args: Record<PropertyKey, never>
        Returns: {
          role: string
          scope: string
        }[]
      }
      my_managed_sections: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      president_attendance_export: {
        Args: {
          p_end_date?: string
          p_rehearsal_id?: number
          p_start_date?: string
        }
        Returns: {
          email: string
          full_name: string
          instrument: string
          is_in_orchestra: boolean
          rehearsal_end: string
          rehearsal_id: number
          rehearsal_location: string
          rehearsal_repertoire: string
          rehearsal_start: string
          rehearsal_title: string
          rehearsal_type: string
          sign_in_time: string
          status: Database["public"]["Enums"]["attendanceStatus"]
          updated_at: string
          user_id: string
        }[]
      }
      president_capability_keys: {
        Args: Record<PropertyKey, never>
        Returns: string[]
      }
      president_decide_attendance_change_request: {
        Args: {
          p_approve: boolean
          p_force?: boolean
          p_reject_reason?: string
          p_request_id: string
        }
        Returns: Json
      }
      president_decide_leave_request: {
        Args: {
          p_approve: boolean
          p_reject_reason?: string
          p_request_id: string
        }
        Returns: Json
      }
      president_decide_membership_request: {
        Args: { p_approve: boolean; p_user_id: string }
        Returns: Json
      }
      president_delete_announcement: { Args: { p_id: string }; Returns: Json }
      president_delete_rehearsal: {
        Args: { p_rehearsal_id: number }
        Returns: Json
      }
      president_list_attendance_change_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          decided_at: string
          from_status: Database["public"]["Enums"]["attendanceStatus"]
          reason: string
          rehearsal_end: string
          rehearsal_id: number
          rehearsal_location: string
          rehearsal_repertoire: string
          rehearsal_start: string
          rehearsal_title: string
          rehearsal_type: string
          reject_reason: string
          request_id: string
          requested_by: string
          requester_instrument: string
          requester_name: string
          status: Database["public"]["Enums"]["attendanceChangeRequestStatus"]
          target_instrument: string
          target_name: string
          target_user_id: string
          to_status: Database["public"]["Enums"]["attendanceStatus"]
        }[]
      }
      president_list_leave_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          attachment_url: string
          created_at: string
          reason: string
          rehearsal_end: string
          rehearsal_id: number
          rehearsal_location: string
          rehearsal_repertoire: string
          rehearsal_start: string
          rehearsal_title: string
          rehearsal_type: string
          reject_reason: string
          request_id: string
          status: Database["public"]["Enums"]["leaveStatus"]
          target_status: Database["public"]["Enums"]["attendanceStatus"]
          user_id: string
          user_instrument: string
          user_name: string
        }[]
      }
      president_list_membership_requests: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          full_name: string
          instrument: string
          user_id: string
        }[]
      }
      president_pending_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          attendance_change_pending: number
          leave_pending: number
          membership_pending: number
        }[]
      }
      president_publish_announcement: {
        Args: {
          p_content: string
          p_end_time: string
          p_replace_active?: boolean
          p_title: string
        }
        Returns: Json
      }
      president_require_capability: {
        Args: { p_capability: string }
        Returns: undefined
      }
      president_update_announcement: {
        Args: {
          p_content: string
          p_end_time: string
          p_id: string
          p_title: string
        }
        Returns: Json
      }
      president_update_attendance: {
        Args: {
          p_rehearsal_id: number
          p_status: Database["public"]["Enums"]["attendanceStatus"]
          p_user_id: string
        }
        Returns: Json
      }
      president_update_rehearsal: {
        Args: { p_pieces?: Json; p_rehearsal: Json; p_rehearsal_id: number }
        Returns: Json
      }
      principal_instruments: {
        Args: { p_principal: string }
        Returns: string[]
      }
      push_share_user_annotation: {
        Args: {
          p_expected_version?: string
          p_page: number
          p_share_id: string
          p_strokes: Json
        }
        Returns: {
          ok: boolean
          strokes: Json
          version: string
        }[]
      }
      push_shared_annotation: {
        Args: {
          p_expected_version?: string
          p_page: number
          p_share_id: string
          p_strokes: Json
        }
        Returns: {
          ok: boolean
          strokes: Json
          version: string
        }[]
      }
      push_shared_sheet_music_annotation: {
        Args: {
          p_expected_version?: string
          p_file_id: string
          p_page: number
          p_strokes: Json
        }
        Returns: {
          ok: boolean
          strokes: Json
          version: string
        }[]
      }
      push_sheet_music_annotation: {
        Args: {
          p_expected_version?: string
          p_file_id: string
          p_page: number
          p_strokes: Json
        }
        Returns: {
          ok: boolean
          strokes: Json
          version: string
        }[]
      }
      rehearsal_is_upcoming: {
        Args: { p_end: string; p_start: string }
        Returns: boolean
      }
      save_rehearsal_repertoire: {
        Args: { p_pieces: Json; p_rehearsal_id: number }
        Returns: undefined
      }
      set_device_trust: {
        Args: {
          p_device_id: string
          p_self_device_id: string
          p_trusted: boolean
        }
        Returns: undefined
      }
      set_member_preference: {
        Args: { p_member: string; p_sub_part: number }
        Returns: undefined
      }
      set_print_copies: {
        Args: { p_copies: number; p_file_id: string }
        Returns: undefined
      }
      sign_in_attendance_location: {
        Args: {
          p_accuracy?: number
          p_lat: number
          p_lng: number
          p_rehearsal_id: number
        }
        Returns: {
          id: number
          rehearsal_id: number
          sign_in_time: string
          status: Database["public"]["Enums"]["attendanceStatus"]
          user_id: string
        }[]
      }
      touch_session: {
        Args: Record<PropertyKey, never>
        Returns: {
          session_started_at: string
          session_token: string
        }[]
      }
      touch_session_v2: {
        Args: { p_device_id: string; p_name?: string; p_platform?: string }
        Returns: {
          token: string
          trusted: boolean
        }[]
      }
      trim_sheet_music_annotation_history: {
        Args: {
          p_file_id: string
          p_keep?: number
          p_page: number
          p_user_id: string
        }
        Returns: undefined
      }
      trim_sheet_music_share_annotation_history: {
        Args: { p_keep?: number; p_page: number; p_share_id: string }
        Returns: undefined
      }
      trim_sheet_music_share_user_annotation_history: {
        Args: {
          p_keep?: number
          p_page: number
          p_share_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      trim_sheet_music_shared_annotation_history: {
        Args: { p_file_id: string; p_keep?: number; p_page: number }
        Returns: undefined
      }
      update_attendance_change_request: {
        Args: {
          p_reason?: string
          p_request_id: string
          p_to_status: Database["public"]["Enums"]["attendanceStatus"]
        }
        Returns: undefined
      }
    }
    Enums: {
      attendanceChangeRequestStatus:
        | "pending"
        | "approved"
        | "rejected"
        | "canceled"
      attendanceStatus: "present" | "late" | "absent" | "excused" | "exempt"
      leadershipPosition: "president" | "vice_president"
      leaveStatus:
        | "pending"
        | "approved"
        | "rejected"
        | "withdrawn"
        | "canceled"
      notificationCategory:
        | "attendance"
        | "activity"
        | "system"
        | "section_leave"
      postType: "ensemble" | "gathering"
      profileRole: "member" | "admin" | "score_manager"
      profileStatus: "pending" | "approved" | "rejected"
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
      attendanceChangeRequestStatus: [
        "pending",
        "approved",
        "rejected",
        "canceled",
      ],
      attendanceStatus: ["present", "late", "absent", "excused", "exempt"],
      leadershipPosition: ["president", "vice_president"],
      leaveStatus: ["pending", "approved", "rejected", "withdrawn", "canceled"],
      notificationCategory: [
        "attendance",
        "activity",
        "system",
        "section_leave",
      ],
      postType: ["ensemble", "gathering"],
      profileRole: ["member", "admin", "score_manager"],
      profileStatus: ["pending", "approved", "rejected"],
    },
  },
} as const
