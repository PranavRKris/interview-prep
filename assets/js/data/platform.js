/* AWS service reference for the Kubernetes & Cloud page.
   Consumed by kubernetes-cloud.html. Grouped by `category` (drives the chips).
   Each service: svc, category, what it is, when to reach for it, interview relevance.
   Fields may contain small inline HTML (<code class='inline'>, <strong>, <em>). */
window.PLATFORM = {
  categories: [
    { id: "compute", label: "Compute" },
    { id: "storage", label: "Storage" },
    { id: "databases", label: "Databases" },
    { id: "messaging", label: "Messaging" },
    { id: "networking", label: "Networking" },
    { id: "security", label: "Security" },
    { id: "observability", label: "Observability" },
    { id: "iac", label: "IaC" }
  ],
  aws: [
    // ---- Compute ----
    {
      svc: "EC2", category: "compute",
      what: "Raw virtual machines. You pick the instance family (compute / memory / GPU-optimized), you own the OS, patching, and scaling. The lowest-level, most-flexible compute primitive AWS offers.",
      whenToUse: "When you need full control of the OS/kernel, specialized hardware (GPUs for ML), long-running stateful processes, or a lift-and-shift of existing VMs. Reach for something higher-level first unless you truly need this control.",
      interview: "Know the shared-responsibility line (AWS owns the hypervisor and hardware; you own the guest OS upward). Be ready for the classic 'why not just run everything on EC2?' probe — the answer is undifferentiated heavy lifting vs. managed services."
    },
    {
      svc: "ECS", category: "compute",
      what: "AWS-native container orchestrator. Runs Docker containers as <code class='inline'>tasks</code> and <code class='inline'>services</code> without you operating a control plane. Two launch types: EC2 (you manage the nodes) or Fargate (serverless).",
      whenToUse: "When you're all-in on AWS, want containers without Kubernetes' operational surface, and value deep IAM/ALB integration over cross-cloud portability.",
      interview: "Defend ECS vs. EKS: ECS is simpler and AWS-locked with less to operate; EKS is portable with a huge ecosystem but more complexity. The senior answer is about team maturity and portability needs — not 'which is better.'"
    },
    {
      svc: "EKS", category: "compute",
      what: "Managed Kubernetes control plane. AWS runs and scales the API server and etcd; you run the data-plane nodes (or use Fargate). You get upstream Kubernetes plus AWS integrations (IRSA, VPC CNI, the ALB controller).",
      whenToUse: "When you want the Kubernetes ecosystem (operators, Helm, cross-cloud portability) and already have — or want to build — K8s expertise. The natural home for your platform project's operator.",
      interview: "Tie it to the control-plane model: EKS is 'someone else runs etcd + the API server for me.' Know IRSA (IAM Roles for Service Accounts) as the clean way pods get scoped AWS permissions without node-wide credentials."
    },
    {
      svc: "Lambda", category: "compute",
      what: "Function-as-a-Service. You ship a function; AWS runs it on demand, scales from zero to thousands of concurrent executions, and bills per invocation plus duration. No servers to manage.",
      whenToUse: "Event-driven glue, spiky or unpredictable traffic, cron jobs, and anything where idle cost should be zero. A poor fit for long-running, latency-critical, or heavily stateful workloads.",
      interview: "Cold starts are the classic gotcha — explain what causes them and the mitigations (provisioned concurrency, smaller packages, warm runtimes). Know the execution-time and payload limits and why they push you back toward containers."
    },
    {
      svc: "Fargate", category: "compute",
      what: "Serverless compute engine for containers, available under both ECS and EKS. You declare CPU/memory per task; AWS provisions, patches, and scales the underlying nodes invisibly.",
      whenToUse: "When you want containers but not node management, patching, or bin-packing. Trades some cost-efficiency and host-level control for zero node ops.",
      interview: "Frame it as the 'no-nodes' answer: there's no EC2 fleet to right-size or patch. The trade-off is cost at steady high utilization (reserved EC2 is cheaper) and loss of DaemonSet / host-level access."
    },

    // ---- Storage ----
    {
      svc: "S3", category: "storage",
      what: "Object storage — effectively infinite, eleven-nines durability, an HTTP API. Not a filesystem; it's a flat key → object store with prefixes, versioning, lifecycle tiering, and event notifications.",
      whenToUse: "Static assets, backups, data-lake storage, logs, and anything large and mostly-immutable. The default 'where do the bytes live' answer in AWS system design.",
      interview: "Know the consistency model (now strong read-after-write), storage classes (Standard → IA → Glacier) with lifecycle policies, and that it's object — not block — storage (no in-place partial writes). S3 + CloudFront is the canonical static-content pattern."
    },
    {
      svc: "EBS", category: "storage",
      what: "Block storage volumes attached to a single EC2 instance — think a virtual disk. Persists independently of the instance lifecycle; snapshots are stored in S3.",
      whenToUse: "When a workload needs a real filesystem / block device: databases, boot volumes, anything doing random reads and writes to disk. This is what a StatefulSet's PVC maps to on AWS via the EBS CSI driver.",
      interview: "Contrast block (EBS) vs. object (S3) vs. file (EFS). Key limit: an EBS volume attaches to one instance and one AZ at a time — that AZ-affinity is exactly why stateful pods can't freely reschedule across zones."
    },

    // ---- Databases ----
    {
      svc: "RDS", category: "databases",
      what: "Managed relational databases (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server). AWS handles patching, backups, failover, and read replicas; you get a normal SQL endpoint.",
      whenToUse: "The default for transactional, relational workloads where you want ACID plus SQL and don't want to operate the database. Reach here before ever hand-rolling a DB on EC2.",
      interview: "Know Multi-AZ (a synchronous standby for high availability, not for read scaling) vs. read replicas (asynchronous, for read scaling). This HA-vs-scaling distinction is a very common follow-up."
    },
    {
      svc: "Aurora", category: "databases",
      what: "AWS's cloud-native MySQL/Postgres-compatible engine. It decouples compute from a distributed, log-structured storage layer replicated six ways across three AZs — faster and more available than vanilla RDS.",
      whenToUse: "When you want RDS semantics but higher throughput, faster failover, and read scaling (up to 15 low-lag replicas). Aurora Serverless v2 for spiky workloads.",
      interview: "The interesting bit is the architecture: it ships redo-log records to storage rather than full pages, and replicas share one storage volume. A clean example of separating compute and storage — worth naming that theme explicitly."
    },
    {
      svc: "DynamoDB", category: "databases",
      what: "Fully managed, serverless NoSQL key-value / document store. Single-digit-millisecond latency at any scale, partitioned by hash key. You provision (or auto-scale) throughput, not servers.",
      whenToUse: "High-scale workloads with well-understood access patterns and a known key: sessions, carts, event stores, hot lookups. Amazon loves it in designs — name it when you need predictable low latency at massive scale.",
      interview: "This is where distributed-systems theory pays off: it's a descendant of the Dynamo paper (consistent hashing, quorums, tunable consistency). Know partition-key / hot-partition design, single-table design, and eventual vs. strongly-consistent reads."
    },

    // ---- Messaging ----
    {
      svc: "SQS", category: "messaging",
      what: "Managed message queue. Producers enqueue, consumers poll and delete; the queue decouples and buffers. Standard (at-least-once, best-effort order) and FIFO (exactly-once processing, ordered) flavors.",
      whenToUse: "Decouple services, absorb traffic spikes, and enable retry / dead-letter resiliency. The default 'put a queue between them' component in Amazon-style design.",
      interview: "Explain visibility timeout, dead-letter queues, and why at-least-once delivery means your consumer must be idempotent. The Standard vs. FIFO trade-off (throughput vs. ordering + dedup) is a common probe."
    },
    {
      svc: "SNS", category: "messaging",
      what: "Managed pub/sub. Publishers send to a topic; SNS fans out to many subscribers (SQS queues, Lambda, HTTP endpoints, email). Push, not poll.",
      whenToUse: "One-to-many fan-out and event notification. The classic pattern is SNS → multiple SQS queues: one publish, many independent consumers each with their own buffered queue.",
      interview: "Contrast SNS (push, pub/sub, fan-out) with SQS (pull, queue, one logical consumer group). The combined SNS + SQS fan-out is the canonical decoupled event architecture on AWS."
    },
    {
      svc: "Kinesis", category: "messaging",
      what: "Managed streaming — an ordered, replayable log of records sharded by partition key (conceptually AWS's Kafka). Multiple consumers read at their own offset; data is retained for a window.",
      whenToUse: "Real-time analytics, clickstreams, metrics/log ingestion, and anything needing ordered replay or several independent readers of the same stream.",
      interview: "Contrast with SQS: a queue deletes on consume and targets one consumer group; a stream retains and replays for many readers. This queue-vs-log distinction (and the Kafka parallel) is exactly what senior design rounds want."
    },

    // ---- Networking ----
    {
      svc: "VPC", category: "networking",
      what: "Your private virtual network in AWS: subnets (public/private), route tables, internet and NAT gateways, security groups (stateful, instance-level) and NACLs (stateless, subnet-level).",
      whenToUse: "The foundation everything else lands in. You design it whenever you care about isolation, blast-radius containment, or private connectivity.",
      interview: "Know public vs. private subnet (route to an internet gateway or not), security group vs. NACL (stateful/instance vs. stateless/subnet), and how a private-subnet service reaches the internet via NAT. Multi-AZ subnet layout underpins HA design."
    },
    {
      svc: "ALB", category: "networking",
      what: "Application (L7) Load Balancer. Understands HTTP/HTTPS: path- and host-based routing, TLS termination, WebSockets, and target groups. Integrates with ECS/EKS for container routing.",
      whenToUse: "HTTP(S) services needing content-based routing, TLS offload, or per-path microservice routing. The default ingress for web workloads; the AWS Load Balancer Controller provisions one for a K8s Ingress.",
      interview: "Be crisp on L7 (ALB — routes on URL/host/headers) vs. L4 (NLB — routes on IP/port). This L4/L7 distinction is core system-design vocabulary; tie it back to load-balancing fundamentals."
    },
    {
      svc: "NLB", category: "networking",
      what: "Network (L4) Load Balancer. Operates at TCP/UDP, handles millions of requests per second at ultra-low latency, preserves the source IP, and offers static / Elastic IPs.",
      whenToUse: "Extreme throughput and low latency, non-HTTP protocols (gRPC over TCP, custom binary), or when you need a static IP or source-IP preservation.",
      interview: "Pair with ALB in the L4-vs-L7 answer: NLB is faster and protocol-agnostic but 'dumber' (no path routing, no TLS content awareness). Choose by whether you actually need L7 features."
    },
    {
      svc: "Route 53", category: "networking",
      what: "Managed DNS plus health checking. Authoritative DNS with routing policies (latency, geolocation, weighted, failover) driven by health checks.",
      whenToUse: "Domain resolution, blue/green and failover routing, latency-based multi-region routing, and weighted canary rollouts.",
      interview: "DNS is a system-design staple: know record types, TTLs (and their role in failover lag), and how latency / failover routing policies enable multi-region and disaster recovery."
    },
    {
      svc: "CloudFront", category: "networking",
      what: "AWS's CDN. Caches content at edge locations close to users; also terminates TLS, integrates with S3/ALB origins, and runs edge functions (Lambda@Edge / CloudFront Functions).",
      whenToUse: "Reduce latency and origin load for static and cacheable dynamic content; front S3 for static sites and front APIs for a global audience.",
      interview: "Explain edge caching, cache keys and invalidation, and origin offload. S3 + CloudFront is the textbook static-content delivery answer — connect it to the CDN fundamentals from system design."
    },

    // ---- Security ----
    {
      svc: "IAM", category: "security",
      what: "Identity and Access Management — the authN/authZ backbone. Principals (users/roles), policies (JSON allow/deny), and roles for temporary, assumable credentials. Deny-by-default; an explicit deny always wins.",
      whenToUse: "Everywhere — every API call is authorized by IAM. Roles (not long-lived keys) are how services, EC2 instances, and pods (via IRSA) get scoped permissions.",
      interview: "Know least-privilege, roles vs. users, and policy evaluation order (implicit deny → explicit allow → explicit deny overrides). 'How does a pod get S3 access without hardcoding keys?' → IRSA / assume-role is the strong answer."
    },

    // ---- Observability ----
    {
      svc: "CloudWatch", category: "observability",
      what: "The native observability service: metrics, logs, alarms, dashboards, and events. Collects from most AWS services out of the box; alarms can trigger auto-scaling or notifications.",
      whenToUse: "Baseline metrics, logs, and alarms for AWS-native stacks. For deep application observability many teams add Prometheus/Grafana + OpenTelemetry (as in your project) alongside it.",
      interview: "Tie it to the golden signals (latency, traffic, errors, saturation) and SLOs. Know the closed loop: metric alarm → SNS → auto-scaling. Contrast managed CloudWatch with the OSS Prometheus/Grafana stack you'll run in your project."
    },

    // ---- IaC ----
    {
      svc: "CloudFormation", category: "iac",
      what: "AWS's native infrastructure-as-code: declarative JSON/YAML templates that AWS provisions and tracks as a <code class='inline'>stack</code>, with drift detection and rollback on failure.",
      whenToUse: "All-AWS shops that want first-party IaC with no extra tooling, the tightest service coverage, and managed rollback.",
      interview: "Note it's declarative and AWS-only, and that it shares the same desired-state idea as Kubernetes — you declare intent, the service reconciles. A good bridge back to the reconciliation theme."
    },
    {
      svc: "Terraform", category: "iac",
      what: "Cloud-agnostic IaC (HashiCorp). Declarative HCL, a provider model spanning AWS/GCP/Azure/Kubernetes, and an explicit state file mapping config to real resources via plan/apply.",
      whenToUse: "Multi-cloud or mixed infrastructure, reusable modules, and teams standardizing on one IaC tool across providers. This is what you'll use to deploy your platform project on EKS/GKE.",
      interview: "Understand desired vs. actual state and the state file — Terraform reconciles reality to config, the same loop as a K8s controller. Know plan/apply, drift, and why remote + locked state matters for teams. Naming Terraform signals real deployment experience."
    }
  ]
};
