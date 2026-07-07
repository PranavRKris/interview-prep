/* System-design building blocks. Each block is a defensible mental model, not a
   definition — summary + what it is + why/when + gotchas + a resource link.
   Consumed by system-design.html. group = filter bucket (Data/Traffic/Messaging/Patterns/Ops). */
window.SD_BLOCKS = [
  {
    id: "load-balancing", group: "traffic", title: "Load balancing (L4 vs L7)",
    summary: "Spread traffic across replicas; L4 routes packets, L7 understands HTTP.",
    what: [
      "A reverse proxy that distributes requests across a pool of backends and pulls unhealthy ones out of rotation via health checks.",
      "<strong>L4 (transport)</strong> balances TCP/UDP by IP+port — fast, protocol-agnostic, no payload inspection (e.g. AWS NLB, IPVS).",
      "<strong>L7 (application)</strong> terminates HTTP, so it can route by path/header/cookie, do TLS termination, per-request retries, and canary splits (e.g. AWS ALB, Envoy, NGINX)."
    ],
    why: [
      "Reach for L4 when you need raw throughput, the lowest latency, or non-HTTP protocols and don't need content-based routing.",
      "Reach for L7 for path-based routing to microservices, weighted/canary releases, and header rewrites.",
      "Algorithm matters: round-robin for uniform work, least-connections or latency-aware for heterogeneous work, consistent hashing for shard/session affinity."
    ],
    gotchas: [
      "The LB is itself a single point of failure — run it redundant (active/active behind DNS or anycast) or you've just centralized the outage.",
      "Sticky sessions defeat even distribution and break when a node dies; prefer stateless services with session state in a shared store.",
      "A shallow TCP health check misses a process that accepts connections but returns 500s — use deep application health checks."
    ],
    link: { n: "System Design Primer — Load balancer", u: "https://github.com/donnemartin/system-design-primer#load-balancer" }
  },
  {
    id: "caching", group: "data", title: "Caching",
    summary: "Serve hot data from memory; the hard parts are invalidation and consistency.",
    what: [
      "<strong>Cache-aside</strong> (lazy): app checks cache, and on a miss reads the DB and populates it. <strong>Write-through</strong>: write cache + DB synchronously. <strong>Write-back</strong>: write cache, flush to DB async — fast, but risks loss.",
      "Eviction: <strong>LRU</strong> (recency), <strong>LFU</strong> (frequency), or TTL. Sizing the cache to the working set is what actually produces the hit rate."
    ],
    why: [
      "Cache when reads dominate writes and the data tolerates slight staleness — it cuts DB load and tail latency more than almost any other lever.",
      "Cache-aside is the common default; write-through keeps the cache fresh at write cost; write-back suits write-heavy paths where some loss is acceptable."
    ],
    gotchas: [
      "Invalidation is the hard problem: prefer short TTLs plus explicit invalidation on write; stale caches cause the subtlest bugs.",
      "<strong>Cache stampede / thundering herd</strong>: many misses hit the DB at once on expiry — mitigate with request coalescing, jittered TTLs, or lock-and-refill.",
      "A hot key concentrates load on one node — replicate it or add a small local (in-process) cache tier."
    ],
    link: { n: "System Design Primer — Cache", u: "https://github.com/donnemartin/system-design-primer#cache" }
  },
  {
    id: "databases", group: "data", title: "Databases (SQL vs NoSQL, B-tree vs LSM, WAL)",
    summary: "SQL vs NoSQL, indexing, and the B-tree vs LSM-tree storage-engine split.",
    what: [
      "<strong>SQL</strong> = relational, strict schema, ACID transactions, joins. <strong>NoSQL</strong> = key-value / document / wide-column / graph, flexible schema, horizontal scale, tunable consistency.",
      "A <strong>B-tree</strong> (Postgres, MySQL/InnoDB) updates pages in place and is read/range-optimized. An <strong>LSM-tree</strong> (Cassandra, RocksDB, LevelDB) buffers writes in a memtable and flushes sorted SSTables, so it's write-optimized.",
      "The <strong>WAL</strong> (write-ahead log) is durably written before the page/memtable change, so a crash can be replayed — it's the basis of durability and replication."
    ],
    why: [
      "Pick SQL when you need transactions, complex queries, and strong consistency (payments, inventory). Pick NoSQL for massive scale, simple access patterns, or high write throughput.",
      "LSM wins on write-heavy workloads (time-series, logs, metrics); B-tree wins on read-heavy point-lookup and range-scan workloads."
    ],
    gotchas: [
      "\"NoSQL scales, SQL doesn't\" is dated — Postgres scales far past most designs; reach for NoSQL for a specific reason, not reflex.",
      "LSM-trees have read + write amplification and need background compaction; a compaction storm can wreck tail latency.",
      "An unused index is pure write tax; a missing index turns a point lookup into a full table scan."
    ],
    link: { n: "System Design Primer — Database", u: "https://github.com/donnemartin/system-design-primer#database" }
  },
  {
    id: "replication", group: "data", title: "Replication",
    summary: "Copy data across nodes for availability and read scale; decide who accepts writes.",
    what: [
      "<strong>Single-leader (leader-follower)</strong>: one node takes writes and replicates to followers (sync or async). Simple, no write conflicts.",
      "<strong>Multi-leader</strong>: several nodes accept writes (e.g. per region) and must resolve conflicts.",
      "<strong>Leaderless (Dynamo-style)</strong>: any replica takes writes; quorum reads/writes with <code class='inline'>R + W &gt; N</code> tune consistency vs availability."
    ],
    why: [
      "Single-leader for most OLTP — strong-ish and simple. Multi-leader for multi-region write locality. Leaderless for high write availability and tunable consistency."
    ],
    gotchas: [
      "<strong>Async replication</strong> means replication lag → stale reads and possible loss on failover; sync means higher latency and reduced availability.",
      "Read-your-writes and monotonic-reads break under lag — route a user's reads to the leader (or a pinned replica) right after a write.",
      "Failover is where systems break: two nodes both believing they're leader = <strong>split-brain</strong>, which needs fencing / consensus."
    ],
    link: { n: "DDIA — Replication (Ch. 5)", u: "https://dataintensive.net/" }
  },
  {
    id: "sharding", group: "data", title: "Sharding / Partitioning",
    summary: "Split data across nodes to scale writes and storage past one machine — mind hot partitions.",
    what: [
      "Partition by <strong>hash of key</strong> (even spread, no range scans) or by <strong>key range</strong> (range scans, but risk of hot ranges).",
      "A good shard key has high cardinality and even access; a routing tier or consistent-hash ring maps keys → shards."
    ],
    why: [
      "Shard when a single node can't hold the data or serve the write throughput — a scaling tool of last resort, after caching and read replicas."
    ],
    gotchas: [
      "<strong>Hot partitions</strong>: a celebrity user or a monotonic key (timestamp) funnels load onto one shard — salt the key or split hot ranges.",
      "Cross-shard joins and transactions are expensive or impossible — denormalize, or use a saga, and design so most queries hit one shard.",
      "Resharding is painful; consistent hashing minimizes key movement when the node set changes."
    ],
    link: { n: "System Design Primer — Sharding", u: "https://github.com/donnemartin/system-design-primer#sharding" }
  },
  {
    id: "consistent-hashing", group: "data", title: "Consistent hashing",
    summary: "Map keys to nodes on a ring so adding/removing a node moves ~1/N of keys, not all of them.",
    what: [
      "Hash both keys and nodes onto a ring; a key belongs to the next node clockwise. Add or remove a node and only its neighbour's keys move.",
      "<strong>Virtual nodes</strong> (many ring positions per physical node) smooth out uneven distribution and let you weight by capacity."
    ],
    why: [
      "Use for sharded caches, distributed KV stores, and LB affinity — anywhere you need minimal reshuffling when membership changes."
    ],
    gotchas: [
      "Without virtual nodes the distribution is lumpy and one node runs hot.",
      "It does not solve hot keys — a single popular key still lands on one node."
    ],
    link: { n: "Consistent hashing (Wikipedia)", u: "https://en.wikipedia.org/wiki/Consistent_hashing" }
  },
  {
    id: "cap-pacelc", group: "data", title: "CAP & PACELC",
    summary: "Under a partition, choose consistency or availability; even without one, choose latency or consistency.",
    what: [
      "<strong>CAP</strong>: during a network <em>partition</em>, a distributed system can guarantee Consistency (linearizability) or Availability — not both.",
      "<strong>PACELC</strong>: if Partition → choose A or C; Else (normal operation) → choose Latency or Consistency. It names the everyday latency/consistency tradeoff CAP ignores."
    ],
    why: [
      "It's the vocabulary for defending a datastore choice: DynamoDB / Cassandra are PA/EL (available, low latency, eventual); Spanner / HBase are PC/EC (consistent)."
    ],
    gotchas: [
      "CAP's \"C\" is linearizability, not ACID's consistency — don't conflate them.",
      "\"CA\" isn't a real runtime option: partitions do happen, so when one occurs you are choosing between C and A."
    ],
    link: { n: "PACELC (Wikipedia)", u: "https://en.wikipedia.org/wiki/PACELC_design_principle" }
  },
  {
    id: "bloom", group: "data", title: "Bloom filters",
    summary: "Probabilistic set membership: \"definitely absent\" or \"probably present\", in tiny space.",
    what: [
      "A bit array plus k hash functions. Adding an element sets k bits; a query that finds any of its bits unset means <strong>definitely absent</strong>. No false negatives, tunable false positives."
    ],
    why: [
      "Guard an expensive lookup: LSM-trees use them to skip SSTables that can't contain a key; caches/DBs use them to avoid disk or network hits for absent keys."
    ],
    gotchas: [
      "You can't delete from a standard Bloom filter — use a counting Bloom filter if you must.",
      "The false-positive rate climbs as it fills; size it for the expected element count and target FP rate up front."
    ],
    link: { n: "Bloom filter (Wikipedia)", u: "https://en.wikipedia.org/wiki/Bloom_filter" }
  },
  {
    id: "snowflake", group: "data", title: "Snowflake IDs",
    summary: "Distributed, roughly time-sortable 64-bit unique IDs with no central counter.",
    what: [
      "A 64-bit id = timestamp (ms) | machine/worker id | per-ms sequence. Generated locally with no coordination and monotonic-ish by time (Twitter, Discord, Instagram use variants)."
    ],
    why: [
      "Use when you need unique, sortable IDs at scale without a DB round-trip or a single-counter bottleneck."
    ],
    gotchas: [
      "Clock skew or an NTP step backwards can produce duplicate or out-of-order ids — guard with a wait or a logical clock.",
      "Time-sortable ids leak creation time and volume; strictly sequential ids can be enumerated by attackers."
    ],
    link: { n: "Snowflake ID (Wikipedia)", u: "https://en.wikipedia.org/wiki/Snowflake_ID" }
  },
  {
    id: "cdn", group: "traffic", title: "CDN",
    summary: "Push cacheable content to edge PoPs near users to cut latency and origin load.",
    what: [
      "Geographically distributed caches; users hit the nearest point of presence. <strong>Pull</strong> CDNs lazily fetch from origin on first miss; <strong>push</strong> CDNs are pre-populated."
    ],
    why: [
      "Use for images, video, JS/CSS, and any cacheable API responses; it offloads the origin and slashes round-trip time for a global audience."
    ],
    gotchas: [
      "Invalidation across PoPs is slow — version asset URLs (content-hash the filename) instead of purging.",
      "Cache-Control / ETag correctness is on you; one wrong header caches private data at the edge for everyone."
    ],
    link: { n: "System Design Primer — CDN", u: "https://github.com/donnemartin/system-design-primer#content-delivery-network" }
  },
  {
    id: "rate-limiting", group: "traffic", title: "Rate limiting (token vs leaky bucket)",
    summary: "Cap request rate to protect services; token bucket allows bursts, leaky bucket smooths them.",
    what: [
      "<strong>Token bucket</strong>: tokens refill at a fixed rate, each request spends one, and bursts are allowed up to the bucket size.",
      "<strong>Leaky bucket</strong>: requests queue and drain at a constant rate — smooth output, no bursts. Sliding-window counters are the common practical middle ground."
    ],
    why: [
      "Token bucket for user-facing APIs where short bursts are fine; leaky bucket where a downstream needs a strictly steady rate."
    ],
    gotchas: [
      "Distributed rate limiting needs shared state (Redis) — watch the counter itself becoming a bottleneck or hot key.",
      "Return <code class='inline'>429</code> with <code class='inline'>Retry-After</code>; limit per API key/user, not just per IP (NAT shares IPs)."
    ],
    link: { n: "Token bucket (Wikipedia)", u: "https://en.wikipedia.org/wiki/Token_bucket" }
  },
  {
    id: "api-gateway", group: "traffic", title: "API gateway",
    summary: "A single edge entry point that handles cross-cutting concerns in front of your services.",
    what: [
      "Terminates TLS, authenticates and authorizes, rate-limits, routes, aggregates, and translates protocols (REST ↔ gRPC) so each service doesn't reimplement all of it."
    ],
    why: [
      "Use with microservices to centralize auth, throttling, and routing and to give clients one stable edge."
    ],
    gotchas: [
      "It is a single point of failure and an extra latency hop — run it HA and keep its logic thin.",
      "Don't let it become a \"god gateway\" full of business logic; that quietly recreates the monolith at the edge."
    ],
    link: { n: "API gateway pattern (microservices.io)", u: "https://microservices.io/patterns/apigateway.html" }
  },
  {
    id: "websockets", group: "traffic", title: "WebSockets vs long-polling vs SSE",
    summary: "How the server pushes to clients: full-duplex, one-way stream, or reconnect-based fallback.",
    what: [
      "<strong>WebSocket</strong>: persistent full-duplex TCP — best for chat, games, collaborative editing.",
      "<strong>SSE</strong>: one-way server→client stream over HTTP with auto-reconnect — great for feeds and notifications.",
      "<strong>Long-polling</strong>: client holds a request open until data or timeout, then reconnects — a compatibility fallback."
    ],
    why: [
      "SSE when only the server pushes and you want plain HTTP; WebSocket when both directions are chatty; long-polling only where the others aren't available."
    ],
    gotchas: [
      "Persistent connections are stateful — they complicate load balancing, autoscaling, and deploys (you need connection draining).",
      "At scale you need a pub/sub fan-out layer so any server can push to any user's connection."
    ],
    link: { n: "MDN — WebSockets API", u: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API" }
  },
  {
    id: "grpc", group: "traffic", title: "gRPC",
    summary: "Contract-first RPC over HTTP/2 with Protobuf — fast internal service-to-service calls.",
    what: [
      "Define services and messages in a <code class='inline'>.proto</code>; it generates typed clients/servers. Binary Protobuf over HTTP/2, with multiplexing and streaming (unary, server-, client-, and bidi-streaming)."
    ],
    why: [
      "Use for internal east-west traffic wanting low latency, small payloads, streaming, and a strict contract; REST/JSON stays better for public, browser-facing APIs."
    ],
    gotchas: [
      "Not natively browser-friendly (needs grpc-web or a proxy); load balancing HTTP/2 needs L7-aware balancing because connections are long-lived.",
      "Protobuf schema evolution rules matter — never reuse a field number."
    ],
    link: { n: "gRPC — Introduction", u: "https://grpc.io/docs/what-is-grpc/introduction/" }
  },
  {
    id: "message-queues", group: "messaging", title: "Message queues (Kafka vs SQS/SNS)",
    summary: "Decouple producers from consumers; a log (Kafka) replays, a queue (SQS) deletes on ack.",
    what: [
      "<strong>Queue (SQS)</strong>: a message is deleted after a consumer acks it — work distribution, one consumer per message.",
      "<strong>Log (Kafka)</strong>: append-only, partitioned, retained; many consumer groups read independently and can replay by offset.",
      "<strong>SNS</strong>: pub/sub fan-out to many subscribers."
    ],
    why: [
      "Kafka for high-throughput streaming, event sourcing, replay, and multiple independent consumers. SQS/SNS for simple, fully-managed decoupling and fan-out."
    ],
    gotchas: [
      "Ordering is only guaranteed within a Kafka partition / SQS FIFO group — global ordering doesn't scale.",
      "\"Exactly-once\" is really at-least-once delivery + idempotent consumers; design consumers to dedupe.",
      "Consumer lag is the key health metric — a slow consumer group silently falls behind."
    ],
    link: { n: "Apache Kafka — Documentation", u: "https://kafka.apache.org/documentation/" }
  },
  {
    id: "backpressure", group: "messaging", title: "Backpressure",
    summary: "Let a slow consumer signal upstream to slow down instead of collapsing under load.",
    what: [
      "A flow-control mechanism: the consumer's capacity bounds the producer's rate via bounded buffers, pull-based streams, or credit/ack windows (TCP does this natively with its receive window)."
    ],
    why: [
      "Use in streaming pipelines and service chains so a downstream slowdown throttles intake rather than causing unbounded queue growth and OOM."
    ],
    gotchas: [
      "Unbounded queues \"hide\" backpressure until memory runs out — always bound your buffers.",
      "Pair it with load-shedding: past a limit, reject fast (429/503) rather than queueing forever."
    ],
    link: { n: "Reactive Manifesto — Back-pressure", u: "https://www.reactivemanifesto.org/glossary#Back-Pressure" }
  },
  {
    id: "idempotency", group: "patterns", title: "Idempotency",
    summary: "Make repeated identical requests have the same effect as one — the antidote to retries.",
    what: [
      "The client sends an <strong>idempotency key</strong>; the server records the key plus its result and, on a retry, returns the stored result instead of re-executing the side effect."
    ],
    why: [
      "Essential anywhere you have retries, at-least-once delivery, or money movement — networks make duplicate requests inevitable."
    ],
    gotchas: [
      "The key store must be durable and checked atomically with the write, or a race re-executes the side effect.",
      "GET/PUT/DELETE are naturally idempotent; POST is not — that's exactly where keys earn their keep."
    ],
    link: { n: "Idempotence (Wikipedia)", u: "https://en.wikipedia.org/wiki/Idempotence" }
  },
  {
    id: "microservices", group: "patterns", title: "Microservices vs monolith",
    summary: "Independent deploy/scale vs operational simplicity — an org and ops tradeoff, not just code.",
    what: [
      "<strong>Monolith</strong>: one deployable, in-process calls, one datastore. <strong>Microservices</strong>: many services, network calls, per-service data, independent deploy and scale."
    ],
    why: [
      "Start with a monolith (or modular monolith); split to services when team scaling, independent deploy cadence, or divergent scaling needs justify the operational cost."
    ],
    gotchas: [
      "Microservices trade in-process calls for network failures, distributed transactions, and observability overhead — don't adopt them for résumé points.",
      "A database shared across services is a distributed monolith — each service must own its data."
    ],
    link: { n: "Microservices (Martin Fowler)", u: "https://martinfowler.com/articles/microservices.html" }
  },
  {
    id: "event-driven", group: "patterns", title: "Event-driven · CQRS · Saga · Event sourcing",
    summary: "Async patterns for decoupled services: separate reads/writes, coordinate without 2PC, store facts.",
    what: [
      "<strong>Event-driven</strong>: services react to events, not synchronous calls. <strong>CQRS</strong>: separate the write model from read model(s). <strong>Event sourcing</strong>: persist the log of events as the source of truth and derive state. <strong>Saga</strong>: a chain of local transactions with compensating actions instead of a distributed transaction."
    ],
    why: [
      "Sagas for cross-service workflows (order → payment → inventory); CQRS + event sourcing when you need audit, replay, and independently scalable read models."
    ],
    gotchas: [
      "Event-driven trades synchronous bugs for eventual consistency and debugging-across-time complexity.",
      "Event sourcing makes event versioning and state rebuilds hard — commit to it deliberately, not casually.",
      "Sagas need idempotent, well-defined compensating actions; \"undo\" is rarely trivial."
    ],
    link: { n: "Saga pattern (microservices.io)", u: "https://microservices.io/patterns/data/saga.html" }
  },
  {
    id: "distributed-locks", group: "patterns", title: "Distributed locks",
    summary: "Coordinate exclusive access across nodes — and understand why they're dangerous.",
    what: [
      "A lease held in a shared store: Redis (Redlock) or, more safely, ZooKeeper/etcd ephemeral nodes backed by consensus + sessions.",
      "Used for leader election, singleton jobs, and preventing concurrent mutation."
    ],
    why: [
      "Reach for one only when you truly need mutual exclusion across nodes — but prefer designs that avoid it (idempotency, partition ownership, single-writer)."
    ],
    gotchas: [
      "A holder can pause (GC / network) past its lease while another node acquires it, so two act at once — validate a <strong>fencing token</strong> at the resource (Kleppmann's Redlock critique).",
      "A lock in a store without consensus (a single Redis) is not safe across failover."
    ],
    link: { n: "How to do distributed locking (Kleppmann)", u: "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html" }
  },
  {
    id: "observability", group: "ops", title: "Observability (logs · metrics · traces)",
    summary: "The three pillars plus golden signals and SLOs — how you operate and defend a design.",
    what: [
      "<strong>Three pillars</strong>: logs (discrete events), metrics (aggregated time-series), traces (one request across services).",
      "<strong>Golden signals</strong>: latency, traffic, errors, saturation. <strong>SLI</strong> (measured) → <strong>SLO</strong> (target) → <strong>error budget</strong> (1 − SLO) governs how much change/risk you can spend."
    ],
    why: [
      "Senior signal: you don't just design the happy path — you state how you'd detect, alert on, and debug failures, and what SLO the design targets."
    ],
    gotchas: [
      "Alert on symptoms (SLO burn rate), not causes, or you drown in noise — page on the golden signals.",
      "High-cardinality metric labels and 100% trace sampling get expensive fast — sample and budget deliberately."
    ],
    link: { n: "Google SRE Book — Monitoring", u: "https://sre.google/sre-book/monitoring-distributed-systems/" }
  }
];
