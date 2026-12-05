import { requireAdmin } from "../../lib/server/adminAuth.js";
import { isValidUuid, sanitizeText } from "../../lib/server/validation.js";

const ALLOWED_STATUSES = new Set(["new", "read", "archived"]);

export default async function handler(req, res) {
  const auth = await requireAdmin(req, res);
  if (!auth) return;

  const { supabase } = auth;

  if (req.method === "GET") {
    const statusFilter = sanitizeText(req.query?.status || "", 20).toLowerCase();
    try {
      let query = supabase
        .from("contact_submissions")
        .select(
          "id, name, email, subject, message, project_type, budget, timeline, status, created_at, updated_at"
        )
        .order("created_at", { ascending: false })
        .limit(200);

      if (ALLOWED_STATUSES.has(statusFilter)) {
        query = query.eq("status", statusFilter);
      }

      const { data, error } = await query;
      if (error) throw error;

      return res.status(200).json({ submissions: data || [] });
    } catch (err) {
      console.error("Admin contacts fetch error:", err?.message || "unknown");
      return res.status(500).json({ error: "Failed to load contact inquiries." });
    }
  }

  if (req.method === "PATCH") {
    const id = sanitizeText(req.body?.id || "", 64);
    const status = sanitizeText(req.body?.status || "", 20).toLowerCase();

    if (!isValidUuid(id)) {
      return res.status(400).json({ error: "Invalid submission ID." });
    }
    if (!ALLOWED_STATUSES.has(status)) {
      return res.status(400).json({ error: "Invalid submission status." });
    }

    try {
      const { data, error } = await supabase
        .from("contact_submissions")
        .update({
          status,
          updated_at: new Date().toISOString(),
        })
        .eq("id", id)
        .select("id, status, updated_at")
        .single();

      if (error) throw error;

      return res.status(200).json({ submission: data });
    } catch (err) {
      console.error("Admin contact update error:", err?.message || "unknown");
      return res
        .status(500)
        .json({ error: "Failed to update contact inquiry status." });
    }
  }

  return res.status(405).json({ error: "Method not allowed." });
}
