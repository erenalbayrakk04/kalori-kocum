import { createClient } from '@supabase/supabase-js';

// Ortam değişkenlerinden anahtarları okuyoruz
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL; 
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Supabase Başlatma
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);