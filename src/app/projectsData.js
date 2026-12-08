// TEMP: project images are buggy — set to true to bring them back everywhere.
export const SHOW_PROJECT_IMAGES = false;

// Single source of truth for all projects.
// The home list and the /projects/[slug] detail page both read from here.
// Image paths are stored WITHOUT basePath; components prepend it.
//
// Section block shape: { title?, body?, bullets?[], img?, alt?, embed? }
//
// Optional per-project links, rendered as buttons on the detail page:
//   live   — a running deployment anyone can open
//   source — the public repository

export const projects = [
  {
    slug: "affordance_perception",
    source: "https://github.com/appyjuss/Ramp_Light",
    title:
      "Effects of Postural Sway and Illumination on Affordance Perception",
    stack: ["Unity", "C#", "VR Development"],
    thumb: "/Ramp_Project.png",
    hero: "/Ramp_Project.png",
    alt: "Affordance perception VR ramp study",
    summary:
      "Explores how postural sway and illumination conditions affect affordance perception in a VR environment.",
    tagline:
      "How lighting and movement influence the way we perceive affordances — with implications for balance, safety, and virtual reality.",
    sections: [
      {
        title: "introduction",
        body: "Affordances represent the possibilities for action within an environment (Gibson, 1977). This research investigates how postural sway and illumination interact to influence affordance perception, particularly the ability to stand on sloped surfaces.",
      },
      {
        title: "research objectives",
        bullets: [
          "Examine the relationship between lighting conditions and postural sway.",
          "Investigate whether increased postural sway enhances affordance perception.",
          "Explore how virtual reality (VR) can be used to measure affordance perception.",
          "Provide insights applicable to real-world scenarios, such as mobility and safety.",
        ],
      },
      {
        title: "background & significance",
        body: "Lighting conditions significantly impact perception and movement. Previous studies indicate that reduced lighting increases postural sway as individuals move more to gather additional sensory input.",
        bullets: [
          "Low light conditions increase postural sway.",
          "Exploratory movements provide more perceptual data for affordance judgments.",
          "Affordance perception is crucial in daily decision-making (slopes, crossings, avoiding falls).",
        ],
      },
      {
        title: "participants",
        bullets: [
          "25–30 participants recruited from psychology courses.",
          "Incentivized with course credit.",
          "Ethical approval obtained from the Institutional Review Board (IRB).",
        ],
      },
      {
        title: "experimental setup",
        bullets: [
          "Conducted in the Perception, Action, and Cognition Lab.",
          "Utilized a VR system (Unity + Oculus Pro headset).",
          "Participants judged whether they could stand on virtual ramps (10°–50° slope).",
        ],
      },
      {
        title: "hypothesis",
        bullets: [
          "Under dim lighting, standing participants exhibit the most exploratory movements (postural sway).",
          "Limited movement (leaning against a wall) reduces perceptual accuracy, especially in low light.",
          "Perceptual accuracy is highest under bright light and full mobility.",
        ],
      },
      {
        title: "data analysis",
        bullets: [
          "Head movement complexity analyzed using MATLAB.",
          "Multiple logistic regression to assess the impact of light and movement on affordance perception.",
        ],
      },
      {
        title: "expected outcomes",
        bullets: [
          "Identification of conditions that enhance or impair affordance perception.",
          "Insights into human balance and fall-risk prediction.",
          "Applications for VR training, rehabilitation, and safety-oriented design.",
        ],
      },
      {
        title: "references",
        body: "Brooke-Wavell, K., et al. (2002). Influence of the visual environment on postural stability.\nGibson, J. J. (1977). The theory of affordances.\nHajnal, A., et al. (2018). Fractality of body movements predicts perception of affordances.\nOverstreet, T. R. (in preparation). Effects of Ambient Light Intensity on Affordance Perception.",
      },
    ],
  },

  {
    slug: "designers_touch",
    title: "The Designers Touch",
    stack: ["Medusa.js", "Next.js", "PostgreSQL", "Stripe", "Three.js", "Konva"],
    thumb: "/destouch.png",
    hero: "/destouch.png",
    alt: "The Designers Touch commerce platform",
    summary:
      "A custom end-to-end commerce platform for a printing & design studio — headless backend, Next.js storefront, and an in-browser design tool.",
    tagline:
      "From browser design studio to checkout — a custom commerce platform for a real printing & design business.",
    sections: [
      {
        title: "overview",
        body: "An end-to-end e-commerce platform built for a real printing & design business. Three parts work together: a headless Medusa commerce backend, a Next.js storefront with Stripe checkout, and a browser-based design studio where customers create and preview print-ready artwork.",
      },
      {
        title: "architecture",
        bullets: [
          "Backend — headless Medusa.js (Node) commerce engine on PostgreSQL, with custom modules and server-side PDF generation (pdfkit) for print and order artifacts.",
          "Storefront — Next.js 15 (App Router) using the Medusa JS SDK, Stripe payments, and Tailwind / Medusa UI.",
          "Design Studio — a Next.js app pairing a Konva 2D canvas with a React Three Fiber / Three.js 3D preview.",
        ],
      },
      {
        title: "design studio",
        body: "The studio lets customers design products and visualize them in real time — 2D editing on a Konva canvas, live 3D mockups via Three.js, and print-ready PDF export.",
        bullets: [
          "State management with undo / redo via Zustand + zundo.",
          "Local drafts persisted to IndexedDB; uploaded assets stored in Vercel Blob.",
          "Print-ready export with pdf-lib; connected to Medusa through its JS SDK.",
        ],
      },
      {
        title: "engineering challenges",
        bullets: [
          "Designing a clean contract between the canvas editor and the commerce backend so a design becomes an orderable, fulfillable product.",
          "Keeping 2D canvas state and the 3D preview in sync without dropping frames.",
          "Generating accurate, print-ready output (bleed, dimensions) from browser-created artwork.",
        ],
      },
      {
        title: "status",
        body: "Actively in development — the Medusa backend runs on Render and the Next.js storefront deploys on Vercel, with the design studio as the next milestone on the roadmap.",
      },
    ],
  },

  {
    slug: "emoki",
    title: "Emoki",
    stack: ["React", "Node.js", "Sentiment Analysis API"],
    thumb: "/emoki.png",
    hero: "/emoki/mockups.png",
    alt: "Emoki emotion-tracking app",
    summary:
      "A platform using sentiment analysis to give real-time emotional insights and help users manage their emotions.",
    tagline: "Track your feelings, improve your day.",
    sections: [
      {
        title: "problem statement",
        body: "People often fail to recognize and understand their emotions in real time, leading to unmanaged stress, anxiety, and decreased well-being.",
      },
      {
        title: "objective & goals",
        bullets: [
          "Enable real-time tracking and analysis of users' emotions.",
          "Help users better understand and manage their emotional well-being.",
        ],
      },
      {
        title: "user persona — Sarah Reynolds",
        body: "Marketing Manager, 28, Seattle, WA. Sarah struggles to manage stress while balancing work and well-being.",
        bullets: [
          "Struggles to find stress triggers.",
          "Lacks emotional awareness at work.",
          "Needs feedback to manage emotions.",
        ],
      },
      {
        title: "user flow",
        img: "/emoki/userflow.png",
        alt: "Emoki user flow diagram",
      },
      {
        title: "prototype",
        embed:
          "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FwFuiMsKC1L7zRfljP5qeM0%2FEmokiii%3Fnode-id%3D58-5052%26node-type%3DFRAME%26t%3DIbEsLaK0IPmif4ub-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D0%253A1%26starting-point-node-id%3D58%253A5052%26show-proto-sidebar%3D1",
      },
    ],
  },

  {
    slug: "firefront",
    title: "Fire Front",
    stack: ["Figma", "UX Research", "Prototyping"],
    thumb: "/firefront.png",
    hero: "/firefront/mocks-desktop.png",
    alt: "Fire Front evacuation app",
    summary:
      "An emergency evacuation coordination system designed to optimize user experience for crisis management.",
    tagline: "Smarter evacuations, safer communities. Designed for WooHack 2025.",
    sections: [
      {
        title: "survey insights",
        body: "We surveyed people to gather quantitative insights on evacuation challenges — preparedness, decision-making, and transportation barriers. This data directly shaped our solution. (Sample size: 5)",
      },
      {
        title: "problem statement",
        body: "Wildfire evacuations are often chaotic and inefficient. 70% of people feel unprepared, 60% rely on social media for updates, and over 50% hesitate to evacuate immediately. 30% lack personal transportation, making evacuation harder. Without a structured system for preparation and real-time decision-making, delays put lives at risk.",
      },
      {
        title: "solution",
        bullets: [
          "Smart Route Optimization",
          "Ride-Sharing for Evacuation",
          "Pre-Evacuation Preparedness Module",
          "Community-Driven Safety",
        ],
      },
      {
        title: "user persona — Sarah Reynolds",
        body: "24, Hemet, CA. Has firsthand experience of wildfire evacuations and prioritizes community safety and preparedness.",
        bullets: [
          "Core needs: clear communication, reliable transportation, emergency preparedness, guidance, community support.",
          "Pain points: insufficient alerts, unexpected situations, limited resources, decision delay.",
        ],
      },
      {
        title: "user flow",
        img: "/firefront/userflow-desktop.png",
        alt: "Fire Front user flow",
      },
    ],
  },

  {
    slug: "passdts",
    title: "PassDTS — AI Travel Authorization",
    stack: ["React", "FastAPI", "PostgreSQL", "LangChain"],
    alt: "PassDTS AI travel authorization workflow",
    summary:
      "An AI travel-authorization workflow — RBAC dashboard, FastAPI + LangChain agents, and a Postgres state machine for auditable approvals.",
    tagline: "Auditable AI agents for travel-authorization workflows.",
    sections: [
      {
        title: "overview",
        body: "A travel-request authorization platform that pairs a React/RBAC dashboard with FastAPI + LangChain agents and a Postgres state machine, keeping every automated approval auditable.",
      },
      {
        title: "what i built",
        bullets: [
          "React/RBAC dashboard on a FastAPI backend with a Postgres state machine for auditable approvals.",
          "A FastAPI workflow with agents for routing, approvals, notifications, and document handling.",
          "Structured extraction, schema checks, and confidence gating on LLM outputs — cutting manual entry ~70% in tests.",
          "Human-in-the-loop checkpoints (approvals, escalations, fallbacks) to keep agent automation auditable.",
        ],
      },
    ],
  },

  {
    slug: "plantview",
    title: "PlantView — Plant Disease Detection",
    stack: ["ResNet", "Flask", "PostgreSQL", "Redis", "WebSockets", "Docker"],
    alt: "PlantView plant disease detection",
    summary:
      "A plant-disease detector — a ResNet served behind Flask with hybrid sync/async inference over Redis + WebSockets.",
    tagline: "Deep-learning plant-disease detection with hybrid inference.",
    sections: [
      {
        title: "overview",
        body: "A multi-class plant-disease classifier: a ResNet trained on PlantVillage, served behind Flask with hybrid inference and real-time results over WebSockets.",
      },
      {
        title: "what i built",
        bullets: [
          "Trained and evaluated a ResNet on PlantVillage for multi-class disease ID, with preprocessing + augmentation.",
          "Hybrid inference behind Flask: synchronous for uploads, asynchronous via Redis + RQ for batches, streamed over WebSockets.",
          "Reworked Postgres + queueing patterns to cut end-to-end latency ~25% under burst load; Docker-ized for reproducible deploys.",
        ],
      },
    ],
  },

  {
    slug: "batch_id_cards",
    source: "https://github.com/appyjuss/idcard-app",
    title: "Batch ID Card Generator",
    stack: ["TypeScript", "React", "Express", "BullMQ", "Redis", "Docker"],
    alt: "Batch ID card generation service",
    summary:
      "An event-driven service that bulk-generates ID cards from CSV — Redis-backed BullMQ workers with real-time job tracking.",
    tagline: "Bulk CSV-to-ID-card generation, queued and tracked in real time.",
    sections: [
      {
        title: "overview",
        body: "A full-stack TypeScript service for bulk image processing — a React form feeds CSV rows to Redis-backed BullMQ workers that generate ID cards, with real-time job-status updates.",
      },
      {
        title: "what i built",
        bullets: [
          "TypeScript full-stack app (React + Express + Redis-backed BullMQ workers) for bulk image processing, containerized with Docker.",
          "Responsive React form + REST integration for bulk CSV-to-card generation with real-time job-status updates.",
        ],
      },
    ],
  },

  {
    slug: "code_graph_rag",
    source: "https://github.com/appyjuss/code-graph-rag",
    title: "code-graph-rag (Open Source)",
    stack: ["CLI Tooling", "Docker", "Memgraph"],
    alt: "code-graph-rag open source contribution",
    summary:
      "Open-source contribution — a CLI health-check (Docker, Memgraph, keys, deps) merged into code-graph-rag (PR #262).",
    tagline: "An open-source CLI health-check for setup reliability.",
    sections: [
      {
        title: "contribution",
        body: "Open-sourced a CLI health-check that validates Docker, Memgraph, API keys, and dependencies before a run — improving setup reliability. Merged as PR #262 into code-graph-rag.",
      },
    ],
  },

  {
    slug: "eye_tracking_pipeline",
    title: "Eye-Tracking Analysis Pipeline",
    stack: ["Python", "pandas", "NumPy", "R", "PowerShell"],
    alt: "Eye-tracking analysis pipeline",
    summary:
      "Turns raw, noisy eye-tracker recordings into clean, analysis-ready data — automatically, for every participant in a study.",
    tagline: "Turning raw eye-tracker recordings into clean, research-ready data.",
    sections: [
      {
        title: "overview",
        body: "Eye-tracking studies record thousands of gaze samples per second. This pipeline ingests the raw recordings, segments them into trials, detects fixations, and emits clean per-trial data for analysis — automatically, across every participant.",
      },
      {
        title: "the problem",
        body: "A raw session is one continuous recording with no trial boundaries, punctuated by blinks and tracker dropouts. The study encodes each trial start as a deliberate ~2-second eye closure, but noise and variable timing make those boundaries hard to recover by hand.",
      },
      {
        title: "how it works",
        bullets: [
          "Stage 1 — Closure detection: smooths per-sample tracker confidence and flags sustained eye closures (2s+) as candidate trial boundaries.",
          "Stage 2 — Trial segmentation: a dynamic-programming selector picks the 20 start closures that best fit the expected timing (each start ≥ previous + reaction time + 2s rest), minimizing variance from the median rest interval with a two-pass dynamic target.",
          "Stage 3 — Fixation detection: an I-DT (dispersion-threshold) detector runs over eye-open samples per trial (dispersion ≤ 0.02, min duration 0.1s), emitting fixation count, mean duration, sample count, mean confidence, and a segmentation-fit score per trial.",
        ],
      },
      {
        title: "validation & correctness",
        bullets: [
          "Cross-validated per-trial fixation counts and durations against Pupil Labs' own detector (Pupil Player) to confirm agreement.",
          "Tuning dispersion/duration toward Pupil-Labs-like parameters cut fixation over-merging from 14% to 7%.",
          "Atomic master-sheet writes with byte-integrity verification caught 4 decimal-point typos that had inflated reaction times 100×.",
          "Sessions with high segmentation variance (fit score > 500) are auto-flagged for manual review.",
        ],
      },
      {
        title: "scale & tooling",
        body: "Python (pandas / NumPy) for the core pipeline, R for parameter sweeps and segmentation diagnostics, and a PowerShell runner to batch across participants — ~1,100 trials over 30 participants, replacing slow manual analysis.",
      },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
