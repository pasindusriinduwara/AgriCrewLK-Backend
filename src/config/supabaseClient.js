import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("CRITICAL ERROR: Missing Supabase environment variables.");
  process.exit(1); 
}

export const supabase = createClient(supabaseUrl, supabaseKey);

console.log("Supabase client initialized successfully.");