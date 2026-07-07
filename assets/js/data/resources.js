/* Resource Hub data. Consumed by resources.html.
   Each entry: title, url, track (display pill), type (array: free|paid|official),
   note = HOW TO USE IT (1–2 sentences), not just a description.
   The page renders these as a filterable card grid (All / Free / Paid / Official). */
window.RESOURCES = [
  /* ---------- DSA ---------- */
  {
    title: "NeetCode Roadmap",
    url: "https://neetcode.io/roadmap",
    track: "DSA",
    type: ["free"],
    note: "Use it as the map of <em>what to study next</em> — it orders patterns by dependency so you never sit staring at LeetCode's 3,000 problems wondering where to start."
  },
  {
    title: "NeetCode 150",
    url: "https://neetcode.io/practice",
    track: "DSA",
    type: ["free"],
    note: "Your spine. 150 pattern-organized problems (~16% easy / 71% medium / 13% hard, mirroring real loops). Do these first; watch the video only after you've struggled 20–30 min."
  },
  {
    title: "LeetCode",
    url: "https://leetcode.com/problemset/",
    track: "DSA",
    type: ["free"],
    note: "The practice arena everything else points to. Solve in a plain editor, timed and verbalized — no autocomplete — to simulate the real round rather than a comfortable one."
  },
  {
    title: "Striver's A2Z DSA Sheet",
    url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
    track: "DSA",
    type: ["free"],
    note: "Your depth layer, not a second spine. It overlaps NeetCode ~40–50 problems, so don't run it cover-to-cover — pull from it to drill the topics you keep missing (usually DP and graphs)."
  },
  {
    title: "Grind 75",
    url: "https://www.techinterviewhandbook.org/grind75/",
    track: "DSA",
    type: ["free"],
    note: "A scheduling tool from the Blind 75 author: tell it your weeks and hours, get a dated plan. Use it if you need a timeline more than a taxonomy."
  },
  {
    title: "AlgoMonster / Grokking the Coding Interview",
    url: "https://algo.monster/",
    track: "DSA",
    type: ["paid"],
    note: "Optional. Worth it if you're a reader who wants an explicit pattern taxonomy and template-based recall. Skip if NeetCode's structure already gives you enough scaffolding."
  },
  {
    title: "LeetCode Premium",
    url: "https://leetcode.com/subscribe/",
    track: "DSA",
    type: ["paid"],
    note: "Add LATE (final 2–3 months) for the one thing no free list matches: company-tagged problem sets. Grind Amazon/Google top-50 once you're already Medium-fluent."
  },

  /* ---------- System Design ---------- */
  {
    title: "Grokking the System Design Interview",
    url: "https://www.designgurus.io/course/grokking-the-system-design-interview",
    track: "System Design",
    type: ["paid"],
    note: "Your structured spine. Its trade-offs module (consistency, SQL vs NoSQL, push vs pull, token vs leaky bucket) is the exact skill L5 rounds are won and lost on. Run it with a 45-min framework."
  },
  {
    title: "Designing Data-Intensive Applications (DDIA)",
    url: "https://dataintensive.net/",
    track: "System Design",
    type: ["paid"],
    note: "The fundamentals bible — read slowly, 2–3 chapters interleaved with practice. Replication, partitioning, consistency and consensus here are the <em>depth</em> that lets you defend a design instead of just describe it."
  },
  {
    title: "System Design Interview Vol 1 & 2 (Alex Xu)",
    url: "https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF",
    track: "System Design",
    type: ["paid"],
    note: "Best worked-example reference. Read Vol 2's distributed-queue, ad-click aggregation, and chat chapters as senior model answers — then reproduce the design on a blank page."
  },
  {
    title: "Hello Interview",
    url: "https://www.hellointerview.com/",
    track: "System Design",
    type: ["free", "paid"],
    note: "The most up-to-date interview-focused resource. Free per-company / per-level L5 guides; paid expert mocks. This is where you calibrate senior system design, because peers can't."
  },
  {
    title: "ByteByteGo",
    url: "https://bytebytego.com/",
    track: "System Design",
    type: ["paid"],
    note: "Diagram- and newsletter-first supplement to a structured course. Great for seeing a clean architecture picture fast; not a standalone curriculum."
  },
  {
    title: "System Design Primer",
    url: "https://github.com/donnemartin/system-design-primer",
    track: "System Design",
    type: ["free"],
    note: "Free reference and revision checklist. Use it to sweep for gaps (\"do I actually know consistent hashing / bloom filters / rate limiting?\") before a mock."
  },
  {
    title: "Jordan Has No Life (YouTube)",
    url: "https://www.youtube.com/@jordanhasnolife5163",
    track: "System Design",
    type: ["free"],
    note: "Deep distributed-systems interview content. Watch when you want the <em>why</em> behind a design choice, not just the diagram — pairs well with DDIA."
  },

  /* ---------- Distributed ---------- */
  {
    title: "MIT 6.5840 (Distributed Systems)",
    url: "https://pdos.csail.mit.edu/6.824/",
    track: "Distributed",
    type: ["free", "official"],
    note: "The single best distributed-systems learning on earth, and the ingraining mechanism: build the labs (MapReduce → Raft → fault-tolerant KV → sharded KV). This doubles as your standout project's engine."
  },
  {
    title: "The core distributed-systems papers",
    url: "https://pdos.csail.mit.edu/6.824/schedule.html",
    track: "Distributed",
    type: ["free", "official"],
    note: "MapReduce, GFS, Bigtable, Dynamo, Raft, Spanner, Kafka. Read each actively (summarize + draw the architecture + note the one problem it solves) the week you build the matching lab."
  },
  {
    title: "CodeCrafters",
    url: "https://codecrafters.io/",
    track: "Distributed",
    type: ["paid"],
    note: "\"Build your own Redis / Kafka / SQLite / Git\" — your code is tested against real specs in a container. Use it to prove protocol, append-only-log and concurrency internals hands-on."
  },

  /* ---------- Operating Systems ---------- */
  {
    title: "OSTEP (Operating Systems: Three Easy Pieces)",
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    track: "OS",
    type: ["free", "official"],
    note: "One free, genuinely readable book — the standard. Go conceptual (processes, scheduling, virtual memory, concurrency, deadlock) for interviews; go deep only if you're targeting NVIDIA-systems."
  },

  /* ---------- Networking ---------- */
  {
    title: "Kurose & Ross — Computer Networking (Top-Down)",
    url: "https://gaia.cs.umass.edu/kurose_ross/index.php",
    track: "Networking",
    type: ["paid"],
    note: "The standard text. Read enough to reason in system design — TCP/UDP, handshake, congestion control, DNS, TLS, L4/L7 load balancing — not to memorize the whole book."
  },
  {
    title: "Beej's Guide to Network Programming",
    url: "https://beej.us/guide/bgnet/",
    track: "Networking",
    type: ["free"],
    note: "Practical sockets. Skim it while wiring gRPC/TLS into your project so networking becomes something you built, not something you flashcarded."
  },
  {
    title: "High Performance Browser Networking",
    url: "https://hpbn.co/",
    track: "Networking",
    type: ["free"],
    note: "Free and excellent on latency, TCP/TLS overhead, and HTTP/1.1 vs 2 vs 3 (QUIC). Read it to answer \"what physically happens when a request crosses my system?\""
  },

  /* ---------- Kubernetes & Cloud ---------- */
  {
    title: "Kubernetes Documentation",
    url: "https://kubernetes.io/docs/home/",
    track: "K8s / Cloud",
    type: ["free", "official"],
    note: "Primary reference for the control-loop / reconciliation model, CRDs and operators. Read the concepts pages, then build the operator for your project — the loop only clicks once you've written a controller."
  },
  {
    title: "Kubernetes The Hard Way",
    url: "https://github.com/kelseyhightower/kubernetes-the-hard-way",
    track: "K8s / Cloud",
    type: ["free"],
    note: "Stand a cluster up by hand to understand what kubectl hides (etcd, the API server, certs, the scheduler). Do it once for internals, not for day-to-day ops."
  },
  {
    title: "CKA course (KodeKloud)",
    url: "https://kodekloud.com/courses/certified-kubernetes-administrator-cka/",
    track: "K8s / Cloud",
    type: ["paid"],
    note: "A hands-on lab course. Use it as a forcing function to learn K8s deeply for your project — but only if it doesn't steal time from DSA and system design. The cert itself is optional for L5 SWE loops."
  },
  {
    title: "AWS Documentation",
    url: "https://docs.aws.amazon.com/",
    track: "K8s / Cloud",
    type: ["free", "official"],
    note: "Learn the building blocks by name so you can drop them into a design (EKS, S3, DynamoDB, SQS/SNS, ALB/NLB, CloudFront). Deploying your project on EKS teaches more than any course."
  },
  {
    title: "Terraform Documentation",
    url: "https://developer.hashicorp.com/terraform/docs",
    track: "K8s / Cloud",
    type: ["free", "official"],
    note: "Use it to make your project's cloud deploy reproducible via IaC. \"It runs, provisioned from code, with dashboards\" is the credible-engineer signal."
  },

  /* ---------- Behavioral ---------- */
  {
    title: "Amazon Leadership Principles",
    url: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles",
    track: "Behavioral",
    type: ["free", "official"],
    note: "Map 2–3 quantified STAR stories to each principle (index on Ownership, Customer Obsession, Dive Deep, Bias for Action, Deliver Results). LPs are scored in <em>every</em> round; the Bar Raiser will pull one apart."
  },
  {
    title: "Google — How We Hire / Interview tips",
    url: "https://www.google.com/about/careers/applications/how-we-hire/interview/",
    track: "Behavioral",
    type: ["free", "official"],
    note: "The hiring committee reads the narrative, so rehearse crisp, specific Googleyness stories and a past-project retrospective (how you structured it, how you resolved disagreement)."
  },
  {
    title: "Atlassian Values",
    url: "https://www.atlassian.com/company/values",
    track: "Behavioral",
    type: ["free", "official"],
    note: "The Values interview is mandatory to pass even if you ace the technical rounds. Prepare a story per value (\"Open company, no bullshit\"; \"Play, as a team\"; \"Be the change you seek\")."
  },

  /* ---------- Retention tooling ---------- */
  {
    title: "Anki",
    url: "https://apps.ankiweb.net/",
    track: "Retention",
    type: ["free"],
    note: "Daily 15–30 min for concepts (CAP/PACELC, Raft, paging, LP beats). Front = the trigger; back = approach + key data structure + complexity + the gotcha — <strong>not</strong> full code. Turn on FSRS scheduling."
  },
  {
    title: "LeetSRS / LeetRecur + FSRS",
    url: "https://github.com/open-spaced-repetition/fsrs4anki",
    track: "Retention",
    type: ["free"],
    note: "Browser extensions that auto-schedule LeetCode re-solves (the +1/+7/+30 loop) based on how you actually did, using FSRS. Lets you re-solve on a curve without manual bookkeeping."
  },

  /* ---------- Mocks ---------- */
  {
    title: "Pramp",
    url: "https://www.pramp.com/",
    track: "Mocks",
    type: ["free"],
    note: "Free peer-to-peer mocks. Best for early volume and killing interview nerves — do 10–15 to build fluency. Note: peers cannot calibrate senior system design."
  },
  {
    title: "interviewing.io",
    url: "https://interviewing.io/",
    track: "Mocks",
    type: ["paid"],
    note: "Anonymous, recorded mocks with real FAANG engineers and calibrated feedback. Book 2–3 in the final ~3 weeks and ask the blunt question: \"what would stop you hiring me today?\""
  }
];
