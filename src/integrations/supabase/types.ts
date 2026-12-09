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
      documents: {
        Row: {
          content_hash: string
          created_at: string
          extracted_text: string
          file_size: number
          file_type: string
          id: string
          pages: NonNullable<Json>
          processing_status: string
          storage_path: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content_hash: string
          created_at?: string
          extracted_text?: string
          file_size: number
          file_type: string
          id?: string
          pages?: NonNullable<Json>
          processing_status?: string
          storage_path: string
          title: string
          user_id: string
        }
        Update: {
          content_hash?: string
          created_at?: string
          extracted_text?: string
          file_size?: number
          file_type?: string
          id?: string
          pages?: NonNullable<Json>
          processing_status?: string
          storage_path?: string
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      learning_tasks: {
        Row: {
          created_at: string
          document_id: string
          estimated_minutes: number
          id: string
          priority: string
          reason: string
          status: string
          title: string
          topic: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          estimated_minutes?: number
          id?: string
          priority: string
          reason: string
          status?: string
          title: string
          topic: string
          user_id: string
        }
        Update: {
          created_at?: string
          document_id?: string
          estimated_minutes?: number
          id?: string
          priority?: string
          reason?: string
          status?: string
          title?: string
          topic?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "learning_tasks_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          organization: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id: string
          organization?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          organization?: string
        }
        Relationships: []
      }
      quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          completed_at: string
          id: string
          percentage: number
          quiz_id: string
          score: number
          submission_id: string
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          completed_at?: string
          id?: string
          percentage: number
          quiz_id: string
          score: number
          submission_id: string
          total_questions: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          completed_at?: string
          id?: string
          percentage?: number
          quiz_id?: string
          score?: number
          submission_id?: string
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      quizzes: {
        Row: {
          created_at: string
          difficulty: string
          document_id: string
          id: string
          questions: NonNullable<Json>
          title: string
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          difficulty: string
          document_id: string
          id?: string
          questions: NonNullable<Json>
          title: string
          total_questions: number
          user_id: string
        }
        Update: {
          created_at?: string
          difficulty?: string
          document_id?: string
          id?: string
          questions?: NonNullable<Json>
          title?: string
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quizzes_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      study_guides: {
        Row: {
          content: NonNullable<Json>
          created_at: string
          document_id: string
          guide_type: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: NonNullable<Json>
          created_at?: string
          document_id: string
          guide_type: string
          id?: string
          user_id: string
        }
        Update: {
          content?: NonNullable<Json>
          created_at?: string
          document_id?: string
          guide_type?: string
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "study_guides_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
      tutor_messages: {
        Row: {
          content: string
          created_at: string
          document_id: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          document_id: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          document_id?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tutor_messages_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      quiz_for_learning: { Args: { p_quiz: string }; Returns: Json }
      submit_learning_quiz: {
        Args: { p_answers: Json; p_quiz: string; p_submission: string }
        Returns: Json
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
