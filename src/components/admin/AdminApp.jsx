import { useEffect, useMemo, useState } from 'react';
import { LogOut, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';
import { calculateDateRange } from '../../lib/date-ranges.js';
import './admin.css';
async function api(path, token) { const response = await fetch(path, { headers: { authorization: `Bearer ${token}` } }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Request failed'); return data; }
function Card({ label, value }) { return <article className="admin-card"><span>{label}</span><strong>{value ?? '—'}</strong></article>; }
function Breakdown({ rows }) { return rows?.length ? <ul className="breakdown-list">{rows.map(x => <li key={x.label}><span>{x.label}</span><strong>{new Intl.NumberFormat().format(x.count)}</strong></li>)}</ul> : <p className="admin-empty">No data available.</p>; }
function Table({ headers, children }) { return <div className="admin-table-wrap"><table><thead><tr>{headers.map(h => <th key={h}>{h}</th>)}</tr></thead><tbody>{children}</tbody></table></div>; }
function BarChart({ rows }) { if (!rows?.length) return <p className="admin-empty">No traffic recorded for this period.</p>; const max = Math.max(1, ...rows.map(x => Number(x.page_views) || 0)); return <div className="traffic-chart" role="img" aria-label="Daily page views"><div className="chart-bars">{rows.map(r => <div className="chart-column" key={r.day} title={`${r.day}: ${r.page_views} views`}><span style={{ height: `${Math.max(3, (r.page_views / max) * 100)}%` }} /><small>{r.day.slice(5)}</small></div>)}</div></div>; }
export default function AdminApp() {
  const [session, setSession] = useState(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [data, setData] = useState(null); const [inquiries, setInquiries] = useState([]);
  const [range, setRange] = useState('7d'); const [customStart, setCustomStart] = useState(''); const [customEnd, setCustomEnd] = useState('');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [loginError, setLoginError] = useState(''); const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!supabase) { setLoading(false); setError('Supabase public URL and publishable key are not configured.'); return; }
    let alive = true;
    supabase.auth.getSession().then(({ data }) => { if (alive) { setSession(data.session); setLoading(false); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => { alive = false; subscription.unsubscribe(); };
  }, []);
  const rangeState = useMemo(() => { try { return { bounds: calculateDateRange(range, customStart, customEnd), error: '' }; } catch (e) { return { bounds: null, error: e.message }; } }, [range, customStart, customEnd]);
  const refresh = async () => {
    if (!session?.access_token || !rangeState.bounds) return;
    setBusy(true); setError('');
    try {
      const query = `start=${encodeURIComponent(rangeState.bounds.start)}&end=${encodeURIComponent(rangeState.bounds.end)}`;
      const [overview, contacts] = await Promise.all([api(`/api/admin/overview?${query}`, session.access_token), api('/api/admin/contacts?page=1&size=20', session.access_token)]);
      setData(overview); setInquiries(contacts.items || []);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  useEffect(() => { if (rangeState.error) { setError(rangeState.error); return; } refresh(); }, [session?.access_token, rangeState.bounds?.start, rangeState.bounds?.end, rangeState.error]);
  const login = async e => { e.preventDefault(); setLoginError(''); if (!supabase) return; const { error: authError } = await supabase.auth.signInWithPassword({ email, password }); if (authError) setLoginError('Sign-in failed. Check your credentials or admin setup.'); else setPassword(''); };
  const logout = async () => { await supabase?.auth.signOut(); setData(null); };
  const updateStatus = async (id, status) => { try { const response = await fetch(`/api/admin/contact-status?id=${encodeURIComponent(id)}`, { method: 'PATCH', headers: { authorization: `Bearer ${session.access_token}`, 'content-type': 'application/json' }, body: JSON.stringify({ status }) }); if (!response.ok) throw new Error('Could not update inquiry'); setInquiries(items => items.map(x => x.id === id ? { ...x, status } : x)); } catch (e) { setError(e.message); } };
  if (loading) return <main className="admin-page"><p>Loading admin access…</p></main>;
  if (!session) return <main className="admin-page"><section className="admin-login"><span className="admin-kicker">PRIVATE / PORTFOLIO ANALYTICS</span><h1>Administrator sign in</h1><p>Only explicitly enabled Supabase admin accounts can access private portfolio data.</p><form onSubmit={login}><label>Email<input type="email" autoComplete="username" required value={email} onChange={e => setEmail(e.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} /></label>{loginError && <p className="admin-error" role="alert">{loginError}</p>}<button className="admin-primary">Sign in</button></form></section></main>;
  const number = n => new Intl.NumberFormat().format(Number(n) || 0);
  return <main className="admin-page">
    <header className="admin-header"><div><span className="admin-kicker">PRIVATE / ANALYTICS</span><h1>Portfolio dashboard</h1></div><div className="admin-toolbar"><select aria-label="Date range" value={range} onChange={e => setRange(e.target.value)}><option value="today">Today</option><option value="7d">Last 7 days</option><option value="30d">Last 30 days</option><option value="90d">Last 90 days</option><option value="custom">Custom range</option></select>{range === 'custom' && <><input aria-label="Start date" type="date" value={customStart} onChange={e => setCustomStart(e.target.value)} /><input aria-label="End date" type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)} /></>}<button onClick={refresh} disabled={busy || !!rangeState.error}><RefreshCw size={16} /> Refresh</button><button onClick={logout}><LogOut size={16} /> Sign out</button></div></header>
    {error && <p className="admin-error" role="alert">{error}<button onClick={refresh}> Retry</button></p>}{busy && !data && <p>Loading analytics…</p>}
    {data && <>
      <section className="admin-cards"><Card label="Page views" value={number(data.pageViews)} /><Card label="Estimated unique visitors" value={number(data.uniqueVisitors)} /><Card label="Returning visitors" value={number(data.returningVisitors)} /><Card label="Sessions" value={number(data.sessions)} /><Card label="Average pages / session" value={data.avgPagesPerSession ?? 0} /><Card label="Contact inquiries" value={number(data.inquiries)} /><Card label="New inquiries" value={number(data.newInquiries)} /></section>
      <section className="admin-panel"><h2>Daily traffic</h2><p>Counts use Asia/Kolkata calendar days. Visitor totals are estimates.</p><BarChart rows={data.daily} /></section>
      <div className="admin-columns"><section className="admin-panel"><h2>Traffic sources</h2><Breakdown rows={data.sources} /></section><section className="admin-panel"><h2>Devices & browsers</h2><h3>Devices</h3><Breakdown rows={data.devices} /><h3>Browsers</h3><Breakdown rows={data.browsers} /></section></div>
      <section className="admin-panel"><h2>UTM campaigns</h2>{data.utm?.length ? <Table headers={['Source','Medium','Campaign','Views','Estimated visitors']}>{data.utm.map(x => <tr key={`${x.source}-${x.medium}-${x.campaign}`}><td>{x.source || '—'}</td><td>{x.medium || '—'}</td><td>{x.campaign || '—'}</td><td>{number(x.page_views)}</td><td>{number(x.unique_visitors)}</td></tr>)}</Table> : <p className="admin-empty">No UTM campaign data for this period.</p>}</section>
      <section className="admin-panel"><h2>Top pages</h2>{data.topPages?.length ? <Table headers={['Page','Views','Estimated visitors']}>{data.topPages.map(x => <tr key={x.page_path}><td>{x.page_path}</td><td>{number(x.page_views)}</td><td>{number(x.unique_visitors)}</td></tr>)}</Table> : <p className="admin-empty">No page views for this period.</p>}</section>
      <section className="admin-panel"><h2>Anonymous visitor activity</h2><p>Random browser identifiers only. No names or raw IP addresses are collected.</p>{data.activity?.length ? <Table headers={['Anonymous ID','First visit','Last activity','Sessions','Page views','Device','Country']}>{data.activity.map(x => <tr key={x.visitor_key}><td><code>{x.visitor_key.slice(0, 8)}…</code></td><td>{new Date(x.first_visit).toLocaleString()}</td><td>{new Date(x.last_activity).toLocaleString()}</td><td>{number(x.session_count)}</td><td>{number(x.page_views)}</td><td>{x.device_category}</td><td>{x.country_code || '—'}</td></tr>)}</Table> : <p className="admin-empty">No anonymous activity for this period.</p>}</section>
      <section className="admin-panel"><h2>Contact inquiries</h2>{inquiries.length ? <Table headers={['Name / email','Subject & message','Date','Status','Action']}>{inquiries.map(x => <tr key={x.id}><td>{x.name}<br /><a href={`mailto:${encodeURIComponent(x.email)}`}>{x.email}</a></td><td><strong>{x.subject}</strong><p className="inquiry-message">{x.message}</p></td><td>{new Date(x.created_at).toLocaleString()}</td><td>{x.status}</td><td><select value={x.status} onChange={e => updateStatus(x.id, e.target.value)} aria-label={`Update status for ${x.name}`}><option value="new">New</option><option value="read">Read</option><option value="archived">Archived</option></select></td></tr>)}</Table> : <p className="admin-empty">No inquiries yet.</p>}</section>
    </>}
  </main>;
}
