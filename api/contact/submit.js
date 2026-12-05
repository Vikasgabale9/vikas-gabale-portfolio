import { getSupabaseAdmin } from "../../lib/server/supabaseAdmin.js";
import { checkRateLimit } from "../../lib/server/rateLimit.js";
import { validateContactPayload } from "../../lib/server/validation.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const rate = checkRateLimit(req, {
    scope: "contact_submit",
    maxRequests: 5,
    windowMs: 10 * 60_000,
  });
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSeconds));
    return res.status(429).json({
      error: "Too many inquiry submissions. Please wait a few minutes.",
    });
  }

  const validation = validateContactPayload(req.body);
  if (!validation.ok) {
    return res.status(validation.isSpam ? 200 : 400).json(
      validation.isSpam
        ? { submitted: true }
        : { error: validation.error }
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return res.status(503).json({
      error: "Contact database is not configured on the server.",
    });
  }

  const { name, email, subject, message, projectType, budget, timeline } =
    validation.data;

  try {
    const { data, error } = await supabase
      .from("contact_submissions")
      .insert({
        name,
        email,
        subject,
        message,
        project_type: projectType,
        budget,
        timeline,
        status: "new",
      })
      .select("id, created_at")
      .single();

    if (error) throw error;

    return res.status(201).json({
      submitted: true,
      id: data.id,
      createdAt: data.created_at,
    });
  } catch (err) {
    console.error("Contact submission error:", err?.message || "unknown");
    return res.status(500).json({ error: "Failed to save contact inquiry." });
  }
}
