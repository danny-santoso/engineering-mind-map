## Data
> Data work turns raw events and records into decisions and products: pipelines that move and transform data reliably, warehouses that make it queryable, metrics and experiments that guide the product, and ML models that power features like search and recommendations.
- **Roles:** data engineer (pipelines, platform), analytics engineer (models, metrics), data analyst (insights), data scientist (experiments, models), ML engineer (production ML)
- **Typical stack:** SQL, Python, a warehouse (BigQuery, Snowflake), dbt, Airflow or Dagster, Kafka, Spark, a BI tool (Looker, Tableau)
- **Suggested order:** analytical SQL → data modelling → pipelines and orchestration → metrics → experimentation → distributed processing → ML
- **Core mindset:** data is only useful when people trust it; definitions and quality matter more than volume

### Data Modelling & Warehousing {p1}
> Structuring data for analytics. Analytical workloads scan billions of rows across a few columns, so they need different storage and modelling than transactional apps.
- OLTP serves the app; OLAP answers questions
- Model for how people query, with an explicit grain
- Columnar storage plus partitioning makes scans fast and cheap

#### OLTP vs OLAP {p1}
> OLTP systems (Postgres, MySQL) handle many small reads and writes with row-oriented storage. OLAP systems (BigQuery, Snowflake, ClickHouse) handle large analytical scans with columnar storage and massively parallel execution.
- Row store: fetch whole records quickly
- Column store: read only the needed columns, with heavy compression
- Never run heavy analytics against the production OLTP database
- HTAP systems try to serve both workloads

#### Dimensional Modelling {p1}
> Kimball-style modelling with fact tables (measurable events) and dimension tables (descriptive context). The star schema is still the backbone of most BI.
- **Grain**: what one row of a fact table represents; define it first
- Facts: transactions, events, periodic snapshots; dimensions: user, listing, category, date
- Star (denormalised dimensions) vs snowflake (normalised dimensions)
- Wide denormalised tables (one big table) are common in columnar warehouses

#### Slowly Changing Dimensions {p2}
> Strategies for dimension attributes that change over time, like a user's city or a listing's category.
- **Type 1**: overwrite, keeping no history
- **Type 2**: add a new row with `valid_from` / `valid_to`, keeping full history
- Type 2 lets you report "as it was at the time"
- dbt snapshots implement Type 2

#### Columnar Formats & Partitioning {p1}
> File formats and table layouts that make analytical queries fast and cheap.
- **Parquet / ORC**: columnar, compressed, with min/max statistics for skipping data
- **Partitioning** (usually by date) limits scanned data; **clustering** sorts within partitions
- The small-files problem: thousands of tiny files kill performance
- BigQuery on-demand pricing bills by bytes scanned, so select columns and filter partitions
? Why does `SELECT *` on a wide BigQuery table cost so much more than selecting three columns?

#### Lakes, Warehouses & Lakehouses {p2}
> A warehouse stores structured data with managed compute. A data lake stores raw files cheaply in object storage. A lakehouse adds table formats with ACID transactions on top of the lake.
- Open table formats: **Apache Iceberg**, Delta Lake, Hudi (ACID, schema evolution, time travel)
- Storage and compute scale separately
- Medallion layers: bronze (raw) → silver (cleaned) → gold (business-ready)
- Engines such as Spark, Trino, Snowflake and BigQuery read open formats

### Data Pipelines & Engineering {p1}
> Moving data from sources (app databases, event streams, third-party APIs) into analytical stores and transforming it, reliably, repeatably and observably.
- Pipelines must be idempotent and backfillable
- Orchestrate dependencies instead of chaining cron jobs
- Data quality checks are tests for data

#### ETL vs ELT {p1}
> ETL transforms data before loading it into the warehouse. ELT loads raw data first and transforms it inside the warehouse with SQL, now the dominant pattern thanks to cheap, scalable warehouses.
- Ingestion: Fivetran, Airbyte, custom connectors
- ELT keeps raw data around for reprocessing
- Transformations as version-controlled SQL (dbt)
- Reverse ETL pushes modelled data back into operational tools

#### Batch vs Streaming {p1}
> Batch processes bounded chunks of data on a schedule (hourly, daily). Streaming processes unbounded data continuously with low latency. Most companies need mostly batch plus a few streaming use cases.
- Batch: simpler, cheaper, easy to backfill
- Streaming: fraud detection, real-time dashboards, triggered notifications
- Lambda architecture (batch + speed layer) vs Kappa (streaming only)
- Micro-batching blurs the line

#### Orchestration {p1}
> Schedulers that run pipelines as DAGs of tasks with dependencies, retries, alerting and backfills.
- **Airflow**: mature, Python DAGs, task-centric
- **Dagster**: asset-centric, with strong typing and lineage
- Prefect, Argo Workflows, managed cloud options
- Make tasks idempotent: re-running a date partition yields the same result

#### dbt & Analytics Engineering {p1}
> dbt brings software engineering to SQL transformations: modular models, dependencies via `ref()`, tests, documentation and lineage.
- Layers: staging → intermediate → marts
- **Incremental models** process only new data
- Tests: `unique`, `not_null`, `relationships`, custom tests
- Docs and a lineage graph generated from the code
```sql
-- models/marts/fct_orders.sql
{{ config(
    materialized = 'incremental',
    unique_key = 'order_id',
    partition_by = {'field': 'order_date', 'data_type': 'date'}
) }}

select
  o.order_id,
  o.buyer_id,
  o.created_at,
  date(o.created_at) as order_date,
  o.amount_sgd
from {{ ref('stg_orders') }} as o
{% if is_incremental() %}
  -- only rows newer than what's already in this table
  where o.created_at > (select max(created_at) from {{ this }})
{% endif %}
```

#### Change Data Capture {p2}
> Streaming row-level changes from a database's transaction log (Postgres WAL, MySQL binlog) to other systems, without polling or dual writes.
- Debezium with Kafka Connect is the common open-source stack
- Captures inserts, updates and deletes in commit order
- Feeds warehouses, search indexes, caches, and the outbox pattern
- Schema changes need care (schema registry, compatibility rules)
~ Transactional Outbox

#### Data Quality & Contracts {p2}
> Detecting and preventing bad data before it reaches dashboards and models.
- Checks: freshness, volume, schema, nulls, uniqueness, distribution shifts
- Tools: dbt tests, Great Expectations, Soda, Monte Carlo
- **Data contracts**: producers commit to the schema and meaning of their events and tables
- Fail the pipeline or quarantine data when critical checks fail

#### Event Tracking Design {p2}
> Designing the product analytics events that apps emit. Bad tracking is the root cause of most untrustworthy metrics.
- Consistent naming (`object_action`: `listing_viewed`, `chat_started`)
- Schema registry and validation at ingestion
- Common properties: user ID, session ID, platform, app version, client and server timestamps
- Version events; never silently change what one means

### Distributed Data Processing {p2}
> Processing datasets too large for one machine by splitting the work across a cluster. Partitioning and shuffles are the key to fast, cheap jobs.
- Move computation to the data
- Shuffles are the expensive part
- Skew is the most common performance killer

#### Spark {p2}
> The dominant distributed engine for batch (and micro-batch streaming). Lazy DataFrame transformations are optimised into a physical plan and executed across executors.
- Transformations are lazy; actions trigger execution
- **Narrow** transformations (map, filter) vs **wide** ones (groupBy, join) that shuffle data
- Catalyst optimiser and Adaptive Query Execution
- **Broadcast joins** avoid shuffles when one side is small
- Tune partition counts, executor memory and spill

#### Stream Processing {p2}
> Continuous computation over event streams with Apache Flink, Kafka Streams or Spark Structured Streaming.
- **Event time vs processing time**
- **Windows**: tumbling, sliding, session
- **Watermarks** decide when a window is complete and how late data is handled
- Stateful processing with checkpoints for exactly-once state
? A phone that was offline for two hours sends its events now. Which window do they belong to?

#### Data Skew & Shuffles {p3}
> When a few keys hold most of the data, one task does most of the work while the rest sit idle.
- Symptom: one task runs 100× longer than the median
- Fixes: salting hot keys, AQE skew-join handling, pre-aggregation
- Null or default keys are a classic culprit

### Analytical SQL {p1}
> SQL beyond SELECT and JOIN: the patterns analysts and data engineers use every day to compute funnels, retention and rankings efficiently.
- Window functions replace most self-joins
- Know your engine's cost model
- Readable CTEs beat clever nesting

#### Window Functions {p1}
> Compute values across rows related to the current row without collapsing them: rankings, running totals, previous and next values.
- `ROW_NUMBER`, `RANK`, `DENSE_RANK` for top-N per group
- `LAG` / `LEAD` for time between events
- Running totals with `SUM(...) OVER (ORDER BY ... ROWS BETWEEN ...)`
- `QUALIFY` (BigQuery, Snowflake) filters on window results
```sql
-- Each seller's latest listing, and days since their previous one
SELECT
  seller_id,
  listing_id,
  created_at,
  DATE_DIFF(
    DATE(created_at),
    DATE(LAG(created_at) OVER (PARTITION BY seller_id ORDER BY created_at)),
    DAY
  ) AS days_since_prev
FROM listings
WHERE status != 'deleted'
QUALIFY ROW_NUMBER() OVER (PARTITION BY seller_id ORDER BY created_at DESC) = 1;
```

#### Funnels, Cohorts & Retention {p1}
> The core product analytics queries: how users move through steps, and how many come back over time.
- Funnels: ordered steps per user within a time window
- Cohorts grouped by first-activity week or month
- Retention curves: N-day vs unbounded retention
- Sessionisation with gaps-and-islands logic

#### Warehouse Query Performance {p2}
> Columnar MPP engines reward different habits than OLTP databases.
- Filter on partition columns, and don't wrap them in functions
- Select only the columns you need
- Pre-aggregate in models instead of in every dashboard query
- Approximate functions (`APPROX_COUNT_DISTINCT`, HyperLogLog) for huge cardinalities
- Read the plan: slot time, bytes shuffled, skewed stages

### Analytics & Metrics {p1}
> Turning data into trusted numbers that people make decisions with. The hard part isn't the chart; it's agreeing what a metric means and keeping it consistent everywhere.
- One definition per metric, in one place
- Every metric needs an owner
- Metrics should drive decisions, not decorate dashboards

#### Metric Design {p1}
> Choosing and defining metrics that reflect real value and resist gaming.
- A **North Star** metric plus input metrics that teams can move
- Guardrail metrics catch harm (crash rate, refunds, latency)
- Ratio metrics need a clear numerator, denominator and unit of analysis
- Leading vs lagging indicators

#### Semantic Layer & Metrics Store {p2}
> A layer that defines metrics and dimensions once (LookML, dbt Semantic Layer, Cube) so every dashboard, notebook and tool computes them the same way.
- Prevents "three different revenue numbers"
- Governs joins and aggregation rules
- Enables self-serve analysis without hand-written SQL

#### BI & Visualisation {p2}
> Tools and practices for dashboards people actually use: Looker, Tableau, Metabase, Superset, Power BI.
- Start from the question and the decision, then pick the chart
- Summary first, detail on demand
- Annotate changes: launches, incidents, tracking bugs
- Balance cost and freshness: extracts vs live queries

### Experimentation & Statistics {p1}
> A/B testing and causal inference: measuring whether a change actually caused an effect rather than just correlating with it. Statistical literacy keeps you from shipping noise.
- Randomisation is what turns correlation into causation
- Decide sample size and metrics before launching
- Most experiments show no significant effect, and that's normal

#### A/B Testing Fundamentals {p1}
> Randomly assign users to control and treatment, measure a primary metric, and test whether the difference is larger than chance would explain.
- **Hypothesis**, primary metric, guardrails, minimum detectable effect (MDE)
- **Power analysis** sets sample size (commonly 80% power at α = 0.05)
- A p-value is the probability of data at least this extreme if there were no true effect, not the probability the treatment works
- Confidence intervals show effect size and uncertainty together
- Randomise and analyse at the same unit: user, session or device
? A test shows p = 0.03 and +8% after two days. Do you ship? What do you check first?

#### Experiment Pitfalls {p1}
> Ways experiments mislead even when the arithmetic is right.
- **Peeking**: checking repeatedly and stopping at significance inflates false positives (use sequential testing if you must look)
- **Sample Ratio Mismatch**: a 50/50 split arriving as 52/48 means assignment or logging is broken
- **Novelty and primacy effects**: early behaviour isn't steady state
- **Multiple comparisons**: test 20 metrics and one will look significant by chance
- **Interference** in marketplaces: buyers and sellers interact across groups

#### Variance Reduction & Advanced Designs {p2}
> Techniques that reach conclusions faster with fewer users, and designs for when simple randomisation breaks.
- **CUPED** uses pre-experiment data to cut variance
- Stratification and covariate adjustment
- Bayesian analysis for intuitive probability statements
- Switchback and cluster randomisation for marketplace interference

#### Causal Inference without Experiments {p3}
> Estimating effects when you can't randomise.
- **Difference-in-differences**
- **Regression discontinuity**
- **Synthetic control**
- Propensity score matching; instrumental variables
- The assumptions are everything: state them explicitly

### Machine Learning {p2}
> Building models that learn patterns from data to predict, rank or generate. In product companies the most valuable ML is often search ranking, recommendations, fraud detection and pricing, and it lives or dies on data quality and evaluation.
- Start with a baseline: a heuristic or a simple model
- Most effort goes into data and features, not algorithms
- Offline metrics must correlate with online impact

#### ML Fundamentals {p2}
> The concepts behind every supervised model.
- Train / validation / test splits; time-based splits for temporal data
- **Overfitting** and the bias–variance trade-off; regularisation
- **Data leakage**: features that wouldn't exist at prediction time
- Cross-validation and hyperparameter tuning

#### Model Families {p2}
> Which kinds of models suit which problems.
- Linear and logistic regression: interpretable baselines
- **Gradient-boosted trees** (XGBoost, LightGBM): the default for tabular data
- Neural networks for images, text, sequences and embeddings
- Clustering (k-means) and dimensionality reduction (PCA, UMAP) for unsupervised work

#### Evaluation Metrics {p2}
> Measuring model quality in ways that match the business problem.
- Classification: precision, recall, F1, ROC-AUC; PR-AUC suits imbalanced classes like fraud
- Regression: MAE, RMSE, MAPE
- Ranking: NDCG, MAP, recall@k
- Calibration: do predicted probabilities match observed frequencies?

#### Search & Recommendations {p2}
> The core ML systems of marketplaces and content apps: retrieve candidates, rank them, then re-rank for business rules.
- **Two stages**: candidate generation (ANN over embeddings, collaborative filtering) → ranking model
- Matrix factorisation, two-tower models
- Cold start for new users and new items
- Feedback loops and popularity bias; exploration vs exploitation

#### Feature Engineering {p3}
> Turning raw data into model inputs.
- Aggregations over time windows (views in the last 7 days)
- Encoding categoricals: one-hot, target encoding, embeddings
- Handling missing values and outliers
- Point-in-time correctness to avoid leakage

### MLOps & AI Engineering {p2}
> Running ML in production: serving predictions, monitoring them and retraining, plus the newer discipline of building products on large language models.
- A model in a notebook isn't a product
- Monitor data, not just uptime
- LLM features need evaluation as rigorous as classic ML

#### Model Serving {p2}
> Delivering predictions to the product in batch or online.
- **Batch**: precompute scores on a schedule (cheap, can be stale)
- **Online**: a low-latency API (needs fresh features and fast models)
- Feature stores (Feast, Tecton) keep training and serving features consistent, avoiding training-serving skew
- Shadow deployments and A/B tests for model rollouts

#### Monitoring & Drift {p2}
> Models degrade as the world changes.
- **Data drift**: the input distribution shifts
- **Concept drift**: the relationship between inputs and target shifts
- Track prediction distributions, feature null rates and business KPIs
- Retrain on a schedule or when drift crosses a threshold

#### LLMs, Embeddings & RAG {p2}
> Building with large language models: embeddings for semantic similarity, retrieval-augmented generation to ground answers in your own data, and tool use for taking actions.
- **Embeddings** + vector search (pgvector, Pinecone, Vertex AI Vector Search) for semantic search
- **RAG**: retrieve relevant chunks → add them to the context → generate; chunking and retrieval quality dominate results
- **Evals**: test sets, LLM-as-judge, human review; track regressions on every prompt change
- Manage cost, latency and guardrails (PII, prompt injection)

### Data Governance & Privacy {p2}
> Making data discoverable, trustworthy and legally compliant. Increasingly a first-class engineering concern, especially when operating across several countries' privacy laws.
- Know where personal data lives
- Least-privilege access to data
- Lineage answers "what breaks if this changes?"

#### Privacy & Compliance {p2}
> Laws such as the EU's GDPR, Singapore's PDPA and Indonesia's PDP Law govern how personal data is collected, used, stored and deleted.
- Data minimisation and purpose limitation
- Rights of access and deletion require knowing every copy of the data
- Pseudonymisation, salted hashing, tokenisation
- Enforce retention policies inside pipelines

#### Catalog, Lineage & Access {p3}
> Tools and practices for finding data and controlling who can see it.
- Catalogs: DataHub, Amundsen, Dataplex, Unity Catalog
- Column-level lineage from dbt and query logs
- Column- and row-level security, policy tags, masking
- An owner and an SLA for every important dataset

#### Data Mesh {p3}
> An organisational approach where domain teams own and publish their data as products, supported by a self-serve platform and federated governance.
- Domain ownership instead of one central bottleneck team
- Data as a product: documented, reliable, discoverable
- Needs a mature platform and standards; it's not a tool you buy
