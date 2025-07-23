import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ypiwiuoxrykjgszjteog.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlwaXdpdW94cnlramdzemp0ZW9nIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMyNzY1NDksImV4cCI6MjA2ODg1MjU0OX0.O_tszcbkqTMbh8xvZXZnbaAuAmyEHjhH8QvnrxTxTpQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
