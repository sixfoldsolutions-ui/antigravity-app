import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mitecjnfoovbkydvtzrk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1pdGVjam5mb292Ymt5ZHZ0enJrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzOTE2MzAsImV4cCI6MjA3OTk2NzYzMH0.FICdlAEPHQaV94cDe-Kkv1W-2-ZaRvs0S4uqFNGId_A';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
