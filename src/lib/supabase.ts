import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://gkwaqrmulsyaljgmbklc.supabase.co'
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdrd2Fxcm11bHN5YWxqZ21ia2xjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NzU1MDAsImV4cCI6MjA3MDU1MTUwMH0.D9ai8mQhkGtorZ96QoybWA4QiBBswNAak8VtS6mDsaQ'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

