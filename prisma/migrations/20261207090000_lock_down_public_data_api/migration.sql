-- Personal Schedule uses Auth.js + Prisma over a server-side PostgreSQL connection.
-- It does not use the Supabase browser client or Supabase Auth JWTs.
-- Enable RLS with no client policies and revoke Data API roles: public access is denied,
-- while the server-side postgres/service_role connection continues to bypass RLS.

ALTER TABLE public.app_user ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.category ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_plan ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedule_definition ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.schedule_rule ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_occurrence ENABLE ROW LEVEL SECURITY;

REVOKE ALL PRIVILEGES ON TABLE
  public.app_user,
  public.category,
  public.daily_plan,
  public.schedule_definition,
  public.schedule_rule,
  public.activity_occurrence
FROM PUBLIC, anon, authenticated;

-- Keep future tables created by the migration owner from inheriting broad Data API grants.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES FROM anon, authenticated;
