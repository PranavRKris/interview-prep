/* Company playbooks for the four targets — Google, Amazon, NVIDIA, Atlassian.
   Consumed by companies.html. Thesis: same fundamentals, different SIGNAL.
   Comp figures are India references from local research and are approximate
   medians — processes and pay both change frequently, confirm with a recruiter. */
window.COMPANIES = [
  {
    id: "google",
    name: "Google",
    level: "L4 target, L5 stretch. L5 usually wants 5+ yrs and senior scope, so at ~4.5 YoE a downlevel to L4 is common — the same prep clears both.",
    loop: [
      "Recruiter screen — role, level calibration, timeline.",
      "1–2 phone screens (coding, ~45 min each).",
      "Onsite of ~5 rounds: 3–4 coding, 1 system design (L5+), 1 “Googleyness”/behavioral; sometimes an RRK (role-related-knowledge) round.",
      "A hiring committee decides — not the interviewers you met. They read the written narrative, so crisp, specific feedback matters more than vibes."
    ],
    wins: [
      "Structured reasoning on <strong>deliberately ambiguous</strong> problems — you derive the structure, they don't hand it to you.",
      "Clean code and tradeoff-explicit design; coding is weighted more heavily here than at any other FAANG.",
      "A genuinely strong Googleyness round — system design and the committee's behavioral read carry the most weight for the L5-vs-L4 decision."
    ],
    prepBias: [
      "Bias toward the hardest / most ambiguous DSA. Practice <em>deriving the problem</em>, sometimes “implement a whole class with several methods,” not just solving a stated one.",
      "Do <strong>not</strong> treat behavioral as filler — it's a leveling decider, not a formality.",
      "Rehearse a past-project retrospective for the design round: your judgment, how you structured it, how you resolved disagreements."
    ],
    downlevelRisk: "L5 typically expects 5+ years and demonstrated senior scope; at ~4.5 YoE you are at the low end of the band, and remote-interview ambiguity makes downleveling to L4 common. Over-prepare the scope narrative so a strong loop reads as L5, and treat an L4 offer as a good outcome, not a failure.",
    current: [
      "Onsites are returning in person for many candidates — expect <strong>at least one in-person round</strong> after the 2025-26 AI-cheating spikes.",
      "A “code-comprehension” / Gemini-assisted round is piloting (2H 2026 rollout) — practice reading and reasoning about code, not just writing it.",
      "1-year cooldown after a rejection, so time your application.",
      "AI use during interviews is <strong>strictly prohibited</strong> — practice on a plain doc / whiteboard with no autocomplete."
    ],
    comp: "India reference (Levels.fyi, approximate): L5 median TC ≈ ₹1.19cr (₹11.9M); L4 ≈ ₹5.6M–₹9.0M; overall Google SWE India median ≈ ₹7.7M. Medians fluctuate and RSU-heavy packages depend on stock.",
    loopShort: "Recruiter → 1–2 phone screens → onsite (3–4 coding, 1 system design, 1 Googleyness) → hiring committee.",
    signal: "Structured reasoning on ambiguous problems + a real Googleyness round."
  },
  {
    id: "amazon",
    name: "Amazon (SDE-II / L5)",
    level: "L5 (SDE-II) is achievable at ~4.5 YoE. The L5 story is <strong>team scope</strong> — don't inflate to org-level, that reads as L6 and backfires.",
    loop: [
      "Online assessment: 2 coding problems + system-design scenarios + a Work Style Survey. The OA now includes a <strong>system-design sketch for SDE-II+</strong>.",
      "Phone screen (coding + behavioral).",
      "Onsite loop of 4–5 rounds: coding, system design (HLD and/or LLD), behavioral woven throughout — each round anchored to 2–3 Leadership Principles.",
      "A <strong>Bar Raiser</strong> round: an objective interviewer who will pull one story apart for 15–20 minutes."
    ],
    wins: [
      "A <em>working</em> solution first, then optimize — correctness before cleverness.",
      "Design-for-failure and resiliency (redundancy, circuit breakers, idempotency) weighted over raw scale; naming DynamoDB / SQS / CloudFront helps.",
      "Deep, metric'd LP stories at team scope, and the ability to defend your own architecture (reverse system design).",
      "LP answers carry <strong>equal weight to coding</strong> — strong code cannot rescue weak LP stories."
    ],
    prepBias: [
      "Build the LP story bank as seriously as coding: 15–20 STAR stories, told in <strong>“I” not “we”</strong>, with quantified outcomes.",
      "Practice LLD / OOP (class modeling), not just distributed design.",
      "Index on Ownership, Customer Obsession, Dive Deep, Bias for Action, and Deliver Results."
    ],
    downlevelRisk: "All 16 LPs are live criteria in every round, and the Bar Raiser exists to find thin or over-inflated stories. Coding that passes but LP stories that don't land at team scope is the classic path to a downlevel — prepare the narrative with the same rigor as algorithms.",
    current: [
      "The OA now includes a <strong>system-design sketch</strong> for SDE-II and above.",
      "LPs are scored in <strong>every round</strong>, plus the dedicated Bar Raiser.",
      "SDE-III (L6) adds multi-region / fault-tolerant design and cross-team ownership narratives on top."
    ],
    comp: "India reference (approximate): SDE-II median TC ≈ ₹57L, with RSU-driven ranges to ~₹70L+. Packages depend heavily on stock and negotiation.",
    loopShort: "OA (coding + design sketch + survey) → phone screen → 4–5 onsite rounds + Bar Raiser, LPs in every round.",
    signal: "Metric'd, team-scope LP stories that survive the Bar Raiser."
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    level: "Team-dependent — there is no single “NVIDIA loop.” Everything flows from the specific team's stack, so leveling and depth are set by the org you interview with.",
    loop: [
      "Recruiter screen (a senior referral can <strong>skip this step</strong>).",
      "Technical screen(s).",
      "Hiring manager conversation.",
      "Team-specific onsite: coding, system design, a <strong>domain deep-dive</strong>, and behavioral (which is itself technical: ownership, incident/perf-war-room stories)."
    ],
    wins: [
      "A performance / optimization mindset and visible code cleanliness.",
      "<strong>Deep domain fluency for the specific team</strong> — OS/kernel internals, C++ semantics, concurrency, GPU/CUDA if relevant.",
      "Reasoning out loud when you're unsure — they value intellectual honesty over a confident wrong answer."
    ],
    prepBias: [
      "Read the JD, ask the recruiter <strong>which team</strong>, then go deep on <em>that</em> stack — generalist prep reads as shallow here.",
      "Heavier low-level focus than typical product companies: thread-safe / producer-consumer queues, memory management, smart pointers, C++/CUDA internals, and debugging provided code.",
      "LeetCode-style problems appear but are fewer; solidify OS + C++ if the role is systems-facing."
    ],
    downlevelRisk: "Fit is judged against one team's domain. Prep that ignores the team's stack — say, generic DSA for a CUDA kernel team — signals a mismatch regardless of raw coding strength. Confirm the team early and specialize.",
    current: [
      "Loops are <strong>highly team-specific</strong>; confirm the exact format with your recruiter.",
      "Expect low-level focus: concurrency, memory, C++ and CUDA internals, debugging existing code.",
      "A <strong>senior referral can skip the recruiter screen</strong> entirely."
    ],
    comp: "India reference: published figures vary widely by team and level — use Levels.fyi for the specific org and treat any median as approximate.",
    loopShort: "Recruiter → technical screen(s) → hiring manager → team-specific onsite with a domain deep-dive.",
    signal: "Deep domain fluency for the specific team + performance intuition."
  },
  {
    id: "atlassian",
    name: "Atlassian",
    level: "Senior is possible; the senior loop expects some leadership / project-lead narrative alongside the craft.",
    loop: [
      "Karat live coding.",
      "Code design round.",
      "DSA round.",
      "System design round.",
      "Managerial / leadership round.",
      "A mandatory <strong>Values interview</strong> — you must pass it even if you ace every technical round."
    ],
    wins: [
      "Craft and collaboration paired with strong system design.",
      "Clear code design, not just correct algorithms.",
      "Genuine values alignment, told through concrete stories."
    ],
    prepBias: [
      "Standard DSA + system design, plus <strong>rehearsed values stories</strong> mapped to the five published values.",
      "The five values: <em>Open company, no bullshit; Build with heart and balance; Don't #@!% the customer; Play, as a team; Be the change you seek.</em>",
      "Bring a leadership / project-lead narrative for the managerial round."
    ],
    downlevelRisk: "The Values round is <strong>mandatory to pass</strong> — acing every technical round does not save you if values don't land. Interviewers may also escalate problem difficulty mid-session, so pace yourself and narrate.",
    current: [
      "Loop: Karat coding → code design → DSA → system design → managerial → <strong>mandatory Values round</strong>.",
      "Values are assessed against Atlassian's five published values.",
      "Interviewers may escalate difficulty mid-session — treat the first version as a warm-up."
    ],
    comp: "India reference: figures vary by team and level — use Levels.fyi for the specific role and treat as approximate.",
    loopShort: "Karat coding → code design → DSA → system design → managerial → mandatory Values round.",
    signal: "Craft + system design that clears the mandatory Values bar."
  }
];
