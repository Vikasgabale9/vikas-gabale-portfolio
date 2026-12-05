-- Portfolio Analytics & Contact Submissions Schema
-- Privacy-first: stores anonymous visitor/session UUIDs and approximate geo only (never raw IP addresses).

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Analytics Sessions
CREATE TABLE IF NOT EXISTS public.analytics_sessions (
  session_id uuid PRIMARY KEY,
  visitor_id uuid NOT NULL,
  started_at timestamptz NOT NULL DEFAULT now(),
  last_activity_at timestamptz NOT NULL DEFAULT now(),
  ended_at timestamptz,
  page_views integer NOT NULL DEFAULT 1 CHECK (page_views >= 1),
  initial_path text NOT NULL,
  referrer text,
  source_category text NOT NULL DEFAULT 'Direct'
    CHECK (source_category IN ('Google', 'LinkedIn', 'GitHub', 'Direct', 'Other')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device_category text NOT NULL DEFAULT 'Desktop'
    CHECK (device_category IN ('Desktop', 'Mobile', 'Tablet')),
  browser_category text NOT NULL DEFAULT 'Other',
  os_category text NOT NULL DEFAULT 'Other',
  country text,
  city text
);

CREATE INDEX IF NOT EXISTS idx_analytics_sessions_started_at
  ON public.analytics_sessions (started_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_sessions_visitor_activity
  ON public.analytics_sessions (visitor_id, last_activity_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_sessions_source
  ON public.analytics_sessions (source_category);

CREATE INDEX IF NOT EXISTS idx_analytics_sessions_device
  ON public.analytics_sessions (device_category);

-- 2. Analytics Events
CREATE TABLE IF NOT EXISTS public.analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_id uuid NOT NULL,
  session_id uuid NOT NULL REFERENCES public.analytics_sessions(session_id) ON DELETE CASCADE,
  event_type text NOT NULL
    CHECK (event_type IN ('page_view', 'section_view', 'outbound_click', 'resume_download')),
  page_path text NOT NULL,
  page_title text,
  referrer text,
  source_category text NOT NULL DEFAULT 'Direct'
    CHECK (source_category IN ('Google', 'LinkedIn', 'GitHub', 'Direct', 'Other')),
  utm_source text,
  utm_medium text,
  utm_campaign text,
  device_category text NOT NULL DEFAULT 'Desktop'
    CHECK (device_category IN ('Desktop', 'Mobile', 'Tablet')),
  browser_category text NOT NULL DEFAULT 'Other',
  os_category text NOT NULL DEFAULT 'Other',
  country text,
  city text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at
  ON public.analytics_events (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_visitor_created
  ON public.analytics_events (visitor_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_session_created
  ON public.analytics_events (session_id, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_analytics_events_page_created
  ON public.analytics_events (page_path, created_at DESC);

-- 3. Contact Submissions
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160),
  subject text NOT NULL CHECK (char_length(subject) BETWEEN 2 AND 180),
  message text NOT NULL CHECK (char_length(message) BETWEEN 10 AND 4000),
  project_type text,
  budget text,
  timeline text,
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'read', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at
  ON public.contact_submissions (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_contact_submissions_status_created
  ON public.contact_submissions (status, created_at DESC);

-- 4. Admin Allowlist Table (secondary defense-in-depth alongside ADMIN_EMAIL env var)
CREATE TABLE IF NOT EXISTS public.admin_users (
  email text PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- =============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Deny all direct anon/public access. All public writes go through validated
-- Vercel Serverless Functions using the server-side secret key.
-- =============================================================================

ALTER TABLE public.analytics_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.analytics_sessions FROM anon, authenticated;
REVOKE ALL ON public.analytics_events FROM anon, authenticated;
REVOKE ALL ON public.contact_submissions FROM anon, authenticated;
REVOKE ALL ON public.admin_users FROM anon, authenticated;

GRANT ALL ON public.analytics_sessions TO service_role;
GRANT ALL ON public.analytics_events TO service_role;
GRANT ALL ON public.contact_submissions TO service_role;
GRANT ALL ON public.admin_users TO service_role;

-- Optional defensive policy if an authenticated admin ever queries directly:
CREATE POLICY admin_read_sessions ON public.analytics_sessions
  FOR SELECT TO authenticated
  USING (lower(auth.jwt() ->> 'email') IN (SELECT lower(email) FROM public.admin_users));

CREATE POLICY admin_read_events ON public.analytics_events
  FOR SELECT TO authenticated
  USING (lower(auth.jwt() ->> 'email') IN (SELECT lower(email) FROM public.admin_users));

CREATE POLICY admin_manage_contacts ON public.contact_submissions
  FOR ALL TO authenticated
  USING (lower(auth.jwt() ->> 'email') IN (SELECT lower(email) FROM public.admin_users))
  WITH CHECK (lower(auth.jwt() ->> 'email') IN (SELECT lower(email) FROM public.admin_users));
