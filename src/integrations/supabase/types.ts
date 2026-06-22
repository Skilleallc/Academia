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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      assessment_questions: {
        Row: {
          assessment_id: string
          correct_answer: string
          created_at: string
          id: string
          options: Json | null
          points: number
          question_order: number
          question_text: string
          question_type: string
        }
        Insert: {
          assessment_id: string
          correct_answer: string
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          question_order?: number
          question_text: string
          question_type?: string
        }
        Update: {
          assessment_id?: string
          correct_answer?: string
          created_at?: string
          id?: string
          options?: Json | null
          points?: number
          question_order?: number
          question_text?: string
          question_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          created_at: string
          description: string | null
          id: string
          lesson_id: string
          max_score: number
          skill_category: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          lesson_id: string
          max_score?: number
          skill_category: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          lesson_id?: string
          max_score?: number
          skill_category?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      courses: {
        Row: {
          created_at: string
          description: string | null
          id: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      dimension_events: {
        Row: {
          created_at: string
          delta: number
          dimension: string
          id: string
          source: string
          user_id: string
        }
        Insert: {
          created_at?: string
          delta: number
          dimension: string
          id?: string
          source: string
          user_id: string
        }
        Update: {
          created_at?: string
          delta?: number
          dimension?: string
          id?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
      lessons: {
        Row: {
          content: string | null
          course_id: string
          created_at: string
          id: string
          lesson_order: number
          title: string
          updated_at: string
        }
        Insert: {
          content?: string | null
          course_id: string
          created_at?: string
          id?: string
          lesson_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          content?: string | null
          course_id?: string
          created_at?: string
          id?: string
          lesson_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lessons_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "courses"
            referencedColumns: ["id"]
          },
        ]
      }
      node_catalog: {
        Row: {
          dimension_deltas: Json
          node_id: string
          node_type: string
          path_id: string
          phase: number
          side_quest_id: string | null
          side_quest_xp: number | null
          xp: number
        }
        Insert: {
          dimension_deltas?: Json
          node_id: string
          node_type: string
          path_id: string
          phase: number
          side_quest_id?: string | null
          side_quest_xp?: number | null
          xp?: number
        }
        Update: {
          dimension_deltas?: Json
          node_id?: string
          node_type?: string
          path_id?: string
          phase?: number
          side_quest_id?: string | null
          side_quest_xp?: number | null
          xp?: number
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          category: string
          created_at: string
          dedupe_key: string | null
          dismissed_at: string | null
          icon: string | null
          id: string
          message: string
          metadata: Json
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          action_url?: string | null
          category: string
          created_at?: string
          dedupe_key?: string | null
          dismissed_at?: string | null
          icon?: string | null
          id?: string
          message: string
          metadata?: Json
          read_at?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          action_url?: string | null
          category?: string
          created_at?: string
          dedupe_key?: string | null
          dismissed_at?: string | null
          icon?: string | null
          id?: string
          message?: string
          metadata?: Json
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          account_type: Database["public"]["Enums"]["account_type"]
          archetype: string | null
          behavioral_report_unlocked: boolean
          bio: string | null
          birth_date: string | null
          chosen_class: string | null
          created_at: string
          current_phase: number
          diagnostic_baseline_consistency: number | null
          diagnostic_baseline_execution_capital: number | null
          diagnostic_baseline_global_fluency: number | null
          diagnostic_baseline_market_readiness: number | null
          diagnostic_baseline_ownership: number | null
          diagnostic_baseline_resilience: number | null
          diagnostic_baseline_saved_at: string | null
          diagnostic_baseline_self_knowledge: number | null
          diagnostic_baseline_technical_capital: number | null
          dim_consistency: number
          dim_execution_capital: number
          dim_global_fluency: number
          dim_market_readiness: number
          dim_ownership: number
          dim_resilience: number
          dim_self_knowledge: number
          dim_specialization_depth: number
          dim_tc_it_foundations: number
          dim_tc_stack_relevance: number
          dim_tc_tool_stack: number
          dim_technical_capital: number
          dimensions_updated_at: string | null
          email: string
          github_url: string | null
          id: string
          last_activity_at: string | null
          linkedin_url: string | null
          location: string | null
          phone: string | null
          streak_current: number
          streak_longest: number
          streak_multiplier: number
          target_role_id: string | null
          tc_quiz_completed: boolean
          tc_quiz_completed_at: string | null
          tool_proficiency: Json
          total_xp: number
          updated_at: string
          username: string
        }
        Insert: {
          account_type?: Database["public"]["Enums"]["account_type"]
          archetype?: string | null
          behavioral_report_unlocked?: boolean
          bio?: string | null
          birth_date?: string | null
          chosen_class?: string | null
          created_at?: string
          current_phase?: number
          diagnostic_baseline_consistency?: number | null
          diagnostic_baseline_execution_capital?: number | null
          diagnostic_baseline_global_fluency?: number | null
          diagnostic_baseline_market_readiness?: number | null
          diagnostic_baseline_ownership?: number | null
          diagnostic_baseline_resilience?: number | null
          diagnostic_baseline_saved_at?: string | null
          diagnostic_baseline_self_knowledge?: number | null
          diagnostic_baseline_technical_capital?: number | null
          dim_consistency?: number
          dim_execution_capital?: number
          dim_global_fluency?: number
          dim_market_readiness?: number
          dim_ownership?: number
          dim_resilience?: number
          dim_self_knowledge?: number
          dim_specialization_depth?: number
          dim_tc_it_foundations?: number
          dim_tc_stack_relevance?: number
          dim_tc_tool_stack?: number
          dim_technical_capital?: number
          dimensions_updated_at?: string | null
          email: string
          github_url?: string | null
          id: string
          last_activity_at?: string | null
          linkedin_url?: string | null
          location?: string | null
          phone?: string | null
          streak_current?: number
          streak_longest?: number
          streak_multiplier?: number
          target_role_id?: string | null
          tc_quiz_completed?: boolean
          tc_quiz_completed_at?: string | null
          tool_proficiency?: Json
          total_xp?: number
          updated_at?: string
          username: string
        }
        Update: {
          account_type?: Database["public"]["Enums"]["account_type"]
          archetype?: string | null
          behavioral_report_unlocked?: boolean
          bio?: string | null
          birth_date?: string | null
          chosen_class?: string | null
          created_at?: string
          current_phase?: number
          diagnostic_baseline_consistency?: number | null
          diagnostic_baseline_execution_capital?: number | null
          diagnostic_baseline_global_fluency?: number | null
          diagnostic_baseline_market_readiness?: number | null
          diagnostic_baseline_ownership?: number | null
          diagnostic_baseline_resilience?: number | null
          diagnostic_baseline_saved_at?: string | null
          diagnostic_baseline_self_knowledge?: number | null
          diagnostic_baseline_technical_capital?: number | null
          dim_consistency?: number
          dim_execution_capital?: number
          dim_global_fluency?: number
          dim_market_readiness?: number
          dim_ownership?: number
          dim_resilience?: number
          dim_self_knowledge?: number
          dim_specialization_depth?: number
          dim_tc_it_foundations?: number
          dim_tc_stack_relevance?: number
          dim_tc_tool_stack?: number
          dim_technical_capital?: number
          dimensions_updated_at?: string | null
          email?: string
          github_url?: string | null
          id?: string
          last_activity_at?: string | null
          linkedin_url?: string | null
          location?: string | null
          phone?: string | null
          streak_current?: number
          streak_longest?: number
          streak_multiplier?: number
          target_role_id?: string | null
          tc_quiz_completed?: boolean
          tc_quiz_completed_at?: string | null
          tool_proficiency?: Json
          total_xp?: number
          updated_at?: string
          username?: string
        }
        Relationships: []
      }
      role_market_benchmarks: {
        Row: {
          created_at: string
          id: string
          label: string
          required_tools: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          id: string
          label: string
          required_tools: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          required_tools?: Json
          updated_at?: string
        }
        Relationships: []
      }
      traits: {
        Row: {
          created_at: string
          description: string
          effect_scope: string | null
          effect_type: string
          effect_value: number
          icon: string
          id: string
          name: string
          phase: number
          unlocked_by_boss: string
        }
        Insert: {
          created_at?: string
          description: string
          effect_scope?: string | null
          effect_type: string
          effect_value: number
          icon: string
          id: string
          name: string
          phase: number
          unlocked_by_boss: string
        }
        Update: {
          created_at?: string
          description?: string
          effect_scope?: string | null
          effect_type?: string
          effect_value?: number
          icon?: string
          id?: string
          name?: string
          phase?: number
          unlocked_by_boss?: string
        }
        Relationships: []
      }
      user_assessment_results: {
        Row: {
          assessment_id: string
          completed_at: string
          created_at: string
          id: string
          max_possible_score: number
          percentage_score: number
          score: number
          user_id: string
        }
        Insert: {
          assessment_id: string
          completed_at?: string
          created_at?: string
          id?: string
          max_possible_score?: number
          percentage_score?: number
          score?: number
          user_id: string
        }
        Update: {
          assessment_id?: string
          completed_at?: string
          created_at?: string
          id?: string
          max_possible_score?: number
          percentage_score?: number
          score?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_assessment_results_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      user_boss_progress: {
        Row: {
          attempts: number
          boss_id: string
          completed: boolean
          completed_at: string | null
          created_at: string
          first_attempt_success: boolean
          id: string
          side_quest_completed: boolean
          updated_at: string
          user_id: string
          xp_earned: number
        }
        Insert: {
          attempts?: number
          boss_id: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          first_attempt_success?: boolean
          id?: string
          side_quest_completed?: boolean
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          attempts?: number
          boss_id?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          first_attempt_success?: boolean
          id?: string
          side_quest_completed?: boolean
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      user_experience: {
        Row: {
          created_at: string
          current_level: number
          current_xp: number
          prestige_level: number
          total_xp_earned: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_level?: number
          current_xp?: number
          prestige_level?: number
          total_xp_earned?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_level?: number
          current_xp?: number
          prestige_level?: number
          total_xp_earned?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_node_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          node_id: string
          path_id: string
          phase: number
          status: string
          updated_at: string
          user_id: string
          xp_earned: number
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          node_id: string
          path_id?: string
          phase?: number
          status: string
          updated_at?: string
          user_id: string
          xp_earned?: number
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          node_id?: string
          path_id?: string
          phase?: number
          status?: string
          updated_at?: string
          user_id?: string
          xp_earned?: number
        }
        Relationships: []
      }
      user_phase_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          phase: number
          unlocked_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          phase: number
          unlocked_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          phase?: number
          unlocked_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_progress: {
        Row: {
          category: string
          created_at: string | null
          id: string
          period_month: number
          period_year: number
          updated_at: string | null
          user_id: string
          value: number
        }
        Insert: {
          category: string
          created_at?: string | null
          id?: string
          period_month: number
          period_year: number
          updated_at?: string | null
          user_id: string
          value?: number
        }
        Update: {
          category?: string
          created_at?: string | null
          id?: string
          period_month?: number
          period_year?: number
          updated_at?: string | null
          user_id?: string
          value?: number
        }
        Relationships: []
      }
      user_skills_assessment: {
        Row: {
          created_at: string | null
          id: string
          skill_category: string
          skill_level: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          skill_category: string
          skill_level: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          skill_category?: string
          skill_level?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_traits: {
        Row: {
          id: string
          source_boss_node: string
          trait_id: string
          unlocked_at: string
          user_id: string
        }
        Insert: {
          id?: string
          source_boss_node: string
          trait_id: string
          unlocked_at?: string
          user_id: string
        }
        Update: {
          id?: string
          source_boss_node?: string
          trait_id?: string
          unlocked_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_traits_trait_id_fkey"
            columns: ["trait_id"]
            isOneToOne: false
            referencedRelation: "traits"
            referencedColumns: ["id"]
          },
        ]
      }
      xp_transactions: {
        Row: {
          base_xp: number
          bonus_xp: number
          created_at: string
          final_xp: number
          id: string
          metadata: Json | null
          multiplier: number
          node_id: string
          source: string
          user_id: string
        }
        Insert: {
          base_xp: number
          bonus_xp?: number
          created_at?: string
          final_xp: number
          id?: string
          metadata?: Json | null
          multiplier?: number
          node_id: string
          source: string
          user_id: string
        }
        Update: {
          base_xp?: number
          bonus_xp?: number
          created_at?: string
          final_xp?: number
          id?: string
          metadata?: Json | null
          multiplier?: number
          node_id?: string
          source?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      assessment_questions_safe: {
        Row: {
          assessment_id: string | null
          created_at: string | null
          id: string | null
          options: Json | null
          points: number | null
          question_order: number | null
          question_text: string | null
          question_type: string | null
        }
        Insert: {
          assessment_id?: string | null
          created_at?: string | null
          id?: string | null
          options?: Json | null
          points?: number | null
          question_order?: number | null
          question_text?: string | null
          question_type?: string | null
        }
        Update: {
          assessment_id?: string | null
          created_at?: string | null
          id?: string | null
          options?: Json | null
          points?: number | null
          question_order?: number | null
          question_text?: string | null
          question_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      leaderboard: {
        Row: {
          current_level: number | null
          current_streak: number | null
          id: string | null
          rank: number | null
          total_xp_earned: number | null
          traits_unlocked: number | null
          username: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      _apply_dimension_deltas: {
        Args: { _deltas: Json; _source: string; _user_id: string }
        Returns: undefined
      }
      _clamp_dim: { Args: { _dim: string; _val: number }; Returns: number }
      _dim_floor: { Args: { _dim: string }; Returns: number }
      _recalculate_consistency: {
        Args: { _user_id: string }
        Returns: undefined
      }
      _update_streak: { Args: { _user_id: string }; Returns: undefined }
      apply_diagnostic_baseline: {
        Args: { _archetype: string; _baselines: Json }
        Returns: Json
      }
      award_xp: {
        Args: {
          _has_speed_bonus: boolean
          _is_first_completion: boolean
          _is_perfect_score: boolean
          _node_id: string
          _node_type: string
        }
        Returns: Json
      }
      check_assessment_answer: {
        Args: { _answer: string; _question_id: string }
        Returns: boolean
      }
      complete_boss: {
        Args: { _boss_id: string; _first_attempt?: boolean }
        Returns: Json
      }
      complete_node: { Args: { _node_id: string }; Returns: Json }
      complete_side_quest: {
        Args: { _boss_id: string; _quest_id: string }
        Returns: Json
      }
      dismiss_notification: { Args: { _id: string }; Returns: undefined }
      fail_boss: { Args: { _boss_id: string }; Returns: undefined }
      generate_reminders_for_user: { Args: never; Returns: undefined }
      get_weekly_leaderboard: {
        Args: never
        Returns: {
          current_level: number
          display_name: string
          user_id: string
          weekly_xp: number
        }[]
      }
      mark_all_notifications_read: { Args: never; Returns: undefined }
      mark_notification_read: { Args: { _id: string }; Returns: undefined }
      record_session: { Args: never; Returns: undefined }
      set_archetype: { Args: { _archetype: string }; Returns: undefined }
      submit_assessment: {
        Args: { _answers: Json; _assessment_id: string }
        Returns: Json
      }
      unlock_trait: { Args: { _boss_id: string }; Returns: Json }
    }
    Enums: {
      account_type: "standard" | "premium" | "admin"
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
      account_type: ["standard", "premium", "admin"],
    },
  },
} as const
