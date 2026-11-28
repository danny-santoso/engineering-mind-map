## Foundations
> The cross-cutting theory every domain borrows from: how networks actually move bytes, why distributed systems are hard, how operating systems schedule work, and a repeatable way to design systems. This is what turns framework experience into engineering judgement.
- **Applies everywhere:** a mobile engineer debugging HTTP/2 and a data engineer tuning Kafka use the same foundations
- **Suggested order:** Networking → Concurrency → Operating Systems → Distributed Systems → System Design Method
- **Core mindset:** know the latency numbers and the failure modes, and most trade-offs become obvious

### Networking {p1}
> How data actually travels from a device to a server and back. Every API call crosses DNS, TCP or QUIC, TLS and HTTP, and each layer adds latency and failure modes.
- Latency is dominated by round trips, not bandwidth
- Mobile networks bring high latency, packet loss and network switches
- Reusing connections is a big performance lever

#### TCP vs UDP {p1}
> TCP provides reliable, ordered byte streams with congestion control; UDP sends independent datagrams with no guarantees. Most of the web runs on TCP, while QUIC (HTTP/3) builds its own reliability on UDP.
- The TCP handshake costs one round trip before any data flows
- **Head-of-line blocking**: one lost packet stalls everything behind it
- Congestion control: slow start, CUBIC, BBR
- UDP for real-time media, games, DNS and QUIC

#### HTTP/1.1, HTTP/2, HTTP/3 {p1}
> HTTP/1.1 handles one request at a time per connection. HTTP/2 multiplexes many streams over one TCP connection. HTTP/3 runs over QUIC on UDP, removing TCP head-of-line blocking and allowing faster handshakes and connection migration.
- HTTP/2: binary framing, multiplexing, header compression (HPACK)
- HTTP/3 / QUIC: 1-RTT setup (0-RTT on resumption), per-stream loss recovery, survives Wi-Fi ↔ cellular switches
- HTTP/1.1-era tricks like domain sharding hurt under HTTP/2
- Keep-alive and connection pooling matter on every platform
? Why does HTTP/3 help mobile users in particular?

#### TLS {p1}
> Transport Layer Security encrypts and authenticates connections. TLS 1.3 cut the full handshake to one round trip, with zero round trips possible on resumption.
- Certificate chains, certificate authorities, hostname verification
- Forward secrecy through ephemeral key exchange (ECDHE)
- Session resumption cuts reconnect cost
- Certificate pinning (mobile) trades security against rotation risk

#### DNS {p2}
> Translates names into IP addresses through a hierarchy of resolvers and authoritative servers, with caching at every layer.
- Record types: A / AAAA, CNAME, MX, TXT, NS, SRV
- TTLs control caching and how fast failover takes effect
- A common hidden source of latency and outages
- Also used for load balancing and geo-routing

#### Latency Numbers {p1}
> Rough orders of magnitude every engineer should carry around, so designs can be sanity-checked in your head.
- L1 cache ~1 ns; main memory ~100 ns
- SSD random read ~20–100 µs
- Round trip within one data center ~0.5 ms
- Singapore ↔ US West Coast round trip ~170 ms
- Mobile networks often add 50–100 ms or more per round trip

### Distributed Systems {p1}
> What changes when a system spans many machines: partial failure, unreliable networks, no shared clock. These constraints shape databases, queues and microservices alike.
- The network is unreliable, latency isn't zero, clocks drift
- Partial failure is the normal state
- Every guarantee costs latency or availability

#### CAP & PACELC {p1}
> CAP: during a network partition, a system must choose between consistency and availability. PACELC extends it: else, when there's no partition, choose between latency and consistency.
- CP systems refuse some requests during partitions (etcd, ZooKeeper)
- AP systems keep serving, possibly stale data (Cassandra, DynamoDB eventually consistent reads)
- "CA" isn't a real option across machines: partitions happen
- PACELC captures the everyday trade-off: consistent reads cost latency

#### Consistency Models {p1}
> Guarantees about what reads may return after writes, from strongest to weakest.
- **Linearizability**: behaves like a single copy in real-time order
- **Sequential** and **causal** consistency
- **Read-your-writes** and **monotonic reads**: the session guarantees users notice
- **Eventual consistency**: replicas converge, eventually
- Strong consistency across regions costs cross-region round trips

#### Consensus {p2}
> Getting several nodes to agree on a value, such as a leader or the order of a log, despite failures. Raft and Paxos underpin etcd, ZooKeeper, Consul, Kafka's KRaft mode and Spanner.
- **Raft**: leader election, log replication, majority quorums
- Tolerates f failures with 2f + 1 nodes
- Used for metadata and coordination, not bulk data
- Prevent **split brain** with quorums and fencing tokens

#### Consistent Hashing {p1}
> A hashing scheme where adding or removing a node remaps only about 1/N of keys instead of nearly all of them. Used in distributed caches, sharded databases and load balancers.
- Keys and nodes hash onto a ring; each key belongs to the next node clockwise
- **Virtual nodes** smooth out uneven distribution
- Variants: rendezvous hashing, jump consistent hash, Maglev
- Used in DynamoDB and Cassandra partitioning, memcached clients, Envoy's ring-hash balancer
? With `hash(key) % N`, what happens to the cache hit rate when you add one server?

#### Time & Ordering {p2}
> There's no global clock across machines. Ordering events needs logical clocks or carefully bounded physical clocks.
- Wall clocks drift and jump (NTP corrections): don't use them to order events across machines
- **Lamport clocks** give a consistent order; **vector clocks** detect concurrent updates
- Hybrid logical clocks; Spanner's TrueTime bounds clock uncertainty
- Use monotonic clocks to measure durations

#### Idempotency {p1}
> An operation is idempotent if doing it twice has the same effect as doing it once. Idempotency is what makes retries, at-least-once messaging and unreliable networks safe.
- Naturally idempotent: `SET x = 5`, PUT, DELETE
- Make the rest safe with request IDs and dedupe tables
- Upserts and conditional writes
- Applies equally to APIs, consumers, scheduled jobs and mobile retries
~ REST API Design; Delivery Semantics

### Concurrency {p1}
> Doing several things at once safely. The same core problems (races, deadlocks, visibility) appear on servers, mobile main threads and data pipelines, just with different tools.
- Shared mutable state is the root of most concurrency bugs
- Concurrency is about structure; parallelism is about execution
- Prefer message passing or immutable data over locks

#### Threads, Async & Event Loops {p1}
> Models for concurrent work. OS threads are preemptively scheduled by the kernel; async/await and event loops schedule cooperatively on few threads; green threads (goroutines, virtual threads, coroutines) are scheduled by a runtime.
- OS threads: large stacks, costly context switches
- Event loop: one thread, non-blocking I/O, must never block
- M:N scheduling: Go, Java virtual threads, Kotlin coroutines on dispatchers
- Choose by workload: I/O-bound vs CPU-bound

#### Race Conditions & Synchronisation {p1}
> A race condition is when correctness depends on the timing of threads. Synchronisation primitives enforce ordering and mutual exclusion.
- Data race: concurrent access, at least one write, no synchronisation
- Check-then-act and read-modify-write are the classic races
- Mutexes, read-write locks, semaphores, condition variables
- Atomics and compare-and-swap (CAS) for lock-free structures

#### Deadlocks & Liveness {p2}
> A deadlock is threads waiting on each other forever. Livelock and starvation are related failures to make progress.
- Four conditions: mutual exclusion, hold and wait, no preemption, circular wait
- Prevent with a consistent lock order and timeouts
- Priority inversion: high-priority work waiting on low-priority work
- `DispatchQueue.main.sync` called from the main thread deadlocks instantly

#### Memory Models & Visibility {p3}
> Compilers and CPUs reorder operations; without synchronisation, one thread may never see another's writes. A memory model defines what's guaranteed.
- Happens-before relationships
- Atomic and volatile semantics differ between languages
- Double-checked locking pitfalls
- "Works on my machine" is no evidence of correct concurrent code

### Operating Systems {p2}
> The layer that schedules your code, manages memory and performs I/O. It explains container limits, latency spikes, and why some I/O models scale better than others.
- Everything runs as a process with virtual memory
- The I/O model decides how many connections a server can hold
- Containers are processes with limits

#### Processes, Threads & Scheduling {p2}
> Processes have isolated address spaces; threads share one. The scheduler time-slices CPUs between runnable threads.
- Context switches cost microseconds and warm caches
- CPU throttling under cgroup limits causes latency spikes
- Signals: `SIGTERM` for graceful shutdown; `SIGKILL` can't be caught
- Mobile OSes add strict scheduling policies for background apps

#### Virtual Memory {p2}
> Each process sees a private address space mapped onto physical memory in pages, with the OS handling paging, sharing and protection.
- Page faults, swapping, memory-mapped files
- RSS vs virtual size: why "memory usage" numbers disagree
- Low-memory killers: the Linux OOM killer, iOS Jetsam, Android's low memory killer
- Huge pages for large heaps

#### I/O Models {p2}
> How programs wait for I/O: blocking calls per thread, non-blocking calls with readiness notification (epoll, kqueue), or completion-based APIs (io_uring, IOCP).
- The C10K problem led to event-driven servers (Nginx, Node)
- `epoll` on Linux, `kqueue` on BSD and macOS
- `io_uring`: batched, asynchronous system calls
- Zero-copy (`sendfile`) is part of Kafka's throughput

### System Design Method {p1}
> A repeatable approach to designing systems, in an interview or a real design review: clarify, estimate, sketch, deep-dive, and state the trade-offs.
- Requirements before boxes
- Numbers before architecture
- Name the trade-offs out loud

#### Requirements & Estimation {p1}
> Separate functional from non-functional requirements, then estimate scale to find which constraints actually matter.
- Non-functional: latency, availability, consistency, durability, cost
- Back-of-envelope: DAU → QPS (peak ≈ 2–3× average), storage per year, bandwidth
- One day ≈ 86,400 s ≈ 10⁵ s for quick math
- The read:write ratio drives caching and replication choices
? 10M daily users each view 50 listings a day. Roughly what's the peak read QPS?

#### Design Walkthrough {p1}
> A structure for any design: APIs and data model, a high-level architecture, then deep dives into the hardest parts.
- Define APIs and core entities first
- High level: clients → edge → services → data stores → async pipelines
- Deep-dive the bottlenecks: hot keys, fan-out, consistency, failure modes
- Classic exercises: URL shortener, news feed, chat, rate limiter, autocomplete, marketplace search

#### Trade-offs & ADRs {p2}
> Good engineers explain why, not only what. Architecture Decision Records capture the context, options and consequences of a choice.
- Consistency vs availability vs latency vs cost
- Build vs buy
- Reversible (two-way door) vs irreversible decisions
- ADR template: context, decision, alternatives considered, consequences

### Engineering Practices {p2}
> The habits that make teams effective whatever the stack.
- Small changes, fast feedback
- Automate whatever you would otherwise forget
- Write things down

#### Testing Strategy {p2}
> Balancing unit, integration and end-to-end tests to get the most confidence per minute of CI.
- Test pyramid (backend) vs testing trophy (UI)
- Contract tests between services and clients (Pact)
- Prefer fakes over mocks where you can
- Flaky tests destroy trust: quarantine and fix them

#### Version Control & Code Review {p2}
> Workflows for collaborating on code safely.
- Trunk-based development with short-lived branches and feature flags
- Small PRs get better reviews
- Review for correctness, design and readability; automate style checks
- Meaningful commit history

#### Technical Writing {p3}
> Design docs, RFCs and runbooks scale your thinking beyond meetings.
- Lead with the problem and the decision needed
- Diagrams for structure, prose for reasoning
- Keep runbooks executable and current
