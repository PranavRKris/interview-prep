/* Structured data for fundamentals.html (OS · Networking · DB internals).
   Only the genuinely tabular/long lists live here; conceptual prose stays inline
   in the page's renderPage() so the two read as one document. Rendered by
   fundamentals.html. Keep values as HTML-safe fragments (inline <code> allowed). */
window.FN_DATA = {

  /* ---- OS: I/O readiness models. Why epoll scales is the punchline. ---- */
  ioModels: [
    {
      name: "select()",
      cost: "O(n) — kernel scans <em>every</em> watched fd on every call",
      limit: "Capped at <code class='inline'>FD_SETSIZE</code> (~1024); fd_set is a fixed bitmask",
      copy: "You rebuild + copy the whole fd_set into the kernel on <em>every</em> call",
      verdict: "Fine for a handful of sockets; collapses past a few hundred"
    },
    {
      name: "poll()",
      cost: "O(n) — still a full scan of the pollfd array each call",
      limit: "No hard fd limit (array, not bitmask)",
      copy: "You still copy the entire array in/out each call",
      verdict: "Removes the 1024 cap but not the per-call O(n) cost"
    },
    {
      name: "epoll (Linux)",
      cost: "O(ready) — <code class='inline'>epoll_wait</code> returns only fds that fired",
      limit: "Scales to 100k+ connections (the c10k answer)",
      copy: "Interest set registered <em>once</em> via <code class='inline'>epoll_ctl</code>; kernel keeps it",
      verdict: "Work is proportional to <em>active</em> connections, not total — that is the whole win"
    }
  ],

  /* ---- Networking: HTTP major versions. HOL blocking is the through-line. ---- */
  httpVersions: [
    {
      v: "HTTP/1.1",
      transport: "TCP, text framing",
      concurrency: "One in-flight request per connection; browsers open ~6 per origin",
      hol: "App-layer HOL: a slow response blocks the connection behind it",
      wins: "Universally supported, simple, debuggable with a raw socket"
    },
    {
      v: "HTTP/2",
      transport: "TCP, binary framing + HPACK header compression",
      concurrency: "Many multiplexed streams over <em>one</em> TCP connection",
      hol: "Fixes app-layer HOL, but one TCP loss stalls <em>all</em> streams (transport HOL)",
      wins: "Far fewer connections, header compression, prioritization"
    },
    {
      v: "HTTP/3",
      transport: "QUIC over <strong>UDP</strong> (streams + congestion control + TLS 1.3 in user space)",
      concurrency: "Independent streams; a lost packet stalls only its own stream",
      hol: "No transport HOL; 0/1-RTT setup; connection migration survives IP changes",
      wins: "Deploy a new transport without waiting on kernels/middleboxes ossified around TCP"
    }
  ],

  /* ---- Networking: TCP vs UDP, the decision framing. ---- */
  tcpVsUdp: [
    { dim: "Delivery", tcp: "Reliable, ordered, retransmits lost segments", udp: "Best-effort; drops/reorders are the app's problem" },
    { dim: "Connection", tcp: "Connection-oriented (handshake + teardown, per-conn state)", udp: "Connectionless; just send datagrams" },
    { dim: "Control", tcp: "Flow control + congestion control built in", udp: "None — you build what you need (QUIC does exactly this)" },
    { dim: "Overhead", tcp: "20B+ header, setup RTTs, head-of-line blocking", udp: "8B header, no setup, no HOL" },
    { dim: "Use when", tcp: "Correctness &gt; latency: HTTP, DB, RPC, file transfer", udp: "Latency &gt; perfection: DNS, video/voice, gaming, QUIC" }
  ],

  /* ---- Networking: push models. ---- */
  pushModels: [
    { name: "Long polling", dir: "Client pulls, server holds", conn: "New HTTP request per message", use: "Works everywhere; higher per-message overhead; near-real-time fallback" },
    { name: "SSE (Server-Sent Events)", dir: "Server → client only", conn: "One long-lived HTTP response, text event stream", use: "Live feeds/notifications; auto-reconnect + event IDs built in" },
    { name: "WebSocket", dir: "Full-duplex", conn: "One TCP conn upgraded from HTTP (101 Switching Protocols)", use: "Chat, multiplayer, trading — lowest overhead for high-frequency bidirectional traffic" }
  ],

  /* ---- DB: isolation levels x anomalies. The classic table interviewers draw. ---- */
  isolation: [
    {
      level: "Read Uncommitted",
      dirty: "Allowed", nonrep: "Allowed", phantom: "Allowed",
      note: "No read locks — you can see another txn's uncommitted writes. Almost never what you want."
    },
    {
      level: "Read Committed",
      dirty: "Prevented", nonrep: "Allowed", phantom: "Allowed",
      note: "Each <em>statement</em> sees a fresh snapshot of committed data. PostgreSQL default."
    },
    {
      level: "Repeatable Read",
      dirty: "Prevented", nonrep: "Prevented", phantom: "Allowed*",
      note: "A snapshot fixed at txn start; re-reading a row returns the same value. MySQL/InnoDB default. *Postgres RR also blocks most phantoms via snapshot."
    },
    {
      level: "Serializable",
      dirty: "Prevented", nonrep: "Prevented", phantom: "Prevented",
      note: "Result equals <em>some</em> serial order. Via strict 2PL or SSI (serializable snapshot isolation). Highest cost, most aborts to retry."
    }
  ],

  /* ---- DB: storage engine families. Ties into distributed-systems.html. ---- */
  storageEngines: [
    {
      family: "B+ tree",
      writes: "Update-in-place → <strong>random</strong> writes; page splits + WAL cause write amplification",
      reads: "O(log n) point lookups; range scans walk linked leaves — read-optimized",
      shape: "High fan-out balanced tree; each node is one disk page",
      seen: "PostgreSQL, MySQL/InnoDB, most classic RDBMS indexes"
    },
    {
      family: "LSM tree",
      writes: "Buffer in a memtable, flush <strong>sequentially</strong> as immutable SSTables — write-optimized",
      reads: "May probe memtable + several SSTable levels (read amplification); bloom filters skip misses",
      shape: "Leveled sorted files; background compaction merges + drops tombstones",
      seen: "RocksDB, Cassandra, LevelDB, ScyllaDB (see distributed-systems.html)"
    }
  ]
};
