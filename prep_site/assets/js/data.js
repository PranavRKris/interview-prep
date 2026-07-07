window.PREP_DATA = {
  phases: [
    {
      id: "foundation",
      label: "Phase 1",
      dates: "Jul-Sep 2026",
      title: "Foundations",
      load: "DSA heavy, fundamentals steady",
      outcome: "You stop guessing patterns and start recognizing the property that makes each pattern valid.",
      focus: [
        "Pick one interview language and commit. Default: Python for coding rounds, Go for the platform project. Use C++ only if NVIDIA systems becomes the primary target.",
        "Build the DSA base: arrays, hashing, two pointers, sliding window, binary search, stack, linked lists, trees, basic graphs, heaps, backtracking.",
        "Start OSTEP and networking lightly. The goal is conceptual hooks, not mastery yet.",
        "Start MIT 6.5840 labs if choosing the Raft/KV learning route.",
        "Create your mistake log, re-solve tracker, and Anki deck before the first week ends."
      ],
      proof: [
        "Fresh easy problems are boring in under 15 minutes.",
        "You can solve early-medium problems by deriving the invariant before coding.",
        "Every missed problem has a one-line cause and a scheduled re-solve date.",
        "You can explain Two Sum, sliding window, and BFS without saying 'I memorized it'."
      ],
      avoid: "Do not grind random LeetCode. Random practice feels productive while hiding the fact that pattern triggers are still weak."
    },
    {
      id: "depth",
      label: "Phase 2",
      dates: "Oct-Dec 2026",
      title: "Depth",
      load: "System design and project ramp",
      outcome: "You move from knowing components to defending architecture and failure behavior.",
      focus: [
        "Finish NeetCode 150 as the spine; use Striver A2Z only to drill weak areas like DP, graphs, segment trees, and advanced trees.",
        "Read DDIA slowly. For every chapter, create cards for the idea, the failure mode, and one system where it appears.",
        "Do one full system design per week, then two per week by the end of the phase.",
        "Build the platform project core: Raft KV, Kubernetes operator, LLM gateway, GPU scheduler, durable workflow engine, or CDC pipeline.",
        "Begin light mocks. Early mocks are for finding blind spots, not ego."
      ],
      proof: [
        "You solve unseen mediums in 25-30 minutes with clean narration.",
        "Your system design has requirements, API, data model, high-level design, deep dives, bottlenecks, and failure modes.",
        "Your project has a working core and at least one measurable behavior: throughput, p95 latency, recovery time, or correctness test.",
        "You can answer 'why this database/cache/queue?' instead of naming tech."
      ],
      avoid: "Do not chase breadth. One strong project with benchmarks, failure tests, and docs is more valuable than several shallow demos."
    },
    {
      id: "integration",
      label: "Phase 3",
      dates: "Jan-Feb 2027",
      title: "Integration And Mocks",
      load: "Perform under pressure",
      outcome: "The prep becomes interview performance: timed, verbalized, and calibrated.",
      focus: [
        "Weekly coding, system design, and behavioral mocks. Use peers for volume and expert mocks for calibration.",
        "Company-specific DSA: Google ambiguity, Amazon working-first coding plus LLD, NVIDIA concurrency/performance, Atlassian values plus craft.",
        "Project hardening: observability, load test, chaos test, architecture writeup, README that explains tradeoffs.",
        "Build 12-20 STAR stories with metrics. Amazon needs deeper LP coverage; Google needs narrative clarity; NVIDIA needs technical ownership."
      ],
      proof: [
        "A fresh medium is typically 20 minutes; hard problems are approachable with structured exploration.",
        "You can deliver a 45-minute design and proactively choose the deepest two components.",
        "You can tell any major story in 2-3 minutes using 'I', metric, conflict, decision, result.",
        "Your project can be used as reverse-system-design material."
      ],
      avoid: "Do not learn major new tracks here unless mock feedback repeatedly shows the same gap. This phase is about conversion from knowledge to performance."
    },
    {
      id: "apply",
      label: "Phase 4",
      dates: "Mar-May 2027",
      title: "Polish And Apply",
      load: "Mocks, referrals, retention",
      outcome: "You apply when your mock evidence says you are ready, not because the calendar got loud.",
      focus: [
        "Resume becomes impact and scope: scale, latency, reliability, cost, revenue, adoption, incidents prevented, teams influenced.",
        "Referrals first. Use IBM alumni, ex-colleagues, LinkedIn role-specific asks, and project/blog links.",
        "Company-tagged LeetCode only after pattern mastery. Use it to tune, not learn from scratch.",
        "Run final expert mocks. Ask: 'What would prevent you from hiring me at L5 today?'",
        "Maintain Anki, re-solve schedule, and story bank. No frantic new material."
      ],
      proof: [
        "Expert mock feedback is at or near senior bar for coding and system design.",
        "Behavioral stories survive probing: why, tradeoff, alternatives, conflict, result, what changed after.",
        "Your project has a public narrative: design doc, architecture diagram, benchmark, failure-mode note.",
        "You have a prioritized company list and referral path."
      ],
      avoid: "Do not treat applications as lottery tickets. Sequence practice companies before dream targets, then apply with a warm path where possible."
    }
  ],

  topics: [
    {
      id: "dsa",
      title: "DSA",
      group: "coding",
      level: "Gatekeeper",
      summary: "The coding round is the first filter. Your goal is not 500 solved; it is robust pattern recognition plus clean execution.",
      master: [
        "Core patterns: arrays/hash maps, two pointers, sliding window, prefix sums, binary search, stacks, monotonic stacks, linked lists, trees, heaps, tries, backtracking, graphs, intervals, greedy, and DP.",
        "Advanced but useful: union-find, topological sort, Dijkstra, bit manipulation, segment tree/Fenwick tree only after the common set is stable.",
        "Communication: restate constraints, name invariant, discuss brute force, improve, code cleanly, test edge cases."
      ],
      how: [
        "Use NeetCode 150 as the spine. For each pattern, learn the mechanism first, then solve 8-12 problems that share the same trigger.",
        "After each miss, write a one-sentence mistake: 'I did not notice sorted input implies monotonic pointer movement.'",
        "Re-solve misses at +1 day, +7 days, +30 days. If you cannot re-derive the approach, reset the schedule.",
        "From Phase 2 onward, practice timed and verbalized. Silent correct solutions are not the interview skill."
      ],
      click: "A pattern is not a recipe. It is a claim about the input. Two pointers works because sorted order lets one move eliminate a whole set of impossible pairs.",
      proof: "Fresh medium in about 20-25 minutes with explanation, and you can name the invariant before code."
    },
    {
      id: "dp",
      title: "Dynamic Programming",
      group: "coding",
      level: "Common Weak Spot",
      summary: "DP feels impossible when you look for formulas. It clicks when you define state as a question whose answer you can reuse.",
      master: [
        "1D DP, 2D grid/string DP, knapsack, LIS, LCS, interval DP, tree DP, bitmask DP only after the basics.",
        "State definition, transition, base case, iteration order, answer extraction.",
        "Memoization first, tabulation second. Recursion often reveals the shape more naturally."
      ],
      how: [
        "For every DP problem, write: 'dp[state] means ...' in plain English before code.",
        "Ask what choices exist at each step. Most transitions are just 'take/skip', 'split here', 'extend/end', or 'match/not match'.",
        "Draw a tiny example. If you cannot manually fill a 3x3 table, you do not understand the recurrence yet.",
        "Build DP families: Fibonacci -> climbing stairs -> house robber -> delete and earn; grid paths -> min path -> obstacles; LCS -> edit distance."
      ],
      click: "DP is cached decision-making. You are not inventing magic; you are naming a repeated subquestion and making future you reuse the answer.",
      proof: "You can derive a recurrence aloud for a new easy/medium DP problem even if coding takes time."
    },
    {
      id: "system-design",
      title: "System Design",
      group: "design",
      level: "L5 Decider",
      summary: "L4 describes architecture. L5 defends it under load, failure, and changing requirements.",
      master: [
        "Requirements, scale estimates, API, data model, high-level design, deep dives, bottlenecks, tradeoffs, failure modes.",
        "Building blocks: L4/L7 load balancing, caching, databases, replication, sharding, CAP/PACELC, queues, CDNs, rate limiting, idempotency, backpressure, observability.",
        "Deep dives: consistency, hot partitions, retries, duplicate delivery, cache invalidation, schema evolution, disaster recovery."
      ],
      how: [
        "Use a 45-minute frame: 5 min requirements, 5 min estimates, 8 min API/data model, 10 min high-level, 15 min deep dives, 2 min recap.",
        "After each design, write the failure table: component, failure, user impact, mitigation, metric that catches it.",
        "Reverse-design your own project. Defending something you built is the fastest way to sound senior because you know the scars.",
        "Practice with prompts like YouTube, Uber, Slack, Kafka, Dropbox, Discord, rate limiter, payment system, ticket inventory, and package tracking."
      ],
      click: "Every senior design answer is a chain of tradeoffs. You are paid to show what breaks first and why your chosen failure is acceptable.",
      proof: "You can drive a vague prompt without waiting for hints and choose 2-3 deep components intentionally."
    },
    {
      id: "distributed",
      title: "Distributed Systems",
      group: "systems",
      level: "Differentiator",
      summary: "This is where backend/cloud candidates separate from CRUD candidates.",
      master: [
        "Consensus, leader election, replication, consistency models, quorums, partitioning, transactions, log ordering, logical clocks, MapReduce, Kafka-style logs.",
        "Classic systems: GFS, Bigtable, Dynamo, Spanner, Raft, Kafka.",
        "Operational questions: what happens during network partition, leader crash, slow follower, duplicate request, partial write, or replay?"
      ],
      how: [
        "MIT 6.5840 labs are the best learning vehicle: MapReduce, Raft, fault-tolerant KV, sharded KV.",
        "Read the paper in the same week you implement the related idea. Theory and implementation should reinforce each other.",
        "For each paper, write: problem solved, key abstraction, main tradeoff, what fails, what the paper assumes.",
        "Turn project bugs into interview stories. Consistency bugs remembered through pain rarely fade."
      ],
      click: "Distributed systems are mostly about making uncertainty explicit: messages may duplicate, delay, disappear, reorder, or arrive after you gave up.",
      proof: "You can explain Raft leader election and log replication, then reason about consistency/availability tradeoffs in your own project."
    },
    {
      id: "os",
      title: "Operating Systems",
      group: "systems",
      level: "Core Fundamentals",
      summary: "OS knowledge gives you concurrency, memory, and performance vocabulary. NVIDIA systems roles may probe it directly.",
      master: [
        "Processes, threads, scheduling, virtual memory, paging, locks, condition variables, semaphores, deadlock, file systems, persistence.",
        "Stretch: Linux internals, epoll/select/poll, mmap, cache coherence, false sharing, memory ordering, mutex vs spinlock."
      ],
      how: [
        "Read OSTEP around virtualization, concurrency, and persistence.",
        "Implement a bounded blocking queue and thread pool. Then explain the race conditions you prevented.",
        "For every concept, answer with a concrete machine event: what happens on a page fault? what does context switching save? why can a lock deadlock?"
      ],
      click: "OS concepts stick when you tie them to observable machine behavior, not definitions.",
      proof: "You can reason about a concurrency bug and explain page fault, scheduling, and lock tradeoffs without notes."
    },
    {
      id: "networking",
      title: "Networking",
      group: "systems",
      level: "Design Foundation",
      summary: "Networking is what turns system design from boxes on a diagram into real latency, retries, and failure.",
      master: [
        "TCP/IP, UDP, handshake, flow control, congestion control, DNS, HTTP/1.1 vs HTTP/2 vs HTTP/3, QUIC, TLS, sockets, load balancing, CDNs.",
        "Practical debugging: curl -v, dig/nslookup, traceroute, Wireshark basics, connection pooling, keep-alive."
      ],
      how: [
        "Trace a request from browser/client to service to database and back. Include DNS, TLS, LB, routing, app, DB, cache.",
        "Use Beej for sockets and HPBN for latency intuition.",
        "When designing, always ask: what happens when this dependency is slow, returns partial data, or retries?"
      ],
      click: "Latency is not one number. It is a stack of propagation, handshake, queuing, serialization, server work, and retries.",
      proof: "You can explain a request path through your project and justify timeout, retry, and backoff behavior."
    },
    {
      id: "kubernetes-cloud",
      title: "Kubernetes And Cloud",
      group: "systems",
      level: "Platform Signal",
      summary: "You already have cloud/full-stack background; use it to build a senior platform narrative.",
      master: [
        "Kubernetes: pods, deployments, services, ingress, StatefulSets, ConfigMaps, Secrets, RBAC, CNI, CSI, scheduler, API server, etcd, controllers, CRDs, operators.",
        "Cloud: VPC, IAM, EC2/EKS/ECS/Lambda, ALB/NLB, S3, RDS/Aurora, DynamoDB, SQS/SNS/Kinesis, CloudFront, Route53, CloudWatch, Terraform."
      ],
      how: [
        "Build or use an operator. The reconciliation loop is the thing to internalize: desired state, observed state, idempotent correction.",
        "Deploy the project with Terraform and CI/CD. Add dashboards and alerts. Break it on purpose, then document recovery.",
        "Use cert courses only as forcing functions. CKA can be useful; AWS certs are lower priority for product-company SWE loops than real project evidence."
      ],
      click: "Kubernetes is a control-plane pattern, not just YAML. Controllers constantly reconcile reality back to intent.",
      proof: "You can explain what happens when a pod dies, how service discovery works, what etcd stores, and how your operator handles drift."
    },
    {
      id: "behavioral",
      title: "Behavioral And Scope",
      group: "career",
      level: "Leveling Decider",
      summary: "Strong technical rounds can still downlevel if your scope narrative reads L4.",
      master: [
        "12-20 stories covering ownership, ambiguity, influence without authority, conflict, failure, mentoring, incident response, technical tradeoff, cross-team collaboration, and delivery.",
        "Every story needs metric, personal contribution, decision point, tradeoff, and what changed after.",
        "Amazon LP mapping, Googleyness/leadership, NVIDIA technical ownership, Atlassian values."
      ],
      how: [
        "Keep a weekly brag doc from IBM. Raw details are easier to capture now than invent later.",
        "Use STAR, but do not sound scripted. Rehearse beats, not paragraphs.",
        "Record yourself. Vague phrasing shows exactly where the story is weak.",
        "Prepare follow-up answers: why, alternatives, disagreement, failure mode, what would you do differently?"
      ],
      click: "L5 behavioral is evidence of judgment. The story is not about being impressive; it is about showing how you think when stakes are real.",
      proof: "You can tell a story in 2-3 minutes, then survive 10 minutes of probing with specifics."
    }
  ],

  patterns: [
    {
      id: "two-sum",
      title: "Two Sum That Sticks",
      trigger: "Need pair matching a target; one pass can remember complements.",
      idea: "At index i, the only thing that matters from the past is whether target - nums[i] has appeared. A hash map turns 'search all previous values' from O(n) into O(1) expected lookup.",
      why: [
        "Brute force checks every pair because it has no memory.",
        "The hash map is memory of useful past values, not all prior pairs.",
        "Order matters only if the problem asks for indices or one-pass behavior."
      ],
      template: [
        "seen = value -> index",
        "for each x at i:",
        "  need = target - x",
        "  if need in seen: return [seen[need], i]",
        "  seen[x] = i"
      ],
      drill: "Re-solve Two Sum, Two Sum II, 3Sum, Subarray Sum Equals K, and Two Sum BST. After each, state what changed: sorted input, multiple answers, prefix sums, or tree traversal."
    },
    {
      id: "sliding-window",
      title: "Sliding Window",
      trigger: "Contiguous subarray/substring plus a condition you can repair by moving left.",
      idea: "Maintain a window that is valid or almost valid. Expand right to include new information; shrink left to restore the invariant.",
      why: [
        "It works only when removing left can move the window toward validity.",
        "The invariant is the whole solution: max k distinct, sum <= target, no duplicate chars, at most k replacements.",
        "Each pointer moves at most n times, so nested-looking loops are still O(n)."
      ],
      template: [
        "left = 0",
        "for right in range(n):",
        "  add nums[right]",
        "  while window invalid:",
        "    remove nums[left]; left += 1",
        "  update answer from current window"
      ],
      drill: "Do Longest Substring Without Repeating, Minimum Window Substring, Permutation in String, Max Consecutive Ones III, and Subarray Product Less Than K."
    },
    {
      id: "binary-search",
      title: "Binary Search On Answer",
      trigger: "Need minimum/maximum feasible value; feasibility is monotonic.",
      idea: "You are not searching the array. You are searching the answer space. If x works, maybe every bigger x works; if x fails, maybe every smaller x fails.",
      why: [
        "The hard part is writing can(x), not the binary search loop.",
        "Ask: if I increase the candidate, does the predicate stay true or false?",
        "Common in capacity, speed, days, distance, threshold, and allocation problems."
      ],
      template: [
        "lo, hi = smallest_possible, largest_possible",
        "while lo < hi:",
        "  mid = (lo + hi) // 2",
        "  if can(mid): hi = mid",
        "  else: lo = mid + 1",
        "return lo"
      ],
      drill: "Koko Eating Bananas, Capacity To Ship Packages, Split Array Largest Sum, Minimize Max Distance, Aggressive Cows."
    },
    {
      id: "graph",
      title: "Graph Thinking",
      trigger: "Entities connected by relationships; need reachability, shortest path, ordering, or components.",
      idea: "First define nodes and edges. Many 'non-graph' problems become simple after that: words differ by one char, courses depend on prerequisites, grid cells connect to neighbors.",
      why: [
        "BFS is for shortest unweighted steps.",
        "DFS is for traversal, components, cycle detection, and backtracking shape.",
        "Topological sort is for dependency order in a DAG.",
        "Union-find is for dynamic connectivity when edges are added."
      ],
      template: [
        "Build or imply adjacency",
        "Pick traversal based on question",
        "Track visited/state to prevent loops",
        "Return distance/order/component/cycle answer"
      ],
      drill: "Number of Islands, Course Schedule, Clone Graph, Word Ladder, Accounts Merge, Network Delay Time."
    },
    {
      id: "dp-click",
      title: "DP Click Model",
      trigger: "Choices repeat on overlapping subproblems; brute force branches recompute the same state.",
      idea: "State is a question. Transition is trying the legal next choices. Memoization remembers answers to questions already asked.",
      why: [
        "If the future depends only on a small summary of the past, that summary is state.",
        "If two different paths reach the same state, caching saves exponential work.",
        "Base cases are answers to the smallest questions."
      ],
      template: [
        "def solve(state):",
        "  if base: return known answer",
        "  if state in memo: return memo[state]",
        "  memo[state] = best/combine(solve(next_state) for each choice)",
        "  return memo[state]"
      ],
      drill: "House Robber, Coin Change, Longest Common Subsequence, Edit Distance, Unique Paths, Partition Equal Subset Sum."
    },
    {
      id: "interview-loop",
      title: "The Interview Loop",
      trigger: "Any coding problem, especially when you do not see the answer immediately.",
      idea: "Use a repeatable protocol so anxiety does not choose the next move.",
      why: [
        "Interviewers score reasoning, not just final code.",
        "A correct but silent solution leaves weak signal.",
        "A structured partial solution can still pass if you show insight and recover."
      ],
      template: [
        "Clarify input, output, constraints, examples",
        "State brute force and complexity",
        "Find the property: sorted? contiguous? graph? repeated subproblem? monotonic?",
        "Propose invariant and data structure",
        "Code small, test edges, discuss complexity"
      ],
      drill: "For 20 problems, record only the first 5 minutes of your reasoning. Review whether you found the right property before coding."
    }
  ],

  retention: [
    {
      title: "Mistake Log",
      text: "One row per miss: problem/topic, wrong assumption, correct insight, trigger, next re-solve date. Your mistakes become the syllabus."
    },
    {
      title: "Spaced Re-solving",
      text: "For problems you struggled with: solve today, re-solve tomorrow, re-solve in 7 days, re-solve in 30 days. If you peek, restart."
    },
    {
      title: "Anki/FSRS",
      text: "Use cards for concepts, not full code. Front: prompt and trigger. Back: approach, invariant, complexity, gotcha."
    },
    {
      title: "Feynman Pass",
      text: "Explain the topic to a junior engineer in plain English. If you use vague words like 'somehow' or 'basically', you found the gap."
    },
    {
      title: "Interleaving",
      text: "Do not spend weeks on only DP or only graphs. Mix old and new patterns so recognition transfers to unseen prompts."
    },
    {
      title: "Weekly Review",
      text: "Every Sunday: clear Anki, inspect mistakes, pick weak patterns, schedule re-solves, and choose one system-design prompt."
    }
  ],

  weekly: [
    {
      title: "Early Phase",
      subtitle: "Weeks 1-8",
      allocation: ["DSA: 10-14 hrs", "Anki/re-solves: 2-3 hrs", "Fundamentals: 3-4 hrs", "Feynman notes: 1-2 hrs"],
      rule: "New learning is allowed, but every session must produce either a solved problem, a mistake-log entry, or a note you can recall from memory."
    },
    {
      title: "Middle Phase",
      subtitle: "Weeks 9-26",
      allocation: ["DSA maintenance: 7-9 hrs", "System design: 5-6 hrs", "Project build: 6-8 hrs", "Distributed systems/OS/networking: 3-4 hrs"],
      rule: "One full design and one project milestone every week. If the project is not producing measurable behavior, reduce feature work."
    },
    {
      title: "Final Phase",
      subtitle: "Weeks 27-44",
      allocation: ["Mocks: 5-6 hrs", "System design deep practice: 5 hrs", "DSA weak areas: 6 hrs", "Behavioral/project polish: 4-5 hrs"],
      rule: "New material only if mocks repeatedly expose the same gap. Otherwise preserve energy for performance and review."
    }
  ],

  promptBank: [
    {
      title: "System Design",
      prompts: ["YouTube", "Uber", "Slack", "Discord", "Dropbox", "Google Docs", "Kafka", "Rate limiter", "Payment system", "Ticket inventory", "Package tracking", "Real-time notifications"]
    },
    {
      title: "Coding Pattern Rotation",
      prompts: ["Two pointers", "Sliding window", "Binary search on answer", "Monotonic stack", "Graph BFS/DFS", "Topological sort", "Union-find", "Heap", "Backtracking", "1D DP", "2D DP", "Intervals"]
    },
    {
      title: "Deep-Dive Questions",
      prompts: ["What breaks first at 10x traffic?", "How do retries create duplicates?", "Where do you enforce idempotency?", "How do you detect hot partitions?", "What is your cache invalidation rule?", "What metric pages you?", "How does this recover after leader failure?"]
    },
    {
      title: "Behavioral Probes",
      prompts: ["Tell me about a time you disagreed", "Tell me about a failure", "Tell me about ambiguity", "Tell me about mentoring", "Tell me about influencing without authority", "Tell me about an incident", "Tell me about a tradeoff you owned"]
    }
  ],

  resources: [
    { title: "NeetCode Roadmap", type: ["free"], track: "DSA", url: "https://neetcode.io/roadmap", note: "Use as the pattern spine. Do not watch first unless you are truly stuck." },
    { title: "LeetCode", type: ["free", "paid"], track: "DSA", url: "https://leetcode.com/problemset/", note: "Use free set early; add company tags in final phase if Premium is worth it." },
    { title: "Striver A2Z DSA", type: ["free"], track: "DSA", url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/", note: "Depth layer for weak topics, especially DP and graphs." },
    { title: "MIT 6.5840 Distributed Systems", type: ["free", "official"], track: "Distributed Systems", url: "https://pdos.csail.mit.edu/6.824/", note: "Lectures, readings, and labs. The labs are the real value." },
    { title: "Designing Data-Intensive Applications", type: ["paid"], track: "System Design", url: "https://dataintensive.net/", note: "The conceptual backbone for storage, replication, partitioning, consistency, and streams." },
    { title: "System Design Primer", type: ["free"], track: "System Design", url: "https://github.com/donnemartin/system-design-primer", note: "Free reference and Anki material. Good for review and breadth." },
    { title: "Hello Interview", type: ["paid"], track: "System Design", url: "https://www.hellointerview.com/", note: "Strong senior-level system design prep and mock-style content." },
    { title: "ByteByteGo", type: ["paid"], track: "System Design", url: "https://bytebytego.com/", note: "Good visual explanations and worked examples. Use as supplement, not spine." },
    { title: "Operating Systems: Three Easy Pieces", type: ["free", "official"], track: "OS", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", note: "Free OS book. Focus on virtualization, concurrency, and persistence." },
    { title: "Beej's Guide to Network Programming", type: ["free"], track: "Networking", url: "https://beej.us/guide/bgnet/", note: "Practical sockets. Read when networking feels too abstract." },
    { title: "High Performance Browser Networking", type: ["free"], track: "Networking", url: "https://hpbn.co/", note: "Excellent latency and protocol intuition." },
    { title: "Kubernetes Docs", type: ["free", "official"], track: "Kubernetes", url: "https://kubernetes.io/docs/home/", note: "Use for concepts, API machinery, controllers, scheduling, storage, and networking." },
    { title: "Kubernetes The Hard Way", type: ["free"], track: "Kubernetes", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way", note: "Use to understand internals; not necessary to repeat endlessly." },
    { title: "AWS Leadership Principles", type: ["free", "official"], track: "Behavioral", url: "https://www.amazon.jobs/content/en/our-workplace/leadership-principles", note: "Map STAR stories to LPs. Amazon probes this in every round." },
    { title: "Google Interview Tips", type: ["free", "official"], track: "Behavioral", url: "https://www.google.com/about/careers/applications/interview-tips/", note: "Official Google prep page; confirm current process with recruiter." },
    { title: "Atlassian Values", type: ["free", "official"], track: "Behavioral", url: "https://www.atlassian.com/company/values", note: "Values round is a real pass/fail signal." },
    { title: "Anki", type: ["free"], track: "Retention", url: "https://apps.ankiweb.net/", note: "Use for active recall and spaced repetition." },
    { title: "interviewing.io", type: ["paid"], track: "Mocks", url: "https://interviewing.io/", note: "Useful for calibrated FAANG-style mocks near the final phase." },
    { title: "Pramp", type: ["free"], track: "Mocks", url: "https://www.pramp.com/", note: "Peer mocks for volume and nerves." },
    { title: "CodeCrafters", type: ["paid"], track: "Projects", url: "https://codecrafters.io/", note: "Good tested build-your-own tracks if you choose Redis/Kafka/SQLite-style internals." }
  ],

  projects: [
    {
      title: "GPU-Aware Inference Scheduler",
      tag: "Highest NVIDIA signal",
      value: "A Kubernetes controller that schedules/autoscales inference workloads using queue depth, GPU availability, model warmup, and preemption handling.",
      hardParts: ["Bin packing and constrained scheduling", "Control loop design", "Scale-to-zero and cold start strategy", "Failure/preemption recovery", "Metrics-driven autoscaling"],
      proof: "Demo with simulated GPUs, one real cloud GPU run if possible, benchmark showing utilization and latency tradeoff."
    },
    {
      title: "LLM Inference Gateway",
      tag: "AI infra and distributed traffic control",
      value: "A proxy across hosted APIs and self-hosted vLLM with semantic cache, per-tenant quotas, failover, streaming passthrough, cost accounting, and circuit breakers.",
      hardParts: ["Distributed rate limiting", "Consistent-hash cache sharding", "Backpressure", "Failover and retries", "Tenant isolation"],
      proof: "Load test with provider failure scenarios, p95 latency, cache hit rate, budget enforcement, and a design doc."
    },
    {
      title: "Durable Agent Workflow Engine",
      tag: "Temporal-style systems project",
      value: "A self-hostable workflow engine for LLM/agent steps with durable execution, idempotent retries, human approval gates, timers, and tracing.",
      hardParts: ["Event sourcing", "Deterministic replay", "Distributed task queue", "Exactly-once-ish semantics", "Durable timers"],
      proof: "Crash a worker mid-flow, recover the workflow, and show trace/cost/state history."
    },
    {
      title: "Raft Sharded KV Store + Operator",
      tag: "Deep fundamentals",
      value: "A fault-tolerant sharded key-value store from MIT 6.5840 concepts, operated by a Kubernetes CRD/controller.",
      hardParts: ["Raft", "Log replication", "Sharding", "Membership change", "Linearizability testing", "Operator reconciliation"],
      proof: "Jepsen-style fault notes, chaos tests, benchmarks, Grafana dashboard, and reverse-system-design writeup."
    },
    {
      title: "CDC Materialized View Engine",
      tag: "Timeless backend depth",
      value: "Tail Postgres WAL, stream row changes, maintain derived views/search/cache with ordering, checkpointing, and recovery.",
      hardParts: ["WAL offsets", "Backpressure", "Ordering", "Deduplication", "Recovery", "Exactly-once delivery boundaries"],
      proof: "Kill/restart tests proving checkpoint recovery and no missing/duplicated materialized updates."
    },
    {
      title: "Ticket Inventory Under Contention",
      tag: "If your events startup has hard core",
      value: "A high-demand event ticketing subsystem with virtual waiting room, reservation TTL, idempotent payment, and no oversell.",
      hardParts: ["Hot key contention", "Fair queueing", "Inventory reservation", "Payment idempotency", "Thundering-herd protection"],
      proof: "Load test with thousands of concurrent buyers and documented correctness under retries and payment callbacks."
    }
  ],

  behavioral: [
    {
      title: "Story Bank",
      items: ["Ownership end-to-end", "Ambiguous problem", "Technical tradeoff", "Conflict with senior engineer", "Production incident", "Mentorship", "Cross-team influence", "Failure and learning", "Performance/reliability win", "Customer impact"]
    },
    {
      title: "Story Shape",
      items: ["Situation in one sentence", "Task with stakes", "Your action in 'I' voice", "Tradeoff and alternatives", "Metric result", "What changed afterward", "What you would do differently"]
    },
    {
      title: "Amazon LP Priority",
      items: ["Ownership", "Customer Obsession", "Dive Deep", "Bias for Action", "Deliver Results", "Have Backbone; Disagree and Commit", "Earn Trust", "Insist on Highest Standards"]
    },
    {
      title: "Senior Signal",
      items: ["You influenced beyond assigned tickets", "You improved a mechanism", "You prevented repeat failure", "You mentored or raised quality", "You made a reversible vs irreversible decision clear", "You measured impact"]
    }
  ],

  companies: [
    {
      id: "google",
      name: "Google",
      target: "L4 target, L5 stretch at 4.5 YOE",
      wins: ["Ambiguous DSA reasoning", "Clean verbalization", "Tradeoff-explicit design", "Googleyness and leadership clarity", "Past-project retrospective depth"],
      prepBias: "Practice harder ambiguous coding and do not skip behavioral. For L5, system design and scope narrative must read senior.",
      downlevelRisk: "Solving code but sounding like an implementer instead of someone who drives design and tradeoffs."
    },
    {
      id: "amazon",
      name: "Amazon",
      target: "L5 SDE II realistic",
      wins: ["Working solution first", "Resilient design", "Leadership Principles in every round", "Metrics-heavy STAR stories", "Ownership at team scope"],
      prepBias: "Treat LP prep as seriously as coding. Practice reverse system design and LLD/OOP prompts.",
      downlevelRisk: "Weak LP stories, vague 'we' answers, or inflated scope that does not survive Bar Raiser probing."
    },
    {
      id: "nvidia",
      name: "NVIDIA",
      target: "Team-dependent",
      wins: ["Performance mindset", "Concurrency and memory fluency", "C++/CUDA/OS depth for systems teams", "Domain-specific project", "Honest reasoning when unsure"],
      prepBias: "Read each JD deeply. If systems-facing, add C++, OS internals, low-level debugging, and GPU-aware project work.",
      downlevelRisk: "Generic web/full-stack signal without hardware, performance, systems, or AI-infra depth."
    },
    {
      id: "atlassian",
      name: "Atlassian",
      target: "Senior possible",
      wins: ["Craft", "Collaboration", "Values alignment", "System design", "Leadership/project narrative"],
      prepBias: "Rehearse values stories with concrete examples. Pair standard DSA with code design and senior collaboration examples.",
      downlevelRisk: "Treating the values round as soft or secondary."
    }
  ]
};
