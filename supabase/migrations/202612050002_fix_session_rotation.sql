-- Correct session rotation semantics for the portfolio analytics event RPC.
-- Safe to apply after 202612050001_portfolio_analytics.sql; no existing data is dropped.
create or replace function public.record_analytics_page_view(
  p_visitor_key uuid, p_session_hint uuid, p_event_id uuid, p_page_path text,
  p_page_title text, p_referrer_source text, p_sanitized_referrer text,
  p_utm_source text, p_utm_medium text, p_utm_campaign text,
  p_device_category text, p_browser_category text, p_operating_system text
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  active_session uuid;
  inserted_event uuid;
  duplicate_session uuid;
begin
  -- A visitor-scoped transaction lock prevents concurrent tabs racing session rotation.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_visitor_key::text, 0));

  -- A replay is a no-op: do not advance last_seen_at or increment page_count.
  select e.session_id into duplicate_session
    from public.analytics_events e where e.event_id = p_event_id;
  if duplicate_session is not null then return duplicate_session; end if;

  select s.id into active_session
    from public.analytics_sessions s
    where s.visitor_key = p_visitor_key
      and s.last_seen_at > pg_catalog.now() - interval '30 minutes'
      and s.ended_at is null
    order by s.last_seen_at desc
    limit 1
    for update;

  if active_session is null then
    -- Expire any previous session at the precise 30-minute inactivity boundary.
    update public.analytics_sessions s
      set ended_at = s.last_seen_at + interval '30 minutes', updated_at = pg_catalog.now()
      where s.visitor_key = p_visitor_key
        and s.ended_at is null
        and s.last_seen_at <= pg_catalog.now() - interval '30 minutes';

    -- The client hint may refer to an expired session. Always allocate a fresh server UUID
    -- when rotating; for a visitor with no previous session, preserve the first shared-tab hint.
    if exists (select 1 from public.analytics_sessions s where s.visitor_key = p_visitor_key) then
      active_session := pg_catalog.gen_random_uuid();
    else
      active_session := coalesce(p_session_hint, pg_catalog.gen_random_uuid());
    end if;
    insert into public.analytics_sessions(
      id, visitor_key, started_at, last_seen_at, ended_at, page_count,
      referrer_source, device_category, browser_category, operating_system, created_at, updated_at
    ) values (
      active_session, p_visitor_key, pg_catalog.now(), pg_catalog.now(), null, 0,
      p_referrer_source, p_device_category, p_browser_category, p_operating_system,
      pg_catalog.now(), pg_catalog.now()
    );
  else
    update public.analytics_sessions s
      set last_seen_at = pg_catalog.now(), ended_at = null, updated_at = pg_catalog.now()
      where s.id = active_session;
  end if;

  insert into public.analytics_events(
    event_id, session_id, visitor_key, event_type, page_path, page_title,
    referrer_source, sanitized_referrer, utm_source, utm_medium, utm_campaign,
    device_category, browser_category, operating_system, occurred_at, created_at
  ) values (
    p_event_id, active_session, p_visitor_key, 'page_view', p_page_path, p_page_title,
    p_referrer_source, p_sanitized_referrer, p_utm_source, p_utm_medium, p_utm_campaign,
    p_device_category, p_browser_category, p_operating_system, pg_catalog.now(), pg_catalog.now()
  ) on conflict (event_id) do nothing returning id into inserted_event;

  if inserted_event is not null then
    update public.analytics_sessions s
      set page_count = s.page_count + 1, last_seen_at = pg_catalog.now(), updated_at = pg_catalog.now()
      where s.id = active_session;
  else
    -- Defensive handling for a duplicate ID raced from a separate transaction.
    select e.session_id into duplicate_session from public.analytics_events e where e.event_id = p_event_id;
    if duplicate_session is not null then return duplicate_session; end if;
    raise exception 'event insert did not complete';
  end if;
  return active_session;
end $$;

revoke all on function public.record_analytics_page_view(uuid,uuid,uuid,text,text,text,text,text,text,text,text,text,text) from public, anon, authenticated;
grant execute on function public.record_analytics_page_view(uuid,uuid,uuid,text,text,text,text,text,text,text,text,text,text) to service_role;
