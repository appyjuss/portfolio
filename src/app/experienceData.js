// Work & research experience (sourced from master résumé).
export const experience = [
  {
    role: "Software Developer Associate",
    org: "ArroyoDev",
    period: "Feb 2026 – Present",
    stack: ["TypeScript", "Next.js", "React", "Supabase", "PostgreSQL", "GCP"],
    points: [
      "Shipped a real-time TypeScript PWA (500+ users, 60 concurrent) on Supabase Realtime, backed by 9 Postgres tables and 10 RLS migrations.",
      "Built a Next.js 16 LMS used by 2,000+ trainees with Server Actions, SSR content, and a 0-dependency component system.",
      "Migrated the storefront payments Square → Stripe Checkout with zero downtime and idempotent, server-verified order processing.",
      "Set up multi-platform deploys (Vercel, GCP Cloud Run, Firebase) with CI/CD via GitHub Actions; stood up Vitest with 69 tests.",
    ],
  },
  {
    role: "Research Software Engineer",
    org: "USM Perception-Action-Cognition Lab",
    period: "May 2024 – Present",
    stack: ["Unity", "C#", "Python", "MATLAB", "R"],
    points: [
      "Proposed the lab's reusable Unity + Oculus VR platform, used in 5+ human-subject studies; cut experiment setup from 2 weeks to 3 days.",
      "Automated Python/MATLAB/R pipelines over 10K+ trial records, replacing manual analysis and speeding publication.",
      "Built a 3-stage fixation-detection pipeline (closure → DP segmentation → I-DT) over 1,140 trials × 30 participants; cut over-merge 14% → 7%.",
    ],
    projects: ["affordance_perception", "eye_tracking_pipeline"],
  },
  {
    role: "Software Engineer Intern",
    org: "Optimal Answers, Inc.",
    period: "May 2025 – Aug 2025",
    stack: ["Azure", "PowerShell", ".NET"],
    points: [
      "Cut infra cost 25% across 100+ client environments by migrating Azure solver functions from VMs to App Services with horizontal scaling.",
      "Automated Azure SQL provisioning (validation / rollback / notify) via an Automation runbook + PowerShell, cutting onboarding 80%.",
    ],
  },
  {
    role: "Project Lead",
    org: "Girls Who Code, USM Loop",
    period: "Aug 2025 – Dec 2025",
    stack: ["HTML", "CSS", "JavaScript"],
    points: [
      "Led a 5-dev student team for a semester to ship the chapter site (recruitment + events); ran sprint planning, code reviews, and PR merges.",
    ],
  },
];
