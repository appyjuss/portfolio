// Single source of truth for certifications & badges.
// Rendered as the "certs" badge wall in the home explorer.
//
// Badge images live in /public/certs/ and are stored WITHOUT basePath —
// the component prepends it, same convention as projectsData. A full
// https:// URL (e.g. straight off Credly) is also accepted and used as-is.
//
// Shape:
//   name    required  full credential name, as the issuer words it
//   issuer  required  awarding body
//   issued  required  "YYYY-MM"
//   expires optional  "YYYY-MM" — omit for credentials that don't lapse
//   badge   optional  "/certs/foo.png" or "https://images.credly.com/..."
//   alt     optional  badge alt text; falls back to "<name> badge"
//   verify  optional  public verification URL; makes the whole card a link
//   short   optional  compact code shown under the name, e.g. "SAA-C03"

export const certs = [
  {
    name: "AWS Certified Cloud Practitioner",
    short: "CLF-C02",
    issuer: "Amazon Web Services",
    issued: "2026-09",
    expires: "2029-09",
    badge: "/certs/aws-cloud-practitioner.png",
    alt: "AWS Certified Cloud Practitioner badge",
    verify: "https://www.credly.com/badges/b101b578-5f9d-459a-9692-a2411319a17e/public_url",
  },
  {
    name: "AWS Certified AI Practitioner",
    short: "AIF-C01",
    issuer: "Amazon Web Services",
    issued: "2026-09",
    expires: "2029-09",
    badge: "/certs/aws-ai-practitioner.png",
    alt: "AWS Certified AI Practitioner badge",
    verify: "https://www.credly.com/badges/4ef655c7-556e-4209-b7ed-4692cb6b5658/public_url",
  },
  {
    name: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic",
    issued: "2026-06",
    badge: "/certs/anthropic-ai-fluency.png",
    alt: "Anthropic certificate of completion for AI Fluency: Framework & Foundations",
    verify: "https://verify.skilljar.com/c/jig9cviikucy",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    issued: "2026-06",
    badge: "/certs/anthropic-claude-101.png",
    alt: "Anthropic certificate of completion for Claude 101",
    verify: "https://verify.skilljar.com/c/otmggay8fa68",
  },
];

// Pure — no I/O, no Date.now() baked in, so the caller controls "today".
// Returns { state, label } where state is "active" | "expiring" | "expired".
export function certStatus(cert, now = new Date()) {
  if (!cert.expires) return { state: "active", label: null };

  const [y, m] = cert.expires.split("-").map(Number);
  if (!y || !m) return { state: "active", label: null };

  // Expiry is end-of-month: a 2029-03 credential is valid through March.
  const expiresAt = new Date(y, m, 1);
  const monthsLeft =
    (expiresAt.getFullYear() - now.getFullYear()) * 12 +
    (expiresAt.getMonth() - now.getMonth());

  if (monthsLeft <= 0) return { state: "expired", label: `expired ${cert.expires}` };
  if (monthsLeft <= 3) return { state: "expiring", label: `expires ${cert.expires}` };
  return { state: "active", label: `valid to ${cert.expires}` };
}
