# L5 / Senior SWE Interview Prep Roadmap
### Targets: Google · Amazon · NVIDIA · Atlassian — ~9-month plan (Jul 2026 → apply Apr/May 2027)

---

## 0. Assumptions & two decisions to make first

**Assumptions I built this on:**
- You're at IBM (cloud/full-stack), ~4.5 YOE by application time.
- ~12–18 hrs/week of study, sustainable, alongside a full-time job. This is the realistic constraint that makes "the hardest route" actually completable rather than a plan you abandon in month 2.
- Interviews likely land May–Jul 2027. So you have real runway — use it to build *depth*, not just cram.

**Two decisions before you start:**

1. **Pick ONE primary coding interview language and commit.**
   - *Python* = fastest to write, least boilerplate under time pressure — best default for coding rounds.
   - *C++* = if you're seriously targeting NVIDIA systems roles or want to signal systems depth (they probe `std::move`, smart pointers, vtables, memory alignment).
   - *Java/Go* = fine everywhere; Go pairs well with your infra/distributed-systems angle.
   - Recommendation: **Python for coding rounds + Go for the platform project.** If NVIDIA-systems is a top priority, make it **C++** for both.

2. **Decide what "NVIDIA" means for you.** Systems/CUDA/kernel vs. general application SWE. This changes how deep you go on OS internals and C++. If you don't know yet, prep the general track and keep OS depth as a stretch goal.

---

## 1. Leveling reality (keep this in view)

| Company | Realistic level @4.5 YOE | The leveling decider | Notes |
|---|---|---|---|
| Google | L4 target, L5 stretch | Behavioral (Googleyness) + system design | L5 usually wants 5+ yrs + senior scope; downlevel to L4 common |
| Amazon | L5 (SDE II) achievable | Ownership + system design + LP depth (Bar Raiser) | LPs scored in *every* round; L5 story = team scope |
| NVIDIA | Team-dependent | Domain deep-dive + performance intuition | Everything flows from the specific team's stack |
| Atlassian | Senior possible | Values + craft + system design | Values-based behavioral, strong system design |

**Prep for the L5 ceiling.** If you're L5-ready, L4 loops become easy and Amazon L5 becomes realistic. The prep is a superset — you lose nothing.

---

## 2. How to make it stick (the "ingraining" operating system)

This is the part most people skip, and it's why they forget a pattern three weeks after "learning" it. Six principles, applied to *everything* below:

1. **Active recall over passive review.** Never re-read a solution and feel good. Close it, blank page, re-derive it from scratch. If you can't reproduce it, you don't know it. Applies to algorithms, system-design components, and OS concepts alike.

2. **Spaced repetition, deliberately scheduled.**
   - Keep an **Anki deck** for concepts (CAP/PACELC, TCP congestion control, paging, LP stories' key beats). ~15 min/day.
   - Keep a **re-solve schedule** for problems: solve today → re-solve at +1 day, +7 days, +30 days. Only problems you struggled with graduate to longer intervals.
   - Keep a **mistake log** (one row per miss: problem, what I got wrong, the insight). Re-read weekly. Your mistakes are your curriculum.

3. **Interleave, don't block.** Don't do 40 DP problems in a row. Mix arrays / graphs / DP in a session. Interleaving feels harder and produces far better retention and pattern-recognition (which is exactly what Google's ambiguous problems test).

4. **Build to understand.** Reading about Raft ≠ knowing Raft. Implementing it burns it in permanently. This is why the platform project (§5) is load-bearing, not decoration — you'll *live* the tradeoffs you'd otherwise only memorize.

5. **Teach it (Feynman).** After learning a topic, explain it out loud in plain language as if to a junior engineer, or write a short blog post. If you get vague, you found the gap. Bonus: blog posts become interview signal and OSS/portfolio credibility.

6. **Practice under real constraints.** Timed. Verbalized (narrate every decision — silent correct solutions score as yellow flags). On a whiteboard / plain doc with no autocomplete for Google-style rounds. *With* an AI tool for the AI-assisted rounds. Simulate the actual conditions, not comfortable ones.

**The weekly ritual:** every Sunday, 45 min — re-read mistake log, run Anki backlog, pick the week's focus, schedule re-solves. This single habit is worth more than 5 extra practice problems.

---

## 3. The 9-month timeline

**Phase 1 — Foundations (Months 1–3 · Jul–Sep 2026)**
Build the base and the habits. This is the heaviest DSA-acquisition phase.
- DSA: learn every core pattern from scratch (see §4.1).
- Fundamentals: OS (OSTEP) + Networking (Kurose/Ross) in parallel, lighter load.
- Project: start MIT 6.5840 labs (MapReduce → Raft). *This is both your distributed-systems learning and your project foundation.*
- Behavioral: start the **brag doc** now — log every impactful thing at IBM as it happens.
- Systems set up: Anki deck, mistake log, re-solve tracker.

**Phase 2 — Depth (Months 4–6 · Oct–Dec 2026)**
Move from breadth to depth and start integrating.
- DSA: advanced patterns + interleaved timed practice.
- System Design: DDIA + do ~2 full designs/week (see §4.2).
- Distributed Systems: finish 6.5840, read the core papers.
- Kubernetes: CKA-level depth; build the operator for your project.
- Project: productionize (deploy on managed k8s, observability, load + chaos testing).
- OSS: first contributions (docs → good-first-issue → bug fix).

**Phase 3 — Integration & Mocks (Months 7–8 · Jan–Feb 2027)**
Stop learning new things; start performing.
- Heavy mock interviews: coding + system design + behavioral, weekly.
- Company-specific prep: Amazon LP story bank, Googleyness stories, NVIDIA domain deep-dive, Atlassian values.
- Project: finish + write the design doc / blog post.
- OSS: land at least one merged non-trivial PR.
- Practice the AI-assisted round format explicitly.

**Phase 4 — Polish & Apply (Months 9–10 · Mar–May 2027)**
- Peak mock intensity; tune resume for *impact and scope* (metrics on every bullet).
- Line up referrals (worth more than cold applications).
- Applications go out.
- Maintain everything via spaced repetition — no new material, just retention + mocks.

---

## 4. Topic playbooks

Each: **what to master · best current resources · how to ingrain · your proof.**

### 4.1 DSA (the gate you must clear cleanly)

**Master:** two pointers, sliding window, binary search (incl. on answer space), stack/monotonic stack, linked lists, trees (traversals, BST), heaps/priority queues, tries, backtracking, graphs (BFS/DFS, union-find, topological sort, Dijkstra), intervals, greedy, and DP (1D, 2D, knapsack, LIS, interval DP, bitmask). Plus bit manipulation and pointer/memory questions (matters for NVIDIA).

**Resources:**
- **NeetCode roadmap → Blind 75 → NeetCode 150 → NeetCode 250** (the cleanest progression that exists).
- **LeetCode** company-tagged lists in Phase 3–4.
- *Optional harder ceiling:* a handful of Codeforces problems for Google's ambiguous/hard end.

**How to ingrain:**
- **Pattern-first, not problem-first.** For each pattern: learn the template, then solve 8–12 problems that use it, then blank-page re-derive the template. You're building recognition, not memorizing 400 solutions.
- Re-solve schedule (+1/+7/+30) on every problem you struggled with.
- From Phase 2: **timed and verbalized**, plain editor, no autocomplete. Narrate. If you can't reach optimal in ~10 min, *say so and explain the gap* — that's a real interview skill.
- Company-specific: **Google** = deliberately ambiguous framing, sometimes "implement a whole class with several methods"; practice deriving the problem, not just solving it. **Amazon** = get a *working* solution first, optimize second. **NVIDIA** = code cleanliness + occasional bit/pointer/memory questions.

**Target volume:** ~300–350 *quality* problems across the plan, with depth from re-solving — not a raw count chase.

**Your proof:** you can solve a fresh LeetCode medium in ~20 min, verbalized, clean, and a hard in ~35–40 with hints; you can articulate the pattern before you code.

---

### 4.2 System Design (co-decider for L5)

**Master the building blocks:** load balancing (L4/L7), caching (patterns, eviction, invalidation, consistency), databases (SQL vs NoSQL, indexing, replication, sharding/partitioning, LSM-tree vs B-tree, WAL), CAP/PACELC, consensus (Raft/Paxos at a usable level), message queues (Kafka, SQS/SNS), CDNs, consistent hashing, bloom filters, rate limiting, idempotency, backpressure, and observability. Then the *reasoning*: requirements → estimation → API → data model → high-level → deep-dive 1–2 components → bottlenecks/tradeoffs → scale.

**Resources:**
- **Designing Data-Intensive Applications (Kleppmann)** — the backbone. Read it slowly, it's worth every hour.
- **Hello Interview** — currently the most up-to-date interview-focused resource; their per-company/per-level guides are excellent.
- **ByteByteGo / Alex Xu "System Design Interview" Vol 1 & 2** — great for worked examples.
- **System Design Primer** (GitHub) — free reference.
- **"Jordan Has No Life"** (YouTube) — deep distributed-systems interview content.

**How to ingrain:**
- **Do ~25–30 full designs end-to-end**, on a whiteboard/Excalidraw, verbalized, timed to 45 min. Write each one up afterward (forces you to close the gaps).
- **Reverse system design** (defend a system *you* built) — Amazon uses this format; your platform project is the perfect subject.
- Tie every abstract concept to something concrete you built in §5. You'll *remember* replication because you debugged it at 2am, not because you flashcarded it.
- Company-specific: **Google** = scale, reliability, tradeoffs, and it may fold in a *past-project retrospective* + AI-infra components (model serving, data pipelines). **Amazon** = resiliency weighted over raw scale, design-for-failure first (redundancy, circuit breakers, idempotency); knowing DynamoDB/SQS/CloudFront by name helps. **NVIDIA** = performance/throughput-oriented, hardware-aware.

**Your proof:** you can take a vague prompt ("design a package tracking system") and drive a clean, tradeoff-explicit 45-min design without prompting, and defend every component choice.

---

### 4.3 Distributed Systems (your differentiator)

**Master:** consensus (Raft in depth), replication & consistency models, partitioning, fault tolerance, MapReduce-style computation, distributed transactions, time/ordering (logical clocks), and the classic system designs (GFS, Bigtable, Dynamo, Spanner).

**Resources:**
- **MIT 6.5840 (Distributed Systems, formerly 6.824)** — free lectures + labs. The labs (MapReduce → Raft → fault-tolerant KV → sharded KV) are the single best distributed-systems learning on earth. **This is your project foundation too.**
- **Core papers** (read actively — summarize + draw the architecture + note the one problem each solves): *MapReduce*, *GFS*, *Bigtable*, *Dynamo*, *Raft (In Search of an Understandable Consensus Algorithm)*, *Spanner*, *Kafka*.
- DDIA (overlaps heavily) + *Designing Distributed Systems* (Burns) for patterns.

**How to ingrain:** **implement it.** The 6.5840 labs *are* the ingraining mechanism — nothing else compares. Read each paper the week you build the related lab so theory and practice reinforce.

**Your proof:** a working Raft implementation + sharded KV store you can explain end-to-end, and the ability to reason about consistency/availability tradeoffs from having actually hit them.

---

### 4.4 Operating Systems

**Master:** processes/threads, scheduling, virtual memory & paging, concurrency (locks, condition variables, semaphores, deadlock, race conditions), file systems, persistence.
*NVIDIA-systems stretch:* Linux kernel internals, memory management, mutex vs. spinlock, cache coherence, false sharing, memory ordering.

**Resources:**
- **OSTEP (Operating Systems: Three Easy Pieces)** — free, the standard, genuinely readable.
- *Stretch:* **MIT 6.1810 / xv6 labs** if going hard for systems/NVIDIA.
- *If CUDA/GPU team:* **Programming Massively Parallel Processors.**

**How to ingrain:** do the small concurrency exercises; implement a thread pool and a bounded blocking queue from scratch (also great interview/LLD fodder). Explain paging and deadlock conditions out loud.

**Your proof:** you can reason about a concurrency bug, explain what happens on a page fault, and (for NVIDIA) discuss mutex vs. spinlock tradeoffs.

---

### 4.5 Networking

**Master:** TCP/IP, UDP, TCP handshake/flow/congestion control, DNS, HTTP/1.1 vs 2 vs 3 (QUIC), TLS, sockets, L4/L7 load balancing, latency vs. bandwidth, CDNs.

**Resources:**
- **Kurose & Ross, "Computer Networking: A Top-Down Approach"** — the standard.
- **Beej's Guide to Network Programming** — practical sockets.
- **High Performance Browser Networking (Grigorik)** — free, excellent for latency/web.

**How to ingrain:** pair with the project (gRPC, TLS, service-to-service networking). Trace real requests with `curl -v` / Wireshark. Explain a TCP handshake and why HTTP/3 uses QUIC.

**Your proof:** you can explain what physically happens when a request crosses your distributed system, and the network tradeoffs in your design.

---

### 4.6 Kubernetes

**Master:** pods, deployments, services, ingress, ConfigMaps/Secrets, StatefulSets, the control loop / reconciliation model, scheduler, etcd's role, **CRDs + Operators**, CNI (networking), CSI/PV/PVC (storage), RBAC, HPA.

**Resources:**
- **"Kubernetes Up & Running" (Burns/Beda/Hightower)** + official docs.
- **Kubernetes The Hard Way (Kelsey Hightower)** — to understand internals, not just kubectl.
- A hands-on **CKA** course (KodeKloud-style) with labs.

**How to ingrain:** **build the operator for your platform project** (kubebuilder/operator-sdk). Do CKA labs. Deliberately break things (kill pods, corrupt state) and recover. The reconciliation loop clicks only once you've written a controller.

**Your proof:** a working operator that deploys/manages your KV store; you can explain reconciliation and what etcd does. **CKA cert is optional but credible** if you want a checkable milestone.

---

### 4.7 Cloud

**Master (AWS-leaning, since AWS is a target):** compute (EC2/ECS/EKS/Lambda), storage (S3, EBS), databases (DynamoDB, RDS, Aurora), messaging (SQS/SNS/Kinesis), networking (VPC, ALB/NLB, Route53, CloudFront), IAM, observability (CloudWatch), and IaC (Terraform).

**How to ingrain:** **deploy the platform project on managed k8s (EKS or GKE)** with Terraform, CI/CD (GitHub Actions), and monitoring (Prometheus/Grafana). Real deployment teaches more than any course.

**Your proof:** your project runs in the cloud, reproducibly, via IaC, with dashboards. **SAA cert optional.**

---

### 4.8 Behavioral / Scope — *the actual L5 decider*

Treat this with the **same rigor as coding**. This is where L5 is won or lost.

**Master:** a story bank of 8–12 STAR stories from your IBM work, each with **quantified impact** and your **isolated personal contribution**, covering: leadership/influence without authority, conflict resolution (esp. disagreeing with a senior engineer), ambiguity, mentorship, a failure + what you learned, a hard technical tradeoff, cross-team collaboration, and driving a project end-to-end.

**Company mapping:**
- **Amazon:** 16 Leadership Principles, 2–3 stories each, metrics-heavy. LPs scored in *every* round; the Bar Raiser will pull one story apart for 15–20 min. Calibrate to **team scope** (L5) — don't inflate to org-level (that's L6). Index on Ownership, Customer Obsession, Dive Deep, Bias for Action, Deliver Results.
- **Google:** Googleyness + leadership; the hiring committee reads the *narrative*, so be crisp and specific. Expect a past-project retrospective in the design round: your engineering judgment, how you structured it, how you resolved disagreements.
- **NVIDIA:** behavioral is technical — ownership, ambiguity, incident/perf-war-room stories, cross-functional delivery.
- **Atlassian:** values-based ("Open company, no bullshit", "Build with heart and balance", "Don't #@!% the customer", "Play as a team", "Be the change") + craft.

**How to ingrain:** write them out, then **record yourself telling them**, then mock them. Vague = unrehearsed; specific + metric'd = ready. Update the brag doc weekly from real IBM work so you're not inventing under pressure. Rehearse the beats, not a script.

**Your proof:** you can tell any of your stories in 2–3 min, with a metric, isolating what *you* did, and adapt one story to multiple prompts.

---

## 5. The platform project (load-bearing)

**Build: a distributed, fault-tolerant, sharded key-value store with a Kubernetes operator.** (Think "etcd/Consul-lite, productionized.")

Why this one: it hits *distributed systems (Raft, replication, sharding, consistency), Kubernetes (CRD + operator), cloud (EKS/GKE + Terraform), networking (gRPC, TLS), OS (concurrency, storage engine), and observability* — in one credible artifact that maps to real systems. It doubles as your reverse-system-design subject and generates authentic L5 behavioral stories.

**Milestones (map to phases):**
1. **Core (P1–P2):** Do MIT 6.5840 labs → Raft + fault-tolerant + sharded KV. This *is* the engine.
2. **Productionize (P2):** wrap in gRPC + TLS, a client SDK, a simple storage engine (or embed one), structured logging.
3. **Operate (P2–P3):** a Kubernetes **operator** (CRD to declare a cluster; controller reconciles membership, scaling, failover). Deploy on EKS/GKE via Terraform. CI/CD.
4. **Observe & harden (P3):** Prometheus metrics + Grafana dashboards; **load testing** (k6/locust) with a documented benchmark; **chaos testing** (kill nodes, partition network) with documented recovery behavior.
5. **Document (P3):** a **design doc + blog post** — requirements, architecture, the tradeoffs you made, what breaks first under load, what you'd do differently. This is the highest-leverage single artifact for both credibility and your own retention.

**Guardrails:** scope it to *depth, not features*. One correct, well-tested, well-documented distributed system beats five half-built demos. Keep a public repo with a clean README and the design doc.

---

## 6. Open-source strategy

**Target the CNCF / cloud-native ecosystem** — it aligns perfectly with your background and targets: Kubernetes, Prometheus, containerd, Argo, etcd, Helm, operator frameworks.

**Ladder (start P2):**
1. **Docs / good-first-issues** — learn the contribution workflow, CI, review norms. Low risk, real merges.
2. **Bug fixes** — pick a reproducible issue, fix it, get it reviewed and merged.
3. **One non-trivial PR** (P3) — a small feature or a meaningful fix. This is the goal: *one merged, substantive contribution* you can talk about > ten typo fixes.

**How to make it count:** contribute to a tool you actually use in your project (dogfooding gives you context and credible stories). "If possible" is fine — a strong platform project + solid impact narrative carries you even without OSS; treat OSS as the bonus that pushes you over the line.

---

## 7. Company-specific cheat sheet

**Google**
- Loop: recruiter → 1–2 phone screens → onsite (coding ×2–3, system design [L5+], Googleyness). Hiring committee decides, not interviewers.
- What wins: structured reasoning on ambiguous problems, clean code, tradeoff-explicit design, and a genuinely strong Googleyness round.
- Current: onsites returning in person for many; "code comprehension"/Gemini-assisted round piloting (2H 2026 rollout). 1-year cooldown after a rejection.
- Prep bias: hardest/most-ambiguous DSA, and *don't* treat behavioral as filler.

**Amazon**
- Loop: OA (now includes a system-design sketch for SDE II+) → onsite (coding, system design [HLD and/or LLD], behavioral woven throughout + Bar Raiser).
- What wins: *working* solution first; design-for-failure/resiliency; deep, metric'd LP stories at team scope; ability to defend your own architecture (reverse design).
- Prep bias: LP story bank as seriously as coding; LLD/OOP practice (class modeling), not just distributed design.

**NVIDIA**
- Loop: recruiter → technical screen(s) → team-specific onsite (coding, system design, **domain deep-dive**, behavioral).
- What wins: performance/optimization mindset, code cleanliness, and *deep domain fluency for the specific team* (OS/kernel internals, C++ semantics, GPU/CUDA if relevant). Reason out loud when unsure; they value intellectual honesty.
- Prep bias: read the JD, ask the recruiter which team, then go deep on *that* stack. Solidify OS + C++ if systems-facing.

**Atlassian**
- Loop: coding, system design, and values-based behavioral rounds.
- What wins: craft + collaboration + values alignment, strong system design.
- Prep bias: standard DSA + system design + rehearse values stories.

---

## 8. Weekly template (adjust by phase)

A sustainable ~15 hr week:
- **DSA:** ~5 hr (patterns in P1; interleaved timed sets P2+).
- **System design / distributed:** ~3 hr (reading + one full design; papers/labs).
- **Platform project:** ~3 hr.
- **Fundamentals (OS / Networking / K8s / Cloud, rotating):** ~2 hr.
- **Behavioral:** ~1 hr (write/refine/record one story).
- **Review ritual + Anki:** ~1 hr (the Sunday 45-min ritual + daily 15-min Anki folded in).

Shift the mix by phase: P1 heavier on DSA + fundamentals; P2 heavier on design + project; P3 heavier on mocks + behavioral; P4 mostly mocks + retention.

**Mocks:** start light in P2, weekly in P3–P4. Use peers (ideally from target companies), Pramp/interviewing.io, and at least a few paid mocks with ex-FAANG interviewers for calibrated feedback. Do coding, system design, *and* behavioral mocks — the last is the one people skip and the one that decides L5.

---

## 9. Common failure modes (avoid these)

1. **Grinding LeetCode count without retention.** 500 problems once < 250 problems re-solved on a schedule. Volume ≠ mastery.
2. **Neglecting behavioral.** The #1 reason strong coders get downleveled. Start the brag doc in month 1.
3. **Under-preparing the scope narrative.** You can pass every coding round and still land L4 if you can't tell a senior-scope impact story.
4. **Comfortable practice.** Untimed, silent, with autocomplete = false confidence. Simulate real conditions (incl. whiteboard for Google, *with* AI for AI rounds).
5. **Breadth over depth on the project.** One deep, documented distributed system beats a pile of tutorials-in-a-trenchcoat.
6. **Ignoring the format shifts.** Practice the AI-assisted round; expect at least one in-person round for Google.
7. **Burnout.** 9 months is a marathon. Build in rest days and a deload week between phases. A sustainable 15 hr/week beats an unsustainable 30.

---

*Revisit this doc at the start of each phase and adjust based on your mock feedback and where your weak spots actually are — the mistake log tells you what to double down on.*
