-- Private portfolio analytics schema. Apply using the Supabase SQL editor or CLI after review.
-- No authenticated or anonymous browser role receives table access; server functions use the
-- Supabase secret/service-role credential and explicitly verify admin membership.
create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique check (length(email) between 3 and 320),
  role text not null default 'admin' check (role in ('admin', 'viewer')),
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.analytics_sessions (
  id uuid primary key default gen_random_uuid(),
  visitor_key uuid not null,
  started_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  ended_at timestamptz,
  page_count integer not null default 0 check (page_count >= 0),
  referrer_source text not null default 'Direct' check (referrer_source in ('Google','LinkedIn','GitHub','Direct','Other')),
  device_category text not null default 'desktop' check (device_category in ('desktop','mobile','tablet')),
  browser_category text not null default 'Other' check (length(browser_category) <= 40),
  operating_system text not null default 'Other' check (length(operating_system) <= 40),
  country_code text check (country_code is null or country_code ~ '^[A-Z]{2}$'),
  city text check (city is null or length(city) <= 100),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (ended_at is null or ended_at >= started_at),
  check (last_seen_at >= started_at)
);

create table if not exists public.analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null unique,
  session_id uuid not null references public.analytics_sessions(id) on delete cascade,
  visitor_key uuid not null,
  event_type text not null check (event_type = 'page_view'),
  page_path text not null check (page_path ~ '^/[^?#]*$' and length(page_path) <= 500),
  page_title text check (page_title is null or length(page_title) <= 200),
  referrer_source text not null check (referrer_source in ('Google','LinkedIn','GitHub','Direct','Other')),
  sanitized_referrer text check (sanitized_referrer is null or length(sanitized_referrer) <= 200),
  utm_source text check (utm_source is null or length(utm_source) <= 100),
  utm_medium text check (utm_medium is null or length(utm_medium) <= 100),
  utm_campaign text check (utm_campaign is null or length(utm_campaign) <= 100),
  device_category text not null check (device_category in ('desktop','mobile','tablet')),
  browser_category text not null check (length(browser_category) <= 40),
  operating_system text not null check (length(operating_system) <= 40),
  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique,
  name text not null check (length(btrim(name)) between 1 and 120),
  email text not null check (length(email) between 3 and 320),
  subject text not null check (length(btrim(subject)) between 1 and 200),
  message text not null check (length(btrim(message)) between 1 and 5000),
  status text not null default 'new' check (status in ('new','read','archived')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references public.admin_users(user_id) on delete set null
);

-- Durable, short-retention abuse-control buckets store only a keyed digest, never an IP.
create table if not exists public.api_rate_limits (
  bucket_key text primary key check (length(bucket_key) = 64),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count >= 0),
  expires_at timestamptz not null
);

create index if not exists analytics_sessions_visitor_seen_idx on public.analytics_sessions(visitor_key, last_seen_at desc);
create index if not exists analytics_sessions_started_idx on public.analytics_sessions(started_at desc);
create index if not exists analytics_events_time_idx on public.analytics_events(occurred_at desc);
create index if not exists analytics_events_session_time_idx on public.analytics_events(session_id, occurred_at desc);
create index if not exists analytics_events_page_time_idx on public.analytics_events(page_path, occurred_at desc);
create index if not exists analytics_events_source_time_idx on public.analytics_events(referrer_source, occurred_at desc);
create index if not exists contact_submissions_created_idx on public.contact_submissions(created_at desc);
create index if not exists contact_submissions_status_created_idx on public.contact_submissions(status, created_at desc);
create index if not exists api_rate_limits_expiry_idx on public.api_rate_limits(expires_at);

alter table public.admin_users enable row level security;
alter table public.analytics_sessions enable row level security;
alter table public.analytics_events enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.api_rate_limits enable row level security;

-- Intentionally no policies for anon/authenticated on analytics, contacts, or rate limits.
-- Admin records are also closed to browser roles: API functions check membership server-side.
revoke all on public.admin_users, public.analytics_sessions, public.analytics_events,
  public.contact_submissions, public.api_rate_limits from anon, authenticated;

create or replace function public.consume_api_rate_limit(
  p_bucket_key text, p_limit integer, p_window_seconds integer
) returns boolean language plpgsql security definer set search_path = '' as $$
declare current_row public.api_rate_limits%rowtype;
begin
  if p_bucket_key !~ '^[a-f0-9]{64}$' or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'invalid rate limit parameters';
  end if;
  insert into public.api_rate_limits(bucket_key, window_started_at, request_count, expires_at)
  values (p_bucket_key, now(), 1, now() + make_interval(secs => p_window_seconds))
  on conflict (bucket_key) do nothing;
  select * into current_row from public.api_rate_limits where bucket_key = p_bucket_key for update;
  if current_row.expires_at <= now() then
    update public.api_rate_limits set window_started_at = now(), request_count = 1,
      expires_at = now() + make_interval(secs => p_window_seconds) where bucket_key = p_bucket_key;
    return true;
  end if;
  if current_row.request_count >= p_limit then return false; end if;
  update public.api_rate_limits set request_count = request_count + 1 where bucket_key = p_bucket_key;
  return true;
end $$;

create or replace function public.record_analytics_page_view(
  p_visitor_key uuid, p_session_hint uuid, p_event_id uuid, p_page_path text,
  p_page_title text, p_referrer_source text, p_sanitized_referrer text,
  p_utm_source text, p_utm_medium text, p_utm_campaign text,
  p_device_category text, p_browser_category text, p_operating_system text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare active_session uuid; inserted_event uuid;
begin
  -- Serialize events for a visitor, so concurrent tabs cannot create parallel active sessions.
  perform pg_advisory_xact_lock(hashtextextended(p_visitor_key::text, 0));
  select id into active_session from public.analytics_sessions
    where visitor_key = p_visitor_key and last_seen_at > now() - interval '30 minutes'
    order by last_seen_at desc limit 1 for update;
  if active_session is null then
    active_session := coalesce(p_session_hint, gen_random_uuid());
    insert into public.analytics_sessions(id, visitor_key, started_at, last_seen_at,
      page_count, referrer_source, device_category, browser_category, operating_system)
    values (active_session, p_visitor_key, now(), now(), 0, p_referrer_source,
      p_device_category, p_browser_category, p_operating_system)
    on conflict (id) do update set visitor_key = excluded.visitor_key
      where public.analytics_sessions.visitor_key = excluded.visitor_key;
  else
    update public.analytics_sessions set last_seen_at = now(), ended_at = null, updated_at = now()
      where id = active_session;
  end if;
  insert into public.analytics_events(event_id, session_id, visitor_key, event_type,
    page_path, page_title, referrer_source, sanitized_referrer, utm_source, utm_medium,
    utm_campaign, device_category, browser_category, operating_system, occurred_at)
  values (p_event_id, active_session, p_visitor_key, 'page_view', p_page_path, p_page_title,
    p_referrer_source, p_sanitized_referrer, p_utm_source, p_utm_medium, p_utm_campaign,
    p_device_category, p_browser_category, p_operating_system, now())
  on conflict (event_id) do nothing returning id into inserted_event;
  if inserted_event is not null then
    update public.analytics_sessions set page_count = page_count + 1, last_seen_at = now(), updated_at = now()
      where id = active_session;
  end if;
  return active_session;
end $$;

create or replace function public.admin_dashboard_stats(p_start timestamptz, p_end timestamptz)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare result jsonb;
begin
  if p_end <= p_start or p_end - p_start > interval '367 days' then raise exception 'invalid date range'; end if;
  select jsonb_build_object(
    'pageViews', (select count(*) from public.analytics_events e where e.occurred_at >= p_start and e.occurred_at < p_end),
    'uniqueVisitors', (select count(distinct e.visitor_key) from public.analytics_events e where e.occurred_at >= p_start and e.occurred_at < p_end),
    'returningVisitors', (select count(distinct e.visitor_key) from public.analytics_events e where e.occurred_at >= p_start and e.occurred_at < p_end and exists (select 1 from public.analytics_events old where old.visitor_key=e.visitor_key and old.occurred_at < p_start)),
    'sessions', (select count(distinct e.session_id) from public.analytics_events e where e.occurred_at >= p_start and e.occurred_at < p_end),
    'avgPagesPerSession', coalesce((select round(count(*)::numeric / nullif(count(distinct e.session_id),0),2) from public.analytics_events e where e.occurred_at >= p_start and e.occurred_at < p_end),0),
    'inquiries', (select count(*) from public.contact_submissions c where c.created_at >= p_start and c.created_at < p_end),
    'newInquiries', (select count(*) from public.contact_submissions c where c.status='new' and c.created_at >= p_start and c.created_at < p_end),
    'daily', coalesce((select jsonb_agg(x order by x.day) from (select to_char(date_trunc('day',occurred_at at time zone 'Asia/Kolkata'),'YYYY-MM-DD') day, count(*) page_views, count(distinct visitor_key) visitors, count(distinct session_id) sessions from public.analytics_events where occurred_at >= p_start and occurred_at < p_end group by 1) x),'[]'::jsonb),
    'sources', coalesce((select jsonb_agg(x order by x.count desc) from (select referrer_source label,count(*) count from public.analytics_events where occurred_at >= p_start and occurred_at < p_end group by 1) x),'[]'::jsonb),
    'devices', coalesce((select jsonb_agg(x order by x.count desc) from (select device_category label,count(*) count from public.analytics_events where occurred_at >= p_start and occurred_at < p_end group by 1) x),'[]'::jsonb),
    'browsers', coalesce((select jsonb_agg(x order by x.count desc) from (select browser_category label,count(*) count from public.analytics_events where occurred_at >= p_start and occurred_at < p_end group by 1) x),'[]'::jsonb),
    'topPages', coalesce((select jsonb_agg(x order by x.page_views desc) from (select page_path,count(*) page_views,count(distinct visitor_key) unique_visitors from public.analytics_events where occurred_at >= p_start and occurred_at < p_end group by page_path order by count(*) desc limit 10) x),'[]'::jsonb),
    'activity', coalesce((select jsonb_agg(x order by x.last_activity desc) from (select visitor_key, min(started_at) first_visit, max(last_seen_at) last_activity, count(distinct s.id) session_count, sum(s.page_count) page_views, (array_agg(s.device_category order by s.last_seen_at desc))[1] device_category, null::text country_code from public.analytics_sessions s where s.last_seen_at >= p_start and s.last_seen_at < p_end group by visitor_key order by max(last_seen_at) desc limit 50) x),'[]'::jsonb)
  ) into result;
  return result;
end $$;

revoke all on function public.consume_api_rate_limit(text,integer,integer) from public, anon, authenticated;
revoke all on function public.record_analytics_page_view(uuid,uuid,uuid,text,text,text,text,text,text,text,text,text,text) from public, anon, authenticated;
revoke all on function public.admin_dashboard_stats(timestamptz,timestamptz) from public, anon, authenticated;
grant execute on function public.consume_api_rate_limit(text,integer,integer) to service_role;
grant execute on function public.record_analytics_page_view(uuid,uuid,uuid,text,text,text,text,text,text,text,text,text,text) to service_role;
grant execute on function public.admin_dashboard_stats(timestamptz,timestamptz) to service_role;

-- Remove expired rate-limit digests periodically with a scheduled job if pg_cron is enabled:
-- delete from public.api_rate_limits where expires_at < now() - interval '1 day';
