import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL ||"https://ullrovmymptgsbbwuldd.supabase.co" ,
  import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVsbHJvdm15bXB0Z3NiYnd1bGRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwNDMzMDIsImV4cCI6MjA4NjYxOTMwMn0.4KUa0ny9bev5TG2hNFl9TR5mjPMl1c9HoTXNH_c2efI"
);
