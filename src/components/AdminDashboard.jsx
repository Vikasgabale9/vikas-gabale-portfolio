import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  Archive,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Globe,
  LogOut,
  Mail,
  Monitor,
  Moon,
  RefreshCw,
  Sun,
  Users,
} from "lucide-react";
import { supabase } from "../lib/supabaseClient";

const RANGE_OPTIONS = [
  { id: "today", label: "Today" },
  { id: "7d", label: "7 Days" },
  { id: "30d", label: "30 Days" },
  { id: "90d", label: "90 Days" },
  { id: "custom", label: "Custom" },
];

function formatDuration(seconds = 0) {
  if (!seconds || seconds < 1) return "0s";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

function formatDateTime(iso) {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export function AdminDashboard({ session, theme, onToggleTheme, onLogout }) {
  const [range, setRange] = useState("30d");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [analytics, setAnalytics] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchData = useCallback(async () => {
    if (!session?.access_token) return;
    if (range === "custom" && (!customFrom || !customTo)) return;

    setLoading(true);
    setError("");

    const params = new URLSearchParams({ range });
    if (range === "custom") {
      params.set("from", customFrom);
      params.set("to", customTo);
    }

    const contactParams = new URLSearchParams();
    if (statusFilter !== "all") {
      contactParams.set("status", statusFilter);
    }

    const headers = {
      Authorization: `Bearer ${session.access_token}`,
    };

    try {
      const [analyticsRes, contactsRes] = await Promise.all([
        fetch(`/api/admin/analytics?${params.toString()}`, { headers }),
        fetch(`/api/admin/contacts?${contactParams.toString()}`, { headers }),
      ]);

      const analyticsJson = await analyticsRes.json().catch(() => ({}));
      const contactsJson = await contactsRes.json().catch(() => ({}));

      if (!analyticsRes.ok) {
        throw new Error(
          analyticsJson?.error || `Analytics error (${analyticsRes.status})`
        );
      }
      if (!contactsRes.ok) {
        throw new Error(
          contactsJson?.error || `Contacts error (${contactsRes.status})`
        );
      }

      setAnalytics(analyticsJson);
      setContacts(contactsJson.submissions || []);
    } catch (err) {
      setError(err?.message || "Failed to load admin dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [session?.access_token, range, customFrom, customTo, statusFilter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const updateInquiryStatus = async (id, nextStatus) => {
    if (!session?.access_token || updatingId) return;
    setUpdatingId(id);

    try {
      const response = await fetch("/api/admin/contacts", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ id, status: nextStatus }),
      });

      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(json?.error || "Failed to update status.");
      }

      setContacts((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: nextStatus } : item
        )
      );
    } catch (err) {
      setError(err?.message || "Could not update inquiry status.");
    } finally {
      setUpdatingId("");
    }
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    onLogout();
  };

  const summary = analytics?.summary || {
    totalViews: 0,
    uniqueVisitors: 0,
    totalSessions: 0,
    returningVisitors: 0,
    avgPagesPerSession: 0,
    avgSessionDurationSeconds: 0,
    contactInquiries: 0,
  };

  const dailyTraffic = analytics?.dailyTraffic || [];
  const maxDailyViews = Math.max(1, ...dailyTraffic.map((d) => d.views));

  return (
    <div className="admin-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="wordmark" href="/">
            VIKAS<span>GABALE</span>
            <b> / ANALYTICS ADMIN</b>
          </a>

          <div className="nav-controls">
            <span className="admin-user-pill">{session?.user?.email}</span>
            <a className="button button-ghost admin-back-btn" href="/">
              <ArrowLeft size={14} /> Portfolio
            </a>
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
              <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
            </button>
            <button
              type="button"
              className="button button-ghost admin-back-btn"
              onClick={handleSignOut}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main container">
        <div className="admin-toolbar">
          <div>
            <span className="section-index">TELEMETRY &amp; INQUIRIES</span>
            <h1>Portfolio Analytics</h1>
          </div>

          <div className="admin-filter-group">
            <div className="algo-tabs" role="tablist" aria-label="Date range">
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={range === opt.id}
                  className={`algo-tab ${range === opt.id ? "is-active" : ""}`}
                  onClick={() => setRange(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {range === "custom" && (
              <div className="admin-custom-dates">
                <input
                  type="date"
                  aria-label="Start date"
                  value={customFrom}
                  onChange={(e) => setCustomFrom(e.target.value)}
                />
                <span>to</span>
                <input
                  type="date"
                  aria-label="End date"
                  value={customTo}
                  onChange={(e) => setCustomTo(e.target.value)}
                />
              </div>
            )}

            <button
              type="button"
              className="algo-ctrl-btn"
              onClick={fetchData}
              disabled={loading}
            >
              <RefreshCw size={13} /> {loading ? "LOADING..." : "REFRESH"}
            </button>
          </div>
        </div>

        {error && (
          <div className="admin-alert is-error" role="alert">
            <AlertCircle size={17} />
            <span>{error}</span>
          </div>
        )}

        {/* Overview KPI Cards */}
        <section className="admin-kpi-grid" aria-label="Analytics overview">
          <article className="admin-kpi-card cad-frame">
            <span className="detail-label">TOTAL PAGE VIEWS</span>
            <strong>{summary.totalViews}</strong>
            <span>Avg {summary.avgPagesPerSession} pages / session</span>
          </article>
          <article className="admin-kpi-card cad-frame">
            <span className="detail-label">UNIQUE VISITORS</span>
            <strong>{summary.uniqueVisitors}</strong>
            <span>Anonymous first-party UUIDs</span>
          </article>
          <article className="admin-kpi-card cad-frame">
            <span className="detail-label">TOTAL SESSIONS</span>
            <strong>{summary.totalSessions}</strong>
            <span>
              Avg duration {formatDuration(summary.avgSessionDurationSeconds)}
            </span>
          </article>
          <article className="admin-kpi-card cad-frame">
            <span className="detail-label">RETURNING VISITORS</span>
            <strong>{summary.returningVisitors}</strong>
            <span>Visitors with 2+ sessions</span>
          </article>
          <article className="admin-kpi-card cad-frame">
            <span className="detail-label">CONTACT INQUIRIES</span>
            <strong>{summary.contactInquiries}</strong>
            <span>In selected period</span>
          </article>
        </section>

        {/* Daily Traffic Chart + Sources + Devices */}
        <section className="admin-panels-grid">
          <article className="admin-panel cad-frame admin-panel-wide">
            <div className="admin-panel-head">
              <span className="detail-label">DAILY TRAFFIC &amp; PAGE VIEWS</span>
              <span className="admin-panel-meta">
                {dailyTraffic.length} active day(s)
              </span>
            </div>

            {dailyTraffic.length === 0 ? (
              <p className="admin-empty">
                No page views recorded in this date range yet.
              </p>
            ) : (
              <div className="admin-bar-chart" role="img" aria-label="Daily page views chart">
                {dailyTraffic.map((day) => {
                  const pct = Math.max(6, Math.round((day.views / maxDailyViews) * 100));
                  return (
                    <div className="chart-col" key={day.date}>
                      <span className="chart-val">{day.views}</span>
                      <div className="chart-bar-wrap">
                        <div
                          className="chart-bar"
                          style={{ height: `${pct}%` }}
                          title={`${day.date}: ${day.views} views, ${day.visitors} visitors`}
                        />
                      </div>
                      <span className="chart-label">{day.date.slice(5)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </article>

          <article className="admin-panel cad-frame">
            <div className="admin-panel-head">
              <span className="detail-label">TRAFFIC SOURCES</span>
              <Globe size={15} />
            </div>
            {(analytics?.sources || []).every((s) => s.count === 0) ? (
              <p className="admin-empty">No referral sessions recorded yet.</p>
            ) : (
              <div className="admin-meter-list">
                {(analytics?.sources || []).map((source) => (
                  <div className="admin-meter-row" key={source.name}>
                    <div className="meter-labels">
                      <span>{source.name}</span>
                      <b>
                        {source.count} ({source.share}%)
                      </b>
                    </div>
                    <div className="meter-track">
                      <div
                        className="meter-fill"
                        style={{ width: `${source.share}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </article>

          <article className="admin-panel cad-frame">
            <div className="admin-panel-head">
              <span className="detail-label">DEVICES &amp; BROWSERS</span>
              <Monitor size={15} />
            </div>
            {(analytics?.devices || []).every((d) => d.count === 0) ? (
              <p className="admin-empty">No device telemetry recorded yet.</p>
            ) : (
              <>
                <div className="admin-meter-list">
                  {(analytics?.devices || []).map((device) => (
                    <div className="admin-meter-row" key={device.name}>
                      <div className="meter-labels">
                        <span>{device.name}</span>
                        <b>
                          {device.count} ({device.share}%)
                        </b>
                      </div>
                      <div className="meter-track">
                        <div
                          className="meter-fill is-cyan"
                          style={{ width: `${device.share}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="admin-browser-tags">
                  {(analytics?.browsers || []).map((b) => (
                    <span className="tech-tag" key={b.name}>
                      {b.name}: {b.count}
                    </span>
                  ))}
                </div>
              </>
            )}
          </article>
        </section>

        {/* Top Pages & Visitor Activity */}
        <section className="admin-panels-grid admin-two-col">
          <article className="admin-panel cad-frame">
            <div className="admin-panel-head">
              <span className="detail-label">TOP PAGES</span>
              <Eye size={15} />
            </div>
            {(analytics?.topPages || []).length === 0 ? (
              <p className="admin-empty">No page views recorded yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Path</th>
                      <th>Views</th>
                      <th>Visitors</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.topPages.map((p) => (
                      <tr key={p.path}>
                        <td className="mono-cell">{p.path}</td>
                        <td>{p.views}</td>
                        <td>{p.uniqueVisitors}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>

          <article className="admin-panel cad-frame">
            <div className="admin-panel-head">
              <span className="detail-label">ANONYMOUS VISITOR ACTIVITY</span>
              <Users size={15} />
            </div>
            {(analytics?.visitors || []).length === 0 ? (
              <p className="admin-empty">No visitor sessions recorded yet.</p>
            ) : (
              <div className="admin-table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Visitor ID</th>
                      <th>Sessions</th>
                      <th>Views</th>
                      <th>Approx. Region</th>
                      <th>Last Visit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.visitors.map((v) => (
                      <tr key={v.visitorId}>
                        <td className="mono-cell" title={v.visitorId}>
                          {v.visitorId.slice(0, 8)}…
                        </td>
                        <td>{v.sessionCount}</td>
                        <td>{v.pageViews}</td>
                        <td>
                          {[v.city, v.country].filter(Boolean).join(", ") || "—"}
                        </td>
                        <td>{formatDateTime(v.lastVisit)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>
        </section>

        {/* Contact Inquiries */}
        <section className="admin-panel cad-frame admin-inquiries-panel">
          <div className="admin-panel-head">
            <div className="admin-inquiry-title">
              <span className="detail-label">CONTACT INQUIRIES</span>
              <Mail size={15} />
            </div>
            <div className="algo-tabs" role="tablist" aria-label="Inquiry status">
              {["all", "new", "read", "archived"].map((status) => (
                <button
                  key={status}
                  type="button"
                  role="tab"
                  aria-selected={statusFilter === status}
                  className={`algo-tab ${statusFilter === status ? "is-active" : ""}`}
                  onClick={() => setStatusFilter(status)}
                >
                  {status.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {contacts.length === 0 ? (
            <p className="admin-empty">
              No contact inquiries found for this filter.
            </p>
          ) : (
            <div className="admin-inquiry-list">
              {contacts.map((item) => (
                <article className="admin-inquiry-item" key={item.id}>
                  <div className="inquiry-item-head">
                    <div>
                      <h3>{item.subject}</h3>
                      <p className="inquiry-sender">
                        {item.name} ·{" "}
                        <a href={`mailto:${item.email}`}>{item.email}</a> ·{" "}
                        {formatDateTime(item.created_at)}
                      </p>
                    </div>
                    <span className={`inquiry-status status-${item.status}`}>
                      {item.status.toUpperCase()}
                    </span>
                  </div>

                  <p className="inquiry-message">{item.message}</p>

                  <div className="inquiry-item-foot">
                    <div className="inquiry-meta-tags">
                      {item.project_type && (
                        <span className="tech-tag">{item.project_type}</span>
                      )}
                      {item.budget && (
                        <span className="tech-tag">Budget: {item.budget}</span>
                      )}
                      {item.timeline && (
                        <span className="tech-tag">
                          Timeline: {item.timeline}
                        </span>
                      )}
                    </div>

                    <div className="inquiry-status-actions">
                      {item.status !== "read" && (
                        <button
                          type="button"
                          className="algo-ctrl-btn"
                          disabled={updatingId === item.id}
                          onClick={() => updateInquiryStatus(item.id, "read")}
                        >
                          <CheckCircle2 size={13} /> MARK READ
                        </button>
                      )}
                      {item.status !== "archived" && (
                        <button
                          type="button"
                          className="algo-ctrl-btn"
                          disabled={updatingId === item.id}
                          onClick={() =>
                            updateInquiryStatus(item.id, "archived")
                          }
                        >
                          <Archive size={13} /> ARCHIVE
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
