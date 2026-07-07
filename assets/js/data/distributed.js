/* The classic distributed-systems papers, framed for active reading.
   Consumed by distributed-systems.html. For each paper we capture the ONE
   problem it solves, its key abstraction, and the tradeoff you must be able
   to defend in an interview. Read the paper the same week you build the lab. */
window.DS_PAPERS = [
  {
    id: "mapreduce",
    title: "MapReduce",
    year: 2004,
    problem: "Thousands of engineers needed to process petabytes across thousands of unreliable commodity machines — but almost none of them should have to think about parallelism, data distribution, or machine failure.",
    idea: "Force every computation into two pure functions — <code class='inline'>map(k,v) → [(k',v')]</code> and <code class='inline'>reduce(k', [v']) → out</code> — and let the framework own scheduling, shuffling by key, re-execution of failed tasks, and stragglers (backup tasks). The programming model is the abstraction; fault tolerance falls out of re-running deterministic tasks.",
    tradeoff: "Dead-simple and massively parallel, but batch-only and rigid: everything is shoehorned into map/shuffle/reduce, intermediate results hit disk, and iterative or low-latency jobs are a poor fit (the gap Spark later attacked).",
    url: "https://static.googleusercontent.com/media/research.google.com/en//archive/mapreduce-osdi04.pdf"
  },
  {
    id: "gfs",
    title: "GFS (Google File System)",
    year: 2003,
    problem: "Store and stream huge files across thousands of failure-prone disks, where component failure is the norm, not the exception, and the dominant workload is large sequential reads and append-heavy writes.",
    idea: "A single logical namespace with one metadata master and many chunkservers. Files are split into 64 MB chunks, replicated 3×; the master hands out leases and stays off the data path so it never bottlenecks. Consistency is deliberately relaxed and record-append is atomic-at-least-once, pushing dedup responsibility up to the application.",
    tradeoff: "The single master is brutally simple to reason about but caps metadata scale and is a fault-tolerance focal point; the weak consistency model buys throughput at the cost of application-level complexity.",
    url: "https://static.googleusercontent.com/media/research.google.com/en//archive/gfs-sosp2003.pdf"
  },
  {
    id: "bigtable",
    title: "Bigtable",
    year: 2006,
    problem: "Serve semi-structured data (web pages, per-user data, geo data) at web scale with predictable latency — a job relational databases could not do at Google's size.",
    idea: "A sparse, distributed, sorted map indexed by (row, column, timestamp). Data lives in immutable SSTables on GFS with an in-memory memtable + write-ahead log in front; rows are range-partitioned into tablets that split and migrate. This is the LSM-tree storage engine operating at cluster scale, with Chubby for coordination.",
    tradeoff: "Enormous scale and range-scan locality, but a single-row transaction model and no rich query language — you design your schema and row keys around the access pattern up front.",
    url: "https://static.googleusercontent.com/media/research.google.com/en//archive/bigtable-osdi06.pdf"
  },
  {
    id: "dynamo",
    title: "Dynamo",
    year: 2007,
    problem: "Amazon's shopping cart must accept writes even during network partitions and node failures — availability and low latency beat strong consistency for a cart that must never reject an \"add to cart.\"",
    idea: "A leaderless, always-writable key-value store: consistent hashing spreads keys around a ring, sloppy quorums with hinted handoff keep writes flowing under partition, and conflicting versions are reconciled with vector clocks (or by the application at read time). This is the canonical AP design.",
    tradeoff: "Extreme availability and predictable latency, but you inherit eventual consistency, read-time conflict resolution, and the operational reality that the client/app must sometimes merge sibling versions.",
    url: "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"
  },
  {
    id: "raft",
    title: "Raft",
    year: 2014,
    problem: "Consensus is essential but Paxos was notoriously hard to understand and to implement correctly — the field needed an algorithm engineers could actually build and reason about.",
    idea: "Decompose consensus into three understandable pieces: leader election (terms + randomized timeouts), log replication (a strong leader appends entries that followers copy), and safety (election restriction + commit rules guarantee a committed entry survives). Understandability is treated as a first-class design goal.",
    tradeoff: "Far more implementable than Paxos and the basis of etcd/Consul/TiKV, but the strong-leader design routes all writes through one node, so throughput and tail latency hinge on that leader and on election stability.",
    url: "https://raft.github.io/raft.pdf"
  },
  {
    id: "spanner",
    title: "Spanner",
    year: 2012,
    problem: "Provide a globally distributed database with external consistency (linearizable transactions) across continents — something the CAP-era consensus said you had to give up at global scale.",
    idea: "TrueTime: expose clock uncertainty as an interval [earliest, latest] backed by GPS and atomic clocks, then have transactions <em>wait out</em> that uncertainty before committing. Combined with Paxos-replicated shards and 2PC across shards, this yields externally consistent, globally distributed transactions.",
    tradeoff: "Real ACID at global scale, but it demands specialized time infrastructure and pays a commit-wait latency proportional to clock uncertainty — you buy consistency with a few milliseconds of deliberate waiting.",
    url: "https://static.googleusercontent.com/media/research.google.com/en//archive/spanner-osdi2012.pdf"
  },
  {
    id: "kafka",
    title: "Kafka",
    year: 2011,
    problem: "Move high-volume activity and log streams between many producers and consumers reliably, without a heavyweight message broker collapsing under throughput or losing the ability to replay.",
    idea: "Model the stream as a partitioned, append-only, replicated commit log. Consumers track their own offset, so reads are cheap sequential scans and replay is free; ordering is guaranteed per partition, and durability comes from replicating the log with a leader per partition. The log becomes the source of truth.",
    tradeoff: "Massive sequential throughput and replayability, but ordering is only per-partition (not global), and exactly-once end-to-end requires idempotent producers plus careful consumer design — at-least-once is the natural default.",
    url: "https://notes.stephenholiday.com/Kafka.pdf"
  }
];
