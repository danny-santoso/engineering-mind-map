## Backend
> Backend engineering is about serving requests correctly under load and under failure: designing APIs, choosing and operating data stores, moving work asynchronously, and keeping latency and error rates inside agreed targets. The hard parts are rarely the happy-path code. They are consistency, concurrency, scaling, and what happens when a dependency gets slow.
- **You own:** APIs, business logic, persistence, integrations, background processing, and their uptime
- **Typical stack:** a runtime (Go, JVM, Node, Python), a relational DB, a cache (Redis), a queue or stream (Kafka, SQS), containers on Kubernetes, an observability stack
- **Suggested order:** APIs → Databases → Caching → Scaling & Traffic → Messaging → Architecture → Reliability → Security
- **Core mindset:** every network call can be slow, can fail, or can succeed without you finding out

### Languages & Runtimes {p2}
> The runtime decides your concurrency model, memory behaviour and deployment shape. Knowing how each one schedules work and collects garbage explains most production performance surprises.
- Choose for team skills and ecosystem first, raw speed second
- The concurrency model matters more than syntax: goroutines vs threads vs event loop vs GIL
- GC behaviour shapes tail latency (p99), not just the average

#### Go {p2}
> Compiled and statically typed, with lightweight goroutines multiplexed onto OS threads by the runtime scheduler (the M:N "GMP" model). Popular for network services, infrastructure tooling and anything needing high concurrency with a small memory footprint.
- **Goroutines** start with a ~2 KB stack that grows on demand; hundreds of thousands per process is normal
- **Channels** and `select` for CSP-style communication; `sync` for locks; `context` for cancellation and deadlines
- **GC** is concurrent and tuned for short pauses; tune with `GOGC` and `GOMEMLIMIT`
- A single static binary makes container images tiny
? Why does passing `context.Context` through every call matter when a request times out?

#### JVM (Java / Kotlin) {p2}
> A mature managed runtime with a JIT compiler that optimises hot code while it runs, several GC algorithms, and the largest backend ecosystem (Spring, Ktor, Micronaut, Quarkus). Java 21 virtual threads bring cheap blocking-style concurrency.
- **JIT warm-up**: the first minutes after a deploy are slower, which matters for autoscaling
- **GC choices**: G1 by default; ZGC or Shenandoah for sub-millisecond pauses on big heaps
- **Virtual threads** (Project Loom) let thread-per-request code scale like async code
- Heap settings and container memory limits must agree, or the OOM killer wins
? What happens to a platform thread vs a virtual thread when a request blocks on a JDBC call?

#### Node.js {p2}
> JavaScript on V8 with a single-threaded event loop, backed by libuv's thread pool for file system and DNS work. Excellent for I/O-bound APIs and backends-for-frontends; dangerous when someone does CPU-heavy work on the main thread.
- **Event loop phases**: timers → pending callbacks → poll → check (`setImmediate`) → close, with microtasks drained between callbacks
- CPU-bound work blocks *every* in-flight request: offload it to `worker_threads` or another service
- **Stream backpressure** stops fast producers from filling memory
- Run one process per core (cluster mode or several pods) to use the whole machine
? A `JSON.parse` of a 50 MB payload takes 400 ms. What happens to every other request on that process?
~ Event Loop

#### Python {p3}
> Productive and dominant in data and ML, served through WSGI (Django, Flask) or ASGI (FastAPI) servers. The Global Interpreter Lock lets only one thread run Python bytecode at a time, so CPU parallelism needs processes.
- **GIL**: threads help with I/O waits, not CPU work; use multiprocessing or native extensions
- **asyncio** gives event-loop concurrency for I/O-heavy services
- Gunicorn/Uvicorn workers are processes, so memory grows with worker count
- Python 3.13+ ships a free-threaded (no-GIL) build, officially supported from 3.14

#### Rust {p3}
> Memory safety without a garbage collector, enforced at compile time through ownership and borrowing. Chosen where predictable latency and efficiency matter: proxies, databases, performance-critical services.
- **Ownership and borrowing** rule out data races and use-after-free at compile time
- **Tokio** is the de-facto async runtime; Axum and Actix for HTTP
- Steeper learning curve and slower iteration than Go for typical CRUD services

### APIs & Communication {p1}
> How services talk to clients and to each other. Contract design decides how painful every future change will be; protocol choice decides latency, tooling and coupling.
- Design the contract before the implementation
- A breaking change is a product decision, not a refactor
- Public APIs lean REST or GraphQL; internal service-to-service traffic often uses gRPC

#### REST API Design {p1}
> Resource-oriented HTTP APIs that use methods, status codes and caching semantics as the protocol intended. Good REST design is mostly consistency: naming, errors, pagination and evolution rules that every endpoint follows.
- **Idempotency**: GET, PUT and DELETE are idempotent by spec; make POST safe to retry with an `Idempotency-Key` header
- **Pagination**: offset is simple but drifts under writes and gets slow; cursor (keyset) pagination is stable and index-friendly
- **Versioning**: URL (`/v2`), header, or additive-only evolution; never silently change a field's meaning
- **Errors**: one consistent format (RFC 9457 `problem+json`) with machine-readable codes
- `ETag` with `If-None-Match` / `If-Match` gives cheap caching and optimistic concurrency
? A mobile client retries a payment POST after a timeout. How do you guarantee the buyer isn't charged twice?
? Why does `OFFSET 100000` get slow, and how does keyset pagination fix it?
~ Delivery Semantics; HTTP Caching; Idempotency
```http
POST /v1/payments
Idempotency-Key: 7f3c9a1e-5b2d-4c11-9a0e-2f6c1d8b7e44
Content-Type: application/json

{"amount": 1500, "currency": "SGD"}

# Server: store (key -> response) for ~24h.
# Same key again -> return the stored response. Do not charge again.
```

#### GraphQL {p2}
> A typed query language where clients ask for exactly the fields they need from a single endpoint. Great when many clients (web, iOS, Android) share one graph; it moves complexity to the server: resolvers, batching, authorization and cost control.
- **N+1 problem**: naive resolvers fire one query per item; fix with DataLoader batching and per-request caching
- **Schema-first** contracts with codegen for typed clients (Apollo, Relay)
- **Query cost and depth limits** protect against expensive nested queries
- **Federation** composes subgraphs owned by different teams into one supergraph
- HTTP caching is harder (mostly POST); use persisted queries plus a CDN, or client-side normalized caches
? Why does a list of 50 listings each requesting `seller { name }` hit the database 51 times without DataLoader?
~ ORMs & the N+1 Problem
```js
// Batch every seller lookup in one tick into a single query
const sellerLoader = new DataLoader(async (ids) => {
  const rows = await db.users.findMany({ where: { id: { in: ids } } });
  const byId = new Map(rows.map((r) => [r.id, r]));
  return ids.map((id) => byId.get(id));   // must match the order of ids
});

const resolvers = {
  Listing: { seller: (listing) => sellerLoader.load(listing.sellerId) },
};
```

#### gRPC & Protobuf {p2}
> An RPC framework over HTTP/2 that uses Protocol Buffers for compact, schema-defined binary messages. Common for internal service-to-service calls: generated typed stubs in many languages, streaming, and deadlines built in.
- **Four call types**: unary, server streaming, client streaming, bidirectional streaming
- **Schema evolution**: never reuse or renumber field numbers; add new fields instead
- **Deadlines** propagate across hops, so a slow chain fails fast instead of piling up
- Browsers need gRPC-Web or a gateway; balance at L7 because HTTP/2 multiplexes everything over one connection
? Why does an L4 load balancer spread gRPC traffic so unevenly?
~ L4 vs L7 Balancing; HTTP/1.1, HTTP/2, HTTP/3

#### Real-time: WebSockets, SSE, Polling {p2}
> Ways to push updates to clients for chat, notifications, live prices and typing indicators. Each one trades simplicity against latency and server cost.
- **Short polling** is simple and wasteful; **long polling** holds a request open until data arrives
- **Server-Sent Events**: one-way server → client over plain HTTP, auto-reconnect, works well with HTTP/2
- **WebSockets**: full-duplex, stateful connections; need a pub/sub backplane (Redis, NATS, Kafka) to fan out across instances
- Plan for reconnect storms after a deploy: jittered reconnect backoff on clients
? You run 20 WebSocket servers. How does a message from user A on server 3 reach user B on server 17?

#### API Gateway & BFF {p2}
> A gateway is the single entry point that handles cross-cutting concerns (auth, rate limits, routing, TLS) before requests reach services. A Backend-for-Frontend is a per-client aggregation layer that shapes responses for web vs mobile.
- Gateway duties: authentication, rate limiting, routing, canary traffic splits, request/response transforms
- A **BFF** keeps mobile payloads small and lets client teams move without changing core services
- Keep business logic out of the gateway or it becomes a bottleneck everyone must change
- Examples: Kong, Envoy Gateway, AWS API Gateway, Apigee

#### Webhooks {p3}
> Server-to-server callbacks: your system notifies a third party (or receives notifications) when something happens. Simple idea, many edge cases around delivery and trust.
- Sign payloads (HMAC) and verify signature and timestamp to prevent spoofing and replay
- Receivers must be idempotent, because senders retry
- Respond 2xx quickly, then process asynchronously
- Provide event IDs, retries with backoff, and a way to replay

### Scalability & Traffic {p1}
> How a system keeps up as traffic grows 10× or 100×: spreading load across machines, smoothing spikes, and refusing work gracefully when it can't keep up.
- Scale out stateless tiers first; state is what makes scaling hard
- Measure before scaling: is the limit CPU, memory, DB connections, or a lock?
- Graceful degradation beats total failure

#### Load Balancing {p1}
> Distributing incoming requests across a pool of servers so no single machine is overwhelmed and failed machines are routed around. It happens at several layers: DNS, edge/CDN, L4 (TCP), L7 (HTTP), and client-side inside service meshes.
- Removes single-server bottlenecks and makes zero-downtime deploys possible
- Lives at many layers: DNS → anycast/CDN → L4 → L7 → client-side
- Useless without health checks: a balancer sending traffic to dead hosts is worse than none
? Walk a request from a phone to a Kubernetes pod. Which balancers touch it, and what does each one decide?

##### L4 vs L7 Balancing {p1}
> Layer 4 balancers route TCP/UDP connections by IP and port without reading the payload: very fast and protocol-agnostic. Layer 7 balancers terminate HTTP and can route by path, header or cookie, retry, and rewrite, at a higher CPU cost.
- **L4**: AWS NLB, IPVS, Google Maglev; connection-level, can't see individual HTTP/2 streams
- **L7**: Nginx, Envoy, HAProxy, AWS ALB; per-request balancing, TLS termination, path-based routing
- HTTP/2 and gRPC multiplex many requests on one connection, so L4 pins all of them to one backend
- Common pattern: L4 at the edge for raw throughput, L7 proxies behind it
~ gRPC & Protobuf

##### Balancing Algorithms {p1}
> The rule that picks which backend serves the next request. The choice matters most when requests have uneven cost or backends have uneven capacity.
- **Round robin / weighted round robin**: simple, ignores current load
- **Least connections / least outstanding requests**: adapts to slow backends
- **Power of two choices**: pick two random backends, send to the less loaded one; near-optimal with almost no coordination
- **IP hash / consistent hashing**: the same client or key lands on the same backend (cache affinity)
- **Latency-aware (EWMA)** in Envoy and Finagle: steer away from backends that are getting slower
? Why can round robin overload one server when some requests take 100× longer than others?
~ Consistent Hashing

##### Health Checks & Draining {p2}
> How a balancer decides a backend is fit for traffic, and how instances leave the pool without dropping in-flight requests.
- **Active checks** poll an endpoint; **passive checks** (outlier detection) eject backends that start returning errors
- Separate **liveness** (restart me) from **readiness** (don't send me traffic yet)
- **Connection draining**: stop sending new requests, let in-flight ones finish, then exit on `SIGTERM`
- A health check that queries the database can take the whole fleet out when the DB blips
? Why should a readiness probe usually not check downstream dependencies?

##### Sticky Sessions {p3}
> Routing a client to the same backend every time, usually via a cookie or IP hash. It keeps in-memory session state working, but undermines even distribution and makes deploys and failover painful.
- Prefer stateless servers with session data in Redis or a signed token
- Sometimes needed for WebSockets or per-instance caches
- Losing an instance loses every session pinned to it

##### Global Load Balancing {p3}
> Routing users to the nearest or healthiest region with DNS (GeoDNS, latency-based routing) or anycast IPs. The foundation of multi-region active-active setups.
- **GeoDNS**: different answers per region, limited by DNS TTL caching
- **Anycast**: one IP announced from many locations; BGP routes users to the nearest (Cloudflare, Google Front End)
- Failover speed depends on TTLs and health-check intervals

#### Horizontal vs Vertical Scaling {p1}
> Vertical scaling buys a bigger machine; horizontal scaling adds more machines. Horizontal needs stateless services or partitioned state, but it's the only path without a ceiling and the only one that survives losing a machine.
- Vertical: no code change, hard ceiling, single point of failure
- Horizontal: needs statelessness, shared-nothing design and a load balancer
- Databases usually scale vertically first, then with read replicas, then with sharding
- **Amdahl's law**: the serial part (a global lock, one primary DB) caps the speed-up

#### Rate Limiting {p1}
> Capping how many requests a client can make per time window, to protect services from abuse, runaway clients and noisy neighbours. Implemented at the gateway or in the service, often backed by Redis so all instances share one count.
- **Token bucket**: tokens refill at rate r up to burst size b; allows short bursts with a smooth average (most common)
- **Leaky bucket**: drains at a constant rate; smooths output
- **Fixed window**: simple counters, but allows double bursts at window edges
- **Sliding window** (log or weighted counter): accurate, costs more memory or approximation
- Return `429 Too Many Requests` with `Retry-After`; limit per user, per IP and per API key
? How do you rate-limit consistently when the API runs on 30 pods?
```python
import time

class TokenBucket:
    """rate = tokens added per second, capacity = max burst size"""
    def __init__(self, rate: float, capacity: int):
        self.rate, self.capacity = rate, capacity
        self.tokens, self.last = float(capacity), time.monotonic()

    def allow(self, cost: int = 1) -> bool:
        now = time.monotonic()
        self.tokens = min(self.capacity, self.tokens + (now - self.last) * self.rate)
        self.last = now
        if self.tokens >= cost:
            self.tokens -= cost
            return True
        return False   # caller responds with HTTP 429
```

#### Autoscaling {p2}
> Adding or removing capacity automatically from load signals. Done well it saves money and absorbs spikes; done badly it oscillates or reacts too late.
- **HPA** (Kubernetes) scales pods on CPU, memory or custom metrics (RPS, queue depth)
- **Cluster autoscaler / Karpenter** adds nodes when pods can't be scheduled
- Scaling lag = metric delay + scheduling + image pull + warm-up; pre-scale for known events like campaigns
- Scale on the signal that actually saturates: queue lag for workers, not CPU

#### Backpressure & Load Shedding {p2}
> When demand exceeds capacity, a healthy system pushes back on producers or drops low-priority work, instead of queueing forever until it falls over.
- Unbounded queues turn overload into latency, then into out-of-memory crashes
- **Load shedding**: reject early (503) when concurrency or queue time passes a limit
- **Adaptive concurrency limits** (Netflix concurrency-limits, Envoy) discover safe concurrency automatically
- Prioritise: shed analytics traffic before checkout traffic
? Why is a 503 returned in 5 ms better for everyone than a 200 returned after 30 s?

#### CDN & Edge {p2}
> A globally distributed cache and proxy network that serves content from locations near users. It offloads the origin, cuts latency, and absorbs DDoS traffic.
- Cache static assets with long TTLs and content-hashed filenames
- Cache API responses with `Cache-Control: s-maxage` and `stale-while-revalidate`
- **Cache key** design (which headers and query params vary the response) decides the hit rate
- Edge compute (Cloudflare Workers, Lambda@Edge) runs logic close to users
~ HTTP Caching

### Caching {p1}
> Keeping copies of expensive results closer to where they're needed. Caching is the cheapest big performance win and the most common source of stale-data bugs.
- Cache what is read often, changes rarely, and is expensive to compute
- Every cache needs an answer to "how does this become correct again?"
- Layers: browser → CDN → in-process memory → distributed cache (Redis) → database buffer pool

#### Caching Strategies {p1}
> Patterns that define who reads and writes the cache relative to the database.
- **Cache-aside (lazy loading)**: the app checks the cache, loads from the DB on a miss, then populates; the most common pattern
- **Read-through**: the cache layer itself loads from the DB on a miss
- **Write-through**: write to cache and DB together; consistent, slower writes
- **Write-behind**: write to cache, flush to DB asynchronously; fast, can lose data
- **Refresh-ahead**: refresh popular keys before they expire
? Why is deleting the key on write usually safer than writing the new value into the cache?
```python
def get_listing(listing_id: int) -> dict:
    key = f"listing:{listing_id}"
    if (cached := redis.get(key)) is not None:
        return json.loads(cached)
    row = db.fetch_listing(listing_id)              # cache miss
    redis.set(key, json.dumps(row), ex=300)        # TTL as a safety net
    return row

def update_listing(listing_id: int, data: dict) -> None:
    db.update_listing(listing_id, data)
    redis.delete(f"listing:{listing_id}")          # invalidate, don't overwrite
```

#### Cache Invalidation {p1}
> Making cached data correct again after the source changes; famously one of the two hard problems. Each strategy trades freshness, complexity and load.
- **TTL** bounds staleness; always set one as a safety net
- **Explicit invalidation** on write; races can still re-populate stale data
- **Event-driven invalidation** via CDC or domain events across services
- **Versioned keys** (`user:42:v7`) sidestep deletion entirely

#### Stampedes & Hot Keys {p2}
> Two classic failure modes: a popular key expires and thousands of requests hit the database at once (thundering herd), or one key gets so much traffic it overloads a single cache node.
- **Request coalescing / single-flight**: one request recomputes, the others wait for its result
- **TTL jitter** and probabilistic early expiration spread refreshes out
- **Stale-while-revalidate**: serve the old value while refreshing in the background
- Hot keys: replicate them across nodes or add a small in-process L1 cache
? The homepage feed key (60 s TTL) expires at peak traffic. What happens to the database, and how do you prevent it?

#### Eviction Policies {p3}
> What a cache throws away when memory is full.
- **LRU**: evict the least recently used entry; the default almost everywhere
- **LFU**: evict the least frequently used; better for skewed popularity
- **W-TinyLFU** (Caffeine) combines recency and frequency for high hit rates
- Redis `maxmemory-policy`: `allkeys-lru`, `allkeys-lfu`, `volatile-ttl`, `noeviction`

#### Redis in Depth {p2}
> An in-memory data structure server used as cache, session store, rate limiter, queue, leaderboard and lock service. Its data types and one-command-at-a-time execution model are the key to using it safely.
- Data types: strings, hashes, lists, sets, sorted sets (leaderboards), streams, HyperLogLog, bitmaps
- Commands execute one at a time, so a slow `KEYS *` blocks everyone; use `SCAN`
- Atomic multi-step logic with `MULTI/EXEC` or Lua scripts
- Persistence: RDB snapshots and/or AOF; high availability with Sentinel or Redis Cluster (16,384 hash slots)
- Distributed locks are subtle; use fencing tokens when correctness really matters

### Databases {p1}
> Choosing, modelling, querying and operating persistent storage. Most backend performance problems and many outages trace back to the database: missing indexes, lock contention, connection exhaustion or a migration gone wrong.
- Model around access patterns, not only entities
- Relational by default; reach for NoSQL when a specific need justifies it
- Know your isolation level: many concurrency bugs live there

#### Indexes & Query Planning {p1}
> Indexes are auxiliary structures (mostly B+ trees) that let the database find rows without scanning the whole table. The query planner uses table statistics to choose between index scans, sequential scans and join strategies.
- **B+ tree** indexes serve equality and range queries; **hash** indexes only equality
- **Composite index** column order matters: equality columns first, then the range or sort column
- A **covering index** contains every column the query needs, so the table is never touched
- Every index slows writes and uses memory: index for real queries, not hypothetical ones
- In `EXPLAIN ANALYZE`, look for sequential scans on big tables, bad row estimates, and nested loops over large sets
? Why is an index on `(created_at, category_id)` nearly useless for the query below?
```sql
-- Query: latest active listings in a category
SELECT id, title, price FROM listings
WHERE category_id = 42 AND status = 'active'
ORDER BY created_at DESC
LIMIT 20;

-- Equality columns first, then the sort column
CREATE INDEX idx_listings_cat_status_created
  ON listings (category_id, status, created_at DESC);

EXPLAIN ANALYZE SELECT ...;   -- expect an Index Scan and no Sort node
```

#### Transactions & Isolation {p1}
> Transactions group operations into an all-or-nothing unit (ACID). Isolation levels define what concurrent transactions can see of each other, trading correctness for throughput.
- **Anomalies**: dirty read, non-repeatable read, phantom read, lost update, write skew
- **Read Committed** is the Postgres default; **Repeatable Read** is the MySQL InnoDB default; **Serializable** behaves as if transactions ran one at a time
- **MVCC**: readers see a consistent snapshot and don't block writers
- Prevent lost updates with `SELECT ... FOR UPDATE`, atomic `UPDATE ... SET stock = stock - 1`, or a version column
? Two buyers both read stock = 1 and both buy. Which query pattern or isolation level prevents overselling?
```sql
-- Optimistic concurrency with a version column
UPDATE listings
SET status = 'sold', version = version + 1
WHERE id = 123 AND version = 7;
-- 0 rows updated => someone else changed it first: reload, then retry or fail
```

#### SQL vs NoSQL {p1}
> NoSQL is a family, not one thing. Each type optimises for a particular access pattern, usually by giving up joins, flexible queries or strong consistency.
- **Document** (MongoDB, Firestore): nested JSON with flexible schema
- **Key-value** (DynamoDB, Redis): O(1) lookups by key; design everything around the partition key
- **Wide-column** (Cassandra, Bigtable, ScyllaDB): huge write throughput, query-first modelling
- **Graph** (Neo4j): relationship traversal
- **Search** (Elasticsearch/OpenSearch): inverted indexes for full text and facets
- **Distributed SQL** (Spanner, CockroachDB): SQL with horizontal scale and strong consistency
? When is DynamoDB single-table design a great fit, and when is it a trap?

#### Replication {p1}
> Keeping copies of data on several machines for availability, read scaling and locality. The core trade-off is write latency vs how stale replicas are allowed to be.
- **Leader-follower**: writes go to one leader, replicated sync or async to followers
- **Replication lag** causes read-your-own-writes bugs; route a user's reads to the leader for a short time after they write
- **Multi-leader**: writes accepted in several regions; needs conflict resolution
- **Leaderless / quorum** (Dynamo-style): with W + R > N, reads overlap the latest write
- Failover risks: split brain, and losing acknowledged writes under async replication
? A user edits their profile and the refreshed page shows the old data. Why, and what are two fixes?

#### Sharding & Partitioning {p2}
> Splitting data across several databases so each holds a subset, when one machine can't handle the size or write load. Powerful, but cross-shard queries, transactions and rebalancing get hard.
- **Range partitioning**: easy range scans, risk of hot ranges (e.g. the newest timestamps)
- **Hash partitioning**: even spread, no efficient range scans
- The **shard key** is close to irreversible: pick one that most queries include
- Cross-shard joins and transactions need application logic or a distributed database
- Exhaust vertical scaling, read replicas and caching first
~ Consistent Hashing

#### Connection Pooling {p2}
> Database connections are expensive (Postgres forks a process per connection). Pools reuse a fixed set; external poolers multiplex many app instances onto a few real connections.
- Pool size ≈ a small multiple of database cores, not thousands
- 100 pods × 20 connections = 2,000 connections, enough to exhaust Postgres
- **PgBouncer** in transaction mode multiplexes connections; watch session-level features
- Long transactions hold connections and locks, so keep them short

#### Zero-Downtime Migrations {p2}
> Changing schemas on a live system without locking tables or breaking running code. Old and new app versions run side by side during a deploy, so every step must work with both.
- **Expand → migrate → contract**: add the new column, dual-write, backfill, switch reads, then drop the old one
- Some DDL locks tables: use `CREATE INDEX CONCURRENTLY` (Postgres) or online schema tools (gh-ost, pt-online-schema-change)
- Never rename a column in a single step
- Backfill in small batches to avoid replication lag

#### ORMs & the N+1 Problem {p2}
> ORMs map rows to objects and speed up development, but hide the SQL they generate. The classic trap is lazily loading a relation inside a loop, which fires one query per row.
- Spot it in query logs or APM traces as hundreds of near-identical queries
- Fix with eager loading (`JOIN`, `include`, `select_related`, `prefetch_related`)
- Drop to raw SQL for reporting and complex queries
- Watch for `SELECT *` over-fetching and implicit transactions

#### Search Engines {p3}
> Dedicated engines like Elasticsearch and OpenSearch build inverted indexes for full-text search, relevance ranking, facets and autocomplete, which relational databases do poorly at scale.
- **Inverted index**: term → list of documents containing it
- Analyzers: tokenization, stemming, synonyms, language-specific rules
- Relevance: BM25 scoring, boosting, function scores; hybrid search adds vector similarity
- Usually a secondary index fed from the primary DB via CDC or events, so it is eventually consistent

### Async Processing & Messaging {p1}
> Moving work out of the request path and decoupling services with queues and event streams. It improves resilience and throughput, but brings eventual consistency, ordering and duplicate-delivery problems.
- Ask: does the user need the result right now? If not, make it async
- Assume every message can arrive twice, late, or out of order
- Queues distribute work; logs (streams) record history

#### Queues vs Event Streams {p1}
> Message queues (RabbitMQ, SQS) hand each message to one consumer and delete it after acknowledgement. Event streams (Kafka, Kinesis, Pulsar) append to a durable log that many consumer groups read independently and can replay.
- Queue: task distribution, per-message ack, competing consumers
- Stream: retained log, offsets, replay, many independent subscribers
- Kafka guarantees ordering only within a partition
- Fan-out: SNS → several SQS queues, or several Kafka consumer groups

#### Kafka Internals {p2}
> Kafka is a distributed, partitioned, replicated commit log. Its throughput comes from sequential disk writes, batching and zero-copy reads; its semantics come from partitions, offsets and consumer groups.
- **Topic → partitions**: the unit of parallelism and ordering; messages with the same key go to the same partition
- **Consumer group**: each partition is read by exactly one consumer in the group, so useful consumers ≤ partitions
- **Offsets** are committed per partition; commit after processing for at-least-once
- **Durability**: replication with in-sync replicas; `acks=all` plus `min.insync.replicas`
- **Rebalancing** pauses consumption when members join or leave; cooperative rebalancing reduces the pause
? All events for one order must be processed in sequence. How do you choose the message key?

#### Delivery Semantics {p1}
> Guarantees about how many times a message gets processed. True exactly-once delivery across independent systems isn't achievable in general; what you can build is at-least-once delivery plus idempotent processing.
- **At-most-once**: may lose messages (ack before processing)
- **At-least-once**: may duplicate (ack after processing); the usual default
- **Effectively-once** = at-least-once + idempotent consumer (dedupe by message ID, upserts)
- Kafka's exactly-once (transactions) covers read-process-write loops inside Kafka
? Your consumer charges a card, then crashes before committing the offset. What happens on restart, and how do you make it safe?
~ Idempotency

#### Transactional Outbox {p2}
> Solves the dual-write problem: you can't atomically commit a database transaction and publish a message. Instead, write the event to an outbox table in the same transaction and let a relay publish it.
- Without it: the commit succeeds but publish fails, so other services never hear; or publish succeeds and the commit rolls back, a phantom event
- The relay polls the table or tails the transaction log via CDC (Debezium)
- Consumers still need idempotency, because the relay can publish twice
~ Change Data Capture
```sql
BEGIN;
  UPDATE orders SET status = 'PAID' WHERE id = 991;
  INSERT INTO outbox (id, aggregate_id, type, payload)
  VALUES (gen_random_uuid(), 991, 'OrderPaid', '{"orderId": 991}');
COMMIT;
-- A relay reads new outbox rows (or the WAL via Debezium),
-- publishes them to Kafka, then marks them as sent.
```

#### Sagas & Distributed Transactions {p2}
> A business transaction that spans services can't use one ACID transaction. A saga splits it into local transactions, with compensating actions that undo earlier steps when a later one fails.
- **Choreography**: services react to each other's events; loosely coupled, harder to trace
- **Orchestration**: a coordinator (Temporal, AWS Step Functions) drives the steps; easier to reason about
- Compensation isn't a rollback: a refund is a new, visible action
- **Two-phase commit** gives atomicity but blocks if the coordinator fails; rare between microservices

#### Event Sourcing & CQRS {p3}
> Event sourcing stores every state change as an immutable event and derives current state by replaying them. CQRS separates the write model from read models optimised for queries. Often mentioned together, rarely both needed.
- Full audit trail and time travel; rebuild read models whenever you like
- Costs: event schema evolution, snapshots, eventually consistent reads
- CQRS alone (projections or read replicas) is useful without event sourcing
- Good fits: ledgers, order lifecycles, collaborative editing

#### Background Jobs & Scheduling {p2}
> Workers that process tasks off the request path (emails, image processing, reports) and schedulers that run recurring work. Simple to start, subtle to run reliably.
- Tools: Sidekiq, Celery, BullMQ, Temporal, Kubernetes CronJobs
- Make jobs idempotent; retry with exponential backoff and jitter
- **Dead-letter queues** hold poison messages for inspection
- A cron running on every replica runs N times: use leader election or a distributed lock

### Architecture & Design {p1}
> How code and services are divided and where the boundaries go. Good architecture makes the common change cheap; bad architecture makes every change touch five teams.
- Boundaries should follow the business domain, not technical layers
- Start with a well-structured monolith; split when team or scaling pain demands it
- Every architectural choice is a trade-off: write down why (ADR)

#### Monolith vs Microservices {p1}
> A monolith deploys as one unit; microservices split functionality into independently deployable services that own their data. Microservices mostly solve organisational scaling, and they charge a large operational tax for it.
- Monolith: simple deploys, in-process calls, easy refactors; risk of a big ball of mud
- Microservices: independent deploys and scaling, team autonomy; cost is network failures, distributed data and observability
- **Modular monolith**: strict internal module boundaries in one deployable, often the sweet spot
- Warning sign: a "distributed monolith" where services must be deployed together
? What signals would make you split a service out of a monolith?

#### Domain-Driven Design {p2}
> A way to model complex business domains: a shared language with domain experts, explicit boundaries between subdomains, and aggregates that protect business invariants.
- **Bounded context**: a boundary inside which a model and its terms stay consistent
- **Ubiquitous language**: code uses the same words as the business
- **Aggregates**: consistency boundaries; one transaction changes one aggregate
- **Context mapping**: how contexts integrate (anti-corruption layer, shared kernel, published language)

#### Clean & Hexagonal Architecture {p2}
> Keeping business logic independent of frameworks, databases and delivery mechanisms by depending on abstractions (ports) implemented by adapters.
- Dependencies point inward: the domain knows nothing about HTTP or SQL
- **Ports & adapters**: swap Postgres for an in-memory repository in tests
- Avoid ceremony: thin layers for simple CRUD, a rich domain only where rules are complex
~ iOS Architecture Patterns

#### Resilience Patterns {p1}
> Techniques that stop one slow or failing dependency from cascading into a full outage.
- **Timeouts** on every network call; no timeout means resources held forever
- **Retries** with exponential backoff and jitter, only for idempotent operations, within a retry budget
- **Circuit breaker**: after repeated failures, fail fast for a cool-down period, then probe
- **Bulkheads**: separate pools so one dependency can't exhaust every thread or connection
- **Fallbacks**: cached or default responses while a dependency is down
? Why can naive retries turn a short blip into a full outage?
```python
import random, time

def call_with_retry(fn, attempts=4, base=0.1, cap=2.0):
    for i in range(attempts):
        try:
            return fn(timeout=1.0)
        except (TimeoutError, ServiceUnavailable):
            if i == attempts - 1:
                raise
            # "Full jitter" backoff, adapted from the AWS Architecture Blog:
            # https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/
            time.sleep(random.uniform(0, min(cap, base * 2 ** i)))
```

#### Service Discovery & Mesh {p3}
> In dynamic environments, services find each other through a registry or DNS. A service mesh moves networking concerns (mTLS, retries, traffic splitting, telemetry) into proxies next to each service.
- Kubernetes Services and DNS cover most discovery needs
- Meshes: Istio, Linkerd, Cilium; Envoy is the common data plane
- Gains: uniform mTLS, retries, canaries and golden metrics without code changes
- Costs: extra latency, complexity, and another control plane to run

#### Serverless {p3}
> Functions or containers that scale to zero and bill per invocation (AWS Lambda, Cloud Run, Cloudflare Workers). Great for spiky, event-driven work, with constraints around cold starts, execution limits and connection handling.
- Cold starts hurt latency-sensitive paths; mitigate with provisioned concurrency or lighter runtimes
- Many short-lived instances can exhaust DB connections; use a proxy (RDS Proxy) or HTTP-based databases
- Vendor lock-in and local testing friction
- Strong fits: webhooks, file processing, scheduled jobs, glue code

### Infrastructure & Delivery {p1}
> Turning code into running, reproducible, safely deployed systems. Backend engineers are expected to understand containers, orchestration and pipelines even when a platform team exists.
- Everything as code: infrastructure, config, pipelines
- Small, frequent, reversible deploys
- Build one immutable artifact and promote it across environments

#### Containers (Docker) {p1}
> Containers package an app with its dependencies into an image that runs the same everywhere. They are ordinary processes isolated with Linux namespaces and resource-limited with cgroups, not virtual machines.
- Images are layered: order Dockerfile steps so dependencies are cached before source code
- **Multi-stage builds** keep the runtime image small
- Run as non-root, pin base images, scan for CVEs
- Make your runtime respect cgroup limits (JVM heap, Node heap, Go `GOMEMLIMIT`)
```dockerfile
# Build stage
FROM golang:1.23 AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download                # cached until dependencies change
COPY . .
RUN CGO_ENABLED=0 go build -o /app ./cmd/api

# Runtime stage: tiny, no shell, non-root
FROM gcr.io/distroless/static:nonroot
COPY --from=build /app /app
ENTRYPOINT ["/app"]
```

#### Kubernetes {p1}
> A container orchestrator that continuously reconciles the cluster's actual state toward a declared desired state: scheduling pods, restarting failures, rolling out versions and routing traffic.
- **Pod** → **Deployment** (replicas and rollouts) → **Service** (stable virtual IP and DNS) → **Ingress / Gateway API** (HTTP routing)
- **Requests vs limits**: requests drive scheduling; going over the memory limit means OOMKilled, CPU limits mean throttling
- **Probes**: liveness, readiness and startup
- ConfigMaps, Secrets, HPA, PodDisruptionBudgets
- The core mental model: controllers running reconciliation loops
? A pod keeps restarting with exit code 137. What is happening?

#### CI/CD & Deployment Strategies {p1}
> Pipelines that build, test and ship every change automatically, and rollout strategies that limit the blast radius of a bad release.
- **Rolling**: replace instances gradually
- **Blue-green**: switch traffic between two full environments; instant rollback
- **Canary**: 1% → 10% → 100% while watching error and latency metrics
- **Feature flags** decouple deploying code from releasing features
- **GitOps** (Argo CD, Flux): the cluster continuously syncs from a Git repo

#### Infrastructure as Code {p2}
> Defining cloud resources (networks, databases, clusters, IAM) in versioned code instead of console clicks, so environments are reproducible and changes get reviewed.
- **Terraform / OpenTofu**: declarative, `plan` then `apply`; the state file is critical (remote, locked)
- **Pulumi / AWS CDK**: infrastructure in general-purpose languages
- Drift detection catches manual changes
- Reusable modules; separate state per environment

#### Cloud Building Blocks {p2}
> The primitives every cloud offers under different names. Knowing the categories lets you move between AWS, GCP and Azure quickly.
- **Compute**: VMs, managed Kubernetes (EKS, GKE), serverless
- **Networking**: VPCs, subnets, security groups, NAT, private connectivity
- **Storage**: object (S3, GCS), block and file; managed databases (RDS, Cloud SQL, Spanner)
- **IAM**: least privilege, roles over long-lived keys, workload identity
- Cost awareness: egress fees, idle resources, right-sizing

### Observability & Reliability {p1}
> Knowing what your system is doing in production and keeping it inside reliability targets. You can't fix what you can't see, and you can't prioritise reliability until you agree how reliable is reliable enough.
- Instrument before you need it
- Alert on user-facing symptoms; debug with causes
- Reliability is a feature with a budget

#### Logs, Metrics, Traces {p1}
> The three main telemetry signals. Metrics tell you something is wrong, traces tell you where, logs tell you why.
- **Metrics**: cheap aggregated numbers (Prometheus); RED (Rate, Errors, Duration) for services, USE (Utilization, Saturation, Errors) for resources
- **Structured logs** (JSON) carrying request and trace IDs; avoid high-volume debug logging in production
- **Distributed tracing**: spans across services linked by trace context (W3C `traceparent`)
- **OpenTelemetry** is the vendor-neutral standard for all three
- Watch **label cardinality**: a `user_id` metric label explodes storage

#### SLIs, SLOs & Error Budgets {p1}
> An SLI measures user experience (e.g. % of requests served under 300 ms). An SLO sets the target (99.9% over 30 days). The error budget is the allowed unreliability, used to balance shipping speed against stability.
- 99.9% over 30 days ≈ 43 minutes of budget; 99.99% ≈ 4.3 minutes
- Use percentiles (p95, p99), not averages: averages hide the users having a bad time
- **Burn-rate alerts**: page when the budget would run out in hours, open a ticket when in days
- Budget exhausted → freeze risky launches and invest in reliability
? Average latency is 80 ms but users complain. What would p99 tell you?

#### Incident Response {p2}
> How teams detect, mitigate and learn from production failures. Mitigate first, find the root cause later.
- Roles: incident commander, communications lead, operations
- Mitigate fast: roll back, turn off a flag, shed load, fail over
- **Blameless postmortems**: timeline, contributing factors, action items with owners
- Runbooks for known failure modes; game days to practise

#### Performance & Load Testing {p2}
> Measuring how a system behaves under expected and extreme load before users find out.
- Tools: k6, Gatling, Locust, JMeter, vegeta
- Types: load (expected), stress (beyond capacity), soak (hours long, finds leaks), spike
- Beware **coordinated omission**: closed-loop tools under-report latency when the server stalls
- Profile hot paths: CPU flame graphs, allocation profiles, lock contention

### Backend Security {p1}
> Protecting data and systems from misuse. Most real breaches have boring causes: broken authorization, leaked secrets, injection and unpatched dependencies.
- Authentication is who you are; authorization is what you may do; most bugs are in the second
- Never trust the client, including your own mobile app
- Defense in depth: no single control should be the only barrier

#### Sessions vs Tokens {p1}
> How a server knows who is calling. Server-side sessions keep state and hand the client an opaque ID; tokens like JWTs carry signed claims the server can verify without a lookup.
- **Sessions**: easy revocation, need a shared store across instances
- **JWT**: stateless verification, hard to revoke, so keep access tokens short-lived (5–15 min) and pair them with refresh tokens
- JWT pitfalls: accepting `alg: none`, mixing up HS256/RS256 keys, putting secrets in the payload (it is only base64)
- Hash passwords with Argon2id or bcrypt, never a plain SHA-256
- **Passkeys (WebAuthn)** remove passwords and resist phishing

#### OAuth 2.0 & OpenID Connect {p1}
> OAuth 2.0 is a delegation framework that lets an app get limited access to an API on a user's behalf. OpenID Connect adds an identity layer (the ID token) on top; it's what "Sign in with Google / Apple" uses.
- **Authorization Code + PKCE** is the right flow for web, mobile and single-page apps
- Access token (call APIs) ≠ ID token (who signed in) ≠ refresh token (get new access tokens)
- Scopes limit what a token can do
- The implicit flow and password grant are deprecated
? Why does a mobile app need PKCE even though it uses the authorization code flow?

#### Authorization Models {p1}
> Deciding whether an authenticated caller may perform an action on a resource. Broken object-level authorization (IDOR) tops the OWASP API Security Top 10.
- **RBAC**: permissions granted through roles
- **ABAC**: policies over attributes (user region, resource owner, time of day)
- **ReBAC**: relationship-based, from Google Zanzibar (OpenFGA, SpiceDB)
- Check ownership on every object access: `GET /orders/124` must confirm the order belongs to the caller
- Centralise policy (OPA, Cedar) when rules spread across services

#### OWASP Top Risks {p1}
> The most common and damaging web and API vulnerabilities, catalogued by OWASP. Knowing them is the baseline for any backend engineer.
- **Injection** (SQL, NoSQL, OS command): parameterised queries, never string concatenation
- **SSRF**: the server fetches an attacker-chosen URL and reaches internal endpoints such as cloud metadata; allowlist destinations
- **Broken access control / IDOR**
- **Mass assignment**: binding request JSON straight onto models (`"isAdmin": true`)
- **Vulnerable dependencies**: automated scanning (Dependabot, Snyk) and SBOMs

#### Secrets & Transport Security {p2}
> Keeping credentials out of code and encrypting data in transit and at rest.
- Keep secrets in a manager (Vault, AWS Secrets Manager, GCP Secret Manager), never in Git or images
- Rotate keys; prefer short-lived credentials through workload identity
- **TLS everywhere**; **mTLS** between services for zero-trust networks
- Encrypt at rest with KMS-managed keys; envelope encryption for sensitive fields
