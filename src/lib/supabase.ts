import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not configured. Using fallback data.');
}

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null as any;

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  featured_image_url: string;
  content: string;
  excerpt: string;
  author: string;
  category: string;
  published_date: string;
  updated_date: string;
  meta_title: string;
  meta_description: string;
  meta_keywords: string;
  read_time_minutes: number;
  published: boolean;
}

export interface QuoteRequest {
  id?: string;
  pickup_location: string;
  dropoff_location: string;
  pickup_date: string;
  pickup_time: string;
  selected_vehicle: string;
  passenger_count: number;
  passenger_name: string;
  passenger_email: string;
  passenger_phone: string;
  special_requests?: string;
  needs_nda: boolean;
  protection_consultation: boolean;
  armored_inquiry: boolean;
  status?: string;
  created_at?: string;
}
