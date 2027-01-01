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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      authors: {
        Row: {
          biography: string | null
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          biography?: string | null
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          biography?: string | null
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      blueprint_lessons: {
        Row: {
          blueprint_id: string
          body: NonNullable<Json>
          created_at: string
          estimated_read_minutes: number | null
          exercise: Json | null
          id: string
          key_takeaways: NonNullable<Json>
          lesson_number: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          blueprint_id: string
          body?: NonNullable<Json>
          created_at?: string
          estimated_read_minutes?: number | null
          exercise?: Json | null
          id?: string
          key_takeaways?: NonNullable<Json>
          lesson_number: number
          title: string
          updated_at?: string
        }
        Update: {
          blueprint_id?: string
          body?: NonNullable<Json>
          created_at?: string
          estimated_read_minutes?: number | null
          exercise?: Json | null
          id?: string
          key_takeaways?: NonNullable<Json>
          lesson_number?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blueprint_lessons_blueprint_id_fkey"
            columns: ["blueprint_id"]
            isOneToOne: false
            referencedRelation: "blueprints"
            referencedColumns: ["id"]
          },
        ]
      }
      blueprints: {
        Row: {
          book_id: string | null
          category_id: string | null
          cover_image_path: string | null
          created_at: string
          difficulty: string
          estimated_read_minutes: number | null
          id: string
          language: Database["public"]["Enums"]["content_language"]
          published_at: string | null
          slug: string
          status: Database["public"]["Enums"]["content_status"]
          subtitle: string | null
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          book_id?: string | null
          category_id?: string | null
          cover_image_path?: string | null
          created_at?: string
          difficulty?: string
          estimated_read_minutes?: number | null
          id?: string
          language?: Database["public"]["Enums"]["content_language"]
          published_at?: string | null
          slug: string
          status?: Database["public"]["Enums"]["content_status"]
          subtitle?: string | null
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          book_id?: string | null
          category_id?: string | null
          cover_image_path?: string | null
          created_at?: string
          difficulty?: string
          estimated_read_minutes?: number | null
          id?: string
          language?: Database["public"]["Enums"]["content_language"]
          published_at?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["content_status"]
          subtitle?: string | null
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "blueprints_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blueprints_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      book_chapters: {
        Row: {
          book_id: string
          chapter_number: number
          content: NonNullable<Json>
          created_at: string
          estimated_read_minutes: number | null
          id: string
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          chapter_number: number
          content?: NonNullable<Json>
          created_at?: string
          estimated_read_minutes?: number | null
          id?: string
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          book_id?: string
          chapter_number?: number
          content?: NonNullable<Json>
          created_at?: string
          estimated_read_minutes?: number | null
          id?: string
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "book_chapters_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      book_tags: {
        Row: {
          book_id: string
          tag: string
        }
        ComputedFields: never
        Insert: {
          book_id: string
          tag: string
        }
        Update: {
          book_id?: string
          tag?: string
        }
        Relationships: [
          {
            foreignKeyName: "book_tags_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
        ]
      }
      bookmarks: {
        Row: {
          blueprint_id: string | null
          book_id: string | null
          chapter_id: string | null
          created_at: string
          id: string
          label: string | null
          lesson_id: string | null
          note: string | null
          position: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          created_at?: string
          id?: string
          label?: string | null
          lesson_id?: string | null
          note?: string | null
          position?: NonNullable<Json>
          user_id: string
        }
        Update: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          created_at?: string
          id?: string
          label?: string | null
          lesson_id?: string | null
          note?: string | null
          position?: NonNullable<Json>
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "bookmarks_blueprint_id_fkey"
            columns: ["blueprint_id"]
            isOneToOne: false
            referencedRelation: "blueprints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookmarks_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookmarks_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "book_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bookmarks_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "blueprint_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      books: {
        Row: {
          author_id: string | null
          category_id: string | null
          cover_image_path: string | null
          created_at: string
          description: string | null
          estimated_read_minutes: number | null
          id: string
          isbn: string | null
          language: Database["public"]["Enums"]["content_language"]
          page_count: number | null
          publication_year: number | null
          published_at: string | null
          slug: string
          status: Database["public"]["Enums"]["content_status"]
          subtitle: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          category_id?: string | null
          cover_image_path?: string | null
          created_at?: string
          description?: string | null
          estimated_read_minutes?: number | null
          id?: string
          isbn?: string | null
          language?: Database["public"]["Enums"]["content_language"]
          page_count?: number | null
          publication_year?: number | null
          published_at?: string | null
          slug: string
          status?: Database["public"]["Enums"]["content_status"]
          subtitle?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          category_id?: string | null
          cover_image_path?: string | null
          created_at?: string
          description?: string | null
          estimated_read_minutes?: number | null
          id?: string
          isbn?: string | null
          language?: Database["public"]["Enums"]["content_language"]
          page_count?: number | null
          publication_year?: number | null
          published_at?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["content_status"]
          subtitle?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "books_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "authors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "books_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          language: Database["public"]["Enums"]["content_language"]
          name: string
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          language?: Database["public"]["Enums"]["content_language"]
          name: string
          slug: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          language?: Database["public"]["Enums"]["content_language"]
          name?: string
          slug?: string
        }
        Relationships: []
      }
      highlights: {
        Row: {
          blueprint_id: string | null
          book_id: string | null
          chapter_id: string | null
          color: string
          created_at: string
          id: string
          lesson_id: string | null
          note: string | null
          position: NonNullable<Json>
          selected_text: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          color?: string
          created_at?: string
          id?: string
          lesson_id?: string | null
          note?: string | null
          position?: NonNullable<Json>
          selected_text: string
          user_id: string
        }
        Update: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          color?: string
          created_at?: string
          id?: string
          lesson_id?: string | null
          note?: string | null
          position?: NonNullable<Json>
          selected_text?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "highlights_blueprint_id_fkey"
            columns: ["blueprint_id"]
            isOneToOne: false
            referencedRelation: "blueprints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "highlights_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "highlights_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "book_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "highlights_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "blueprint_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          preferred_language: Database["public"]["Enums"]["content_language"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id: string
          preferred_language?: Database["public"]["Enums"]["content_language"]
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          preferred_language?: Database["public"]["Enums"]["content_language"]
          updated_at?: string
        }
        Relationships: []
      }
      reading_progress: {
        Row: {
          blueprint_id: string | null
          book_id: string | null
          chapter_id: string | null
          completed_at: string | null
          created_at: string
          id: string
          last_position: NonNullable<Json>
          last_read_at: string
          lesson_id: string | null
          progress_percent: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          last_position?: NonNullable<Json>
          last_read_at?: string
          lesson_id?: string | null
          progress_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          blueprint_id?: string | null
          book_id?: string | null
          chapter_id?: string | null
          completed_at?: string | null
          created_at?: string
          id?: string
          last_position?: NonNullable<Json>
          last_read_at?: string
          lesson_id?: string | null
          progress_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reading_progress_blueprint_id_fkey"
            columns: ["blueprint_id"]
            isOneToOne: false
            referencedRelation: "blueprints"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reading_progress_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reading_progress_chapter_id_fkey"
            columns: ["chapter_id"]
            isOneToOne: false
            referencedRelation: "book_chapters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reading_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "blueprint_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      user_library: {
        Row: {
          added_at: string
          book_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          added_at?: string
          book_id: string
          user_id: string
        }
        Update: {
          added_at?: string
          book_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_library_book_id_fkey"
            columns: ["book_id"]
            isOneToOne: false
            referencedRelation: "books"
            referencedColumns: ["id"]
          },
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
      content_language: "en" | "so"
      content_status: "draft" | "review" | "published" | "archived"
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
      content_language: ["en", "so"],
      content_status: ["draft", "review", "published", "archived"],
    },
  },
} as const
