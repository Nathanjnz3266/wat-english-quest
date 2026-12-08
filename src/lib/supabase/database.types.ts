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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      achievements: {
        Row: {
          criteria: NonNullable<Json>
          description: string | null
          icon: string | null
          id: string
          is_published: boolean
          slug: string
          title: string
          xp_reward: number
        }
        ComputedFields: never
        Insert: {
          criteria?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          is_published?: boolean
          slug: string
          title: string
          xp_reward?: number
        }
        Update: {
          criteria?: NonNullable<Json>
          description?: string | null
          icon?: string | null
          id?: string
          is_published?: boolean
          slug?: string
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      chapter_test_attempts: {
        Row: {
          answers: NonNullable<Json>
          attempt_number: number
          chapter_id: string
          created_at: string
          id: string
          passed: boolean | null
          question_ids: string[]
          score: number | null
          speaking_score: number | null
          started_at: string
          submitted_at: string | null
          user_id: string
          weighted_score: number | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          attempt_number?: number
          chapter_id: string
          created_at?: string
          id?: string
          passed?: boolean | null
          question_ids?: string[]
          score?: number | null
          speaking_score?: number | null
          started_at?: string
          submitted_at?: string | null
          user_id: string
          weighted_score?: number | null
        }
        Update: {
          answers?: NonNullable<Json>
          attempt_number?: number
          chapter_id?: string
          created_at?: string
          id?: string
          passed?: boolean | null
          question_ids?: string[]
          score?: number | null
          speaking_score?: number | null
          started_at?: string
          submitted_at?: string | null
          user_id?: string
          weighted_score?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "chapter_test_attempts_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      chapters: {
        Row: {
          chapter_number: number
          course_id: string
          created_at: string
          description: string | null
          estimated_minutes: number
          id: string
          is_published: boolean
          learning_objectives: NonNullable<Json>
          phase_number: number | null
          sort_order: number
          title: string
          unlock_rule: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chapter_number: number
          course_id: string
          created_at?: string
          description?: string | null
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          learning_objectives?: NonNullable<Json>
          phase_number?: number | null
          sort_order?: number
          title: string
          unlock_rule?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          chapter_number?: number
          course_id?: string
          created_at?: string
          description?: string | null
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          learning_objectives?: NonNullable<Json>
          phase_number?: number | null
          sort_order?: number
          title?: string
          unlock_rule?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chapters_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          course_type: string
          created_at: string
          description: string | null
          estimated_minutes: number | null
          id: string
          is_published: boolean
          language_code: string
          slug: string
          sort_order: number
          support_language_code: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          course_type: string
          created_at?: string
          description?: string | null
          estimated_minutes?: number | null
          id?: string
          is_published?: boolean
          language_code?: string
          slug: string
          sort_order?: number
          support_language_code?: string
          title: string
          updated_at?: string
        }
        Update: {
          course_type?: string
          created_at?: string
          description?: string | null
          estimated_minutes?: number | null
          id?: string
          is_published?: boolean
          language_code?: string
          slug?: string
          sort_order?: number
          support_language_code?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      employer_roles: {
        Row: {
          category: string | null
          duties: NonNullable<Json>
          id: string
          interview_tips: NonNullable<Json>
          is_published: boolean
          overview: string | null
          slug: string
          sort_order: number
          source_urls: string[]
          title: string
          useful_vocabulary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          duties?: NonNullable<Json>
          id?: string
          interview_tips?: NonNullable<Json>
          is_published?: boolean
          overview?: string | null
          slug: string
          sort_order?: number
          source_urls?: string[]
          title: string
          useful_vocabulary?: NonNullable<Json>
        }
        Update: {
          category?: string | null
          duties?: NonNullable<Json>
          id?: string
          interview_tips?: NonNullable<Json>
          is_published?: boolean
          overview?: string | null
          slug?: string
          sort_order?: number
          source_urls?: string[]
          title?: string
          useful_vocabulary?: NonNullable<Json>
        }
        Relationships: []
      }
      learning_sessions: {
        Row: {
          activity_type: string
          duration_seconds: number
          ended_at: string | null
          id: string
          metadata: NonNullable<Json>
          started_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          activity_type?: string
          duration_seconds?: number
          ended_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          started_at?: string
          user_id: string
        }
        Update: {
          activity_type?: string
          duration_seconds?: number
          ended_at?: string | null
          id?: string
          metadata?: NonNullable<Json>
          started_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed_at: string | null
          is_completed: boolean
          last_position: NonNullable<Json>
          lesson_id: string
          progress_percent: number
          started_at: string
          unit_id: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          is_completed?: boolean
          last_position?: NonNullable<Json>
          lesson_id: string
          progress_percent?: number
          started_at?: string
          unit_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          is_completed?: boolean
          last_position?: NonNullable<Json>
          lesson_id?: string
          progress_percent?: number
          started_at?: string
          unit_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_progress_unit_id_fkey"
            columns: ["unit_id"]
            isOneToOne: false
            referencedRelation: "lesson_units"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_units: {
        Row: {
          content: NonNullable<Json>
          estimated_minutes: number
          id: string
          is_published: boolean
          lesson_id: string
          sort_order: number
          title: string
          unit_number: number
          unit_type: string
        }
        ComputedFields: never
        Insert: {
          content?: NonNullable<Json>
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          lesson_id: string
          sort_order?: number
          title: string
          unit_number: number
          unit_type?: string
        }
        Update: {
          content?: NonNullable<Json>
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          lesson_id?: string
          sort_order?: number
          title?: string
          unit_number?: number
          unit_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_units_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      lessons: {
        Row: {
          chapter_id: string
          content: NonNullable<Json>
          created_at: string
          estimated_minutes: number
          id: string
          is_published: boolean
          lesson_number: number
          lesson_type: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          content?: NonNullable<Json>
          created_at?: string
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          lesson_number: number
          lesson_type?: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          chapter_id?: string
          content?: NonNullable<Json>
          created_at?: string
          estimated_minutes?: number
          id?: string
          is_published?: boolean
          lesson_number?: number
          lesson_type?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_answers: {
        Row: {
          answer: NonNullable<Json>
          answered_at: string
          id: string
          question_id: string
          round_id: string
        }
        ComputedFields: never
        Insert: {
          answer: NonNullable<Json>
          answered_at?: string
          id?: string
          question_id: string
          round_id: string
        }
        Update: {
          answer?: NonNullable<Json>
          answered_at?: string
          id?: string
          question_id?: string
          round_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "question_bank"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "practice_answers_round_id_fkey"
            columns: ["round_id"]
            isOneToOne: false
            referencedRelation: "practice_rounds"
            referencedColumns: ["id"]
          },
        ]
      }
      practice_rounds: {
        Row: {
          chapter_id: string
          created_at: string
          id: string
          question_ids: string[]
          round_number: number
          score: number | null
          started_at: string
          status: string
          submitted_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          chapter_id: string
          created_at?: string
          id?: string
          question_ids?: string[]
          round_number: number
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          user_id: string
        }
        Update: {
          chapter_id?: string
          created_at?: string
          id?: string
          question_ids?: string[]
          round_number?: number
          score?: number | null
          started_at?: string
          status?: string
          submitted_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "practice_rounds_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          current_rank: string
          display_name: string | null
          firstname: string | null
          id: string
          last_active_on: string | null
          lastname: string | null
          locale: string
          phone: string | null
          streak_days: number
          updated_at: string
          username: string | null
          xp_total: number
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          current_rank?: string
          display_name?: string | null
          firstname?: string | null
          id: string
          last_active_on?: string | null
          lastname?: string | null
          locale?: string
          phone?: string | null
          streak_days?: number
          updated_at?: string
          username?: string | null
          xp_total?: number
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          current_rank?: string
          display_name?: string | null
          firstname?: string | null
          id?: string
          last_active_on?: string | null
          lastname?: string | null
          locale?: string
          phone?: string | null
          streak_days?: number
          updated_at?: string
          username?: string | null
          xp_total?: number
        }
        Relationships: []
      }
      question_bank: {
        Row: {
          cefr_level: string
          chapter_id: string | null
          course_id: string | null
          created_at: string
          difficulty: number
          explanation_th: string | null
          fingerprint: string | null
          id: string
          is_published: boolean
          media_url: string | null
          prompt_en: string
          prompt_th: string | null
          question_type: string
          skill: string
          source_note: string | null
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          cefr_level?: string
          chapter_id?: string | null
          course_id?: string | null
          created_at?: string
          difficulty?: number
          explanation_th?: string | null
          fingerprint?: string | null
          id?: string
          is_published?: boolean
          media_url?: string | null
          prompt_en: string
          prompt_th?: string | null
          question_type: string
          skill: string
          source_note?: string | null
          tags?: string[]
        }
        Update: {
          cefr_level?: string
          chapter_id?: string | null
          course_id?: string | null
          created_at?: string
          difficulty?: number
          explanation_th?: string | null
          fingerprint?: string | null
          id?: string
          is_published?: boolean
          media_url?: string | null
          prompt_en?: string
          prompt_th?: string | null
          question_type?: string
          skill?: string
          source_note?: string | null
          tags?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "question_bank_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "question_bank_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      question_options: {
        Row: {
          id: string
          option_key: string
          question_id: string
          sort_order: number
          text_en: string
          text_th: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          option_key: string
          question_id: string
          sort_order?: number
          text_en: string
          text_th?: string | null
        }
        Update: {
          id?: string
          option_key?: string
          question_id?: string
          sort_order?: number
          text_en?: string
          text_th?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "question_bank"
            referencedColumns: ["id"]
          },
        ]
      }
      research_sources: {
        Row: {
          accessed_on: string | null
          created_at: string
          expires_on: string | null
          id: string
          is_published: boolean
          organization: string
          reliability: string | null
          source_code: string | null
          source_type: string | null
          summary: string | null
          title: string
          url: string
        }
        ComputedFields: never
        Insert: {
          accessed_on?: string | null
          created_at?: string
          expires_on?: string | null
          id?: string
          is_published?: boolean
          organization: string
          reliability?: string | null
          source_code?: string | null
          source_type?: string | null
          summary?: string | null
          title: string
          url: string
        }
        Update: {
          accessed_on?: string | null
          created_at?: string
          expires_on?: string | null
          id?: string
          is_published?: boolean
          organization?: string
          reliability?: string | null
          source_code?: string | null
          source_type?: string | null
          summary?: string | null
          title?: string
          url?: string
        }
        Relationships: []
      }
      speaking_attempts: {
        Row: {
          attempted_at: string
          chapter_id: string
          feedback: NonNullable<Json>
          id: string
          keyword_coverage: number | null
          mission_number: number
          passed: boolean | null
          transcript: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string
          chapter_id: string
          feedback?: NonNullable<Json>
          id?: string
          keyword_coverage?: number | null
          mission_number: number
          passed?: boolean | null
          transcript?: string | null
          user_id: string
        }
        Update: {
          attempted_at?: string
          chapter_id?: string
          feedback?: NonNullable<Json>
          id?: string
          keyword_coverage?: number | null
          mission_number?: number
          passed?: boolean | null
          transcript?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "speaking_attempts_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
        ]
      }
      user_achievements: {
        Row: {
          achievement_id: string
          unlocked_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          achievement_id: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          achievement_id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_achievements_achievement_id_fkey"
            columns: ["achievement_id"]
            isOneToOne: false
            referencedRelation: "achievements"
            referencedColumns: ["id"]
          },
        ]
      }
      vocabulary_items: {
        Row: {
          audio_url: string | null
          chapter_id: string | null
          created_at: string
          difficulty: number
          example_en: string | null
          example_th: string | null
          id: string
          is_published: boolean
          lesson_id: string | null
          meaning_th: string
          part_of_speech: string | null
          pronunciation: string | null
          tags: string[]
          term: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          chapter_id?: string | null
          created_at?: string
          difficulty?: number
          example_en?: string | null
          example_th?: string | null
          id?: string
          is_published?: boolean
          lesson_id?: string | null
          meaning_th: string
          part_of_speech?: string | null
          pronunciation?: string | null
          tags?: string[]
          term: string
        }
        Update: {
          audio_url?: string | null
          chapter_id?: string | null
          created_at?: string
          difficulty?: number
          example_en?: string | null
          example_th?: string | null
          id?: string
          is_published?: boolean
          lesson_id?: string | null
          meaning_th?: string
          part_of_speech?: string | null
          pronunciation?: string | null
          tags?: string[]
          term?: string
        }
        Relationships: [
          {
            foreignKeyName: "vocabulary_items_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vocabulary_items_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      workplace_scenarios: {
        Row: {
          difficulty: number
          id: string
          is_published: boolean
          response_example_en: string | null
          response_example_th: string | null
          role_id: string | null
          situation_en: string
          situation_th: string | null
          skill_tags: string[]
          task_en: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          difficulty?: number
          id?: string
          is_published?: boolean
          response_example_en?: string | null
          response_example_th?: string | null
          role_id?: string | null
          situation_en: string
          situation_th?: string | null
          skill_tags?: string[]
          task_en?: string | null
          title: string
        }
        Update: {
          difficulty?: number
          id?: string
          is_published?: boolean
          response_example_en?: string | null
          response_example_th?: string | null
          role_id?: string | null
          situation_en?: string
          situation_th?: string | null
          skill_tags?: string[]
          task_en?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "workplace_scenarios_role_id_fkey"
            columns: ["role_id"]
            isOneToOne: false
            referencedRelation: "employer_roles"
            referencedColumns: ["id"]
          },
        ]
      }
      xp_transactions: {
        Row: {
          amount: number
          created_at: string
          id: string
          idempotency_key: string | null
          reason: string
          source_id: string | null
          source_type: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          id?: string
          idempotency_key?: string | null
          reason: string
          source_id?: string | null
          source_type?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          idempotency_key?: string | null
          reason?: string
          source_id?: string | null
          source_type?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_accounts: {
        Args: Record<PropertyKey, never>
        Returns: {
          user_id: string
          email: string | null
          username: string | null
          display_name: string | null
          role: string
          created_at: string
        }[]
      }
      admin_set_account_role: {
        Args: { p_user_id: string; p_role: string }
        Returns: string
      }
      current_account_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
