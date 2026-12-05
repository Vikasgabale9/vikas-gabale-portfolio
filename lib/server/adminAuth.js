import { getSupabaseAdmin } from "./supabaseAdmin.js";

function parseAllowlist(raw = "") {
  return raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
}

export async function requireAdmin(req, res) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    res.status(503).json({
      error: "Supabase server configuration is missing.",
    });
    return null;
  }

  const authHeader = req.headers?.authorization || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    res.status(401).json({ error: "Authentication required." });
    return null;
  }

  const token = match[1].trim();
  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data?.user?.email) {
    res.status(401).json({ error: "Invalid or expired session." });
    return null;
  }

  const email = data.user.email.toLowerCase();
  const envAllowlist = parseAllowlist(process.env.ADMIN_EMAIL || "");

  let authorized = envAllowlist.includes(email);

  if (!authorized) {
    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("email")
      .ilike("email", email)
      .maybeSingle();
    if (adminRow?.email) {
      authorized = true;
    }
  }

  if (!authorized) {
    res.status(403).json({ error: "Forbidden: admin privileges required." });
    return null;
  }

  return { supabase, user: data.user };
}
