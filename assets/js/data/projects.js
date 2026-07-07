/* Six credible showpiece projects for the L5 portfolio, mapped to 2026 pain
   points. Consumed by project.html. Each entry is a full decision brief, not a
   pitch: what it signals, why it matters, the genuinely hard distributed parts,
   the deliverables that make it land, and a realistic scope.
   HTML is allowed inside strings (rendered raw by H.list / innerHTML). */
window.PROJECTS = [
  {
    id: "gpu-scheduler",
    title: "GPU-aware inference scheduler / autoscaler",
    tag: "Kubernetes-native · highest NVIDIA relevance",
    signalFor: "NVIDIA",
    value: "In 2026 most LLM-inference pain is <strong>inefficiency, not scarcity</strong> — the \"idling tax\" is the primary enemy of cost. Fixing GPU utilization is one of the highest-leverage improvements you can make. Build a K8s controller that schedules and autoscales inference workloads <em>for GPU efficiency</em>. This is the project that makes an NVIDIA interviewer lean in.",
    hardParts: [
      "Constrained scheduling — <strong>bin-packing / fractional-GPU sharing</strong> that is MIG- and time-slicing-aware, so multiple models pack onto one card.",
      "The <strong>reconciliation control loop</strong> — declare desired inference capacity, converge to it, handle drift idempotently.",
      "Autoscaling on the <em>right signal</em> — <strong>queue depth and latency SLO</strong>, not CPU%.",
      "<strong>Scale-to-zero with fast cold-start</strong> via model preloading / snapshotting.",
      "Graceful <strong>node-failure and spot/preemption handling</strong> — drain, reschedule, no dropped requests."
    ],
    deliverables: [
      "Develop against a <strong>mock device plugin / fake GPU resources</strong>; rent a cheap cloud GPU briefly for one real demo — the scheduling logic is the portfolio value, not the hardware.",
      "A <strong>utilization benchmark</strong> — GPU occupancy and cost-per-1k-tokens before vs after your bin-packer.",
      "A <strong>chaos test</strong>: preempt a node mid-load and show zero dropped requests + fast recovery.",
      "Grafana dashboard of GPU utilization, queue depth, and scale events; a design doc explaining the scheduling model."
    ],
    scope: "~2–3 months. Most of it develops against simulated GPUs; a brief real-GPU demo closes the loop."
  },
  {
    id: "llm-gateway",
    title: "Self-hostable LLM inference gateway / router",
    tag: "Distributed traffic control · semantic caching",
    signalFor: "NVIDIA · Google",
    value: "Inference has overtaken training as the driver of GPU demand, and the focus has shifted to <strong>serving economics</strong>. Teams juggle multiple providers and hit the throughput/latency/cost trilemma with no unified caching, failover, or cost control. Build a distributed proxy in front of multiple backends (hosted APIs + your own vLLM). LiteLLM and Portkey exist — the point isn't novelty, it's proving you understand <em>production traffic control</em>.",
    hardParts: [
      "<strong>Distributed rate limiting</strong> — token buckets shared across replicas (the interview gold).",
      "<strong>Consistent hashing</strong> to shard the semantic cache — embed the request, serve cached responses for near-duplicates.",
      "<strong>Backpressure and circuit-breaking</strong> under provider failure, with jittered exponential-backoff retries.",
      "<strong>Multi-tenant isolation</strong> — per-tenant quotas, budgets, and noisy-neighbor protection.",
      "Capability/cost/latency-based <strong>routing</strong> and streaming passthrough."
    ],
    deliverables: [
      "Token/cost accounting with per-tenant budgets and enforced quotas.",
      "A <strong>failover demo</strong>: kill a backend, watch the circuit breaker trip, retries succeed, no client error.",
      "A load test reporting <strong>cache hit-rate and p99 latency</strong> with and without semantic caching.",
      "README + architecture diagram + a blog post on the throughput/latency/cost tradeoffs you actually hit."
    ],
    scope: "~2–3 months for a solid version with the distributed rate limiter and cache sharding done right."
  },
  {
    id: "durable-engine",
    title: "Durable execution engine for agent/LLM workflows",
    tag: "\"Temporal for agents\" · hottest 2026 pain",
    signalFor: "Google · Amazon",
    value: "Only ~11–14% of enterprise AI-agent pilots have reached production at scale — and the failures are <strong>orchestration and governance</strong>, not model quality. The layer that controls what happens when an agent fails, and how parallel workflows synchronize, is where things break. Build a lightweight self-hostable workflow engine specialized for agent/LLM steps. Temporal is the reference to <em>study</em>, not clone.",
    hardParts: [
      "<strong>Durable state / event-sourcing with deterministic replay</strong> — a crashed workflow resumes exactly where it stopped.",
      "<strong>Exactly-once-ish semantics</strong> and idempotent retries around non-deterministic LLM/tool calls.",
      "A <strong>distributed task queue with worker coordination</strong> — lease, heartbeat, steal on death.",
      "<strong>Durable timers at scale</strong> and per-step timeouts.",
      "Human-in-the-loop <strong>pause/resume</strong> and approval/guardrail gates."
    ],
    deliverables: [
      "<strong>Crash a worker mid-workflow</strong> and show it resumes from the last checkpoint with no duplicated side effects.",
      "Built-in tracing of every step — tool called, tokens, cost — as first-class observability.",
      "<strong>Property-based tests</strong> asserting replay determinism against a recorded history.",
      "A design doc contrasting your durability model with Temporal's, and where you simplified."
    ],
    scope: "~2–3 months. The durable-execution core is the meat; the agent framing is what makes it 2026-relevant."
  },
  {
    id: "raft-kv",
    title: "Raft-based sharded KV store + Kubernetes operator",
    tag: "Deepest fundamentals · your learning vehicle",
    signalFor: "Google · Amazon · Atlassian",
    value: "\"etcd/Consul-lite, productionized.\" It hits consensus, replication, sharding, and linearizability in one artifact — the single best way to actually internalize distributed systems, built on the <strong>MIT 6.5840 labs</strong>. Keep this as your <em>learning vehicle</em>; just be aware that as a portfolio <em>showpiece</em> it can read as a course project (see the recommendation below).",
    hardParts: [
      "<strong>Raft</strong> in depth — leader election, log replication, snapshotting, membership changes.",
      "<strong>Linearizable reads</strong> and crash recovery from a durable log.",
      "<strong>Multi-Raft sharding</strong> with rebalancing across groups.",
      "The <strong>operator reconcile loop</strong> — a CRD declares a cluster; the controller drives membership, scaling, and failover.",
      "Concurrency and a storage engine underneath it all."
    ],
    deliverables: [
      "Pass the <strong>MIT 6.5840 lab suite</strong> (MapReduce → Raft → fault-tolerant → sharded KV).",
      "A <strong>Kubernetes operator</strong> (kubebuilder) with a CRD; deploy on EKS/GKE via Terraform.",
      "<strong>Chaos</strong>: kill the leader / partition the network and document the recovery behavior.",
      "gRPC + TLS client SDK, a k6 load test with a latency benchmark, and a design doc + blog post."
    ],
    scope: "~6–8 weeks concentrated on the core via MIT 6.5840, then productionize and operate it."
  },
  {
    id: "cdc-engine",
    title: "CDC + real-time materialized-view engine",
    tag: "Tail the Postgres WAL · timeless backend depth",
    signalFor: "Amazon · Google",
    value: "Keeping caches, search indexes, and derived data consistent with a source database in real time is perennially hard, and eventual-consistency bugs are everywhere. Tail the Postgres WAL, stream row-level changes, and maintain derived/materialized views with ordering and exactly-once guarantees. This is Debezium/Materialize territory — <strong>timelessly hard, no hype required</strong>. Pick it to signal \"deep systems\" over \"rode the AI wave.\"",
    hardParts: [
      "<strong>Log tailing</strong> of the Postgres WAL via logical replication.",
      "Strict <strong>ordering</strong> of the change stream and <strong>exactly-once delivery</strong>.",
      "<strong>Backpressure</strong> when downstream consumers fall behind.",
      "<strong>Checkpoint-based recovery</strong> from a durable offset after a crash.",
      "Incrementally maintaining a derived/materialized view or synced search index."
    ],
    deliverables: [
      "Sync a search index or cache and prove <strong>ordering + exactly-once</strong> under concurrent writes.",
      "<strong>Kill mid-stream</strong> and resume from the durable offset with no gaps or duplicates.",
      "A throughput benchmark (rows/sec, end-to-end lag) and contract tests.",
      "A design doc on the ordering / delivery / recovery tradeoffs."
    ],
    scope: "~2–3 months. Backend depth that ages well and reads as fundamentals, not fashion."
  },
  {
    id: "flash-sale",
    title: "Flash-sale / ticket-inventory subsystem",
    tag: "Inventory under contention · no oversell",
    signalFor: "Amazon",
    value: "The Ticketmaster problem: selling a <strong>fixed inventory to a large concurrent crowd without overselling</strong>. If you have an event/ticketing product idea, this is the genuinely hard distributed core hiding inside it — carve it out and build it rigorously. One project, both goals. The test: is there a subsystem where correctness under concurrency, scale, and failure is genuinely hard? Here, yes.",
    hardParts: [
      "<strong>Distributed inventory reservation under high contention</strong> — reserve, hold, release, all correct under races.",
      "A <strong>fair virtual waiting room</strong> that admits users in order.",
      "<strong>Thundering-herd</strong> handling at the moment doors open.",
      "<strong>Idempotency keys end-to-end</strong> and <strong>exactly-once payment</strong>.",
      "A hard invariant: <strong>never oversell</strong>, even under partial failure."
    ],
    deliverables: [
      "A load test simulating a large concurrent crowd that proves <strong>zero oversell</strong>.",
      "An <strong>idempotent payment retry</strong> demo — double-submit, charge once.",
      "Virtual waiting-room fairness metrics (admission order, wait-time distribution).",
      "A design doc on the contention / consistency / failure tradeoffs."
    ],
    scope: "Extract this subsystem from a real product idea and build it deeply — the CRUD shell around it is not the signal."
  }
];
