## Data
> Paths for turning raw data into decisions: querying, cleaning, analysing and visualising data, and applying statistics and machine learning to business problems.
- **Analyst vs scientist**: analysts explain what happened and why; data scientists also model and predict
- **Shared core**: SQL, Python and Data Analysis Fundamentals appear in both paths
- **Main tools**: SQL, pandas, Matplotlib and Seaborn, Streamlit, spreadsheets and BI dashboards, PySpark
| Path | Courses |
| --- | --- |
| Data Scientist | 7 |
| Data Analyst | 5 |

### Data Scientist {p1}
> Data science foundations, SQL and Python, machine learning, data analysis and the maths behind it, ending with industry case studies, PySpark and the cloud. 7 courses.
| Step | Course | Level |
| --- | --- | --- |
| 1 | Data Science Fundamentals | Foundation |
| 2 | Structured Query Language (SQL) Fundamentals | Foundation |
| 3 | Getting Started with Python Programming | Foundation |
| 4 | Machine Learning for Beginners | Beginner |
| 5 | Data Analysis Fundamentals | Intermediate |
| 6 | Mathematics for Data Science | Intermediate |
| 7 | Applied Data Science | Advanced |

#### Data Science Fundamentals {p1} {#course-data-science-fundamentals}
> A first tour of the data science field: what data is, the workflow from question to insight, the tooling, and where machine learning fits. After it you can describe the role, pick tools for a task and plan a portfolio. (Foundation level.)
- Data science is a loop: ask a question, collect, clean, explore, model, communicate, then iterate.
- Roles differ: data analyst (describe), data scientist (predict, experiment), data engineer (pipelines).
- Python, SQL and notebooks are the core toolkit; ML is one tool among several, not the whole job.
- Most of the time goes into framing the question and preparing data, not into choosing algorithms.
- Reproducibility and honest communication of uncertainty separate professional work from a demo.
- **Final output:** a portfolio plan (projects, GitHub, write-ups) for entering the job market.
? Why is a clean, well-framed question usually worth more than a fancier model?
= The best model cannot rescue the wrong question. A well-framed question defines the target, data, metric and decision, and clean data removes errors that no algorithm can fix, while extra model complexity usually adds only marginal accuracy.

##### Data and Its Value {p1}
> Data becomes valuable when it is turned into decisions. This module introduces the kinds of data you will meet, where data comes from, and why quality and context decide whether it is an asset or a liability. The sub-topics move from the shape of data, to its origin, to the scale and quality problems that shape the architecture.
- Structured (tables), semi-structured (JSON, logs) and unstructured (text, images) data need different tools.
- Quantitative data is numeric; qualitative is categorical or free text.
- Sources: transactional systems, APIs, sensors, surveys, web scraping.
- Data volume, velocity and variety (the "3 Vs") shape the architecture you choose.
- Data without context or quality is a liability: garbage in, garbage out.
- Value appears only when a number changes a decision, so always connect data to an action.
| Kind | Example | Typical tool |
| --- | --- | --- |
| Structured | Orders table | SQL, pandas |
| Semi-structured | JSON events, logs | `json_normalize`, document stores |
| Unstructured | Reviews, photos | NLP, computer vision |

```python
import pandas as pd

# The same fact as structured rows vs semi-structured JSON
rows = pd.DataFrame({"user": ["a", "b"], "spend": [12.5, 40.0]})
events = [{"user": "a", "event": "click", "meta": {"page": "home"}}]

print(rows.dtypes)                      # numeric column -> quantitative
print(pd.json_normalize(events))        # flatten nested JSON into columns
```

###### Structured, Semi-Structured and Unstructured Data {p1}
> Data is classified by how much schema it carries. Structured data fits rows and typed columns, so it can be queried directly with SQL. Semi-structured data such as JSON or logs has tags and nesting but no fixed table shape, so it is usually flattened first. Unstructured data (free text, images, audio) has no schema at all and needs feature extraction before analysis. The common mistake is forcing everything into one tool instead of matching the tool to the shape.
- Structured: relational tables, CSV with a consistent header; each column has one type.
- Semi-structured: JSON, XML, server logs; keys may be missing or nested per record.
- Unstructured: text, images, audio, video; roughly 80 percent of the world's data by volume.
- `pd.json_normalize` turns nested JSON into a flat DataFrame with dotted column names.
- Quantitative data (numbers) supports arithmetic; qualitative (categories, text) supports counting and grouping.
- Categorical codes like 1/2/3 are still qualitative: averaging them is meaningless.
? Is a customer satisfaction score from 1 to 5 quantitative or qualitative, and what can you safely compute on it?
= **Qualitative**, specifically ordinal: the numbers are ordered labels and the gaps between them are not guaranteed equal. Counts, proportions per level, the mode, median and percentiles are safe; an average treats the codes as true numbers and can mislead.
```python
import pandas as pd

events = [
    {"user": "a", "event": "click", "meta": {"page": "home"}},
    {"user": "b", "event": "view"},                      # no meta key at all
]
df = pd.json_normalize(events)
print(df.columns.tolist())   # ['user', 'event', 'meta.page']
print(df["meta.page"])       # 'home' and NaN: missing keys become NaN
```

###### Data Sources and Collection {p1}
> Data is produced by transactional systems (orders, payments), APIs, sensors, surveys and web pages. Where it comes from determines its bias, freshness and legal constraints. Internal databases are accurate for what they record but only cover your own customers; surveys capture opinions but suffer from non-response bias; scraping is fragile and may violate terms of service. Always record the source, collection date and license before analysis.
- Transactional (OLTP) databases are the source of truth for business events but are not built for heavy analytics.
- APIs return JSON and are rate limited; store raw responses so you can re-parse later.
- Surveys and experiments give causal or attitudinal data but need careful sampling.
- Web scraping must respect `robots.txt`, terms of service and privacy law.
- Personal data requires consent, minimization and often anonymization (GDPR, PDPA).
- Keep the raw extract immutable and write cleaned data to a separate location.
```python
import requests, pandas as pd

# Pull records from a JSON API and keep the raw payload for reproducibility
resp = requests.get("https://api.example.com/v1/orders", params={"limit": 100}, timeout=10)
resp.raise_for_status()                       # fail loudly on HTTP errors
raw = resp.json()

df = pd.DataFrame(raw["items"])
df.to_json("raw_orders.json", orient="records")   # immutable raw copy
print(len(df), "rows pulled")
```

###### Data-Driven Decision Making {p1}
> Data-driven decision making means choosing an action because the evidence supports it, not because of habit or the loudest opinion. The path runs from data (raw facts) to information (organized facts) to insight (what the facts mean) to a decision (what we will do). Each step needs a clear question, otherwise you collect numbers that never change anything. The common mistake is collecting data first and hoping a decision appears; start from the decision and work back to the data it needs.
- Data, information, insight, decision: each step adds context and meaning.
- Start from the decision ("Should we expand delivery to a new city?") and list the data that would change it.
- Define a success metric and a threshold before looking, so the result cannot be bent afterwards.
- Combine data with domain judgment; numbers inform decisions but rarely make them alone.
- Watch for bias: survivorship, confirmation and cherry-picked date ranges lead to bad calls.
- After acting, measure the outcome to learn whether the decision was right.
| Stage | Example |
| --- | --- |
| Data | 12,430 order rows |
| Information | Orders per city per week |
| Insight | City B grew 40 percent with no marketing |
| Decision | Open a warehouse near City B |
? Why should the decision threshold be set before you look at the data?
= It prevents you from fitting the decision rule to the results, consciously or not. A threshold set in advance keeps the decision honest and makes the analysis a real test rather than a story built around what the data happened to show.
```python
import pandas as pd

orders = pd.DataFrame({"city": ["A", "A", "B", "B", "B"], "week": [1, 2, 1, 2, 2]})
weekly = orders.groupby(["city", "week"]).size().unstack()   # data -> information
growth = weekly[2] / weekly[1] - 1                            # information -> insight
THRESHOLD = 0.3                                               # agreed before looking
print(growth[growth > THRESHOLD].index.tolist())              # cities that justify expansion
```

###### The 3 Vs and Data Quality {p1}
> Volume, velocity and variety describe how big, how fast and how varied data is, and they drive architecture: a few megabytes fit in a notebook, billions of events per day need a warehouse or streaming system. Independent of scale, quality decides usefulness: accuracy, completeness, consistency and timeliness. Garbage in, garbage out applies to every model. The common mistake is assuming more data fixes bad data, when it usually only scales the error.
- Volume: pandas works in memory up to a few GB; beyond that use a warehouse, Spark or DuckDB.
- Velocity: batch (daily jobs) versus streaming (events as they happen).
- Variety: many formats and schemas increase integration cost.
- Quality dimensions: accuracy, completeness, consistency, validity, timeliness, uniqueness.
- Context matters: a column called `value` is useless without units and definition.
- Write simple checks (row counts, null rates, ranges) and run them on every load.
| Dimension | Question | Quick check |
| --- | --- | --- |
| Completeness | Are values missing? | `df.isna().mean()` |
| Uniqueness | Any duplicate records? | `df.duplicated().sum()` |
| Validity | Are values in range? | `(df.price < 0).sum()` |

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 2, 2], "price": [10.0, None, -5.0]})
print(df.isna().mean())              # share of missing values per column
print(df.duplicated("id").sum())     # 1 duplicate id
print((df["price"] < 0).sum())       # 1 impossible negative price
```

###### Big Data in Action and Its Evolution {p1}
> Big data is data too large, fast or varied for a single machine and traditional tools. It powers everyday products: recommendations in online shops, route planning in ride-hailing, fraud detection in payments and disease tracking in public health. The field evolved from classical statistics on small samples, through data warehouses and data mining in the 1990s, to distributed storage and processing (Hadoop, then Spark) in the 2000s and cloud warehouses and streaming today. The lesson of that history is that tools change quickly while the questions stay the same, so learn the concepts, not only the product names.
- Applications: recommendation engines, fraud detection, demand forecasting, traffic and logistics, healthcare.
- Extra Vs often cited: veracity (trustworthiness) and value (usefulness to the business).
- 1990s: relational data warehouses and data mining on structured business data.
- 2000s: Hadoop (HDFS plus MapReduce) split storage and work across many cheap machines.
- 2010s: Spark processed data in memory; NoSQL stores handled semi-structured data at scale.
- Today: managed cloud warehouses (BigQuery, Snowflake), streaming (Kafka) and ML on top of them.
| Era | Typical technology | Main idea |
| --- | --- | --- |
| Statistics | Samples, spreadsheets | Infer from a small sample |
| Warehousing | Relational warehouse, OLAP | Central store for reporting |
| Distributed | Hadoop, Spark | Split work across a cluster |
| Cloud | Managed warehouses, streaming | Pay for storage and compute on demand |
? Why did distributed processing become necessary as data grew?
= Data volume and speed outgrew what one machine can store or process in reasonable time, and scaling up a single server became too expensive or impossible. Splitting data and computation across many commodity machines, as in Hadoop or Spark, scales horizontally.
```python
from collections import Counter

# MapReduce idea in miniature: map each chunk independently, then reduce the partial results
chunks = [["sg", "id", "sg"], ["my", "sg"], ["id", "id"]]   # data split across "machines"
partials = [Counter(chunk) for chunk in chunks]           # map step (runs in parallel)
total = sum(partials, Counter())                          # reduce step
print(total.most_common())                                # [('sg', 3), ('id', 3), ('my', 1)]
```

##### Core Data Science Concepts {p1}
> Data science combines statistics, programming and domain knowledge. This module covers the lifecycle that structures a project, the four kinds of analytics, and the habits that make results trustworthy. Together they explain what a data scientist actually does between a vague request and a deployed answer.
- Lifecycle: business understanding, data collection, preparation, modeling, evaluation, deployment.
- Descriptive, diagnostic, predictive and prescriptive analytics answer progressively harder questions.
- Domain knowledge decides which features and metrics are meaningful.
- Reproducibility (versioned data, seeded randomness, notebooks or scripts) is part of the craft.
- Projects are iterative: evaluation findings often send you back to data preparation.
- Roles overlap, so communicate with analysts, engineers and product owners using shared definitions.
? What is the difference between descriptive and predictive analytics?
= Descriptive analytics summarizes what happened, for example last month's sales by region. Predictive analytics uses patterns in historical data to estimate what will happen, for example which customers are likely to churn.
```python
import numpy as np

rng = np.random.default_rng(42)          # seeded -> reproducible results
sales = rng.normal(loc=100, scale=15, size=1000)

print(sales.mean(), sales.std())         # descriptive: what happened
```

###### What Data Science Is and Its Impact {p1}
> Data science is the practice of extracting useful knowledge from data using statistics, programming and domain understanding. It sits where those three overlap: statistics without code does not scale, code without statistics draws wrong conclusions, and both without domain knowledge answer the wrong question. Its impact is visible across industries, from personalized shopping and streaming recommendations to medical diagnosis, credit scoring and climate modeling, and demand for the skill keeps growing. A common misconception is that data science equals machine learning; much of its value comes from careful measurement and clear reporting.
- Definition: turning raw data into insight and decisions with a scientific, repeatable method.
- Three ingredients: mathematics and statistics, programming, and domain expertise.
- Retail and e-commerce: recommendations, pricing, inventory forecasts.
- Finance: fraud detection and credit risk; health: diagnosis support and outbreak tracking.
- Public sector: traffic planning, census analysis, disaster response.
- Growing trends: automated ML, generative AI, real-time analytics and attention to data ethics.
| Industry | Example use |
| --- | --- |
| E-commerce | Product recommendations |
| Banking | Fraud alerts on card transactions |
| Healthcare | Predicting patient readmission |
| Transport | Estimated arrival times |
? Why does data science need domain expertise in addition to statistics and code?
= Domain experts know which questions matter, what the data actually means, how it was collected and which results are plausible. Without that context, technically correct analyses can answer the wrong question or miss leaks and nonsensical outcomes.
```python
import pandas as pd

# A tiny "data science" result: which product pairs are bought together most often
baskets = pd.DataFrame({"order": [1, 1, 2, 2, 3, 3], "item": ["tea", "milk", "tea", "milk", "tea", "bread"]})
pairs = baskets.merge(baskets, on="order").query("item_x < item_y")
print(pairs.groupby(["item_x", "item_y"]).size().sort_values(ascending=False))
```

###### Mathematics in Data Science {p1}
> Mathematics is the language underneath every data science method. Statistics and probability describe data and quantify uncertainty, linear algebra represents datasets as matrices and powers most models, and calculus explains how models learn by minimizing error. You do not need to derive every formula, but you need enough intuition to choose a method, read its output and spot when a result is impossible. The common mistake is treating models as black boxes and trusting numbers you cannot sanity-check.
- Descriptive statistics: mean, median, variance and standard deviation summarize data.
- Probability: models uncertainty, the basis of hypothesis tests and classifiers such as Naive Bayes.
- Inferential statistics: confidence intervals and tests generalize from a sample to a population.
- Linear algebra: a dataset is a matrix (rows are samples, columns are features); models use matrix products.
- Calculus: derivatives and gradient descent find the parameters that minimize a loss.
- Intuition first: know what a method assumes before applying it.
| Branch | Used for |
| --- | --- |
| Statistics | Summaries, tests, uncertainty |
| Probability | Risk, classifiers, simulations |
| Linear algebra | Data as matrices, regression, PCA |
| Calculus | Optimization during training |
? Which branch of mathematics explains how a model adjusts its parameters during training?
= **Calculus**, through derivatives and gradients: gradient descent uses the gradient of the loss with respect to each parameter to adjust the parameters in the direction that reduces the loss. Linear algebra supplies the vector and matrix operations.
```python
import numpy as np

X = np.array([[1, 1.0], [1, 2.0], [1, 3.0]])   # linear algebra: data as a matrix (bias column + feature)
y = np.array([2.0, 4.1, 5.9])

w = np.linalg.lstsq(X, y, rcond=None)[0]        # least-squares fit of y = w0 + w1 * x
print(w)                                        # about [0.07, 1.95]
print(y.mean(), y.std())                        # statistics: center and spread
```

###### The Data Science Lifecycle {p1}
> A data science project follows a loop: understand the business problem, collect data, prepare it, model, evaluate, deploy and monitor. It is a loop, not a line, because evaluation often shows that the data or the question was wrong. The most valuable step is the first, because a precise problem tells you which data, metric and model are even relevant. A common mistake is jumping to modeling before agreeing what success looks like.
- Business understanding: define the decision, the metric and the cost of being wrong.
- Data collection and preparation usually take the majority of project time.
- Modeling is often a small part; a simple baseline should come first.
- Evaluation uses a metric agreed in advance, on data the model never saw.
- Deployment means a model or report others can use; monitoring detects drift after launch.
- Document each iteration so decisions can be explained later.
| Phase | Key question | Output |
| --- | --- | --- |
| Business understanding | What decision are we supporting? | Problem statement, metric |
| Preparation | Is the data usable? | Clean dataset |
| Modeling | What pattern predicts the target? | Trained model |
| Evaluation | Is it good enough on unseen data? | Metrics, error analysis |
| Deployment | Who uses it and how? | Dashboard, API, report |

###### Descriptive to Prescriptive Analytics {p1}
> Analytics grows in difficulty and value across four levels. Descriptive analytics reports what happened, diagnostic explains why, predictive estimates what will happen, and prescriptive recommends what to do. Each level builds on the previous one: you cannot reliably predict churn without first describing it and understanding its drivers. Many business questions are answered well at the descriptive or diagnostic level, so do not reach for machine learning by default.
- Descriptive: counts, averages, trends ("sales fell 8 percent in March").
- Diagnostic: segment and compare to find causes ("mostly new users on Android").
- Predictive: models estimate future or unknown values ("probability this user churns").
- Prescriptive: optimization or experiments choose actions ("send the discount to these users").
- Correlation found in diagnostics is a hypothesis, not proof of cause.
- Pick the simplest level that answers the question.
```python
import pandas as pd

df = pd.DataFrame({"month": ["Feb", "Mar", "Mar"], "platform": ["ios", "android", "android"],
                   "sales": [100, 40, 50]})

print(df.groupby("month")["sales"].sum())            # descriptive: totals per month
print(df.groupby("platform")["sales"].sum())         # diagnostic: where is the drop?
```

###### Domain Knowledge and Reproducibility {p1}
> Statistics and code are not enough; knowing the business tells you which features, metrics and outliers are meaningful. A refund of 10,000 might be fraud in one shop and normal in another. Reproducibility means someone else, or you in six months, can rerun the analysis and get the same result. That needs a fixed random seed, pinned dependencies, versioned code and a record of where data came from.
- Ask domain experts what a column means before computing anything on it.
- Set random seeds (`np.random.default_rng(42)`, `random_state=0`) so splits and models repeat.
- Prefer scripts or notebooks run top to bottom over hand-edited spreadsheets.
- Version code with git and data with snapshots or hashes.
- Pin library versions in `requirements.txt`.
- Write assumptions in the notebook next to the code that uses them.
```python
import numpy as np

# Same seed -> same numbers every run
a = np.random.default_rng(7).integers(0, 100, size=3)
b = np.random.default_rng(7).integers(0, 100, size=3)
print(a, b, (a == b).all())     # identical arrays, True

# Without a seed the result changes on every run and cannot be reproduced
print(np.random.default_rng().integers(0, 100, size=3))
```

###### Data Scientist Skills and the Data Science Hierarchy {p1}
> A data scientist needs a mix of hard skills (statistics, programming, SQL, machine learning, visualization) and soft skills (curiosity, business sense, communication). The data science hierarchy of needs explains why: like a pyramid, advanced work such as AI and deep learning only works on top of solid layers of data collection, storage and movement, cleaning and exploration, and aggregation with labeled features. Organizations that skip the lower layers end up with impressive models fed by unreliable data. The common mistake is learning the top of the pyramid first.
- Hard skills: statistics, Python or R, SQL, data wrangling, ML basics, visualization.
- Soft skills: asking good questions, business understanding, storytelling, teamwork.
- Hierarchy bottom: collect (logging, sensors, external data).
- Then move and store (pipelines, warehouses), then explore and transform (cleaning, anomaly detection).
- Then aggregate and label (metrics, features, training data), then learn and optimize (experiments, simple ML).
- Top: AI and deep learning, valuable only when the layers below are reliable.
| Level (bottom to top) | Activities |
| --- | --- |
| Collect | Instrumentation, logging, external sources |
| Move and store | Pipelines, ETL, data lakes and warehouses |
| Explore and transform | Cleaning, anomaly detection, preparation |
| Aggregate and label | Metrics, segments, features, labels |
| Learn and optimize | A/B tests, simple ML models |
| AI and deep learning | Complex models in production |
? Why does a company need reliable data pipelines before it invests in deep learning?
= Deep learning sits at the top of the data science hierarchy and depends on reliable collection, storage, cleaning and pipelines below it. Without trustworthy, accessible data, advanced models train on garbage and the investment fails.
```python
skills = {"statistics": 3, "python": 4, "sql": 2, "ml": 2, "communication": 3}   # self-rating 1 to 5
target = 3
gaps = sorted((s for s, level in skills.items() if level < target), key=skills.get)
print("Study next:", gaps)     # ['sql', 'ml']
```

##### Exploring Data Analysis {p1}
> Exploratory data analysis (EDA) is how raw tables turn into findings. You summarize, check quality, compare groups and visualize before building any model. The sub-topics follow the order a practitioner works in: inspect and clean, summarize and compare, then visualize.
- Summarize with mean, median, spread and counts before plotting or modeling.
- Compare groups with `groupby` and look at correlations for relationships, not causes.
- Visualize distributions (histogram), relationships (scatter) and trends (line).
- Always check missing values, duplicates and outliers first; they distort every statistic.
- EDA produces hypotheses; confirming them needs tests or experiments.
- Record what you found, including the dead ends.
? Why can the mean mislead where the median does not?
= The mean is pulled by outliers and skew; a few billionaires raise the average income far above what a typical person earns. The median is the middle value, so it stays robust and better reflects the typical case.
```python
import pandas as pd

df = pd.DataFrame({
    "city": ["SG", "SG", "ID", "ID"],
    "price": [10, 12, 8, 9],
})
print(df.describe())                         # quick numeric summary
print(df.groupby("city")["price"].mean())    # compare groups
```

###### Inspecting and Cleaning a Dataset {p1}
> Start every analysis by looking at the data's shape, types and problems. Missing values, duplicates and impossible values distort every later statistic, and wrong types (numbers stored as strings) silently break calculations. First inspect, then decide for each issue whether to drop, fix or flag it. The mistake to avoid is dropping rows silently, which can bias the result if the missing data is not random.
- `df.info()` shows dtypes and non-null counts; `df.head()` shows real rows.
- `df.isna().sum()` counts missing values per column.
- `df.duplicated().sum()` and `drop_duplicates()` handle repeated records.
- Convert types with `pd.to_numeric(errors="coerce")` and `pd.to_datetime`.
- Outliers: check with a box plot or the IQR rule before deciding to keep or cap them.
- Never edit the raw file; write the cleaned result to a new one.
```python
import pandas as pd

df = pd.DataFrame({"price": ["10", "12", "n/a", "9"], "city": ["SG", "SG", "ID", "ID"]})
df.info()                                             # price is object, not numeric

df["price"] = pd.to_numeric(df["price"], errors="coerce")   # 'n/a' -> NaN
print(df["price"].isna().sum())                       # 1 missing
df["price"] = df["price"].fillna(df["price"].median())      # explicit, documented choice
print(df)
```

###### Summary Statistics and Group Comparisons {p1}
> Summary statistics compress a column into a few numbers: center (mean, median), spread (standard deviation, IQR) and counts. The mean is sensitive to outliers; the median is robust, so report both when data is skewed. `groupby` splits the data by a category and applies an aggregate, which is how you compare segments. Correlation measures how strongly two numeric columns move together, but it never proves one causes the other.
- `describe()` gives count, mean, std, min, quartiles and max.
- Skewed data (income, prices): median is more representative than mean.
- `df.groupby("city")["price"].agg(["mean", "median", "count"])` compares groups.
- `df.corr(numeric_only=True)` returns Pearson correlation from -1 to 1.
- Always check group sizes: an average of 3 rows is unreliable.
- Simpson's paradox: a trend in totals can reverse inside each segment.
| Statistic | Robust to outliers? | Use for |
| --- | --- | --- |
| Mean | No | Symmetric data |
| Median | Yes | Skewed data |
| Std deviation | No | Spread of symmetric data |
| IQR | Yes | Spread of skewed data |

```python
import pandas as pd

df = pd.DataFrame({"city": ["SG", "SG", "ID", "ID", "ID"],
                   "price": [10, 12, 8, 9, 200]})   # 200 is an outlier
print(df["price"].mean(), df["price"].median())      # 47.8 vs 10.0
print(df.groupby("city")["price"].agg(["mean", "median", "count"]))
```

###### Visualizing Distributions, Relationships and Trends {p1}
> Plots reveal patterns that summary numbers hide. Use a histogram or box plot for the distribution of one variable, a scatter plot for the relationship between two, and a line chart for change over time. Plot before you model: a scatter can show a curve a correlation coefficient misses, and a histogram can show two clusters hiding behind one mean. Label axes and keep the chart honest.
- Histogram: shape, skew and outliers of one numeric column; choose bins deliberately.
- Box plot: median, quartiles and outliers, good for comparing groups side by side.
- Scatter plot: relationship between two numeric variables; add color for a third category.
- Line chart: trends over ordered time, one line per series.
- Anscombe's quartet: four datasets with identical statistics but very different plots.
- Always label axes with units and give the chart a title.
```python
import pandas as pd
import matplotlib.pyplot as plt

df = pd.DataFrame({"price": [8, 9, 10, 12, 11, 9, 40], "qty": [30, 28, 25, 20, 22, 29, 5]})

fig, axes = plt.subplots(1, 2, figsize=(8, 3))
axes[0].hist(df["price"], bins=5)                  # distribution of one variable
axes[0].set_title("Price distribution")
axes[1].scatter(df["price"], df["qty"])            # relationship between two
axes[1].set_title("Price vs quantity")
plt.tight_layout()
plt.show()
```

##### Data Science Tools and Technology {p1}
> The ecosystem spans languages, notebooks, databases, BI tools and cloud platforms. This module maps tools to tasks: where code lives, how you pull data, how non-programmers consume results, and how you keep an environment reproducible.
- Python (pandas, NumPy, scikit-learn, Matplotlib) is the default; R is strong in statistics.
- Jupyter and Colab notebooks mix code, output and narrative for exploration.
- SQL is the way to pull data from relational stores and warehouses.
- BI tools (Looker Studio, Tableau, Power BI) serve non-programmers; cloud platforms provide storage and compute.
- Pin dependencies in `requirements.txt` so notebooks run elsewhere.
- Choose the lightest tool that solves the problem before reaching for a platform.
| Task | Typical tool |
| --- | --- |
| Explore and model | Python + Jupyter |
| Extract data | SQL |
| Share with business users | Looker Studio, Tableau, Power BI |
| Large-scale compute | Cloud warehouse, Spark |

```bash
python -m venv .venv && source .venv/bin/activate
pip install pandas numpy matplotlib scikit-learn jupyter
pip freeze > requirements.txt     # reproducible environment
jupyter lab
```

###### Data Storage: SQL and NoSQL Databases {p1}
> Data has to live somewhere before it can be analyzed. Relational (SQL) databases such as PostgreSQL and MySQL store data in tables with a fixed schema and enforce consistency, which suits transactions and reporting. NoSQL databases relax the table model to scale out or to store flexible shapes: document stores (MongoDB) hold JSON-like records, key-value stores (Redis) serve fast lookups, column-family stores (Cassandra) handle huge write volumes, and graph databases (Neo4j) store relationships. The common mistake is choosing NoSQL for fashion when the data is naturally tabular and needs joins.
- SQL databases: schema on write, joins, transactions (ACID), queried with SQL.
- Document stores: flexible JSON documents, one record can differ from the next.
- Key-value stores: very fast reads by key, used for caches and sessions.
- Column-family and graph stores: massive write throughput, or relationship queries.
- Data warehouses (BigQuery, Snowflake) are SQL systems optimized for analytics; data lakes hold raw files.
- Pick by access pattern: joins and consistency favor SQL, flexible schema and scale favor NoSQL.
| Type | Example | Good for |
| --- | --- | --- |
| Relational | PostgreSQL, MySQL | Transactions, reporting |
| Document | MongoDB | Flexible records, product catalogs |
| Key-value | Redis | Caching, sessions |
| Graph | Neo4j | Social networks, recommendations |
? When would a document store be a better fit than a relational table?
= When records have flexible, nested or varying structures, such as product catalogues with different attributes, user profiles or event payloads, and are usually read as whole documents. A document store avoids many sparse columns and costly joins and lets the schema evolve.
```python
import sqlite3, json

con = sqlite3.connect(":memory:")                       # relational: fixed columns
con.execute("CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, city TEXT)")
con.execute("INSERT INTO users VALUES (1, 'Ana', 'SG')")
print(con.execute("SELECT name FROM users WHERE city = 'SG'").fetchall())

doc = {"id": 1, "name": "Ana", "addresses": [{"city": "SG"}, {"city": "KL"}]}   # document: nested, flexible
print(json.dumps(doc))
```

###### Spreadsheets and Statistical Software {p1}
> Not every analysis needs code. Spreadsheets (Excel, Google Sheets) are the most widely used data tool: good for small datasets, quick calculations, pivot tables and sharing with business users. Statistical packages such as SPSS (and SAS or Stata) offer menu-driven tests and regression for researchers who prefer not to program. Their limits appear with large data, repeated work and auditability: manual steps are hard to reproduce and easy to get wrong. Move to SQL or Python when the data grows past tens of thousands of rows or the analysis must be repeated.
- Spreadsheets: formulas, filters, sorting, pivot tables and simple charts.
- Useful functions: `SUM`, `AVERAGEIF`, `VLOOKUP` or `XLOOKUP`, `COUNTIF`.
- Pivot tables summarize by category, the spreadsheet version of `groupby`.
- SPSS: point-and-click descriptive statistics, t-tests, ANOVA and regression, popular in social science.
- Weaknesses: row limits, manual copy-paste errors, little version control.
- A common path: prototype in a spreadsheet, then automate the same logic in code.
| Tool | Strength | Limit |
| --- | --- | --- |
| Excel / Sheets | Fast, familiar, easy to share | Large data, reproducibility |
| SPSS | Statistical tests without code | License cost, less flexible |
| Python / R | Scale, automation, full control | Requires programming |
? Why is a spreadsheet analysis harder to reproduce than a script?
= Spreadsheet steps such as manual edits, copy and paste, sorting and hidden formulas are not recorded as a sequence. A script records every transformation in order, can be version-controlled and rerun on new data to give the same result.
```python
import pandas as pd

# The same summary a spreadsheet pivot table produces
sales = pd.DataFrame({"region": ["N", "S", "N", "S"], "product": ["A", "A", "B", "B"], "amount": [10, 20, 5, 15]})
print(pd.pivot_table(sales, index="region", columns="product", values="amount", aggfunc="sum"))
```

###### Python and Its Data Libraries {p1}
> Python is the default language of data science because its libraries cover the whole workflow. NumPy provides fast arrays, pandas provides DataFrames for tabular data, Matplotlib draws charts and scikit-learn trains models. They build on each other: a pandas column is backed by a NumPy array, and scikit-learn accepts both. R remains a strong alternative for statistics, and the concepts transfer between them.
- NumPy: n-dimensional arrays and vectorized math, far faster than Python loops.
- pandas: `DataFrame` and `Series` with labels, joins, `groupby` and time series support.
- Matplotlib (and seaborn on top) for static plots; Plotly for interactive ones.
- scikit-learn: consistent `fit`, `predict`, `score` API for classic ML.
- Prefer vectorized operations over `for` loops across rows.
- Use `.loc` with labels and boolean masks to select data explicitly.
- Machine learning technology beyond scikit-learn: TensorFlow with Keras and PyTorch for deep learning, XGBoost for boosted trees.
- Cloud ML services and AutoML tools train and host models without managing servers.
```python
import numpy as np
import pandas as pd

prices = np.array([10.0, 12.0, 8.0])
print(prices * 1.1)                     # vectorized: applies to every element

df = pd.DataFrame({"city": ["SG", "ID", "SG"], "price": prices})
print(df.loc[df["price"] > 9, "city"])  # boolean mask selects rows, label picks the column
```

###### Python versus R {p1}
> Python and R are the two main programming languages of data science. Python is a general-purpose language: the same code can clean data, train a model and serve it in a web app, and it dominates machine learning and production work. R was built by statisticians for statistics: it has excellent packages for statistical tests and modeling and the tidyverse and ggplot2 make analysis and charts concise. Both are free and open source. The common mistake is arguing about the language instead of learning the concepts, which transfer directly between them.
- Python: general purpose, readable, huge ecosystem (pandas, scikit-learn, PyTorch), easy to deploy.
- R: statistics first, CRAN packages for almost every method, strong in academia and research.
- Python shines in ML engineering and integration with software systems.
- R shines in exploratory statistics, reporting (R Markdown, Quarto) and publication-quality plots.
- Concepts map one to one: DataFrame and data.frame, `groupby` and `group_by`, Matplotlib and ggplot2.
- Pick the language your team uses; learn the other enough to read it.
| Aspect | Python | R |
| --- | --- | --- |
| Origin | General-purpose language | Statistical computing |
| Data frames | pandas | base R, dplyr |
| Plots | Matplotlib, seaborn | ggplot2 |
| Machine learning | scikit-learn, PyTorch | caret, tidymodels |
| Typical users | Engineers, ML practitioners | Statisticians, researchers |
? For a model that must run inside a web service, which language is usually the easier choice and why?
= **Python**, because it is a general-purpose language with mature web frameworks, deployment tooling and production libraries, so the model can run in the same stack as the service. R is strong for statistics but less common in production web systems.
```python
import pandas as pd

df = pd.DataFrame({"city": ["SG", "SG", "ID"], "price": [10, 12, 8]})
# Python (pandas) version of R's: df %>% group_by(city) %>% summarise(avg = mean(price))
print(df.groupby("city", as_index=False).agg(avg=("price", "mean")))
```

###### Notebooks, SQL and Business Intelligence Tools {p1}
> Notebooks (Jupyter, Colab) interleave code, results and written explanation, which makes them ideal for exploration and sharing. SQL pulls data from relational databases and warehouses before it reaches Python. BI tools such as Looker Studio, Tableau and Power BI let non-programmers build dashboards on top of the same data. The common mistake is leaving a notebook with cells run out of order, so the result cannot be reproduced.
- Run notebooks top to bottom (Restart and Run All) before sharing them.
- Keep reusable logic in `.py` modules; keep the notebook for narrative and plots.
- Query only the columns and dates you need with SQL instead of loading entire tables.
- `pd.read_sql` loads a query result into a DataFrame.
- BI tools suit recurring dashboards; notebooks suit one-off investigation.
- Clear large outputs and secrets before committing a notebook to git.
```python
import sqlite3
import pandas as pd

con = sqlite3.connect("shop.db")
query = """
SELECT city, AVG(price) AS avg_price
FROM products
WHERE created_at >= '2024-01-01'
GROUP BY city
"""
df = pd.read_sql(query, con)        # SQL does the heavy filtering, pandas the analysis
print(df.head())
```

###### Environments and Cloud Platforms {p1}
> A project that runs on your laptop but fails elsewhere is not reproducible. Virtual environments isolate dependencies per project, and a pinned requirements file lets anyone recreate them. When data or compute outgrows a laptop, cloud platforms offer object storage, warehouses (BigQuery, Snowflake, Redshift) and managed notebooks. Start small and local, and move to the cloud only when size or collaboration demands it.
- `python -m venv .venv` creates an isolated environment per project.
- `pip freeze > requirements.txt` records exact versions; `pip install -r` restores them.
- Colab and hosted notebooks give free compute without installing anything.
- Warehouses store large tables and run SQL at scale; object storage holds raw files.
- Never commit credentials; use environment variables or a secret manager.
- Cost control: stop idle resources and limit the data each query scans.
- Git records every change to code; GitHub hosts repositories for collaboration through branches, pull requests and issues.
- GitHub also serves as a public portfolio and a place to find open-source data science projects.
```bash
python -m venv .venv
source .venv/bin/activate                 # Windows: .venv\Scripts\activate
pip install -r requirements.txt           # recreate the exact environment
python -c "import pandas; print(pandas.__version__)"   # verify the install
deactivate
```

##### Machine Learning for Data Science {p1}
> Machine learning learns patterns from data to predict or group. This module explains the two main families, the train/test workflow that keeps evaluation honest, and how to choose metrics that match the problem. The sub-topics go from the types of learning, to splitting data, to measuring success.
- Supervised learning uses labels (classification, regression); unsupervised finds structure (clustering).
- Split data into train and test sets; evaluating on training data hides overfitting.
- Features matter more than algorithm choice for tabular data.
- Choose metrics by problem: accuracy, precision/recall, RMSE.
- Always compare against a simple baseline before trusting a model.
- A model is only useful once it is deployed, monitored and retrained when data changes.
? Why can a model with 100% training accuracy still be useless?
= It may have memorized the training data, including noise, instead of learning general patterns (overfitting). Only performance on held-out data shows whether it works on new cases, and that can be poor despite perfect training accuracy.
```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=0)

model = LogisticRegression(max_iter=200).fit(X_tr, y_tr)
print(model.score(X_te, y_te))   # accuracy on unseen data
```

###### What Machine Learning Is and Why It Is Everywhere {p1}
> Machine learning is a way of building programs that learn rules from examples instead of having every rule written by hand. Where a traditional program takes data and rules to produce answers, a machine learning algorithm takes data and answers to produce the rules (the model). It belongs in data science because many questions, such as which customers will churn, have patterns too complex to code manually. It became popular in the last decade because three things arrived together: large datasets, cheap compute (GPUs and the cloud), and better algorithms and open-source libraries. The common mistake is using ML where a simple rule or a report would do.
- Traditional programming: data plus rules gives answers; ML: data plus answers gives rules.
- Scope: ML is a subfield of artificial intelligence; deep learning is a subfield of ML.
- Why in data science: it scales pattern-finding to millions of rows and many features.
- Popularity drivers: more data, GPUs and cloud compute, open-source libraries, business success stories.
- Everyday examples: spam filters, recommendations, face unlock, voice assistants, fraud alerts, maps arrival times.
- Use ML when the pattern is complex, data is plentiful and some errors are acceptable.
| Approach | Input | Output |
| --- | --- | --- |
| Traditional program | Data + rules | Answers |
| Machine learning | Data + answers | Rules (a model) |
? Give one task where a hand-written rule is better than a machine learning model.
= Validating that an email address contains exactly one `@`, or applying a fixed legal rule such as 'customers under 18 cannot buy alcohol'. The logic is known, exact and must be explainable, so a rule is simpler, cheaper and more reliable than a learned model.
```python
from sklearn.tree import DecisionTreeClassifier, export_text

# Instead of writing the spam rule ourselves, let the model learn it from labeled examples
X = [[0, 1], [5, 0], [7, 1], [1, 0], [6, 0]]       # [number of links, is_known_sender]
y = [0, 1, 1, 0, 1]                                 # 1 = spam
tree = DecisionTreeClassifier(max_depth=1).fit(X, y)
print(export_text(tree, feature_names=["links", "known_sender"]))   # the learned rule
```

###### Supervised vs Unsupervised Learning {p1}
> In supervised learning every training example has a known answer (the label), and the model learns to map features to it. If the label is a number it is regression; if it is a category it is classification. Unsupervised learning has no labels and looks for structure, such as clusters of similar customers. Choose by whether you have a target to predict: with a target use supervised, otherwise explore with clustering or dimensionality reduction.
- Regression predicts a number (price, demand); classification predicts a class (churn yes or no).
- Unsupervised examples: k-means clustering, PCA for dimensionality reduction.
- Features (X) are inputs; the target (y) is what you predict.
- Labels can be expensive; unsupervised results need human interpretation.
- scikit-learn estimators share `fit`, `predict` and `score`.
- Start with simple models (linear and logistic regression, decision trees) before complex ones.
- Other types: semi-supervised learning uses a few labels plus many unlabeled rows; reinforcement learning learns by trial and reward (games, robotics).
| | Supervised | Unsupervised |
| --- | --- | --- |
| Needs labels | Yes | No |
| Goal | Predict a known target | Find structure |
| Examples | Logistic regression, random forest | k-means, PCA |
| Evaluation | Metrics vs true labels | Silhouette, human review |

```python
from sklearn.cluster import KMeans
import numpy as np

# Unsupervised: no labels, find 2 groups of customers by (visits, spend)
X = np.array([[1, 10], [2, 12], [1, 11], [20, 200], [22, 210], [19, 190]])
km = KMeans(n_clusters=2, n_init="auto", random_state=0).fit(X)
print(km.labels_)          # e.g. [0 0 0 1 1 1]: low spenders vs high spenders
```

###### Common Machine Learning Algorithms {p1}
> A handful of classic algorithms cover most tabular problems. Linear regression fits a straight-line relationship for numeric targets; logistic regression estimates class probabilities. Decision trees split data with if-else questions and are easy to explain, and ensembles of trees (random forest, gradient boosting) are usually the strongest choice for tabular data. k-nearest neighbors predicts from similar examples, support vector machines find a separating boundary, Naive Bayes applies probability to text, and k-means groups unlabeled data. The common mistake is picking the most complex algorithm first instead of starting simple and comparing.
- Linear regression: numeric target, interpretable coefficients.
- Logistic regression: binary classification with probabilities.
- Decision tree: readable rules; random forest and gradient boosting combine many trees for accuracy.
- k-nearest neighbors: predicts from the closest examples; needs scaled features.
- Support vector machine: finds the widest margin between classes; Naive Bayes: fast baseline for text.
- k-means (clustering) and PCA (dimensionality reduction) for unsupervised problems.
| Algorithm | Task | Strength |
| --- | --- | --- |
| Linear regression | Regression | Simple, interpretable |
| Logistic regression | Classification | Probabilities, fast |
| Decision tree | Both | Explainable rules |
| Random forest / boosting | Both | High accuracy on tables |
| k-NN | Both | No training phase |
| k-means | Clustering | Simple grouping |
? Why compare a complex model against logistic regression before choosing it?
= Logistic regression is a fast, interpretable baseline. If the complex model does not clearly beat it on held-out data, its extra cost, latency and opacity are not justified; and the baseline reveals whether gains come from the model or from the data.
```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
for name, model in [("logistic", make_pipeline(StandardScaler(), LogisticRegression())),
                    ("forest", RandomForestClassifier(random_state=0))]:
    print(name, cross_val_score(model, X, y, cv=5).mean().round(3))
```

###### Deep Learning Algorithms {p1}
> Deep learning uses neural networks with many layers of connected units (neurons) that each compute a weighted sum and a non-linear activation. Stacking layers lets the network learn its own features, which is why deep learning dominates unstructured data: images, audio and text. Different architectures fit different data: dense (fully connected) networks for general inputs, convolutional neural networks (CNNs) for images, recurrent networks (RNN, LSTM) for sequences, and transformers for language. The trade-off is that deep models need much more data and compute and are harder to explain, so classic algorithms often still win on small tabular datasets.
- Neuron: weighted sum of inputs plus bias, passed through an activation such as ReLU or sigmoid.
- Training: forward pass, loss, backpropagation of gradients, weight update (gradient descent).
- CNN: convolution filters detect edges and shapes; used in image classification and detection.
- RNN and LSTM: carry state across a sequence; used for time series and older NLP.
- Transformers: attention over the whole sequence; basis of modern language models.
- Frameworks: TensorFlow with Keras, PyTorch; GPUs make training practical.
| Architecture | Typical data | Example task |
| --- | --- | --- |
| Dense network | Tabular, vectors | Simple classification |
| CNN | Images | Recognizing products in photos |
| RNN / LSTM | Sequences | Forecasting, speech |
| Transformer | Text | Translation, chatbots |
? Why is deep learning less attractive for a 500-row tabular dataset?
= Deep networks have many parameters and need large amounts of data, so on 500 rows they overfit easily. Simpler models such as regularized linear models or gradient-boosted trees usually perform better, train faster and are easier to interpret on small tabular data.
```python
from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier

X, y = load_digits(return_X_y=True)                  # 8x8 images of handwritten digits
X_tr, X_te, y_tr, y_te = train_test_split(X / 16, y, random_state=0)
net = MLPClassifier(hidden_layer_sizes=(64, 32), max_iter=500, random_state=0).fit(X_tr, y_tr)
print(net.score(X_te, y_te))                         # a small two-hidden-layer network
```

###### Train/Test Split and Overfitting {p1}
> A model must be judged on data it has not seen, otherwise you only measure memorization. Splitting data into a training set and a test set simulates future data. Overfitting happens when the model fits noise in the training set: training score is high but test score is low. Underfitting is the opposite, a model too simple to capture the pattern. Never tune on the test set; use cross-validation or a separate validation set.
- `train_test_split(X, y, test_size=0.2, random_state=0)` makes a reproducible split.
- Use `stratify=y` for classification so class proportions are preserved.
- A large gap between train and test scores signals overfitting.
- Cross-validation (`cross_val_score`) averages over several splits for a steadier estimate.
- Data leakage (information from the test set or the future in training) inflates scores falsely.
- For time series, split by time, never randomly.
```python
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X, y = load_breast_cancer(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)

deep = DecisionTreeClassifier(random_state=0).fit(X_tr, y_tr)   # unlimited depth
print(deep.score(X_tr, y_tr), deep.score(X_te, y_te))           # 1.0 vs lower: overfit
```

###### Evaluation Metrics and Baselines {p1}
> A metric turns model quality into a number, and the right one depends on the problem. Accuracy is misleading when classes are imbalanced: a model that always predicts "no fraud" is 99 percent accurate and worthless. Precision asks how many flagged cases were right, recall asks how many real cases were found. For regression, RMSE and MAE measure typical error size. Always compare against a trivial baseline to know whether the model adds anything.
- Accuracy: share of correct predictions; unreliable on imbalanced data.
- Precision: TP / (TP + FP); recall: TP / (TP + FN); F1 balances both.
- Confusion matrix shows exactly which classes get confused.
- Regression: MAE (average absolute error), RMSE (penalizes large errors), R squared.
- Baselines: majority class for classification, the mean for regression (`DummyClassifier`).
- Choose the metric from the business cost of each error type.
| Metric | Use when |
| --- | --- |
| Accuracy | Classes are balanced |
| Precision | False alarms are costly |
| Recall | Missing a case is costly |
| RMSE | Large regression errors are especially bad |

```python
from sklearn.dummy import DummyClassifier
from sklearn.metrics import precision_score, recall_score

y_true = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1]
y_pred = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1]

print(precision_score(y_true, y_pred), recall_score(y_true, y_pred))   # 1.0, 0.5

base = DummyClassifier(strategy="most_frequent").fit([[0]] * 10, y_true)
print(base.score([[0]] * 10, y_true))   # 0.8 accuracy for doing nothing: the bar to beat
```

##### Career Opportunities and Portfolio {p1}
> Turning skills into a career means showing real work. This module covers the job paths in data, how to choose and frame portfolio projects, and how to present them so employers can verify your ability. It is non-technical, so the focus is on strategy and communication.
- Pick public datasets (Kaggle, government open data) and answer a clear business question.
- A good portfolio project states the problem, method, result and limitations.
- Publish code and a short write-up on GitHub; make notebooks readable and runnable.
- Network and keep learning: communities, competitions, internships.
- Employers hire for judgment and communication as much as for tools.
- Three polished projects beat ten half-finished notebooks.
```text
Project README outline
1. Problem and why it matters
2. Data source and license
3. Method (cleaning, features, model)
4. Results with one key chart
5. Limitations and next steps
```

###### Data Career Paths {p1}
> Data work splits into distinct roles. Data analysts answer questions with SQL, spreadsheets and dashboards. Data scientists add statistics, experiments and predictive models. Data engineers build the pipelines and warehouses that deliver reliable data, and machine learning engineers put models into production. Knowing the differences lets you target job descriptions and build the right skills first.
- Analyst: SQL, BI tools, storytelling; entry point for many careers.
- Data scientist: statistics, experimentation, modeling with Python.
- Data engineer: pipelines, orchestration, warehouses, data quality.
- ML engineer: deployment, monitoring and scaling of models.
- Read job posts to find the real daily tasks behind a title.
- Skills overlap: strong SQL and communication help in every role.
- Tips to become a data scientist: master the fundamentals (statistics, Python, SQL) before chasing new tools, and learn by doing real projects.
- Stay curious and consistent: join communities, follow practitioners, enter competitions and ask for feedback on your work.
| Role | Main question | Core tools |
| --- | --- | --- |
| Data analyst | What happened and why? | SQL, spreadsheets, BI |
| Data scientist | What will happen? Does it work? | Python, statistics, ML |
| Data engineer | Is the data reliable and available? | SQL, Python, pipelines |
| ML engineer | Does the model run well in production? | Python, MLOps, cloud |

###### Choosing Datasets and Building Portfolio Projects {p1}
> A portfolio project proves you can run the whole lifecycle on a real question. Choose a public dataset from Kaggle, a government open data portal or an API, and start from a question a business would care about, not from a technique. Scope it so you can finish it: a clear question, a cleaned dataset, one or two methods, and a conclusion. Check the dataset license and avoid personal data you are not allowed to publish.
- Start with a question ("Which factors predict late deliveries?") rather than a model.
- Prefer messy, real data that forces cleaning decisions over pre-cleaned tutorials.
- Show the whole path: data collection, cleaning, EDA, model, evaluation, recommendation.
- Include a baseline and error analysis to show judgment.
- Use different projects to show range: one SQL analysis, one dashboard, one ML model.
- Respect licenses and privacy; cite the source.
```python
import pandas as pd

# Minimal reproducible project skeleton: load, check, answer one question
df = pd.read_csv("data/deliveries.csv", parse_dates=["ordered_at", "delivered_at"])
df["late"] = (df["delivered_at"] - df["ordered_at"]).dt.days > 3

print(df.shape, df["late"].mean())                       # how common is lateness?
print(df.groupby("region")["late"].mean().sort_values()) # where is it worst?
```

###### Presenting Your Work on GitHub {p1}
> Employers rarely run your code; they skim your repository. A strong repo has a README that states the problem, data, method, result and limitations in a minute of reading, a runnable notebook or script, and a clean structure. Pin dependencies, keep large data out of git, and explain how to reproduce results. Pair the repo with a short write-up or blog post that tells the story to a non-technical reader.
- README first: problem, one headline chart, key finding and how to run it.
- Structure: `data/`, `notebooks/`, `src/`, `requirements.txt`.
- Keep raw data out of git when large; link to the source and document download steps.
- Commit small, clear messages; a visible history shows how you work.
- Restart and run all notebooks before pushing and clear secrets.
- A short write-up with plain-language conclusions shows communication skill.
```text
project/
  README.md            problem, result, how to reproduce
  requirements.txt     pinned dependencies
  data/                small samples or download script (large files ignored)
  notebooks/01_eda.ipynb
  src/features.py      reusable code
  .gitignore           data/raw, .venv, .env
```

###### Preparing for a Data Career {p1}
> Landing a data role takes more than skills: you need a CV that shows impact, a professional online presence, and preparation for a multi-stage hiring process. Data interviews usually combine a screening call, a technical test (SQL, Python, statistics), a take-home case or live analysis, and behavioral questions about how you work with stakeholders. Internships, freelance work and volunteering on real datasets help bridge the gap when you have no formal experience. The common mistake is listing tools on a CV without showing what you achieved with them.
- CV: one page, projects and results first ("cut report time by 60 percent"), tools second.
- Online presence: GitHub with polished projects, a LinkedIn profile, optionally a blog.
- Technical prep: practice SQL joins and window functions, pandas, basic statistics and ML concepts.
- Case interviews: clarify the question, state assumptions, structure the analysis, give a recommendation.
- Behavioral prep: use the STAR method (situation, task, action, result) with real examples.
- Gain experience through internships, bootcamp capstones, open data challenges and community projects.
| Stage | What is tested | How to prepare |
| --- | --- | --- |
| Screening | Motivation, basics | Clear story of why data |
| Technical test | SQL, Python, statistics | Timed practice problems |
| Case study | Problem framing | Walk through past projects aloud |
| Behavioral | Collaboration | STAR stories |
? How would you rewrite "Skilled in pandas" on a CV to show impact?
= Name what you did with pandas and the measurable result, for example 'Built a pandas pipeline that cleaned and merged 2 million sales records, cutting the weekly reporting time from 4 hours to 15 minutes.'
```text
CV project entry (impact first)
Churn analysis, telecom open dataset
- Built a logistic regression that identifies 70% of churners in the top 20% of scores
- Cleaned 50k rows, engineered 12 features, compared against a majority-class baseline
- Tools: Python, pandas, scikit-learn, SQL | Code: github.com/<user>/churn-analysis
```

#### Structured Query Language (SQL) Fundamentals {p1} {#course-structured-query-language-sql-fundamentals}
> Learn how relational databases store data and how to read it with SQL. After it you can write basic SELECT queries with filters, sorting and aggregation. (Foundation level.)
- A relational database stores data in tables of rows and columns linked by keys.
- A DBMS manages storage, access, concurrency and security; SQL is the language to talk to it.
- SQL is declarative: you describe the result, the engine picks the plan.
- Core query clauses, in written order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.
- The engine evaluates clauses in a different logical order (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT), which explains many beginner errors.
- Always test a destructive statement as a `SELECT` with the same `WHERE` first.
? Why does `WHERE` not work on aggregate results while `HAVING` does?
= `WHERE` filters individual rows before grouping, when aggregates such as `SUM` do not exist yet. `HAVING` runs after `GROUP BY` and aggregation, so it can filter groups on aggregate values like `HAVING COUNT(*) > 5`.

##### Data and Databases {p1}
> Data is organized in databases so it can be stored reliably and queried efficiently. This module covers what a table is, how keys link tables into a relational model, and how normalization removes duplication. The sub-topics go from the building blocks (tables and types), to relationships, to design, and finish with the contrast with NoSQL.
- A table has rows (records) and typed columns (fields); a primary key uniquely identifies a row.
- A foreign key references another table's primary key and models relationships.
- Relational databases enforce schema and integrity; NoSQL stores trade this for flexibility.
- Normalization reduces duplication by splitting data into related tables.
- Constraints (`NOT NULL`, `UNIQUE`, `CHECK`, `REFERENCES`) let the database reject bad data.
- Good schema design makes queries simple; bad design makes them slow and wrong.
```sql
CREATE TABLE customers (
  id    INTEGER PRIMARY KEY,
  name  TEXT NOT NULL,
  email TEXT UNIQUE
);

CREATE TABLE orders (
  id          INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),  -- foreign key
  total       NUMERIC(10, 2) NOT NULL
);
```

###### Data, Datasets and Databases {p1}
> Data is a collection of recorded facts, such as a price, a name or a click time. On its own a value means little; organized and given context it becomes information. Data comes in kinds: quantitative (numbers you can measure or count) and qualitative (categories and descriptions), and by shape it is structured, semi-structured or unstructured. A dataset is a collection of related data prepared for a purpose, often a single file or table. A database is an organized, persistent store of data managed by software so many users can add, find and update it safely. The common mistake is treating a pile of spreadsheet files as a database: without structure, rules and shared access, the data drifts and duplicates.
- Data: raw facts; information: data organized and interpreted in context.
- Quantitative data is discrete (counts) or continuous (measurements); qualitative data is nominal (no order) or ordinal (ordered).
- Structured data fits tables; semi-structured (JSON, XML) has tags; unstructured (text, images) has no schema.
- Dataset: a bounded collection for a task, for example a CSV export of last year's orders.
- Database: a long-lived, organized store with rules, accessed concurrently through a DBMS.
- Databases avoid the redundancy, inconsistency and access problems of scattered files.
| Term | What it is | Example |
| --- | --- | --- |
| Data | Individual recorded facts | 19.99, 'Jakarta' |
| Dataset | Collection prepared for a purpose | orders_2024.csv |
| Database | Managed, persistent, shared store | The shop's PostgreSQL database |
? Is a customer's star rating from 1 to 5 quantitative or qualitative, and which subtype?
= Qualitative and **ordinal**: the stars are ordered categories, but the distance between 1 and 2 stars need not equal the distance between 4 and 5.
```sql
-- A database holds many related tables; a query extracts a dataset for one purpose
CREATE TABLE orders (id INTEGER PRIMARY KEY, city TEXT, rating INTEGER, total NUMERIC(10,2));
INSERT INTO orders VALUES (1, 'Jakarta', 5, 19.99), (2, 'Bandung', 3, 7.50);

SELECT city, rating, total     -- qualitative (city, ordinal rating) and quantitative (total)
FROM orders
WHERE total > 5;
```

###### Tables, Rows, Columns and Data Types {p1}
> A relational database stores everything in tables. A table is a fixed set of typed columns, and each row is one record such as one customer or one order. Every column has a data type that restricts what it can hold and how it sorts and compares. Choosing types carefully, for example `NUMERIC` for money rather than floating point, prevents subtle bugs. The common mistake is storing everything as text, which loses validation and sorts numbers incorrectly.
- Row = one record; column = one attribute with a single type.
- Common types: `INTEGER`, `NUMERIC(p, s)`, `TEXT` or `VARCHAR(n)`, `DATE`, `TIMESTAMP`, `BOOLEAN`.
- Use `NUMERIC`/`DECIMAL` for money; `FLOAT` introduces rounding errors.
- Store dates as `DATE` or `TIMESTAMP`, not text, so you can filter and compare by time.
- `NOT NULL` forces a value; `DEFAULT` supplies one when omitted.
- Column order in a table is not meaningful; use `ORDER BY` for row order.
| Type | Holds | Example |
| --- | --- | --- |
| `INTEGER` | Whole numbers | 42 |
| `NUMERIC(10, 2)` | Exact decimals | 19.99 |
| `TEXT` | Strings | 'Sari' |
| `DATE` | Calendar date | '2024-07-01' |
| `TIMESTAMP` | Date and time | '2024-07-01 09:30:00' |
| `BOOLEAN` | True or false | TRUE |

```sql
CREATE TABLE products (
  id         INTEGER PRIMARY KEY,
  name       TEXT          NOT NULL,
  price      NUMERIC(10,2) NOT NULL CHECK (price >= 0),   -- reject negative prices
  in_stock   BOOLEAN       NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

###### Primary Keys, Foreign Keys and Relationships {p1}
> A primary key uniquely identifies each row, so other tables can point at it. A foreign key is a column whose value must match an existing primary key in another table, which lets the database enforce referential integrity: you cannot create an order for a customer that does not exist. Foreign keys model three relationship shapes: one-to-many (one customer, many orders), one-to-one, and many-to-many through a join table. The mistake to avoid is duplicating related data instead of referencing it.
- A primary key is unique and not null; surrogate integer ids are common, natural keys (like email) can change.
- A foreign key rejects inserts or deletes that would leave a dangling reference.
- `ON DELETE CASCADE` deletes children with the parent; `RESTRICT` blocks the delete.
- One-to-many: foreign key on the "many" side (`orders.customer_id`).
- Many-to-many needs a junction table holding two foreign keys (`student_courses`).
- Index foreign key columns you join on; many engines do not do it automatically.
| Relationship | Example | How to model |
| --- | --- | --- |
| One-to-many | Customer has orders | FK on `orders` |
| One-to-one | User has one profile | FK with `UNIQUE` |
| Many-to-many | Students and courses | Junction table with two FKs |

```sql
CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  course_id  INTEGER NOT NULL REFERENCES courses(id)  ON DELETE CASCADE,
  enrolled_on DATE NOT NULL DEFAULT CURRENT_DATE,
  PRIMARY KEY (student_id, course_id)   -- composite key: each pair at most once
);
```

###### Normalization and Schema Design {p1}
> Normalization organizes tables so each fact is stored once. If a customer's address is repeated on every order row, updating it means changing many rows and risking inconsistency. Splitting into `customers` and `orders` linked by a key fixes that. First normal form wants atomic values, second removes partial dependencies on part of a composite key, and third removes columns that depend on non-key columns. Analytics systems sometimes denormalize on purpose for read speed, but transactional systems should normalize first.
- 1NF: one value per cell, no repeating groups (no comma-separated lists in a column).
- 2NF: every non-key column depends on the whole key.
- 3NF: non-key columns depend only on the key, not on each other.
- Benefits: no update anomalies, less storage, consistent data.
- Trade-off: more tables mean more joins; reporting tables may denormalize deliberately.
- Name tables and columns consistently (singular or plural, `snake_case`).
? Why is storing `tags = 'sql,python,go'` in one column a design smell?
= It breaks first normal form: one column holds a list. You cannot index, join, count or validate individual tags easily, queries need string matching like `LIKE '%sql%'` that also hits false matches, and updates are error-prone. Use a separate tags table linked by a junction table.
```sql
-- Unnormalized: city and country repeat on every order, and can drift apart
-- orders(id, customer_name, customer_city, customer_country, total)

-- Normalized: each fact lives in one place
CREATE TABLE cities    (id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL);
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL,
                        city_id INTEGER REFERENCES cities(id));
CREATE TABLE orders    (id INTEGER PRIMARY KEY,
                        customer_id INTEGER NOT NULL REFERENCES customers(id),
                        total NUMERIC(10,2) NOT NULL);
```

###### Relational vs NoSQL Databases {p1}
> Relational databases enforce a schema, support joins and offer ACID transactions, which suits structured business data. NoSQL is an umbrella for stores that relax some of that: document stores (MongoDB), key-value stores (Redis), wide-column stores (Cassandra) and graph databases. They trade strict schema and joins for flexible shape, easy horizontal scaling or specialized access patterns. Choose by the access pattern and consistency needs, not by fashion; most applications start well on a relational database.
- Relational: fixed schema, joins, strong consistency, SQL; PostgreSQL, MySQL, SQLite.
- Document: JSON-like records with flexible fields; good for varied nested data.
- Key-value: fastest lookups by key; caches and sessions.
- Wide-column and graph: massive write scale and relationship traversal respectively.
- ACID (atomicity, consistency, isolation, durability) is the default in relational systems.
- Many relational systems now also store JSON columns, blurring the line.
| | Relational | Document NoSQL |
| --- | --- | --- |
| Schema | Fixed, enforced | Flexible per document |
| Relationships | Joins, foreign keys | Embed or reference manually |
| Transactions | Strong ACID | Varies, often per document |
| Best for | Structured business data | Varied nested data, huge scale |

##### Database Management Systems {p1}
> A DBMS is the software layer that stores data and serves queries. This module compares common systems, explains what a DBMS provides beyond storage, and shows how to connect and work with one. You will see the difference between server-based and file-based engines and where dialects diverge.
- Popular relational systems: PostgreSQL, MySQL, SQLite, SQL Server, Oracle.
- A DBMS handles transactions (ACID), concurrency, indexing, backup and access control.
- Client tools (psql, DBeaver, DB Browser) connect to a server and send SQL.
- SQL dialects differ slightly (e.g. `LIMIT` vs `TOP`), so check your engine's docs.
- Server databases are shared by many clients; SQLite is an embedded single-file engine.
- Pick the engine from workload, team skills and hosting, not from SQL syntax alone.
```bash
# Connect to PostgreSQL and list tables
psql -h localhost -U postgres -d shop
\dt
# Or use a file-based database with no server
sqlite3 shop.db ".tables"
```

###### What a DBMS Does {p1}
> A database management system sits between your queries and the files on disk. It parses SQL, plans an efficient execution, reads and writes storage, and guarantees correctness when many users work at once. Its core promises are transactions (a group of changes succeeds or fails as a whole), concurrency control (readers and writers do not corrupt each other), indexes for fast lookup, durability after a crash, and access control. Understanding this explains why a query is declarative: you ask for a result and the optimizer chooses the plan.
- Transactions: `BEGIN`, `COMMIT`, `ROLLBACK` group statements atomically.
- ACID: atomicity, consistency, isolation, durability.
- Concurrency control (locks or MVCC) lets many sessions work without seeing half-finished changes.
- Indexes (usually B-trees) speed lookups at the cost of slower writes and more storage.
- `EXPLAIN` shows the plan the optimizer chose.
- Backups, replication and role-based permissions are DBMS responsibilities.
? What does atomicity guarantee in a money transfer between two accounts?
= The debit and the credit happen together or not at all. If anything fails midway, the whole transaction is rolled back, so money is never taken from one account without arriving in the other.
```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;      -- both changes become permanent together
-- If anything fails before COMMIT, ROLLBACK undoes both
```

###### Choosing a DBMS: PostgreSQL, MySQL, SQLite and Others {p1}
> The major relational systems share the SQL core but differ in features, licensing and operation. PostgreSQL is a feature-rich open-source server with strong standards support and JSON, arrays and extensions. MySQL and MariaDB are widely hosted and fast for simple web workloads. SQLite is a serverless library that stores a whole database in one file, ideal for learning, mobile apps and tests. SQL Server and Oracle dominate in some enterprises. Cloud-managed versions remove the operations burden.
- PostgreSQL: advanced types, window functions, extensions; a strong default for new projects.
- MySQL and MariaDB: very common in web hosting and legacy stacks.
- SQLite: zero setup, a single file; not for many concurrent writers.
- SQL Server and Oracle: commercial, deep enterprise tooling.
- Cloud options: Amazon RDS and Aurora, Cloud SQL, Azure SQL, managed for backups and scaling.
- Analytics warehouses (BigQuery, Snowflake) use SQL but are built for large scans, not row updates.
- In industry: banks run core ledgers on Oracle or SQL Server, e-commerce and startups favor PostgreSQL or MySQL, and mobile apps embed SQLite.
- Data teams typically read from a production replica and analyze in a cloud warehouse, so the live system is not slowed down.
| Engine | Type | Good for |
| --- | --- | --- |
| PostgreSQL | Server | General purpose, complex queries |
| MySQL | Server | Web applications |
| SQLite | Embedded file | Learning, mobile, tests |
| SQL Server | Server | Microsoft enterprise stacks |
| BigQuery | Cloud warehouse | Analytics at scale |

###### Connecting with Client Tools {p1}
> You send SQL to a DBMS through a client. Command-line clients like `psql` and `sqlite3` are quick and scriptable; graphical tools like DBeaver, pgAdmin or DB Browser for SQLite show tables and results visually. Applications connect through a driver with a connection string holding host, port, database and credentials. Keep credentials out of source code, and use a read-only account for exploration so a mistake cannot change data.
- `psql -h host -U user -d database` opens an interactive session; `\dt` lists tables, `\d table` describes one.
- `sqlite3 shop.db` opens a file database; `.tables` and `.schema` inspect it.
- Run a script file with `psql -f script.sql` or `.read script.sql` in SQLite.
- GUI clients are best for exploring; scripts are best for repeatable work.
- Connection string pattern: `postgresql://user:password@host:5432/dbname`.
- Use environment variables or a secret store for passwords.
```bash
# Create, populate and query a tiny SQLite database from the shell
sqlite3 shop.db <<'SQL'
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO customers (name) VALUES ('Sari'), ('Budi');
.mode column
.headers on
SELECT * FROM customers;
SQL
```

###### SQL Dialects and Portability {p1}
> SQL is standardized, but every engine adds its own syntax and functions. Row limiting is `LIMIT n` in PostgreSQL, MySQL and SQLite, `TOP n` in SQL Server and `FETCH FIRST n ROWS ONLY` in the standard. String concatenation, date functions, auto-increment columns and identifier quoting also differ. The portable core (SELECT, WHERE, GROUP BY, JOIN, standard types) works almost everywhere, so learn that first, then consult your engine's documentation for the rest.
- Limit rows: `LIMIT 10` (PostgreSQL, MySQL, SQLite), `TOP 10` (SQL Server), `FETCH FIRST 10 ROWS ONLY` (standard).
- Concatenate: `||` (PostgreSQL, SQLite, standard), `CONCAT()` (MySQL, SQL Server).
- Auto-increment: `SERIAL` or identity columns, `AUTO_INCREMENT`, `AUTOINCREMENT`, `IDENTITY`.
- Current time: `CURRENT_TIMESTAMP` is standard; `NOW()` is common but not universal.
- Quote identifiers with double quotes in the standard, backticks in MySQL, brackets in SQL Server.
- Write standard SQL where you can to ease migration.
| Task | PostgreSQL | SQL Server |
| --- | --- | --- |
| First 5 rows | `LIMIT 5` | `SELECT TOP 5` |
| Concatenate | `first \|\| last` | `first + last` |
| Now | `NOW()` | `GETDATE()` |

##### Introduction to SQL {p1}
> SQL is split into sublanguages by purpose. This module introduces them, the anatomy of a statement, and the statements that change data safely. The sub-topics cover the sublanguage families, the data types and syntax rules, and the INSERT, UPDATE and DELETE statements with the habits that prevent accidents.
- DDL defines structure (CREATE, ALTER, DROP); DML changes data (INSERT, UPDATE, DELETE); DQL reads (SELECT); DCL controls access (GRANT).
- Keywords are case-insensitive; statements end with a semicolon.
- Common types: INTEGER, NUMERIC, TEXT/VARCHAR, DATE, TIMESTAMP, BOOLEAN.
- `UPDATE` and `DELETE` without `WHERE` affect every row; always test with `SELECT` first.
- Wrap risky changes in a transaction so you can `ROLLBACK`.
- Comments: `-- line` and `/* block */`.
```sql
INSERT INTO customers (id, name, email)
VALUES (1, 'Sari', 'sari@example.com');

UPDATE customers
SET email = 'sari@new.example'
WHERE id = 1;                 -- never omit WHERE

DELETE FROM customers WHERE id = 1;
```

###### SQL Sublanguages: DDL, DML, DQL and DCL {p1}
> The SQL language is grouped by what a statement does. Data definition language (DDL) creates and changes structure: `CREATE`, `ALTER`, `DROP`. Data manipulation language (DML) changes rows: `INSERT`, `UPDATE`, `DELETE`. Data query language (DQL) is `SELECT`, which only reads. Data control language (DCL) manages permissions with `GRANT` and `REVOKE`. Knowing the group tells you the risk: DQL is safe, DML changes data, DDL changes the schema and is often not undoable.
- DDL: `CREATE TABLE`, `ALTER TABLE ... ADD COLUMN`, `DROP TABLE`, `TRUNCATE`.
- DML: `INSERT`, `UPDATE`, `DELETE`; usually transactional.
- DQL: `SELECT` reads without changing anything.
- DCL: `GRANT SELECT ON orders TO analyst`, `REVOKE`.
- Transaction control (`BEGIN`, `COMMIT`, `ROLLBACK`) is sometimes listed as TCL.
- Give analysts read-only accounts so exploration is safe.
- SQL began at IBM in the 1970s (as SEQUEL) on top of Codd's relational model and became an ANSI and ISO standard in 1986.
- SQL is pronounced "S-Q-L" or "sequel" and is used by nearly every relational DBMS, with small dialect differences.
| Group | Statements | Changes |
| --- | --- | --- |
| DDL | `CREATE`, `ALTER`, `DROP` | Structure |
| DML | `INSERT`, `UPDATE`, `DELETE` | Rows |
| DQL | `SELECT` | Nothing |
| DCL | `GRANT`, `REVOKE` | Permissions |

```sql
ALTER TABLE customers ADD COLUMN city TEXT;      -- DDL: change the structure
INSERT INTO customers (id, name, city)           -- DML: add a row
VALUES (2, 'Budi', 'Jakarta');
SELECT name, city FROM customers;                -- DQL: read
GRANT SELECT ON customers TO analyst;            -- DCL: allow reading (PostgreSQL)
```

###### Statement Syntax and Data Types {p1}
> A SQL statement is a keyword followed by clauses, ended by a semicolon. Keywords and function names are case-insensitive, but many teams write them in uppercase for readability. String literals use single quotes, double quotes are for identifiers, and `--` starts a comment. Literals must match the column type: dates are written as `'2024-07-01'` or `DATE '2024-07-01'`. Be careful with implicit conversions between text and numbers, because they can change results or prevent index use.
- Strings in single quotes: `'Sari'`; escape a quote by doubling it: `'O''Brien'`.
- Date literals: `DATE '2024-07-01'`, timestamps `TIMESTAMP '2024-07-01 09:30:00'`.
- `CAST(x AS INTEGER)` or `x::integer` (PostgreSQL) convert types explicitly.
- Whitespace and line breaks are free; format for readability.
- Aliases with `AS` rename columns and tables: `SELECT total AS revenue`.
- Use `NULL`, not an empty string, for unknown values.
```sql
-- A readable statement: uppercase keywords, one clause per line
SELECT id,
       UPPER(name)           AS name_upper,
       CAST(total AS INTEGER) AS total_int
FROM   orders
WHERE  created_at >= DATE '2024-07-01'
  AND  note <> 'O''Brien';          -- doubled quote escapes the apostrophe
```

###### INSERT, UPDATE and DELETE Safely {p1}
> `INSERT` adds rows, `UPDATE` changes existing ones, and `DELETE` removes them. The danger is that `UPDATE` and `DELETE` without a `WHERE` clause apply to every row. A safe habit is to write the `WHERE` first, run it as a `SELECT` to see which rows match, and only then convert it to the destructive statement, ideally inside a transaction. Specify column names in `INSERT` so the statement survives schema changes.
- `INSERT INTO t (a, b) VALUES (1, 'x'), (2, 'y');` inserts several rows at once.
- `UPDATE t SET a = 1 WHERE ...;` can set several columns with commas.
- `DELETE FROM t WHERE ...;` removes rows; `TRUNCATE` empties a table quickly.
- Preview with `SELECT * FROM t WHERE ...` using the identical condition.
- Run risky statements in `BEGIN ... ROLLBACK` first, then `COMMIT` when the row count looks right.
- Constraint violations (duplicate key, missing foreign key) make the statement fail without partial change.
? What happens if you run `DELETE FROM customers;` with no WHERE?
= Every row in `customers` is deleted; the table remains but is empty. Unless you are inside an open transaction you can roll back, the only recovery is from backups, which is why you run a `SELECT` with the same condition first.
```sql
BEGIN;
-- 1. Preview what will change
SELECT id, email FROM customers WHERE email LIKE '%@old.example';

-- 2. Apply the change
UPDATE customers
SET email = REPLACE(email, '@old.example', '@new.example')
WHERE email LIKE '%@old.example';

-- 3. Check the row count in your client, then COMMIT (or ROLLBACK if it looks wrong)
COMMIT;
```

###### Entity Relationship Diagrams {p1}
> An entity relationship diagram (ERD) is a picture of a database design. Entities (usually tables) are drawn as boxes listing their attributes (columns), with the primary key marked. Lines between entities show relationships and their cardinality: one-to-one, one-to-many or many-to-many. Drawing an ERD before writing `CREATE TABLE` statements catches design problems early and gives the team a shared map of the data. The common mistake is drawing a many-to-many line and forgetting it needs a junction table in the physical schema.
- Entity: a thing you store data about (customer, order, product); becomes a table.
- Attribute: a property of the entity (name, price); becomes a column. Mark PK and FK.
- Relationship: how entities connect; becomes a foreign key or a junction table.
- Crow's foot notation: a single bar means one, a crow's foot means many, a circle means optional.
- Conceptual ERD shows entities only; logical adds attributes and keys; physical adds types and constraints.
- Tools such as dbdiagram.io, DBeaver or draw.io can draw or generate ERDs from a schema.
| Relationship | Read as | Physical design |
| --- | --- | --- |
| One-to-one | A user has one profile | FK with `UNIQUE` |
| One-to-many | A customer places many orders | FK on the many side |
| Many-to-many | An order contains many products, a product is in many orders | Junction table |
? How does a many-to-many relationship in an ERD become tables?
= It becomes three tables: the two entity tables plus a junction (associative) table holding a foreign key to each, often with a composite primary key, for example `enrollments(student_id, course_id)` between `students` and `courses`.
```sql
-- Physical form of the ERD: customers 1--< orders >--< products (via order_items)
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE products  (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price NUMERIC(10,2));
CREATE TABLE orders    (id INTEGER PRIMARY KEY,
                        customer_id INTEGER NOT NULL REFERENCES customers(id));
CREATE TABLE order_items (
  order_id   INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity   INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
```

##### Basic Queries {p1}
> SELECT retrieves data. This module covers choosing columns, filtering rows, handling NULL, sorting and limiting, and collapsing rows with aggregates and groups. The sub-topics follow the logical flow of a query: pick columns, filter, order, then summarize.
- `WHERE` filters rows with `=`, `<>`, `BETWEEN`, `IN`, `LIKE` and `IS NULL`.
- `NULL` is unknown: `= NULL` never matches, use `IS NULL`.
- `ORDER BY ... DESC` sorts; `LIMIT` caps rows.
- Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) collapse rows; `GROUP BY` sets the groups.
- `HAVING` filters groups after aggregation.
- Logical order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT, so aliases defined in SELECT are not visible in WHERE.
? What is the difference between `COUNT(*)` and `COUNT(column)`?
= `COUNT(*)` counts all rows, including rows with NULLs. `COUNT(column)` counts only rows where that column is not NULL.
```sql
SELECT customer_id,
       COUNT(*)   AS order_count,
       SUM(total) AS revenue
FROM orders
WHERE total > 0
GROUP BY customer_id
HAVING SUM(total) > 100
ORDER BY revenue DESC
LIMIT 10;
```

###### SELECT, Aliases and Expressions {p1}
> `SELECT` lists the columns or expressions to return and `FROM` names the table. Avoid `SELECT *` in real queries: it returns columns you do not need, breaks when the schema changes and can be slow. You can compute values with arithmetic and functions, rename them with `AS`, and remove repeated rows with `DISTINCT`. Aliases make output readable but exist only after SELECT is evaluated, so they cannot be used in `WHERE`.
- `SELECT name, price * 1.1 AS price_with_tax FROM products;` computes per row.
- `SELECT DISTINCT city FROM customers;` returns unique values.
- String functions: `UPPER`, `LOWER`, `TRIM`, `LENGTH`, `SUBSTR`; `||` to concatenate.
- `CASE WHEN ... THEN ... ELSE ... END` adds if-else logic inside a query.
- Table aliases (`FROM orders o`) shorten names and are required in self joins.
- Select only the columns you need to reduce data transferred.
```sql
SELECT id,
       name,
       price,
       price * 1.1 AS price_with_tax,
       CASE WHEN price >= 100 THEN 'premium'
            WHEN price >= 20  THEN 'standard'
            ELSE 'budget' END AS tier
FROM products;
```

###### Filtering with WHERE and NULL {p1}
> `WHERE` keeps only the rows for which its condition is true. Combine conditions with `AND`, `OR` and `NOT`, using parentheses because `AND` binds tighter than `OR`. SQL uses three-valued logic: a comparison with `NULL` yields unknown, not true or false, so `WHERE x = NULL` matches nothing and `x <> 5` also drops rows where x is NULL. Use `IS NULL` and `IS NOT NULL`, or `COALESCE` to supply a default.
- Comparison: `=`, `<>` (or `!=`), `<`, `<=`, `>`, `>=`.
- `BETWEEN 10 AND 20` is inclusive on both ends; `IN ('SG', 'ID')` matches a list.
- `LIKE 'Sa%'` matches by pattern: `%` is any run of characters, `_` is one character.
- `NOT LIKE '%test%'` excludes a pattern; `LIKE` is case-sensitive in PostgreSQL (use `ILIKE` there) but not in MySQL by default.
- `NOT` negates any condition: `NOT IN ('SG', 'ID')`, `NOT BETWEEN`, `NOT (a AND b)`.
- `NULL` propagates: `NULL + 1` is NULL, and `NULL = NULL` is not true.
- `COALESCE(discount, 0)` returns the first non-NULL argument.
- Wrap mixed `AND`/`OR` in parentheses to say what you mean.
| Expression | Result when x is NULL |
| --- | --- |
| `x = 5` | Unknown (row excluded) |
| `x <> 5` | Unknown (row excluded) |
| `x IS NULL` | True |
| `COALESCE(x, 0)` | 0 |

```sql
SELECT name, city, discount
FROM customers
WHERE (city = 'Jakarta' OR city = 'Bandung')   -- parentheses fix the precedence
  AND discount IS NOT NULL                      -- never use = NULL
  AND name LIKE 'S%'
  AND signup_date BETWEEN DATE '2024-01-01' AND DATE '2024-12-31';
```

###### Sorting and Limiting Results {p1}
> Rows come back in no guaranteed order unless you add `ORDER BY`. Sort by one or several columns, each ascending (default) or `DESC`. `LIMIT` caps the number of rows, and `OFFSET` skips some, which is the basis of simple pagination. Without `ORDER BY`, `LIMIT` returns an arbitrary subset, so always pair them. Large offsets are slow because the engine still reads the skipped rows.
- `ORDER BY total DESC, created_at ASC` sorts by the first key, then the second.
- You may order by an alias or a column position, though names are clearer.
- `NULL` sorts first or last depending on the engine; `NULLS LAST` makes it explicit where supported.
- Top N: `ORDER BY revenue DESC LIMIT 5`.
- Pagination: `LIMIT 20 OFFSET 40` gives the third page of 20.
- Add a unique tiebreaker column to the sort so pages are stable.
```sql
-- Top 5 most expensive products in each page request, stable order
SELECT id, name, price
FROM products
ORDER BY price DESC, id ASC      -- id breaks ties so results are deterministic
LIMIT 5 OFFSET 0;                -- page 1; use OFFSET 5 for page 2
```

###### Aggregation, GROUP BY and HAVING {p1}
> Aggregate functions collapse many rows into one value: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`. `GROUP BY` splits rows into groups first, so the aggregate is computed per group, for example revenue per customer. Every selected column must either be in `GROUP BY` or inside an aggregate. `WHERE` filters rows before grouping, while `HAVING` filters groups after aggregation, which is why `HAVING SUM(total) > 100` works and `WHERE SUM(total) > 100` does not.
- `COUNT(*)` counts rows; `COUNT(col)` counts non-NULL values; `COUNT(DISTINCT col)` counts unique values.
- `SUM` and `AVG` ignore NULL values; `AVG` of an empty set is NULL.
- Group by several columns to get finer groups (per city and per month).
- `WHERE` runs before grouping and cannot reference aggregates; `HAVING` runs after.
- Filter early with `WHERE` to reduce the rows the engine must group.
- Every non-aggregated column in SELECT must appear in `GROUP BY`.
| Clause | Filters | Can use aggregates? |
| --- | --- | --- |
| `WHERE` | Rows, before grouping | No |
| `HAVING` | Groups, after grouping | Yes |

? Why does `SELECT customer_id, name, SUM(total) ... GROUP BY customer_id` fail on most engines?
= `name` is neither grouped nor aggregated, so for a group the engine does not know which `name` value to return. Add `name` to `GROUP BY` or wrap it in an aggregate such as `MAX(name)`; some engines allow it if `name` is functionally dependent on the key.
```sql
SELECT city,
       COUNT(*)                  AS orders,
       COUNT(DISTINCT customer_id) AS customers,
       ROUND(AVG(total), 2)      AS avg_order,
       MAX(total)                AS biggest
FROM orders
WHERE status = 'paid'            -- row filter, before grouping
GROUP BY city
HAVING COUNT(*) >= 10            -- group filter, after grouping
ORDER BY orders DESC;
```

#### Getting Started with Python Programming {p1}
> Shared course (Foundation level). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-getting-started-with-python-programming

#### Machine Learning for Beginners {p1}
> Shared course (Beginner level). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-machine-learning-for-beginners

#### Data Analysis Fundamentals {p2} {#course-data-analysis-fundamentals}
> The full data analysis workflow in Python: framing questions, descriptive statistics, wrangling, EDA, visualization and a dashboard. After it you can take a raw dataset to a defensible insight. (Intermediate level.)
- Workflow: wrangling (gather, assess, clean) then EDA, then visualization and explanatory analysis.
- Tools: pandas, NumPy, Matplotlib, Seaborn and Streamlit.
- Every cleaning decision should be documented because it changes the numbers.
- Keep raw data immutable and make the whole analysis re-runnable from a single script or notebook.
- Findings are only useful when they are tied to a decision and communicated with an honest chart.
- **Final project:** an end-to-end analysis of a public dataset with a Streamlit dashboard.
? Why do you assess data quality before computing any statistic?
= Statistics computed on dirty data are wrong but look authoritative: duplicates, missing values, impossible values, wrong types and placeholder codes such as 0 or 999 distort means, counts and correlations. Assessing quality first tells you what to clean and which results to trust.

##### The Data Analysis Process {p2}
> Data analysis turns data into decisions. This module covers the stages of the process, how to write a question that can actually be answered, the four types of analysis and the traps (confounding, bias) that make a correct calculation lead to a wrong conclusion. The stages are iterative: what you find while preparing data often changes the question.
- Stages: ask, prepare, process, analyze, share, act.
- Good questions are specific and measurable (SMART), not "analyze sales".
- Descriptive explains what happened; diagnostic why; predictive what next; prescriptive what to do.
- Correlation is not causation; confounders can create spurious links.
- Each stage produces an artifact: a question, a data inventory, a clean dataset, findings, a report, a decision.
- Stakeholders own the decision; the analyst owns the evidence and its limits.
| Analysis type | Question | Typical technique |
| --- | --- | --- |
| Descriptive | What happened? | Aggregates, trends, percent change |
| Diagnostic | Why did it happen? | Segmentation, drill-down, correlation |
| Predictive | What will happen? | Regression, classification, forecasting |
| Prescriptive | What should we do? | Experiments, optimization, scenarios |
```python
import pandas as pd

orders = pd.DataFrame({
    "month": ["Jan", "Feb", "Mar"],
    "revenue": [120, 150, 90],
})
orders["change_pct"] = orders["revenue"].pct_change() * 100
print(orders)    # descriptive: how did revenue move month over month?
```

###### Framing Questions and the Six Stages {p2}
> Analysis starts with a question, not a dataset. A vague request such as "analyze sales" cannot be answered, while "which product categories lost the most revenue between Q1 and Q2 in the north region, and by how much?" can. The six stages (ask, prepare, process, analyze, share, act) are a loop: findings often send you back to refine the question. The common mistake is to start exploring before agreeing what decision the result will inform.
- SMART questions are specific, measurable, action-oriented, relevant and time-bound.
- Translate a business request into a metric, a population, a time window and a comparison.
- Why it matters to a business: data replaces guesswork in pricing, stock, marketing and product decisions, and lets teams measure whether a change worked.
- Companies that analyze their data spot problems (falling retention, rising costs) earlier and find opportunities (underserved segments) competitors miss.
- Write down the decision the analysis will support and who makes it.
- List assumptions and out-of-scope items before touching data.
- Prepare = find and collect data; process = clean and validate it.
- Share = communicate findings; act = the stakeholder uses them.
| Vague | Sharper |
| --- | --- |
| Analyze sales | Which 3 categories drove the Q2 revenue drop vs Q1 in the north region? |
| Are customers happy? | Did average support rating change after the March release, by plan tier? |
| Improve retention | Which customers with no login in 30 days churned within 60 days? |
? Rewrite "look at our website traffic" as a SMART question.
= For example: 'Which three traffic sources brought the most visits that converted to a purchase in Q3 this year, and how did their conversion rates change compared with Q2?' It is specific, measurable, actionable, relevant and time-bound.
```text
Request:   "Sales feel down, can you look into it?"
Decision:  Which categories get promotion budget next quarter
Metric:    Revenue (sum of amount), excluding refunds
Scope:     North region, Q1 vs Q2 2025
Output:    Table of top 3 categories by revenue change, with a chart
Assumption: Refunds are recorded as negative amounts
```

###### Types of Analysis and Causation Traps {p2}
> The four analysis types form a ladder of difficulty: describing, explaining, predicting and prescribing. Most business work is descriptive and diagnostic. Observational data can show that two variables move together but not that one causes the other; a hidden confounder may drive both. Ice cream sales and drowning both rise in summer because of temperature, not because one causes the other.
- A confounder influences both the supposed cause and the effect.
- Only randomized experiments (A/B tests) reliably establish causation.
- Simpson's paradox: a trend in every subgroup can reverse in the combined data.
- Survivorship bias: analysing only the entities that survived hides the failures.
- Selection bias: the sample is not representative of the population you care about.
- Always ask what else could explain the pattern before reporting a driver.
? Name a confounder that could link coffee consumption and heart disease.
= Smoking. Heavy coffee drinkers have historically been more likely to smoke, and smoking causes heart disease, so it can create an association between coffee and heart disease without coffee itself being the cause. Stress or age could also confound.
```python
import pandas as pd

df = pd.DataFrame({
    "group":  ["A", "A", "B", "B"],
    "size":   ["small", "large", "small", "large"],
    "n":      [90, 10, 10, 90],
    "wins":   [81, 6, 8, 63],
})
by_size = df.assign(rate=df.wins / df.n)
print(by_size)                                    # A wins more in each size
total = df.groupby("group")[["wins", "n"]].sum()
print(total.wins / total.n)                       # but B looks better overall
```

###### Sharing Results and Acting on Them {p2}
> The last two stages decide whether the analysis matters. Sharing means turning findings into a story for a specific audience: lead with the answer, support it with one or two clear visuals, state the uncertainty and the limits, and end with a recommended action. Acting is the stakeholder's step, but you can make it easier by quantifying impact and by proposing how to measure whether the action worked. The common mistake is to present every step of the work instead of the conclusion.
- Structure: answer first, evidence second, method last (in an appendix).
- Tailor depth: executives want the decision and impact, peers want the method.
- Quantify: "revenue fell 12% (about 18k USD) because of two categories".
- State limitations: sample, missing data, assumptions and what you could not test.
- Recommend a specific next step and a metric that shows whether it worked.
- Keep the analysis reproducible so it can be updated when new data arrives.
| Audience | Needs | Format |
| --- | --- | --- |
| Executive | Decision and impact | One-page summary, 1 chart |
| Manager | Drivers and options | Short report, dashboard |
| Analyst peer | Method and caveats | Notebook, data dictionary |
? What belongs in the first sentence of a findings summary?
= The main finding and what it means for the decision, in plain language with the key number, for example 'Revenue fell 12% in Q2, driven by the north region; we recommend restoring its discount.' Details and methods come afterwards.
```python
import pandas as pd

q1 = pd.Series({"Toys": 100, "Books": 80, "Games": 60})
q2 = pd.Series({"Toys": 70, "Books": 82, "Games": 38})
change = (q2 - q1).sort_values()
pct = (change / q1 * 100).round(1)

headline = (f"Revenue fell by {-change.sum():.0f}k; "
            f"{change.index[0]} ({pct[change.index[0]]}%) and "
            f"{change.index[1]} ({pct[change.index[1]]}%) explain most of it.")
print(headline)    # lead with the answer, then show the chart that proves it
```

###### Tools for Processing and Visualizing Data {p2}
> Analysts choose tools by data size, how often the work repeats and who consumes the result. For processing, spreadsheets (Excel, Google Sheets) suit small, one-off tasks; SQL pulls and aggregates data inside databases and warehouses; Python (pandas, NumPy) and R handle cleaning, statistics and automation at any scale. For visualization, Python libraries (Matplotlib, Seaborn, Plotly) give full control in code, while BI tools such as Tableau, Power BI and Looker Studio let business users build and explore dashboards with drag and drop. The common mistake is forcing one tool to do everything, for example pasting a million rows into a spreadsheet.
- Spreadsheets: formulas, filters, pivot tables and quick charts; limited rows and hard to audit.
- SQL: the standard way to filter, join and aggregate data where it is stored.
- Python and R: scripted, repeatable cleaning, analysis and modeling; Jupyter notebooks mix code and narrative.
- Matplotlib and Seaborn: static charts in code; Plotly: interactive charts; Streamlit: code-based dashboards.
- Tableau, Power BI, Looker Studio: interactive dashboards for non-programmers, connected to live data.
- A common stack: SQL to extract, Python to clean and analyze, a BI tool or Streamlit to share.
| Tool | Best for | Limit |
| --- | --- | --- |
| Spreadsheet | Small, quick analysis | Scale, reproducibility |
| SQL | Extracting and aggregating stored data | Complex statistics |
| Python / R | Cleaning, statistics, automation | Needs programming |
| Tableau / Power BI / Looker Studio | Self-service dashboards | Licensing, complex transforms |
| Matplotlib / Seaborn | Custom charts in code | Static by default |
? Which tool would you use to share a weekly-updated sales view with managers who do not code?
= A BI dashboard tool such as Tableau, Power BI or Looker Studio connected to the sales data with a scheduled refresh, so managers see an updated interactive view without code or manual reports.
```python
import sqlite3
import pandas as pd
import matplotlib.pyplot as plt

con = sqlite3.connect(":memory:")
pd.DataFrame({"city": ["A", "B", "A"], "amount": [10, 20, 5]}).to_sql("orders", con)

df = pd.read_sql("SELECT city, SUM(amount) AS revenue FROM orders GROUP BY city", con)  # SQL extracts
df.plot.bar(x="city", y="revenue", legend=False, title="Revenue by city")              # Python visualizes
plt.show()
```

##### Descriptive Statistics in Practice {p2}
> Descriptive statistics summarize a dataset's centre, spread and shape so you can see it without reading every row. This module applies them with pandas and shows how to choose the right summary for the data, because a single wrong summary (such as the mean of a skewed variable) is one of the most common analytical errors. The sub-topics move from one variable to relationships between variables.
- Centre: mean (sensitive to outliers), median (robust), mode (most frequent).
- Spread: variance, standard deviation, range, IQR.
- Shape: skewness and quantiles; right-skewed data has mean above median.
- Correlation (`.corr()`) measures linear association from -1 to 1.
- `describe()` gives count, mean, std, min, quartiles and max in one call.
- Always pair a summary number with a picture of the distribution.
```python
import pandas as pd

s = pd.Series([3, 4, 4, 5, 6, 50])        # one outlier
print(s.mean(), s.median())               # 12.0 vs 4.5
q1, q3 = s.quantile([0.25, 0.75])
print("IQR:", q3 - q1)
print(s.describe())
```

###### Measures of Centre: Mean, Median, Mode {p2}
> A measure of centre answers "what is a typical value?". The mean uses every value, so a single extreme value drags it; the median is the middle value after sorting and ignores how extreme the tails are; the mode is the most common value and is the only one that works for categories. Choose by the data: use the median for incomes, house prices and response times, where a few huge values distort the mean.
- Mean = sum / n; it is the balance point of the data.
- Median is robust: changing the largest value does not move it.
- Mode can be multiple values; `Series.mode()` returns a Series.
- For right-skewed data the mean exceeds the median; for left-skewed it is below.
- Weighted means are needed when groups have different sizes.
- Report both mean and median when they differ a lot.
? When is the median a better summary than the mean?
= When the data are skewed or contain outliers, such as incomes, house prices or response times. The median is the middle value and is not dragged by extreme values, so it better represents the typical case.
```python
import pandas as pd

salaries = pd.Series([42, 45, 47, 50, 52, 400])    # thousands
print(salaries.mean())      # 106.0, pulled up by 400
print(salaries.median())    # 48.5, a typical salary
print(pd.Series(["red", "blue", "red"]).mode()[0])  # red

# Weighted mean: average score by city, weighted by students
scores = pd.DataFrame({"avg": [80, 60], "students": [10, 90]})
print((scores.avg * scores.students).sum() / scores.students.sum())  # 62.0
```

###### Measures of Spread and Shape {p2}
> Two datasets can have the same mean and look completely different. Spread measures how far values stray from the centre: standard deviation is the typical distance from the mean, the IQR (Q3 minus Q1) is the width of the middle 50 percent and is robust to outliers. Shape tells you about symmetry (skewness) and tails. The IQR also defines the common outlier rule: values beyond 1.5 times the IQR from the quartiles.
- pandas `std()` and `var()` use the sample formula (ddof=1) by default; NumPy uses ddof=0.
- Range (max minus min) is very sensitive to outliers.
- Outlier fences: Q1 - 1.5 IQR and Q3 + 1.5 IQR.
- Skewness above 0 means a longer right tail; below 0 a longer left tail.
- Coefficient of variation (std / mean) compares spread across different units.
- Quantiles (`quantile`) generalize the median: percentiles, deciles, quartiles.
| Measure | Robust to outliers? | Use when |
| --- | --- | --- |
| Std deviation | No | Roughly symmetric data |
| IQR | Yes | Skewed data, box plots |
| Range | No | Quick sanity check of limits |
| MAD | Yes | Outlier-prone data |
```python
import pandas as pd

x = pd.Series([3, 4, 4, 5, 6, 7, 40])
q1, q3 = x.quantile([0.25, 0.75])
iqr = q3 - q1
low, high = q1 - 1.5 * iqr, q3 + 1.5 * iqr
print(x[(x < low) | (x > high)])     # 40 is flagged
print(x.skew())                      # strongly positive
print(x.std() / x.mean())            # coefficient of variation
```

###### Correlation and Relationships {p2}
> Correlation measures how strongly two numeric variables move together. Pearson's r captures linear association from -1 (perfect negative) to +1 (perfect positive), with 0 meaning no linear relationship; it can miss curved relationships and is distorted by outliers. Spearman uses ranks and detects any monotonic relationship. A high correlation never proves causation, and a correlation computed on one grouped subset may differ from the whole.
- `df.corr()` returns a matrix of pairwise Pearson coefficients; `method="spearman"` for ranks.
- r squared is the share of variance in one variable explained linearly by the other.
- Always plot a scatter: Anscombe's quartet shows identical r with very different shapes.
- Correlation between categories needs other tools (crosstabs, chi-square).
- Spurious correlations appear when you test many pairs; expect some by chance.
- Check for outliers before trusting r.
? Can two variables have r = 0 and still be strongly related?
= Yes. Pearson r measures only linear association, so a perfect non-linear relationship such as `y = x^2` over symmetric values gives r = 0. Always plot a scatter, and consider Spearman for monotonic relationships.
```python
import pandas as pd

df = pd.DataFrame({
    "ad_spend": [10, 20, 30, 40, 50],
    "revenue":  [100, 180, 310, 390, 520],
    "returns":  [5, 4, 5, 4, 5],
})
print(df.corr().round(2))                      # matrix of Pearson r
print(df["ad_spend"].corr(df["revenue"], method="spearman"))
```

##### Data Processing Considerations {p2}
> Before cleaning anything, decide what is acceptable to use and how. This module covers data quality dimensions, the ethics and privacy of handling personal data, the biases that can invalidate a dataset before analysis starts and how to record assumptions so results can be audited. Skipping these checks is how analyses produce confident but wrong or unlawful results.
- Quality dimensions: accuracy, completeness, consistency, timeliness, uniqueness.
- Personal data needs consent, minimization and anonymization.
- Sampling bias and selection bias can invalidate conclusions before analysis begins.
- Document assumptions and data lineage so results can be audited.
- Know the source, the collection method, the date range and the unit of each row.
- Data that is legal to hold is not always ethical to use for a given purpose.
```python
import pandas as pd

df = pd.read_csv("customers.csv")
report = {
    "rows": len(df),
    "missing_pct": df.isna().mean().round(3).to_dict(),   # completeness
    "duplicate_rows": int(df.duplicated().sum()),          # uniqueness
}
print(report)
```

###### Data Quality Dimensions and Profiling {p2}
> Data quality is not one property but several, and each can fail independently. A profiling pass measures them before any analysis: how much is missing (completeness), whether values are plausible (accuracy), whether the same fact is stored the same way everywhere (consistency), whether it is recent enough (timeliness) and whether rows repeat (uniqueness). Profiling gives you numbers to put in the report rather than a vague worry.
- Completeness: share of non-null values per column.
- Accuracy: values match reality; check ranges such as age between 0 and 120.
- Consistency: same units and formats; "NY", "New York" and "ny" are one value.
- Timeliness: the data covers the period the question needs and is fresh enough.
- Uniqueness: no duplicate keys; check `df["id"].is_unique`.
- Validity: values conform to rules such as formats, allowed categories and referential links.
| Dimension | Check in pandas |
| --- | --- |
| Completeness | `df.isna().mean()` |
| Uniqueness | `df.duplicated().sum()` |
| Validity | `df["age"].between(0, 120)` |
| Consistency | `df["city"].str.lower().nunique()` vs `df["city"].nunique()` |
| Timeliness | `df["date"].min()`, `df["date"].max()` |
? A column has 2% nulls but 30% of its values are 0 meaning "unknown". Which dimension failed?
= **Completeness** (and validity): the zeros are disguised missing values, so the real missing rate is about 32%, not 2%. Convert the placeholder to NULL before profiling or analysis.
```python
import pandas as pd

df = pd.read_csv("customers.csv", parse_dates=["signup"])
checks = {
    "id_unique": df["id"].is_unique,
    "bad_age": int((~df["age"].between(0, 120)).sum()),
    "city_variants": df["city"].nunique() - df["city"].str.lower().str.strip().nunique(),
    "latest_signup": str(df["signup"].max().date()),
}
print(checks)
```

###### Data Credibility {p2}
> Credible data is data you can trust enough to base a decision on. A practical checklist is ROCCC: the data should be reliable (accurate, complete, unbiased), original (from the primary source or validated against it), comprehensive (contains what the question needs), current (recent enough) and cited (its source and collector are known). Data from an unknown blog, an outdated export or a secondhand summary may look fine but fail one of these tests. The common mistake is trusting a dataset because it is neatly formatted.
- Reliable: collected with a sound method and free of obvious errors or bias.
- Original: prefer first-party or primary sources; validate secondhand data against the original.
- Comprehensive: covers the population, variables and period the question needs.
- Current: old data may no longer describe today's customers or prices.
- Cited: you know who collected it, when and how, so it can be checked and credited.
- Cross-check key figures against a second source when the decision is important.
| Check | Good sign | Warning sign |
| --- | --- | --- |
| Reliable | Documented method, plausible values | Many impossible values |
| Original | Official or first-party source | Copied from an unknown site |
| Comprehensive | All needed fields and segments | Key region missing |
| Current | Covers the recent period | Last updated years ago |
| Cited | Named publisher and license | No source stated |
? A dataset on a forum has no author and was last updated five years ago. Which ROCCC checks does it fail?
= It fails **Cited**, since the collector and method are unknown, and **Current**, since it is five years old. Because no one can trace it to a primary source, it also fails **Original** and its reliability cannot be verified.
```python
import pandas as pd

df = pd.read_csv("sales_export.csv", parse_dates=["date"])
meta = {"source": "internal ERP export", "extracted": "2025-06-30"}   # cited

print("latest record:", df["date"].max().date())                     # current?
print("regions:", sorted(df["region"].unique()))                     # comprehensive?
print("negative amounts:", int((df["amount"] < 0).sum()))            # reliable?
print(meta)
```

###### Ethics, Privacy and Bias {p2}
> Analysts routinely handle personal data, so privacy and fairness are part of the job, not an afterthought. The principles are consent (people agreed to this use), minimization (collect and keep only what you need), anonymization (remove or mask identifiers) and purpose limitation. Bias enters earlier than most people think: who is in the data, who was missed and how it was collected shape every later result.
- Personally identifiable information (PII): names, emails, phone numbers, precise locations, IDs.
- Pseudonymization replaces identifiers with tokens; it is reversible and still regulated.
- Anonymization must resist re-identification by combining fields such as zip code, birth date and gender.
- Selection bias: respondents who answer surveys differ from those who do not.
- Survivorship bias: only successful cases remain in the data.
- Report data limitations and who may be under-represented.
? Why is removing the name column not enough to anonymize a dataset?
= Other columns can still identify people when combined, such as postcode, birth date and gender (quasi-identifiers), or linked with other datasets. True anonymization also needs to remove, generalize or aggregate those and check re-identification risk.
```python
import hashlib
import pandas as pd

df = pd.read_csv("customers.csv")
SALT = "load-from-secret-store"             # never hard-code in real projects

df["customer_token"] = df["email"].map(
    lambda e: hashlib.sha256((SALT + e).encode()).hexdigest()[:12]
)
df = df.drop(columns=["email", "name", "phone"])      # minimization
df["birth_year"] = (df["birth_date"].str[:4].astype(int) // 10) * 10  # coarsen
df = df.drop(columns=["birth_date"])
```

###### Data Security {p2}
> Data security protects data from unauthorized access, change or loss. Privacy says what may be done with personal data; security makes sure only the right people can do it. Analysts are part of the defence: they download extracts, share files and connect to databases, and each step can leak data. The core controls are least-privilege access, encryption in transit and at rest, safe credential handling, and backups. The common mistake is emailing or uploading a raw customer export to a personal drive "just to analyze it quickly".
- Confidentiality, integrity and availability (the CIA triad) are the three goals of data security.
- Least privilege: request only the tables and columns you need; prefer read-only accounts.
- Encryption: use HTTPS and TLS connections; store sensitive files on encrypted, approved storage.
- Credentials: keep passwords and API keys in environment variables or a secret manager, never in notebooks or git.
- Share aggregates or masked data instead of raw personal records; delete extracts when done.
- Backups and access logs let you recover from mistakes and investigate incidents.
| Goal | Meaning | Example control |
| --- | --- | --- |
| Confidentiality | Only authorized people see data | Role-based access, encryption |
| Integrity | Data is not altered improperly | Read-only access, checksums, audit logs |
| Availability | Data is there when needed | Backups, redundancy |
? Why is a database password inside a shared notebook a security risk even if the repository is private?
= Private repositories can still be cloned, forked, shared or exposed by a leak or misconfiguration, and the secret stays in git history forever. Many people get the password, often with more access than needed. Store credentials in environment variables or a secrets manager and rotate any that were exposed.
```python
import os
import pandas as pd
from sqlalchemy import create_engine

# Credentials come from the environment, not from the code
url = os.environ["ANALYTICS_DB_URL"]          # e.g. set by a secret manager
engine = create_engine(url)                   # use a read-only analytics account

df = pd.read_sql("SELECT city, COUNT(*) AS customers FROM customers GROUP BY city", engine)
df.to_csv("customers_by_city.csv", index=False)   # share the aggregate, not raw rows
```

###### Documenting Assumptions and Lineage {p2}
> A result you cannot reproduce or explain is not trustworthy. Data lineage records where each dataset came from and every transformation applied to it; an assumptions log records every judgement call, such as how nulls were filled or which rows were dropped, and why. Both let a colleague, or you in six months, audit and re-run the analysis, and both make cleaning decisions visible to stakeholders who may disagree with them.
- Keep raw data read-only in a `data/raw` folder and write outputs elsewhere.
- Record source, extraction date, owner and licence for every dataset.
- Log row counts before and after each cleaning step so dropped rows are visible.
- Put cleaning in one script or notebook that runs top to bottom.
- Version the code with Git and note the library versions used.
- A data dictionary lists each column, type, unit and meaning.
```python
import pandas as pd

log = []

def step(df, name, fn):
    before = len(df)
    out = fn(df)
    log.append({"step": name, "rows_before": before, "rows_after": len(out)})
    return out

df = pd.read_csv("data/raw/sales.csv")
df = step(df, "drop duplicates", lambda d: d.drop_duplicates())
df = step(df, "drop null amounts", lambda d: d.dropna(subset=["amount"]))
print(pd.DataFrame(log))
```

##### Data Wrangling {p2}
> Wrangling has three steps: gathering, assessing and cleaning. Analysts typically spend most of their time here because real data arrives with missing values, wrong types, inconsistent text and duplicates, and every fix changes the numbers. This module shows each step with pandas, in the order you would do them: load, inspect, fix, reshape and combine.
- Gather from CSV, JSON, SQL or APIs; assess with `info()`, `describe()`, `isna()`, `duplicated()`.
- Handle missing values by dropping, imputing (median, mode) or flagging; choose by cause.
- Fix types with `astype` and `pd.to_datetime`; normalize text with `.str` methods.
- Remove duplicates with `drop_duplicates`; inspect outliers before deleting them.
- Never clean in place on the only copy; keep raw data untouched.
- Reshape and merge with `melt`, `pivot`, `merge` and `concat` when tables need combining.
```python
import pandas as pd

df = pd.read_csv("sales.csv")
df = df.drop_duplicates()
df["date"] = pd.to_datetime(df["date"], errors="coerce")
df["city"] = df["city"].str.strip().str.title()
df["amount"] = df["amount"].fillna(df["amount"].median())
df.info()
```

###### Gathering and Assessing Data {p2}
> Gathering loads data from wherever it lives, and assessing inspects it for problems before you change anything. pandas reads CSV, Excel, JSON and SQL, and APIs return JSON that you flatten into a table. Assessment has two flavours: visual (look at samples) and programmatic (`info`, `describe`, counts). Write each problem down as a quality issue (dirty data) or a tidiness issue (messy structure) and fix them one by one.
- `pd.read_csv` options: `dtype`, `parse_dates`, `na_values`, `usecols`, `nrows`.
- `pd.read_json`, `pd.read_excel` and `pd.read_sql` cover other sources; `pd.json_normalize` flattens nested JSON.
- `df.info()` shows dtypes and non-null counts; `df.describe(include="all")` summarizes every column.
- `df.sample(10)` is better than `head()` for spotting problems hidden in the middle.
- `value_counts(dropna=False)` reveals typos and hidden nulls.
- Quality issues are about content; tidiness issues are about structure.
? Why use `df.sample()` instead of `df.head()` while assessing?
= `head()` shows only the first rows, which are often sorted or come from one period or source, so problems elsewhere stay hidden. `sample()` draws random rows across the whole dataset, giving a more representative view of the issues.
```python
import pandas as pd

df = pd.read_csv(
    "sales.csv",
    dtype={"zip": "string"},          # keep leading zeros
    na_values=["", "N/A", "-"],       # treat these as missing
    parse_dates=["date"],
)
df.info()                              # dtypes and non-null counts
print(df.sample(5, random_state=0))
print(df["city"].value_counts(dropna=False).head(10))
print(df.describe(include="all"))
```

###### Handling Missing Values and Duplicates {p2}
> Missing data is a modelling decision, not just a nuisance. First find out why it is missing: random gaps, a broken sensor, or a value that was never applicable. Then choose to drop the rows, impute a value (mean, median, mode, forward fill) or keep the missingness as information with a flag column. Imputing with the median keeps the centre stable but shrinks the spread, so document it. Duplicates inflate counts and totals and must be removed on the right key.
- `isna().sum()` counts nulls; `dropna(subset=[...])` drops rows missing key fields.
- `fillna(value)`, `ffill()` and `interpolate()` impute; use the median for skewed numbers and the mode for categories.
- Add `df["amount_missing"] = df["amount"].isna()` to keep a signal before imputing.
- `drop_duplicates(subset=["order_id"], keep="first")` removes duplicate keys, not only fully identical rows.
- Dropping rows is safe only if the missingness is random and rare.
- Median imputation reduces variance; report the change.
| Strategy | Good when | Risk |
| --- | --- | --- |
| Drop rows | Few missing, random | Lose data, bias if not random |
| Mean or median | Numeric, little missing | Shrinks variance |
| Mode or "Unknown" | Categorical | Can hide a real category |
| Forward fill | Ordered time series | Wrong if gaps are long |
| Flag plus impute | Missingness is informative | More columns |
```python
import pandas as pd

df = pd.read_csv("sales.csv")
print(df.isna().sum())

df["amount_missing"] = df["amount"].isna()          # keep the signal
df["amount"] = df["amount"].fillna(df["amount"].median())
df["segment"] = df["segment"].fillna("Unknown")
df = df.dropna(subset=["order_id"])                  # key must exist
df = df.drop_duplicates(subset=["order_id"], keep="first")
```

###### Fixing Types, Text and Outliers {p2}
> Wrong types silently break analysis: a numeric column stored as text sorts "10" before "9", and dates stored as strings cannot be resampled. Convert with `astype` and `pd.to_datetime` or `pd.to_numeric` with `errors="coerce"`, which turns bad values into NaN so you can inspect them. Normalize text with the `.str` accessor so equivalent values match. Treat outliers as questions: they may be errors, or they may be the most interesting rows.
- `pd.to_numeric(s, errors="coerce")` and `pd.to_datetime(s, errors="coerce")` surface bad values as NaN or NaT.
- `astype("category")` saves memory for repeated strings.
- `.str.strip().str.lower()`, `.str.replace` and `.str.extract` clean text.
- Strip currency symbols and thousand separators before converting to numbers.
- Inspect outliers (box plot, IQR fences) before deleting; cap (winsorize) when appropriate.
- Check the result with `df.dtypes` after every conversion.
? Why use `errors="coerce"` instead of letting the conversion fail?
= A single bad value such as 'n/a' or '12,5' would otherwise stop the whole conversion. `errors="coerce"` turns unparseable values into `NaN`, so the conversion completes and you can count, inspect and handle the bad values explicitly.
```python
import pandas as pd

df = pd.read_csv("sales.csv", dtype=str)
df["amount"] = pd.to_numeric(
    df["amount"].str.replace(r"[$,]", "", regex=True), errors="coerce"
)
df["date"] = pd.to_datetime(df["date"], errors="coerce")
df["city"] = df["city"].str.strip().str.title().astype("category")

bad = df[df["amount"].isna() | df["date"].isna()]
print(len(bad), "rows need review")

hi = df["amount"].quantile(0.99)
df["amount_capped"] = df["amount"].clip(upper=hi)   # cap, do not delete
```

###### Reshaping and Combining Tables {p2}
> Real analyses rarely use one table. Tidy data has one variable per column, one observation per row and one table per observational unit. `melt` turns wide data into long, `pivot` does the reverse, `merge` joins tables on keys like SQL, and `concat` stacks tables. Joins are a major source of silent errors: a many-to-many join multiplies rows and inflates totals, so check row counts and use the `validate` argument.
- `pd.melt(df, id_vars=..., value_vars=...)` unpivots; `df.pivot(...)` and `pivot_table` reshape the other way.
- `pd.merge(a, b, on="id", how="left")`: inner, left, right, outer behave as in SQL.
- `validate="one_to_one"` or `"many_to_one"` raises if the key relationship is wrong.
- `indicator=True` adds a column showing which side each row came from.
- `pd.concat([a, b], ignore_index=True)` stacks tables with the same columns.
- Compare row counts before and after every merge.
| Join type | Keeps |
| --- | --- |
| inner | Keys in both tables |
| left | All left rows, matches from right |
| right | All right rows, matches from left |
| outer | Everything from both |
```python
import pandas as pd

orders = pd.read_csv("orders.csv")
customers = pd.read_csv("customers.csv")

merged = orders.merge(
    customers, on="customer_id", how="left",
    validate="many_to_one", indicator=True,
)
print(merged["_merge"].value_counts())     # orders with no matching customer

wide = pd.read_csv("scores_wide.csv")      # columns: student, math, art
long = wide.melt(id_vars="student", var_name="subject", value_name="score")
```

##### Exploratory Data Analysis {p2}
> EDA is open-ended investigation to understand structure, relationships and anomalies before formal analysis. You look at one variable at a time, then pairs, then several together, always asking whether a pattern is real and whether it matters. This module moves from distributions to group comparisons to customer-style segmentation, and stresses recording every finding with the table or chart that supports it.
- Univariate: distributions; bivariate: group comparisons and correlation; multivariate: pivots and heatmaps.
- `groupby().agg()` and `pivot_table` summarize across categories.
- RFM (recency, frequency, monetary) is a classic customer-analysis recipe.
- Record each finding with a chart or table that supports it.
- EDA generates hypotheses; it does not confirm them, so beware of finding patterns by chance.
- Check data quality problems that the exploration reveals and loop back to wrangling.
```python
import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
summary = (df.groupby("city")
             .agg(orders=("order_id", "nunique"),
                  revenue=("amount", "sum"),
                  avg_amount=("amount", "mean"))
             .sort_values("revenue", ascending=False))
print(summary.head())
print(df[["amount", "quantity"]].corr())
```

###### Univariate and Bivariate Exploration {p2}
> Start with each variable alone: for numbers look at the distribution (histogram, box plot, `describe`), for categories look at counts. Then compare pairs: numeric against numeric with scatter plots and correlation, numeric against category with grouped statistics, category against category with crosstabs. The aim is to learn the shape of the data and spot anything surprising such as spikes, gaps, impossible values or subgroups.
- Numeric: `hist`, `describe`, skew, outliers; categorical: `value_counts(normalize=True)`.
- Numeric vs numeric: scatter plot plus `corr()`.
- Numeric vs category: `groupby(...).agg(...)` or box plot per group.
- Category vs category: `pd.crosstab(a, b, normalize="index")`.
- Time: resample to a regular frequency and plot the trend.
- A spike at one value (such as 0 or 999) usually means a placeholder, not reality.
- Before exploring, write down two or three questions the exploration should answer ("Which channel brings the highest-value orders?") so you do not wander aimlessly.
- Revise and add questions as the data reveals patterns, and note which question each chart answers.
? How would you check whether two numeric columns are related?
= Plot a scatter plot to see the shape, including non-linear patterns and outliers, then compute a correlation such as `df[["a", "b"]].corr()` (Pearson for linear, Spearman for monotonic relationships).
```python
import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
print(df["amount"].describe())
print(df["channel"].value_counts(normalize=True))          # univariate

print(df.groupby("channel")["amount"].median())            # numeric vs category
print(pd.crosstab(df["city"], df["channel"], normalize="index"))
print(df[["amount", "quantity"]].corr())                   # numeric vs numeric

weekly = df.set_index("order_date")["amount"].resample("W").sum()
print(weekly.tail())
```

###### Grouping, Aggregation and Pivot Tables {p2}
> Most insight comes from splitting the data into groups, summarizing each and comparing. `groupby` follows split, apply, combine: it splits rows by key, applies an aggregation per group and combines the results. Named aggregation (`agg(total=("amount", "sum"))`) keeps output readable. `pivot_table` is a groupby with the second key spread across columns, ideal for heatmaps. A common mistake is averaging averages instead of recomputing from the underlying rows.
- `groupby("city").agg(orders=("order_id", "nunique"), revenue=("amount", "sum"))`.
- `groupby(["city", "channel"])` creates a multi-index; `reset_index()` flattens it.
- `pivot_table(index=, columns=, values=, aggfunc=)` with `margins=True` adds totals.
- `transform` returns a value per row, for example share of group total.
- `size()` counts rows including nulls; `count()` counts non-null values.
- Never average pre-computed averages; sum numerators and denominators.
```python
import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
df["month"] = df["order_date"].dt.to_period("M")

pt = df.pivot_table(index="city", columns="channel",
                    values="amount", aggfunc="sum", margins=True)
print(pt.round(0))

df["share_of_city"] = df["amount"] / df.groupby("city")["amount"].transform("sum")
top = df.groupby("city")["amount"].sum().nlargest(3)
print(top)
```

###### Customer Analysis with RFM {p2}
> RFM scores each customer on recency (days since last purchase), frequency (number of purchases) and monetary value (total spend). It is a simple, interpretable way to find best customers, customers at risk and one-time buyers without any machine learning. You compute the three numbers per customer relative to a fixed snapshot date, bin each into quintiles and combine the scores into segments that marketing can act on.
- Choose a snapshot date just after the last order so recency is well defined.
- Recency: lower is better; frequency and monetary: higher is better.
- `pd.qcut(..., 5, labels=False, duplicates="drop")` creates quintile scores.
- Reverse the recency score so 5 always means best.
- Segment names such as Champions, Loyal, At Risk and Lost come from score combinations.
- RFM describes behaviour in the past; it does not predict, but it is a strong baseline for segmentation.
? Why is the snapshot date fixed rather than "today"?
= Recency is measured from the snapshot date, so fixing it makes results reproducible and consistent. Using 'today' changes every customer's recency each time the code runs, and a date after the data ends inflates recency for everyone; the convention is the day after the last transaction.
```python
import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
snapshot = df["order_date"].max() + pd.Timedelta(days=1)

rfm = df.groupby("customer_id").agg(
    recency=("order_date", lambda d: (snapshot - d.max()).days),
    frequency=("order_id", "nunique"),
    monetary=("amount", "sum"),
)
rfm["R"] = pd.qcut(rfm["recency"], 5, labels=[5, 4, 3, 2, 1])   # recent = 5
rfm["F"] = pd.qcut(rfm["frequency"].rank(method="first"), 5, labels=[1, 2, 3, 4, 5])
rfm["M"] = pd.qcut(rfm["monetary"], 5, labels=[1, 2, 3, 4, 5])
rfm["segment"] = rfm["R"].astype(str) + rfm["F"].astype(str)
print(rfm.head())
```

##### Data Visualization with Python {p2}
> Visualization communicates findings and is also a tool for finding them. This module covers choosing the right chart for the question, building charts with Matplotlib (full control) and Seaborn (statistical plots with less code), and the design rules that keep a chart honest and readable. The sub-topics go from chart choice to the library mechanics to explanatory design.
- Match chart to question: line for trend, bar for comparison, histogram for distribution, scatter for relationship, heatmap for matrices.
- Label axes, add titles and avoid truncated axes or 3D effects that mislead.
- Seaborn gives statistical plots with less code; Matplotlib gives full control.
- Use color purposefully and keep it colorblind-safe.
- Exploratory charts are for you; explanatory charts are for an audience and need a clear message.
- Every chart should answer a single question stated in its title.
```python
import matplotlib.pyplot as plt
import seaborn as sns

fig, ax = plt.subplots(figsize=(8, 4))
sns.barplot(data=summary.reset_index(), x="city", y="revenue", ax=ax)
ax.set_title("Revenue by city")
ax.set_ylabel("Revenue (USD)")
plt.tight_layout()
plt.show()
```

###### Choosing the Right Chart {p2}
> Chart choice depends on the question and the data types, not on taste. Ask what you want the reader to see: a change over time, a comparison between categories, a distribution, a relationship or a share of a whole. Position and length are decoded most accurately by the eye, so favour bars and lines over pie slices, areas and colour intensity when precision matters.
- Trend over time: line chart; comparison of categories: bar chart (horizontal for long labels).
- Distribution: histogram, box plot, violin plot, ECDF.
- Relationship of two numbers: scatter plot; add a regression line or hexbin for dense data.
- Matrix of values or correlations: heatmap.
- Part-to-whole: stacked bar or a small number of pie slices; avoid more than five.
- Bar charts must start at zero; line charts need not.
| Question | Chart | Seaborn function |
| --- | --- | --- |
| How did it change? | Line | `lineplot` |
| Which is bigger? | Bar | `barplot` |
| How are values spread? | Histogram, box | `histplot`, `boxplot` |
| Are two variables related? | Scatter | `scatterplot`, `regplot` |
| Many pairs at once | Heatmap | `heatmap` |
? Why must a bar chart start at zero while a line chart need not?
= A bar's length encodes its value, so cutting the axis exaggerates differences visually. A line chart encodes change through position and slope, so zooming the y-axis to show variation is acceptable as long as the axis is clearly labelled.
```python
import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
fig, axes = plt.subplots(1, 3, figsize=(14, 3.5))

sns.histplot(df["amount"], bins=30, ax=axes[0])                 # distribution
sns.boxplot(data=df, x="channel", y="amount", ax=axes[1])       # compare groups
sns.scatterplot(data=df, x="quantity", y="amount", ax=axes[2])  # relationship

for ax, t in zip(axes, ["Order amounts", "Amount by channel", "Quantity vs amount"]):
    ax.set_title(t)
plt.tight_layout()
plt.show()
```

###### Matplotlib Fundamentals {p2}
> Matplotlib builds a figure from objects: a `Figure` holds one or more `Axes`, and each `Axes` holds the plotted artists, ticks and labels. The object-oriented interface (`fig, ax = plt.subplots()`) is preferred over the implicit `plt.plot` state machine because it makes multi-panel figures explicit and avoids drawing on the wrong plot. Most customization is a method on the Axes: titles, labels, limits, ticks, legends and annotations.
- `fig, ax = plt.subplots(nrows, ncols, figsize=(w, h))`; `axes` is an array for grids.
- Plot methods: `ax.plot`, `ax.bar`, `ax.hist`, `ax.scatter`, `ax.boxplot`.
- Customize with `set_title`, `set_xlabel`, `set_ylabel`, `set_xlim`, `legend`, `annotate`.
- `plt.tight_layout()` or `layout="constrained"` prevents overlapping labels.
- `fig.savefig("chart.png", dpi=150, bbox_inches="tight")` exports; call it before `plt.show()`.
- Use `ax.axhline` and `ax.axvline` for targets and thresholds.
```python
import matplotlib.pyplot as plt
import pandas as pd

monthly = pd.DataFrame({
    "month": pd.date_range("2025-01-01", periods=6, freq="MS"),
    "revenue": [120, 150, 90, 170, 190, 210],
})

fig, ax = plt.subplots(figsize=(8, 4), layout="constrained")
ax.plot(monthly["month"], monthly["revenue"], marker="o", label="Revenue")
ax.axhline(150, color="gray", linestyle="--", label="Target")
ax.annotate("Dip", (monthly["month"][2], 90), xytext=(10, -25),
            textcoords="offset points", arrowprops={"arrowstyle": "->"})
ax.set(title="Monthly revenue", ylabel="Revenue (USD thousands)")
ax.legend()
fig.savefig("revenue.png", dpi=150)
```

###### Seaborn Statistical Plots {p2}
> Seaborn sits on top of Matplotlib and works directly with DataFrames in long (tidy) format. You map columns to visual properties (`x`, `y`, `hue`, `size`, `col`) and it computes the statistics for you: aggregation with confidence intervals, density estimates, regression fits. It returns Matplotlib Axes, so you can finish customizing with the Matplotlib methods. Figure-level functions such as `relplot` and `catplot` create small multiples with `col` and `row`.
- Axes-level: `histplot`, `kdeplot`, `boxplot`, `violinplot`, `scatterplot`, `lineplot`, `barplot`, `heatmap`.
- Figure-level: `displot`, `relplot`, `catplot`, `pairplot` (they take `col=` and `row=`).
- `hue="channel"` splits by a category with a different colour per group.
- `barplot` shows mean with a 95% confidence interval by default.
- `heatmap(df.corr(numeric_only=True), annot=True, center=0)` visualizes correlations.
- `pairplot` plots all pairs; useful early in EDA, slow on wide data.
? What does the error bar on a Seaborn `barplot` represent by default?
= A **95% confidence interval** of the mean, computed by bootstrapping. It shows uncertainty in the estimated mean, not the spread of the data, and can be changed with `errorbar=` (for example `"sd"`).
```python
import seaborn as sns
import matplotlib.pyplot as plt

tips = sns.load_dataset("tips")

sns.set_theme(style="whitegrid")
sns.relplot(data=tips, x="total_bill", y="tip", hue="time", col="day", col_wrap=2)

fig, ax = plt.subplots(figsize=(5, 4))
corr = tips.corr(numeric_only=True)
sns.heatmap(corr, annot=True, fmt=".2f", cmap="vlag", center=0, ax=ax)
ax.set_title("Correlation matrix")
plt.show()
```

###### Designing Honest, Explanatory Charts {p2}
> An explanatory chart carries one message to an audience that is not going to explore it. State the message in the title ("Revenue fell 40% in March after the price change"), remove everything that does not support it, highlight the key series and label directly instead of using a distant legend. Honesty matters as much as clarity: truncated axes, 3D effects, dual axes and cherry-picked ranges all mislead, and colour choices must work for colour-blind readers.
- Use an action title that states the finding; use axis labels with units.
- Declutter: remove gridlines, borders and redundant ticks; keep data ink high.
- Highlight one series in a strong colour and mute the rest in grey.
- Never truncate a bar chart axis; avoid 3D and dual axes.
- Use colour-blind-safe palettes (`colorblind`, `viridis`) and do not rely on red versus green.
- Annotate key events directly on the chart and cite the data source.
| Do | Avoid |
| --- | --- |
| Title states the insight | Generic title such as "Chart 1" |
| One highlight colour | Rainbow palettes |
| Direct labels | Legends far from the data |
| Zero baseline for bars | Truncated axes that exaggerate changes |
```python
import matplotlib.pyplot as plt
import pandas as pd

df = pd.DataFrame({"month": range(1, 7), "north": [10, 12, 11, 13, 14, 15],
                   "south": [9, 9, 10, 9, 9, 10], "east": [8, 9, 8, 9, 8, 9]})

fig, ax = plt.subplots(figsize=(7, 4))
for col in ["south", "east"]:
    ax.plot(df["month"], df[col], color="#bbbbbb", linewidth=1.5)   # muted
ax.plot(df["month"], df["north"], color="#d95f02", linewidth=3)     # highlight
ax.text(6.1, 15, "North", color="#d95f02", va="center")             # direct label
ax.set_title("North grew 50% since January while other regions stayed flat")
ax.set_ylabel("Orders (thousands)")
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

##### Dashboard Development {p2}
> A dashboard lets stakeholders explore results interactively instead of reading a static report. This module builds one with Streamlit: understanding its rerun execution model, adding widgets that filter data, keeping it fast with caching, and arranging key metrics and charts so the page answers the stakeholder's question in seconds. Good dashboards start from decisions and KPIs, not from available charts.
- Streamlit reruns the script top to bottom on every interaction.
- Widgets (`st.sidebar.selectbox`, `st.date_input`) filter the data.
- Cache loading with `st.cache_data` so reruns stay fast.
- Lead with key metrics (`st.metric`), then supporting charts.
- Run locally with `streamlit run app.py`; deploy to a container or a managed host.
- Document metric definitions and the data refresh date on the page.
```python
import pandas as pd
import streamlit as st

@st.cache_data
def load():
    return pd.read_csv("orders.csv")

df = load()
city = st.sidebar.selectbox("City", sorted(df["city"].unique()))
view = df[df["city"] == city]

st.metric("Revenue", f"{view['amount'].sum():,.0f}")
st.line_chart(view.groupby("order_date")["amount"].sum())
```

###### Streamlit Execution Model and Widgets {p2}
> A Streamlit app is a plain Python script that is rerun from the top whenever the user touches a widget. Widgets return their current value directly (`x = st.slider(...)`), so there are no callbacks to wire for simple cases. Because every run starts fresh, ordinary variables do not persist; use `st.session_state` for values that must survive reruns. Understanding this model explains most Streamlit surprises, such as slow apps that reload data every click.
- Elements render in call order: `st.title`, `st.write`, `st.dataframe`, `st.pyplot`, `st.plotly_chart`.
- Text elements: `st.header`, `st.subheader`, `st.markdown`, `st.caption`, `st.code`, `st.latex`; data elements: `st.dataframe` (interactive), `st.table` (static), `st.json`.
- Built-in chart elements (`st.line_chart`, `st.bar_chart`, `st.area_chart`, `st.map`) plot a DataFrame in one line.
- Input widgets: `selectbox`, `multiselect`, `slider`, `date_input`, `text_input`, `checkbox`, `button`.
- Widgets in `st.sidebar` keep the main page for results.
- `st.session_state["key"]` stores values across reruns; widgets with `key=` sync automatically.
- A button returns `True` only on the run triggered by the click.
- `st.stop()` ends the script early, useful when required input is missing.
? Why does a normal Python variable reset after each widget interaction?
= Streamlit reruns the whole script from the top on every interaction, so each variable is created again from its initial value. Store values that must persist in `st.session_state`.
```python
import streamlit as st

st.title("Counter demo")

if "count" not in st.session_state:
    st.session_state["count"] = 0          # survives reruns

if st.button("Add one"):
    st.session_state["count"] += 1

name = st.text_input("Your name")
if not name:
    st.info("Enter a name to continue")
    st.stop()                              # nothing below runs

st.write(f"Hello {name}, clicks: {st.session_state['count']}")
```

###### Caching and Performance {p2}
> Because the script reruns on every interaction, expensive work such as reading files, querying databases or training models must be cached or the dashboard becomes unusable. `st.cache_data` caches functions that return data (DataFrames, lists) keyed by their arguments, and returns a copy each call. `st.cache_resource` caches shared, unserializable objects such as database connections or ML models, returned as the same instance. Use `ttl` so cached data refreshes.
- `@st.cache_data` for data loading and transformations; arguments must be hashable.
- `@st.cache_resource` for connections and models shared across sessions.
- `ttl="1h"` expires the cache; `st.cache_data.clear()` clears it manually.
- Aggregate once in the cached function and keep the interactive part cheap.
- Filter with vectorized pandas, not Python loops over rows.
- Avoid mutating a cached object that came from `cache_resource`.
| Decorator | Returns | Use for |
| --- | --- | --- |
| `st.cache_data` | A copy of the result | DataFrames, query results |
| `st.cache_resource` | The same shared object | DB connections, ML models |
```python
import pandas as pd
import streamlit as st

@st.cache_data(ttl="1h")
def load_orders(path: str) -> pd.DataFrame:
    return pd.read_csv(path, parse_dates=["order_date"])

@st.cache_data
def monthly_revenue(df: pd.DataFrame, city: str) -> pd.DataFrame:
    sub = df[df["city"] == city]
    return sub.resample("MS", on="order_date")["amount"].sum().reset_index()

df = load_orders("orders.csv")
city = st.sidebar.selectbox("City", sorted(df["city"].unique()))
st.line_chart(monthly_revenue(df, city), x="order_date", y="amount")
```

###### Layout, Metrics and Dashboard Design {p2}
> A dashboard is read in seconds, so layout matters. Put the headline numbers first as KPI cards with a comparison to the previous period or target, then supporting trends and breakdowns, then detail tables. Streamlit gives you `st.columns`, `st.tabs` and `st.expander` to organize the page. Every filter should visibly change at least one number or chart, and the page should say what data it shows and when it was last refreshed.
- `st.metric(label, value, delta)` shows a KPI with a change indicator.
- `st.columns` lays out cards side by side; `st.tabs` separates views.
- `st.sidebar` holds filters, `st.expander` hides detail until clicked, and `st.container` groups elements so they can be placed or filled later.
- Order: KPIs, then trend, then breakdown, then raw data in an expander.
- Use consistent colour and number formats (thousands separators, currency).
- Show the data date range and refresh time to build trust.
- Design for one audience and one decision rather than every possible question.
? Which comparison makes a revenue KPI more useful than the raw number alone?
= A comparison with a reference, such as the previous period, the same period last year or the target, shown as a delta (for example `st.metric` with its `delta`). It tells whether the number is good or bad.
```python
import pandas as pd
import streamlit as st

st.set_page_config(page_title="Sales dashboard", layout="wide")
df = pd.read_csv("orders.csv", parse_dates=["order_date"])

start, end = st.sidebar.date_input(
    "Date range", (df["order_date"].min(), df["order_date"].max())
)
view = df[df["order_date"].between(pd.Timestamp(start), pd.Timestamp(end))]

c1, c2, c3 = st.columns(3)
c1.metric("Revenue", f"{view['amount'].sum():,.0f}", "+4.2%")
c2.metric("Orders", f"{view['order_id'].nunique():,}")
c3.metric("Avg order", f"{view['amount'].mean():,.2f}")

tab1, tab2 = st.tabs(["Trend", "By city"])
tab1.line_chart(view.groupby("order_date")["amount"].sum())
tab2.bar_chart(view.groupby("city")["amount"].sum())
with st.expander("Raw data"):
    st.dataframe(view)
```

#### Mathematics for Data Science {p2} {#course-mathematics-for-data-science}
> The statistics and math behind data science: describing variables, probability, distributions, inference, A/B testing and the maths inside AI algorithms. After it you can justify conclusions quantitatively. (Intermediate level.)
- Statistics quantifies uncertainty: sample statistics estimate population parameters.
- Probability and distributions are the language for modeling randomness.
- Inference (confidence intervals, hypothesis tests) tells you whether an effect is real.
- Linear algebra, calculus and optimization are the machinery inside machine learning models.
- Always report an effect size and an interval, not just a p-value.
- **Final project:** a statistical analysis applying the techniques to a real dataset.
? What does a p-value measure, and what does it not?
= The probability of seeing data at least as extreme as observed, **assuming the null hypothesis is true**. It does not measure the probability that the null is true, the probability the result is due to chance, or the size or importance of the effect.

##### Univariate and Multivariate Data {p2}
> Univariate data describes one variable; multivariate describes several and their relationships. This module starts with the types of variables (which decide what you may compute), then summarizes one variable with centre and spread, then moves to pairs of variables with covariance and correlation, and finally to standardization, which puts variables on a comparable scale. These tools are the vocabulary for every later module.
- Univariate: mean, median, variance, standard deviation, quartiles.
- Multivariate: covariance and correlation; the Pearson coefficient assumes linearity.
- Variables can be numerical (discrete or continuous) or categorical (nominal or ordinal).
- Standardizing (z-score) puts variables on a comparable scale.
- Sample statistics (mean x-bar, std s) estimate population parameters (mu, sigma).
- The variable type determines which summary and which plot are valid.
```python
import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([2, 4, 5, 4, 5], dtype=float)

print(x.mean(), x.std(ddof=1))        # sample std uses ddof=1
print(np.cov(x, y)[0, 1])             # covariance
print(np.corrcoef(x, y)[0, 1])        # Pearson r
z = (x - x.mean()) / x.std(ddof=1)    # z-scores
```

###### Variable Types and Scales of Measurement {p2}
> Before computing anything, classify the variable. Categorical variables are either nominal (no order: colour, country) or ordinal (ordered, but gaps are not equal: low, medium, high). Numerical variables are discrete (counts: number of orders) or continuous (measurements: weight, time). The scale decides what is meaningful: you can average a continuous variable, but averaging nominal codes such as 1 = red, 2 = blue is nonsense. Population versus sample is the other basic distinction: we observe a sample to learn about a population.
- Nominal: only equality is meaningful; summarize with counts and the mode.
- Ordinal: ordering is meaningful; use the median and percentiles, not the mean.
- Interval: differences are meaningful but zero is arbitrary (temperature in Celsius).
- Ratio: true zero, ratios make sense (price, duration, weight).
- Discrete variables take countable values; continuous variables take any value in a range.
- A parameter describes the population; a statistic is computed from a sample.
| Type | Example | Valid summary | Typical plot |
| --- | --- | --- | --- |
| Nominal | Country | Counts, mode | Bar chart |
| Ordinal | Rating 1 to 5 | Median, percentiles | Ordered bar |
| Discrete numeric | Orders per user | Mean, median | Bar, histogram |
| Continuous numeric | Delivery time | Mean, std, quantiles | Histogram, box |
? Is a customer satisfaction score from 1 to 5 nominal, ordinal or continuous?
= **Ordinal**: the levels have a meaningful order, but the gaps between them are not necessarily equal, so it is neither nominal nor continuous. Summarize it with the median and percentiles.
```python
import pandas as pd

df = pd.DataFrame({
    "country": ["SG", "ID", "SG", "MY"],                         # nominal
    "size": pd.Categorical(["S", "L", "M", "S"],
                           categories=["S", "M", "L"], ordered=True),  # ordinal
    "orders": [3, 1, 4, 2],                                       # discrete
    "weight_kg": [1.2, 0.8, 2.5, 1.1],                           # continuous
})
print(df.dtypes)
print(df["country"].value_counts())       # counts for nominal
print(df["size"].max())                   # ordering works on ordinal -> L
print(df["weight_kg"].describe())         # full summary for continuous
```

###### Centre, Spread and Standardization {p2}
> The mean locates the centre; variance and standard deviation measure typical squared and plain distance from it. The sample versions divide by n - 1 (Bessel's correction) because the sample mean is itself estimated from the data, which makes naive division by n underestimate spread. A z-score rewrites a value as the number of standard deviations from the mean, which lets you compare variables measured in different units and spot unusual values. Standardized data have mean 0 and standard deviation 1.
- Variance = sum((x - mean)^2) / (n - 1) for a sample; std is its square root.
- NumPy `std` defaults to ddof=0 (population); use `ddof=1` for a sample. pandas defaults to ddof=1.
- z = (x - mean) / std; |z| above about 3 is unusual under a roughly normal distribution.
- Standardization is a linear transform: it does not change the shape or the correlation.
- Quartiles and the IQR describe spread robustly for skewed data.
- Standardizing is required for distance-based and gradient-based algorithms such as k-means and regularized regression.
- Normalization (min-max scaling) maps values to the range 0 to 1 with (x - min) / (max - min); it is sensitive to outliers, unlike the z-score.
- Distribution shape: skewness measures asymmetry (positive means a long right tail, mean above median) and kurtosis measures tail heaviness compared with the normal; check both with a histogram and `scipy.stats.skew` and `kurtosis`.
? Why does the sample variance divide by n - 1 instead of n?
= The deviations are measured from the sample mean, which is computed from the same data and sits closer to the data than the true mean, so dividing by n underestimates the variance. Dividing by n - 1 (Bessel's correction) removes this bias.
```python
import numpy as np

heights = np.array([160, 165, 170, 175, 210], dtype=float)
mean = heights.mean()
var = ((heights - mean) ** 2).sum() / (len(heights) - 1)
print(var, heights.var(ddof=1))            # identical

z = (heights - mean) / heights.std(ddof=1)
print(z.round(2))                          # 210 has the largest z-score
print(z.mean().round(6), z.std(ddof=1))    # 0 and 1 after standardizing

q1, q3 = np.percentile(heights, [25, 75])
print("IQR:", q3 - q1)
```

###### Multivariate Categorical Data: Contingency Tables {p2}
> When two or more variables are categorical, you summarize them with a contingency table (crosstab): counts for every combination of categories. Raw counts are hard to compare when groups differ in size, so convert to proportions within rows or columns, which give conditional distributions such as "share of churners within each plan". Joint, marginal and conditional proportions are the bridge to probability. Visualize with stacked or grouped bar charts or a heatmap. The common mistake is normalizing in the wrong direction and answering a different question than the one asked.
- A contingency table counts every combination of two categorical variables; margins hold row and column totals.
- Joint proportion: count / grand total; marginal: row or column total / grand total.
- Conditional proportion: count / row total (or column total), for example P(churn given premium).
- `pd.crosstab(a, b, normalize="index")` gives row percentages; `"columns"` gives column percentages.
- Grouped or stacked 100% bars and heatmaps show the pattern visually.
- Association between two categoricals is tested with the chi-square test (inferential statistics module).
| Plan | Stayed | Churned | Total |
| --- | --- | --- | --- |
| Basic | 90 | 10 | 100 |
| Premium | 70 | 30 | 100 |
| Total | 160 | 40 | 200 |
? In the table, what is the conditional proportion of churn among premium users, and the marginal churn rate?
= Conditional churn among premium users is 30 / 100 = **30%**. The marginal churn rate is all churners over all users: (10 + 30) / 200 = **20%**.
```python
import pandas as pd

df = pd.DataFrame({
    "plan":  ["basic"] * 100 + ["premium"] * 100,
    "churn": ["no"] * 90 + ["yes"] * 10 + ["no"] * 70 + ["yes"] * 30,
})
print(pd.crosstab(df["plan"], df["churn"], margins=True))           # counts with totals
print(pd.crosstab(df["plan"], df["churn"], normalize="index"))      # churn rate within each plan
print(pd.crosstab(df["plan"], df["churn"], normalize="all"))        # joint proportions
```

###### Covariance, Correlation and Multivariate Summaries {p2}
> Covariance measures whether two variables move together: positive when large values of one go with large values of the other, but its size depends on the units. Pearson correlation divides covariance by both standard deviations, giving a unit-free number between -1 and 1 that measures linear association only. A correlation near 0 does not mean independence: a perfect parabola has r = 0. For many variables the covariance and correlation matrices summarize all pairs at once, and they are the starting point of PCA.
- cov(X, Y) = sum((x - mx)(y - my)) / (n - 1); r = cov / (sx * sy).
- Spearman rank correlation detects monotonic non-linear relationships and resists outliers.
- Correlation does not imply causation; confounders and coincidences produce strong r.
- r squared is the fraction of variance explained by a simple linear fit.
- `np.cov` treats rows as variables by default; use `rowvar=False` for columns.
- Plot a scatter before trusting r; outliers and curves can mislead.
| Measure | Range | Detects |
| --- | --- | --- |
| Covariance | Unbounded, unit dependent | Direction of joint movement |
| Pearson r | -1 to 1 | Linear association |
| Spearman rho | -1 to 1 | Monotonic association |
? Why is covariance hard to interpret on its own?
= Its size depends on the units and scales of both variables, so changing metres to centimetres changes it, and there is no fixed range. It shows only the direction of the relationship; correlation divides by both standard deviations to give a unit-free value between -1 and 1.
```python
import numpy as np
from scipy import stats

x = np.linspace(-3, 3, 50)
y_line = 2 * x + np.random.default_rng(0).normal(0, 0.5, 50)
y_curve = x ** 2                              # perfectly related, not linearly

print(np.corrcoef(x, y_line)[0, 1])           # close to 1
print(np.corrcoef(x, y_curve)[0, 1])          # about 0 despite exact dependence
print(stats.spearmanr(x, np.exp(x)).statistic)  # 1.0, monotonic

data = np.column_stack([x, y_line, y_curve])
print(np.corrcoef(data, rowvar=False).round(2))   # 3x3 correlation matrix
```

##### Probability Basics {p2}
> Probability measures how likely events are, on a scale from 0 (impossible) to 1 (certain). This module covers the basic rules, independence, conditional probability and Bayes' theorem, which updates beliefs when new evidence arrives. Human intuition about probability is notoriously poor, so each rule is paired with a small calculation you can check by simulation.
- P(A) is between 0 and 1; P(A or B) = P(A) + P(B) - P(A and B).
- Independent events satisfy P(A and B) = P(A) P(B).
- Conditional probability: P(A|B) = P(A and B) / P(B).
- Bayes' theorem inverts conditionals: P(A|B) = P(B|A) P(A) / P(B); ignoring base rates is a classic mistake.
- Sample space, events and outcomes are the formal vocabulary; probabilities of all outcomes sum to 1.
- Simulation (Monte Carlo) is a quick way to check an analytic answer.
? A test is 99% accurate for a 1% prevalence disease; why is a positive result far from certain?
= Because the disease is rare, false positives dominate. In 10,000 people, 100 are sick and 99 test positive, while 1% of the 9,900 healthy (99 people) also test positive, so only about half of positives are sick. Bayes' theorem combines the base rate with test accuracy.
```python
# Bayes: P(disease | positive)
prevalence = 0.01
sensitivity = 0.99          # P(pos | disease)
false_pos = 0.01            # P(pos | healthy)

p_pos = sensitivity * prevalence + false_pos * (1 - prevalence)
posterior = sensitivity * prevalence / p_pos
print(round(posterior, 3))  # ~0.5
```

###### Events, Rules and Independence {p2}
> An event is a set of outcomes, and the rules of probability follow from counting them. The complement rule gives P(not A) = 1 - P(A). The addition rule for "A or B" subtracts the overlap so it is not counted twice. The multiplication rule for "A and B" multiplies probabilities only when the events are independent, meaning that knowing one occurred tells you nothing about the other. Assuming independence when it does not hold, such as consecutive days of weather, is a common modelling error.
- Complement: P(not A) = 1 - P(A); often easier than counting "at least one".
- Addition: P(A or B) = P(A) + P(B) - P(A and B); for mutually exclusive events the last term is 0.
- Multiplication: P(A and B) = P(A) P(B | A); simplifies to P(A) P(B) if independent.
- Mutually exclusive events cannot be independent (unless one has probability 0).
- "At least one" problems: 1 - P(none).
- The gambler's fallacy: independent trials have no memory.
- Axioms of probability: P(A) >= 0 for any event, P(sample space) = 1, and for mutually exclusive events P(A or B) = P(A) + P(B); every other rule follows from these.
- Sample space S lists all possible outcomes (one die: {1, ..., 6}); an event is any subset of S, and with equally likely outcomes P(A) = |A| / |S|.
? Can two mutually exclusive events with positive probabilities be independent?
= No. Mutually exclusive means P(A and B) = 0, but independence requires P(A and B) = P(A) P(B), which is positive. In fact, knowing A happened tells you B did not, which is strong dependence.
```python
import numpy as np

# P(at least one six in 4 rolls of a fair die) = 1 - P(no six)
exact = 1 - (5 / 6) ** 4
rng = np.random.default_rng(1)
rolls = rng.integers(1, 7, size=(200_000, 4))
sim = (rolls == 6).any(axis=1).mean()
print(round(exact, 4), round(sim, 4))       # both about 0.5177

# Addition rule: card is a heart OR a king
p = 13/52 + 4/52 - 1/52
print(p)                                     # 16/52 = 0.3077
```

###### Counting Methods: Permutations and Combinations {p2}
> When outcomes are equally likely, probability is a counting problem: favourable outcomes divided by all outcomes. Counting large sample spaces by listing is impossible, so we use rules. The multiplication principle counts sequences of choices. Permutations count ordered arrangements, combinations count unordered selections, and the difference is whether order matters. The classical approach (counting), the empirical approach (relative frequency from data) and the subjective approach (expert belief) are the three ways to assign probabilities in practice. The common mistake is using permutations when order does not matter, which overcounts.
- Multiplication principle: k steps with n1, n2, ..., nk options give n1 x n2 x ... x nk outcomes.
- Permutations of r items from n (order matters): n! / (n - r)!.
- Combinations of r items from n (order does not matter): n! / (r! (n - r)!), written C(n, r).
- Classical probability: favourable / total equally likely outcomes.
- Empirical (frequentist) probability: observed frequency in many trials or in historical data.
- Subjective probability: a reasoned degree of belief when no data exist.
| Question | Order matters? | Formula |
| --- | --- | --- |
| Ways to award gold, silver, bronze among 10 | Yes | 10! / 7! = 720 |
| Ways to choose 3 of 10 for a team | No | C(10, 3) = 120 |
| 4-digit PIN with repeats allowed | Yes, with repetition | 10^4 = 10,000 |
? Why is the number of 3-person committees smaller than the number of 3-person podiums from the same group?
= A committee ignores order, while a podium distinguishes first, second and third. Each set of 3 people gives 3! = 6 different podiums but only one committee, so combinations equal permutations divided by 6.
```python
from math import comb, perm, factorial

print(perm(10, 3), comb(10, 3))          # 720 ordered vs 120 unordered
print(factorial(5))                      # 120 ways to order 5 items

# Classical probability: exactly 2 heads in 4 fair coin tosses
print(comb(4, 2) / 2 ** 4)               # 6 / 16 = 0.375

# Probability that a 5-card hand has all 4 aces
print(comb(4, 4) * comb(48, 1) / comb(52, 5))
```

###### Conditional Probability and Bayes' Theorem {p2}
> Conditional probability P(A|B) is the probability of A once you know B happened, which restricts the sample space to B. Bayes' theorem reverses the direction: it turns P(B|A), usually easy to measure (how often the test is positive in sick patients), into P(A|B), what we actually want (how likely is disease given a positive test). The prior P(A), the base rate, matters as much as the test accuracy: when a condition is rare, most positives are false positives.
- P(A|B) = P(A and B) / P(B), and P(A and B) = P(B|A) P(A).
- Bayes: posterior = likelihood x prior / evidence.
- Evidence P(B) comes from the law of total probability: sum of P(B|Ai) P(Ai).
- Base rate neglect: ignoring the prior leads to wildly wrong conclusions.
- P(A|B) is not P(B|A): the prosecutor's fallacy confuses them.
- Naive Bayes classifiers apply the same formula with an independence assumption.
| Population of 10,000 | Positive | Negative |
| --- | --- | --- |
| Sick (100) | 99 | 1 |
| Healthy (9,900) | 99 | 9,801 |
? Of 198 positives in the table, how many are actually sick?
= **99**, about half. With 1% prevalence and a 99%-accurate test in 10,000 people, the 100 sick yield 99 true positives, and 1% of the 9,900 healthy yield 99 false positives, totalling 198.
```python
def posterior(prior: float, sensitivity: float, false_pos_rate: float) -> float:
    evidence = sensitivity * prior + false_pos_rate * (1 - prior)
    return sensitivity * prior / evidence

for prior in (0.001, 0.01, 0.1, 0.5):
    print(prior, round(posterior(prior, 0.99, 0.01), 3))
# 0.001 -> 0.09, 0.01 -> 0.5, 0.1 -> 0.917, 0.5 -> 0.99
# the same test is far more informative when the condition is common
```

###### The Naive Bayes Classifier {p2}
> Naive Bayes is a classification algorithm built directly on Bayes' theorem. For each class it computes P(class | features), which is proportional to P(class) times the product of P(feature | class) for every feature. The "naive" part is assuming that features are independent given the class, which is rarely true but works surprisingly well, especially for text such as spam filtering. Training is just counting, so it is fast and needs little data. Laplace smoothing adds a small count so that an unseen word does not force a probability to zero. The common mistake is reading its probabilities as well calibrated; use it for ranking and classification.
- Score per class: P(c) x product of P(x_i | c); predict the class with the highest score.
- Work with log probabilities and sums to avoid numerical underflow.
- Laplace (add-one) smoothing: (count + 1) / (total + vocabulary size).
- Variants: `MultinomialNB` for word counts, `BernoulliNB` for binary features, `GaussianNB` for continuous features.
- Strengths: fast, simple, good baseline for text; weakness: correlated features are double-counted.
- Evaluate on a held-out test set with accuracy, precision and recall like any classifier.
| Word | P(word given spam) | P(word given ham) |
| --- | --- | --- |
| free | 0.30 | 0.02 |
| meeting | 0.01 | 0.20 |
| win | 0.25 | 0.01 |
? Why does Naive Bayes need smoothing when a test email contains a word never seen in spam training emails?
= Without smoothing, P(word | spam) = 0 for the unseen word, and since Naive Bayes multiplies the probabilities, the whole spam score becomes 0 whatever the other evidence. Laplace smoothing adds a small count so every word has a non-zero probability.
```python
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

texts = ["win free prize now", "free money win", "meeting at noon", "project meeting notes",
         "claim your free prize", "lunch meeting tomorrow"]
labels = ["spam", "spam", "ham", "ham", "spam", "ham"]

vec = CountVectorizer()
X = vec.fit_transform(texts)                         # word counts per message
model = MultinomialNB(alpha=1.0).fit(X, labels)      # alpha=1 is Laplace smoothing

test = vec.transform(["free prize meeting"])
print(model.predict(test), model.predict_proba(test).round(3))
```

###### Random Variables, Expected Value and Variance {p2}
> A random variable assigns a number to each outcome of a random process, such as the number shown by a die or the delivery time of the next order. Its expected value is the probability-weighted average, the long-run mean over many repetitions, and its variance measures how far values typically stray from that mean. These two numbers summarize any distribution and obey simple rules for sums and scaling, which is why they appear in every later topic from the central limit theorem to loss functions.
- Discrete: E[X] = sum of x P(x); continuous: an integral of x times the density.
- Var(X) = E[(X - E[X])^2] = E[X^2] - (E[X])^2.
- Linearity: E[aX + b] = a E[X] + b, and E[X + Y] = E[X] + E[Y] always.
- Var(aX + b) = a^2 Var(X); variances of independent variables add.
- The law of large numbers: the sample mean converges to E[X] as n grows.
- Expected value is a long-run average, not the value you expect on one trial.
? What is the expected value of a fair six-sided die, and can you ever roll it?
= E = (1 + 2 + 3 + 4 + 5 + 6) / 6 = **3.5**. You can never roll it; the expected value is the long-run average over many rolls, not a value the variable must take.
```python
import numpy as np

values = np.arange(1, 7)
probs = np.full(6, 1 / 6)

ev = (values * probs).sum()
var = ((values - ev) ** 2 * probs).sum()
print(ev, var)                       # 3.5 and 2.9167

rng = np.random.default_rng(0)
rolls = rng.integers(1, 7, size=100_000)
print(rolls.mean(), rolls.var())     # law of large numbers: near 3.5 and 2.92

# Variances of independent variables add
two = rng.integers(1, 7, size=(100_000, 2)).sum(axis=1)
print(two.var())                     # about 5.83 = 2 x 2.917
```

##### Statistical Distributions {p2}
> A distribution describes which values a random variable can take and how likely each is. This module covers the three families you meet most often (normal for measurements, binomial for counts of successes, Poisson for counts of events), the idea of a probability density versus a probability mass, and the central limit theorem, which explains why the normal distribution and inference methods work so widely. SciPy's `stats` objects give you pdf, cdf, ppf and random sampling for every family.
- Normal: bell-shaped, defined by mean and standard deviation; 68-95-99.7 rule.
- Binomial: number of successes in n independent trials with probability p.
- Poisson: counts of events in a fixed interval at a constant rate.
- Central limit theorem: sample means approach normal as n grows, whatever the source distribution.
- Discrete variables have a probability mass function (pmf); continuous ones a density (pdf).
- The cdf gives P(X <= x); the ppf (inverse cdf) gives quantiles.
```python
from scipy import stats
import numpy as np

print(stats.norm.cdf(1.96))                 # ~0.975
print(stats.binom.pmf(3, n=10, p=0.5))      # P(exactly 3 heads in 10)
print(stats.poisson.pmf(2, mu=4))           # P(2 events when mean is 4)

rng = np.random.default_rng(0)
means = rng.exponential(size=(5000, 40)).mean(axis=1)
print(means.mean(), means.std())            # CLT: roughly normal means
```

###### The Normal Distribution {p2}
> The normal distribution is symmetric and bell-shaped, fully described by its mean and standard deviation. Roughly 68% of values fall within one standard deviation of the mean, 95% within two and 99.7% within three. Any normal variable can be converted to the standard normal (mean 0, std 1) by a z-score, so one table or function answers every question. It models measurement error and aggregates of many small effects, but real data such as incomes and waiting times are often skewed, so check before assuming normality.
- Parameters: mean (location) and standard deviation (scale).
- Standardize with z = (x - mean) / std and look up the standard normal.
- `norm.cdf(x, loc, scale)` gives P(X <= x); `norm.ppf(q)` inverts it.
- 1.96 standard deviations covers the central 95%; 2.576 covers 99%.
- Check normality with a histogram, a Q-Q plot (`stats.probplot`) or a test such as Shapiro-Wilk.
- Sums and averages tend to be normal even when individual values are not.
? A test score has mean 70 and std 10. What fraction of students score above 85?
= z = (85 - 70) / 10 = 1.5, and P(Z > 1.5) is about **6.7%** (`1 - norm.cdf(85, 70, 10)` gives about 0.067).
```python
from scipy import stats

mu, sigma = 70, 10
print(stats.norm.cdf(85, mu, sigma))              # P(score <= 85) = 0.933
print(1 - stats.norm.cdf(85, mu, sigma))          # above 85: about 0.067

lo, hi = stats.norm.ppf([0.025, 0.975], mu, sigma)
print(lo, hi)                                      # central 95%: 50.4 to 89.6

# Within one, two, three standard deviations
for k in (1, 2, 3):
    print(k, stats.norm.cdf(k) - stats.norm.cdf(-k))   # 0.683, 0.954, 0.997
```

###### Binomial and Poisson Distributions {p2}
> The binomial distribution counts successes in a fixed number n of independent trials, each with success probability p; it models conversions among n visitors or defective items in a batch. Its mean is np and its variance np(1 - p). The Poisson distribution counts events in a fixed interval when events occur independently at a constant average rate mu, such as support tickets per hour; its mean and variance are both mu. A Poisson with a small rate is the limit of a binomial with many trials and a small p.
- Binomial conditions: fixed n, two outcomes, constant p, independent trials.
- Binomial mean np, variance np(1 - p); `binom.pmf(k, n, p)`, `binom.cdf`.
- Poisson mean = variance = mu; `poisson.pmf(k, mu)`, `poisson.sf(k, mu)` for upper tails.
- If variance greatly exceeds the mean, counts are overdispersed and Poisson is a poor fit.
- Normal approximation to the binomial works when np and n(1 - p) are both above about 10.
- Other useful families: uniform, exponential (time between Poisson events), geometric.
| Distribution | Models | Parameters | Mean |
| --- | --- | --- | --- |
| Binomial | Successes in n trials | n, p | np |
| Poisson | Events per interval | mu | mu |
| Exponential | Time between events | rate | 1 / rate |
? A shop gets 4 calls per hour on average. What is the chance of no calls in an hour?
= With a Poisson distribution and mean 4, P(0) = e^-4 * 4^0 / 0! = e^-4, about **0.018**, roughly 1.8%.
```python
from scipy import stats

# 20 visitors, 10% convert: probability of 3 or more conversions
print(stats.binom.sf(2, n=20, p=0.1))        # sf(2) = P(X > 2) = P(X >= 3)

# Calls per hour averaging 4
print(stats.poisson.pmf(0, mu=4))             # P(no calls) = e^-4 = 0.0183
print(stats.poisson.sf(7, mu=4))              # P(more than 7 calls)

# Poisson approximates a binomial with large n, small p
print(stats.binom.pmf(2, 1000, 0.004), stats.poisson.pmf(2, 4))
```

###### The Central Limit Theorem {p2}
> The central limit theorem says that the distribution of the sample mean approaches a normal distribution as the sample size grows, regardless of the shape of the underlying data, provided it has finite variance. The mean of the sample means equals the population mean, and their standard deviation (the standard error) is sigma divided by the square root of n. This is why confidence intervals and t-tests work on skewed data with reasonably large samples, and why quadrupling the sample size only halves the error.
- Sampling distribution: the distribution of a statistic over repeated samples.
- Standard error = sigma / sqrt(n); it shrinks slowly with n.
- Convergence is faster for symmetric data; heavily skewed data needs larger n (often 30 or more).
- It applies to sums and means, not to the raw data, which keep their own shape.
- Heavy-tailed distributions with infinite variance (Cauchy) violate the assumptions.
- Simulating sample means is the best way to build intuition.
? Does the CLT make the raw data normal?
= No. The CLT is about the sampling distribution of the mean (or sum), which becomes approximately normal as n grows. The raw data keep their own shape, skewed or not.
```python
import numpy as np

rng = np.random.default_rng(42)
population = rng.exponential(scale=2.0, size=1_000_000)   # strongly skewed
print(population.mean(), population.std())               # about 2 and 2

for n in (2, 10, 50, 200):
    means = rng.choice(population, size=(5000, n)).mean(axis=1)
    se_theory = population.std() / np.sqrt(n)
    print(n, round(means.mean(), 3), round(means.std(), 3), round(se_theory, 3))
# the spread of the means tracks sigma / sqrt(n), and their histogram turns bell-shaped
```

###### Monte Carlo Simulation {p2}
> The Monte Carlo method answers probability questions by simulating a random process many times and counting how often an outcome occurs. By the law of large numbers the simulated frequency converges to the true probability, with error shrinking like 1 / sqrt(number of simulations). It is ideal when an exact formula is hard or impossible. Two classic exercises show the idea: estimating pi by dropping random points in a square and counting how many land inside the quarter circle (area ratio pi / 4), and simulating dice to estimate the distribution of the sum of two dice. The common mistake is trusting a result from too few runs; always check how much the estimate moves as you add simulations.
- Recipe: define the random inputs and their distributions, simulate many trials, compute the outcome, summarize.
- Estimate pi: fraction of uniform points with x^2 + y^2 <= 1, times 4.
- Dice: simulate rolls with `rng.integers(1, 7)` and compare frequencies with the exact 1/36 counting answer.
- Accuracy improves with sqrt(n): 100 times more runs give about 10 times less error.
- Fix a random seed for reproducible results and vectorize with NumPy for speed.
- Report the estimate with its uncertainty (for example a percentile range of simulated outcomes).
| Simulations | Typical error of pi estimate |
| --- | --- |
| 1,000 | about 0.05 |
| 100,000 | about 0.005 |
| 10,000,000 | about 0.0005 |
? Why does the pi estimate need 100 times more points to gain one more correct decimal place?
= Monte Carlo error shrinks like 1 / sqrt(n). One more correct decimal place needs 10 times less error, which requires sqrt(n) to grow 10-fold, meaning 100 times more points.
```python
import numpy as np

rng = np.random.default_rng(0)

# Estimate pi: points in the unit square that fall inside the quarter circle
n = 1_000_000
x, y = rng.random(n), rng.random(n)
print(4 * np.mean(x**2 + y**2 <= 1))          # about 3.141

# Dice: distribution of the sum of two dice
sums = rng.integers(1, 7, size=(n, 2)).sum(axis=1)
print(np.mean(sums == 7), 6 / 36)             # simulated vs exact, both about 0.1667
```

###### Monte Carlo for Project Duration Estimates {p2}
> Monte Carlo turns uncertain task estimates into a realistic schedule forecast. Instead of adding single "best guess" durations, each task gets a distribution, often a triangular distribution with optimistic, most likely and pessimistic values. Simulating the whole project thousands of times produces a distribution of total durations, from which you can read the probability of finishing by a deadline or the duration you can commit to with 80 or 90 percent confidence (P80, P90). Single-point plans are usually too optimistic because delays add up while savings rarely do. The common mistake is reporting the mean as the commitment, which you will miss about half the time.
- Triangular distribution: `rng.triangular(low, mode, high)` per task, per simulation.
- Sequential tasks add; parallel tasks take the maximum duration.
- Total duration percentiles: P50 (coin flip), P80 or P90 (safe commitment).
- Probability of meeting a deadline = share of simulations finishing on or before it.
- Sensitivity: tasks with the widest ranges drive most of the uncertainty, so reduce their risk first.
- The same method applies to budgets, inventory and revenue forecasts.
| Task | Optimistic (days) | Most likely | Pessimistic |
| --- | --- | --- | --- |
| Design | 3 | 5 | 10 |
| Build | 8 | 12 | 20 |
| Test | 2 | 4 | 9 |
? Why is the sum of the "most likely" durations usually below the simulated P50?
= Task durations are right-skewed: delays can be large while savings are limited, so each task's mean exceeds its most likely value. Adding modes ignores the overruns that add up across tasks, so the simulated median total is higher.
```python
import numpy as np

rng = np.random.default_rng(42)
tasks = {"design": (3, 5, 10), "build": (8, 12, 20), "test": (2, 4, 9)}
n = 100_000

total = sum(rng.triangular(lo, mode, hi, size=n) for lo, mode, hi in tasks.values())
print("sum of most likely:", sum(m for _, m, _ in tasks.values()))       # 21 days
print("P50, P80, P90:", np.percentile(total, [50, 80, 90]).round(1))
print("P(done within 25 days):", np.mean(total <= 25).round(3))
```

##### Inferential Statistics {p2}
> Inference draws conclusions about a population from a sample while quantifying the uncertainty. This module covers estimation (point estimates and confidence intervals) and hypothesis testing (null and alternative hypotheses, p-values, errors, power), then how to choose between tests and how to report results honestly with effect sizes. Each idea builds on the sampling distribution from the central limit theorem.
- Standard error shrinks with sqrt(n); a 95% confidence interval is estimate +/- about 1.96 SE.
- Null hypothesis H0 is the default; the p-value is P(data at least this extreme | H0).
- Type I error (false positive) is controlled by alpha; Type II (false negative) relates to power.
- Pick the test by data: t-test for means, chi-square for categorical counts.
- Statistical significance is not practical significance; report effect sizes.
- A non-significant result is not evidence that there is no effect.
```python
from scipy import stats
import numpy as np

a = np.array([5.1, 4.9, 5.6, 5.8, 6.0, 5.5])
b = np.array([6.2, 6.5, 6.1, 6.8, 7.0, 6.4])

t, p = stats.ttest_ind(a, b, equal_var=False)   # Welch's t-test
print(t, p)                                     # p < 0.05 -> reject H0
```

###### Point Estimates and Confidence Intervals {p2}
> A point estimate (the sample mean) is a single best guess, and a confidence interval gives a range of plausible values for the population parameter. A 95% confidence interval means that if you repeated the sampling procedure many times, about 95% of the intervals built this way would contain the true value; it does not mean there is a 95% probability the true value lies in this one interval. For a mean with small samples, use the t distribution, which has heavier tails than the normal to account for estimating the standard deviation.
- CI for a mean = mean +/- t* x (s / sqrt(n)), with n - 1 degrees of freedom.
- Wider intervals come from more variability, a higher confidence level or smaller n.
- Quadrupling n halves the interval width.
- `stats.t.interval(0.95, df, loc, scale)` computes it directly.
- Bootstrapping resamples the data with replacement to build an interval without distributional assumptions.
- Intervals for proportions: `proportion_confint` (Wilson method preferred for small samples).
? Why is a 99% confidence interval wider than a 95% one?
= To be more confident of covering the true parameter, the interval must reach further: the critical value rises from about 1.96 to about 2.576 standard errors. Higher confidence costs precision.
```python
import numpy as np
from scipy import stats

x = np.array([5.1, 4.9, 5.6, 5.8, 6.0, 5.5, 5.3, 5.7])
n = len(x)
se = x.std(ddof=1) / np.sqrt(n)
lo, hi = stats.t.interval(0.95, df=n - 1, loc=x.mean(), scale=se)
print(x.mean(), (lo, hi))

# Bootstrap interval: no normality assumption
rng = np.random.default_rng(0)
boot = rng.choice(x, size=(10_000, n), replace=True).mean(axis=1)
print(np.percentile(boot, [2.5, 97.5]))
```

###### Hypothesis Testing and p-values {p2}
> A hypothesis test asks whether the data are surprising if the null hypothesis (no effect, no difference) were true. You pick a significance level alpha (commonly 0.05) in advance, compute a test statistic, and the p-value is the probability of seeing a result at least this extreme assuming H0 is true. A small p-value is evidence against H0. It is not the probability that H0 is true, not the probability of a fluke, and not a measure of how large or important the effect is.
- State H0 and the alternative H1 (one-sided or two-sided) before looking at the data.
- p < alpha means reject H0; otherwise fail to reject (never "accept" H0).
- Type I error: rejecting a true H0, with probability alpha.
- Type II error: failing to reject a false H0, with probability beta; power = 1 - beta.
- Testing many hypotheses inflates false positives; apply Bonferroni or false discovery rate corrections.
- p-hacking (trying analyses until p < 0.05) invalidates the result.
- Two equivalent decision methods: the critical value approach (reject if the test statistic falls beyond the critical value, such as |z| > 1.96) and the p-value approach (reject if p < alpha).
- Steps: state hypotheses, choose alpha, pick the test, compute the statistic, compare, then state the conclusion in plain language.
| Decision | H0 true | H0 false |
| --- | --- | --- |
| Reject H0 | Type I error (alpha) | Correct (power) |
| Fail to reject | Correct | Type II error (beta) |
? A p-value of 0.03 means the probability that H0 is true is 3%. Why is that wrong?
= The p-value is computed assuming H0 is true: it is P(data at least this extreme | H0), not P(H0 | data). Getting the probability that H0 is true needs priors and Bayes' theorem, so 0.03 means such data would be rare if H0 held.
```python
import numpy as np
from scipy import stats

rng = np.random.default_rng(0)
# Simulate 10,000 experiments where H0 is TRUE (no difference)
false_pos = 0
for _ in range(10_000):
    a = rng.normal(0, 1, 30)
    b = rng.normal(0, 1, 30)
    if stats.ttest_ind(a, b).pvalue < 0.05:
        false_pos += 1
print(false_pos / 10_000)      # about 0.05: alpha is the false positive rate
```

###### Choosing Tests: t-tests, Chi-square and Effect Size {p2}
> The right test depends on the data type and design. Compare means of a numeric variable with a t-test: one-sample against a value, independent two-sample (Welch's version does not assume equal variances), or paired when the same subjects are measured twice. Test association between two categorical variables with a chi-square test on the contingency table. Because significance depends on sample size, always also report an effect size such as Cohen's d or the difference in means with its confidence interval.
- One-sample, two-sample and paired t-tests; use `equal_var=False` (Welch) by default.
- z-test versus t-test: use a z-test when the population standard deviation is known or the sample is large (and for proportions); use a t-test when sigma is estimated from a small sample, since its heavier tails widen the critical values.
- Chi-square test of independence: `stats.chi2_contingency(table)`; expected counts should be at least 5.
- Non-parametric alternatives (Mann-Whitney U, Wilcoxon) when data are very skewed with small n.
- Cohen's d = difference in means / pooled std; about 0.2 small, 0.5 medium, 0.8 large.
- Large samples make tiny, unimportant differences significant.
- Check assumptions: independence, rough normality, outliers.
| Data | Question | Test |
| --- | --- | --- |
| Numeric, 2 groups | Different means? | Welch t-test |
| Numeric, before and after | Changed within subjects? | Paired t-test |
| Two categoricals | Associated? | Chi-square |
| Numeric, 3+ groups | Any group differs? | ANOVA |
? With 1,000,000 users a 0.01% lift is significant. Should you ship it?
= Not just because it is significant. Huge samples make tiny effects significant; decide by effect size and its confidence interval versus practical value: does a 0.01% lift outweigh the cost, risk and complexity of shipping it?
```python
import numpy as np
from scipy import stats

a = np.array([5.1, 4.9, 5.6, 5.8, 6.0, 5.5])
b = np.array([6.2, 6.5, 6.1, 6.8, 7.0, 6.4])
t, p = stats.ttest_ind(a, b, equal_var=False)

pooled = np.sqrt((a.var(ddof=1) + b.var(ddof=1)) / 2)
d = (b.mean() - a.mean()) / pooled
print(f"t={t:.2f} p={p:.4f} cohen_d={d:.2f}")

# Chi-square: is plan type associated with churn?
table = np.array([[90, 10],     # basic: stayed, churned
                  [70, 30]])    # premium
chi2, p, dof, expected = stats.chi2_contingency(table)
print(f"chi2={chi2:.2f} p={p:.4f}")
```

###### ANOVA: Comparing Three or More Means {p2}
> Analysis of variance (ANOVA) tests whether the means of three or more groups are all equal. Running many pairwise t-tests instead inflates the false positive rate, while ANOVA uses one test. It compares the variance between group means with the variance within groups: the F statistic is their ratio, and a large F means group means differ more than random noise would explain. A significant ANOVA only says at least one group differs, so a post-hoc test such as Tukey's HSD identifies which pairs differ. Assumptions are independent observations, roughly normal residuals and similar variances across groups.
- H0: all group means are equal; H1: at least one mean differs.
- F = (between-group variance) / (within-group variance).
- One-way ANOVA has one grouping factor; two-way ANOVA has two factors and can test their interaction.
- Post-hoc: Tukey HSD compares every pair while controlling the family-wise error rate.
- Check equal variances with Levene's test; use Welch's ANOVA or Kruskal-Wallis if assumptions fail.
- Effect size: eta squared = between sum of squares / total sum of squares.
| Source | Measures |
| --- | --- |
| Between groups | How far group means are from the overall mean |
| Within groups | How spread out values are inside each group |
| F ratio | Between / within; large means groups differ |
? Why not just run three t-tests to compare three groups at alpha 0.05?
= Each test has a 5% false-positive risk, so three tests push the familywise error rate to about 1 - 0.95^3, roughly 14%. ANOVA tests all means at once at 5%, followed by a corrected post-hoc test such as Tukey to find which groups differ.
```python
from scipy import stats
from statsmodels.stats.multicomp import pairwise_tukeyhsd
import numpy as np

a = [23, 25, 21, 24, 26]
b = [30, 31, 29, 32, 28]
c = [24, 22, 25, 23, 26]

f, p = stats.f_oneway(a, b, c)
print(f"F={f:.2f} p={p:.5f}")                       # significant: some group differs

values = np.concatenate([a, b, c])
groups = ["a"] * 5 + ["b"] * 5 + ["c"] * 5
print(pairwise_tukeyhsd(values, groups))           # shows b differs from a and c
```

###### Linear Regression and Its Inference {p2}
> Linear regression models a numeric outcome as a straight-line function of one or more predictors: y = b0 + b1 x1 + ... + error. Ordinary least squares picks the coefficients that minimize the sum of squared residuals. Each coefficient is the expected change in y for a one-unit change in that predictor, holding the others fixed, and comes with a standard error, a t-test (H0: coefficient = 0) and a confidence interval. R squared is the share of variance in y explained by the model. Assumptions are linearity, independent errors, constant variance and roughly normal residuals; check them with residual plots. Regression on observational data shows association, not causation.
- Simple regression has one predictor; multiple regression has several.
- Slope b1 = cov(x, y) / var(x) in simple regression; intercept b0 = mean(y) - b1 mean(x).
- Coefficient p-value tests whether the predictor adds information; the CI gives the plausible effect size.
- R squared from 0 to 1; adjusted R squared penalizes adding useless predictors.
- Residual plots reveal curvature, outliers and non-constant variance.
- Multicollinearity (correlated predictors) inflates standard errors and makes coefficients unstable.
| Output | Meaning |
| --- | --- |
| Coefficient | Change in y per unit of x |
| Std error, t, p | Is the coefficient different from 0? |
| 95% CI | Plausible range of the effect |
| R squared | Share of variance explained |
? A coefficient for advertising spend is 2.5 with a 95% CI of 1.8 to 3.2. How do you interpret it?
= Holding everything else in the model constant, each extra unit of advertising spend is associated with about 2.5 more units of the outcome, and plausible values range from 1.8 to 3.2. Because the interval excludes zero, the effect is statistically significant at the 5% level, though it describes association rather than proven causation.
```python
import numpy as np
import statsmodels.api as sm

rng = np.random.default_rng(0)
ads = rng.uniform(0, 10, 50)
sales = 5 + 2.5 * ads + rng.normal(0, 2, 50)

model = sm.OLS(sales, sm.add_constant(ads)).fit()
print(model.params.round(2))          # intercept about 5, slope about 2.5
print(model.conf_int().round(2))      # 95% intervals
print(round(model.rsquared, 3), model.pvalues.round(4))
```

###### Non-Parametric Tests {p2}
> Non-parametric tests make few assumptions about the distribution of the data, usually by working with ranks instead of raw values. They are the fallback when samples are small and clearly non-normal, when there are strong outliers, or when the data are ordinal (ratings). The Mann-Whitney U test replaces the independent t-test, the Wilcoxon signed-rank test replaces the paired t-test, the Kruskal-Wallis test replaces one-way ANOVA, and Spearman correlation replaces Pearson. The trade-off is slightly less power when the parametric assumptions actually hold, and they test differences in distributions or medians rather than means.
- Mann-Whitney U: two independent groups; `stats.mannwhitneyu(a, b)`.
- Wilcoxon signed-rank: paired measurements; `stats.wilcoxon(before, after)`.
- Kruskal-Wallis: three or more independent groups; `stats.kruskal(a, b, c)`.
- Spearman rank correlation: monotonic association; robust to outliers.
- Chi-square tests on counts are also distribution-free with respect to the underlying values.
- Prefer them for ordinal data such as satisfaction ratings, where means are not meaningful.
| Parametric test | Non-parametric alternative |
| --- | --- |
| Independent t-test | Mann-Whitney U |
| Paired t-test | Wilcoxon signed-rank |
| One-way ANOVA | Kruskal-Wallis |
| Pearson correlation | Spearman correlation |
? Which test would you use to compare satisfaction ratings (1 to 5) between two independent groups of 12 users?
= The **Mann-Whitney U** test (Wilcoxon rank-sum), because ratings are ordinal, the samples are small and independent, and it compares ranks without assuming normality as a t-test would.
```python
from scipy import stats

old = [3, 2, 4, 3, 2, 3, 1, 2, 3, 2, 4, 3]          # ratings, ordinal and small samples
new = [4, 5, 4, 3, 5, 4, 4, 5, 3, 4, 5, 4]
print(stats.mannwhitneyu(old, new, alternative="two-sided"))

before = [120, 135, 118, 140, 128, 132]             # paired: same users before and after
after = [115, 130, 117, 128, 120, 131]
print(stats.wilcoxon(before, after))
print(stats.kruskal(old, new, [2, 3, 3, 2, 4, 3, 2, 3, 3, 2, 3, 2]))
```

##### A/B Testing in Python {p2}
> A/B testing compares two variants with randomized users to measure a causal effect, and it is the standard way to decide product changes. This case study covers designing the experiment (metric, minimum detectable effect, sample size), running the analysis for conversion rates, and avoiding the traps that produce false wins: peeking, multiple comparisons and novelty effects. Randomization is what makes the difference causal rather than just correlational.
- Define one primary metric, the minimum detectable effect and the sample size before starting.
- Randomize assignment; do not peek and stop early on a good p-value.
- For conversion rates use a two-proportion z-test; check the confidence interval, not just p.
- Beware multiple comparisons and novelty effects.
- Check for sample ratio mismatch: the observed split should match the planned split.
- Decide on business impact, not on significance alone.
```python
from statsmodels.stats.proportion import proportions_ztest, proportion_confint

conversions = [200, 245]     # control, variant
visitors = [4000, 4000]

z, p = proportions_ztest(conversions, visitors)
print(f"z={z:.2f} p={p:.4f}")
print(proportion_confint(conversions[1], visitors[1], alpha=0.05))
```

###### Designing an Experiment: Metrics, Power and Sample Size {p2}
> A reliable A/B test is designed before any data is collected. Choose a primary metric tied to the decision (conversion, revenue per user), guardrail metrics that must not get worse (latency, refunds) and the randomization unit (user, not session). Then decide the minimum detectable effect, the smallest lift worth detecting, and compute the sample size that gives enough power (commonly 80%) at your alpha. Smaller effects, noisier metrics and higher power all require many more users.
- Randomize by user so each person sees one variant consistently.
- Power = probability of detecting a real effect of the planned size; 80% is common.
- Sample size grows roughly with 1 / (effect size)^2; halving the effect needs 4x users.
- Use `NormalIndPower` with Cohen's h for proportions, or `statsmodels.stats.power`.
- Fix the duration (cover full weekly cycles) and sample size in advance.
- Run an A/A test to validate the pipeline when in doubt.
| Choice | Effect on required sample |
| --- | --- |
| Smaller minimum detectable effect | Much larger |
| Higher power (90% vs 80%) | Larger |
| Lower alpha (0.01 vs 0.05) | Larger |
| Higher baseline variance | Larger |
? Why must the sample size be fixed before the test starts?
= If you stop whenever the result looks good, you get many chances to cross the threshold by luck, inflating the false positive rate far above alpha. Fixing the sample size from a power calculation up front means you run the test to a planned end and the p-value keeps its stated meaning.
```python
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

baseline, target = 0.05, 0.06                  # detect a lift from 5% to 6%
h = proportion_effectsize(target, baseline)    # Cohen's h

n_per_group = NormalIndPower().solve_power(
    effect_size=h, alpha=0.05, power=0.8, ratio=1.0, alternative="two-sided"
)
print(round(n_per_group))                      # about 8,000 users per variant
```

###### Analyzing Results: Proportions, Intervals and Lift {p2}
> Once the planned sample is collected, compare the variants once. For conversion rates a two-proportion z-test gives a p-value, but the confidence interval for the difference is more informative because it shows the plausible size of the lift. Report absolute difference (percentage points) and relative lift, and translate to business impact. Always check that the traffic split matches the design, because a mismatch (sample ratio mismatch) signals a bug that invalidates the result.
- `proportions_ztest(count, nobs)` for conversion rates; `chi2_contingency` is equivalent for 2x2.
- Difference CI: (p2 - p1) +/- 1.96 x sqrt(p1 (1 - p1) / n1 + p2 (1 - p2) / n2).
- Absolute lift is in percentage points; relative lift is (p2 - p1) / p1.
- For a numeric metric such as revenue use Welch's t-test or bootstrap; revenue is heavy-tailed.
- Sample ratio mismatch: test observed counts against 50/50 with a chi-square test.
- If the interval includes 0 and also includes meaningful effects, the test is inconclusive.
? The interval for the lift is -0.2 to +2.0 percentage points. What do you conclude?
= The result is inconclusive: the interval includes zero, so the change could do nothing or even slightly hurt, though it could also give up to a 2-point lift. Don't declare a win; either keep running to collect more data or decide based on cost and risk.
```python
import numpy as np
from scipy import stats
from statsmodels.stats.proportion import proportions_ztest

conv = np.array([200, 245])
n = np.array([4000, 4000])
p1, p2 = conv / n

z, p = proportions_ztest(conv, n)
se = np.sqrt(p1 * (1 - p1) / n[0] + p2 * (1 - p2) / n[1])
diff = p2 - p1
print(f"lift {diff*100:.2f} pp ({diff/p1:.1%} relative), p={p:.4f}")
print("95% CI (pp):", ((diff - 1.96 * se) * 100).round(2), ((diff + 1.96 * se) * 100).round(2))

# Sample ratio mismatch check against planned 50/50
print(stats.chisquare([4000, 4000], f_exp=[4000, 4000]).pvalue)   # 1.0, split is fine
```

###### From Results to a Business Decision {p2}
> A statistically significant result is not yet a decision. Interpretation combines the confidence interval for the effect, the guardrail metrics, the cost of rolling out and the size of the business at stake. A useful framework has three outcomes: ship when the whole interval is above the minimum worthwhile effect and guardrails are healthy; stop when the interval excludes any worthwhile effect; iterate or extend when the result is inconclusive. Translate the lift into money or users (for example extra orders per month) so stakeholders can weigh it against costs and risks, and state what you would test next. The common mistake is reporting only "p < 0.05, ship it" without the expected impact and its uncertainty.
- Use the interval, not only the p-value: its lower bound is the cautious estimate of impact.
- Check guardrail metrics (refunds, latency, complaints) before declaring a win.
- Project impact: lift x traffic x value per conversion, with a low and high scenario from the interval.
- Consider costs: engineering effort, maintenance, user experience and risk of a false positive.
- Segment results only to generate hypotheses for follow-up tests, not to rescue a failed test.
- Write a decision memo: hypothesis, result, interval, decision, next experiment.
| Result | Decision |
| --- | --- |
| Interval entirely above worthwhile lift, guardrails fine | Ship |
| Interval includes 0 and worthwhile lifts | Inconclusive: extend or redesign |
| Interval entirely below worthwhile lift | Stop, keep control |
| Primary up, guardrail clearly down | Do not ship as is; investigate |
? The lift is significant but its interval is 0.1 to 0.4 percentage points, while the change costs more than a 0.5-point lift would earn. What do you recommend?
= Don't ship it on these numbers: the effect is real but even the top of the interval (0.4 points) is below the 0.5-point lift needed to cover the cost, so the change would lose money. Statistical significance is not the same as practical or business significance.
```python
import numpy as np

monthly_visitors = 400_000
value_per_conversion = 25.0                      # currency units
ci_low, ci_high = 0.0045, 0.0180                 # absolute lift interval (0.45 to 1.8 pp)
point = 0.01125

for name, lift in [("cautious", ci_low), ("expected", point), ("optimistic", ci_high)]:
    extra = monthly_visitors * lift * value_per_conversion
    print(f"{name:10s} extra revenue per month: {extra:,.0f}")

rollout_cost_per_month = 30_000
print("Ship" if monthly_visitors * ci_low * value_per_conversion > rollout_cost_per_month else "Review costs")
```

###### Pitfalls: Peeking, Multiple Comparisons and Novelty {p2}
> Most false A/B wins come from process errors, not arithmetic. Peeking at results repeatedly and stopping when p dips below 0.05 inflates the false positive rate far above 5%, because every look is another chance to be fooled. Testing many metrics, segments or variants without correction does the same. Behavioural effects can also be temporary: users click on something new simply because it is new (novelty), or get used to a change (primacy), so run long enough to cover weekly cycles.
- Peeking: stopping at the first significant result can multiply the false positive rate several times.
- Use sequential testing methods designed for continuous monitoring if early stopping is needed.
- Multiple comparisons: Bonferroni divides alpha by the number of tests; Benjamini-Hochberg controls false discoveries.
- Subgroup mining ("it works for iPhone users in Jakarta") is a hypothesis for a follow-up test, not a result.
- Novelty and primacy effects: check whether the lift decays over days.
- Interference: users who influence each other (marketplaces, social) break independence.
? You tested 20 metrics at alpha 0.05 and one was significant. Is it a win?
= Probably not. With 20 independent tests at 0.05 you expect about one false positive by chance alone, so a single hit is likely noise. Correct for multiple comparisons (Bonferroni or false discovery rate) or retest that metric as the pre-registered primary metric.
```python
import numpy as np
from scipy import stats
from statsmodels.stats.multitest import multipletests

rng = np.random.default_rng(3)
# 20 metrics where there is truly NO effect
pvals = [stats.ttest_ind(rng.normal(size=500), rng.normal(size=500)).pvalue
         for _ in range(20)]
print(sum(p < 0.05 for p in pvals), "raw 'significant' results")

reject, adj, *_ = multipletests(pvals, alpha=0.05, method="fdr_bh")
print(reject.sum(), "after false-discovery-rate correction")
```

##### Mathematics in AI Algorithms {p2}
> Machine learning algorithms are built from linear algebra, calculus and optimization. This module shows where each appears: data as vectors and matrices, models as functions with parameters, loss functions that score error, gradients that point toward improvement and regularization that keeps models simple. With these ideas a model such as linear regression or a neural network stops being a black box.
- Data are vectors and matrices; a linear model is a dot product `w . x + b`.
- Loss functions measure error; gradients tell which way to adjust the weights.
- Gradient descent updates `w <- w - lr * dL/dw`; learning rate too high diverges, too low is slow.
- Regularization (L1, L2) penalizes large weights to curb overfitting.
- Probability gives the likelihood view: many losses are negative log-likelihoods.
- Vectorized matrix operations are what make training fast on CPUs and GPUs.
? What happens to gradient descent if the learning rate is too large?
= Each step overshoots the minimum, so the loss bounces around, oscillates or even grows and diverges instead of converging. Lower the learning rate or use a schedule so steps shrink as you approach the minimum.
```python
import numpy as np

X = np.array([[1.0], [2.0], [3.0], [4.0]])
y = np.array([2.0, 4.1, 5.9, 8.2])
w, b, lr = 0.0, 0.0, 0.01

for _ in range(2000):
    pred = X[:, 0] * w + b
    err = pred - y
    w -= lr * (2 * err * X[:, 0]).mean()   # dL/dw for mean squared error
    b -= lr * (2 * err).mean()
print(w, b)   # close to 2.0 and 0.0
```

###### Vectors, Matrices and Linear Models {p2}
> A dataset with n rows and d features is an n by d matrix X, and each row is a vector in d-dimensional space. A linear model predicts with a dot product: y-hat = X w + b, so a whole dataset is scored with one matrix multiplication. Dot products also measure similarity (cosine similarity is a normalized dot product), and the norm of a vector measures its length. Understanding shapes, and which axis is summed in a product, prevents most bugs in numerical code.
- Dot product: sum of elementwise products; `a @ b` in NumPy.
- Matrix product (n x d) @ (d x k) gives (n x k); inner dimensions must match.
- L2 norm is the Euclidean length; L1 norm is the sum of absolute values.
- Cosine similarity = a . b / (|a| |b|); used for text and embeddings.
- Transpose swaps rows and columns; the identity matrix leaves a vector unchanged.
- Broadcasting adds a bias vector to every row without copying.
| Object | Shape | Meaning |
| --- | --- | --- |
| X | (n, d) | n samples, d features |
| w | (d,) | One weight per feature |
| y-hat = X @ w + b | (n,) | One prediction per sample |
? If X has shape (100, 5) and W has shape (5, 3), what is the shape of X @ W?
= `(100, 3)`: the inner dimensions (5 and 5) must match and cancel, leaving 100 rows (samples) by 3 columns (outputs).
```python
import numpy as np

X = np.array([[1.0, 2.0], [3.0, 4.0], [5.0, 6.0]])   # 3 samples, 2 features
w = np.array([0.5, -1.0])
b = 2.0

y_hat = X @ w + b                  # one matrix product scores every row
print(y_hat)                       # [ 0.5 -0.5 -1.5]

a, c = np.array([1.0, 0.0]), np.array([1.0, 1.0])
cos = a @ c / (np.linalg.norm(a) * np.linalg.norm(c))
print(round(cos, 3))               # 0.707, a 45 degree angle
print(np.linalg.norm(w, 1), np.linalg.norm(w, 2))   # L1 and L2 norms
```

###### Loss Functions and Derivatives {p2}
> A loss function turns "how wrong is the model" into a single number to minimize. Mean squared error averages squared residuals and suits regression; cross-entropy (log loss) penalizes confident wrong class probabilities and suits classification. To reduce the loss we need to know how it changes when a weight changes, which is the derivative. For several weights the vector of partial derivatives is the gradient, and it points in the direction of steepest increase, so we move against it.
- MSE = mean((y - y-hat)^2); its derivative with respect to a prediction is 2 (y-hat - y) / n.
- Binary cross-entropy = -mean(y log p + (1 - y) log(1 - p)).
- The derivative is the slope: positive means increasing the weight increases the loss.
- Gradient = vector of partial derivatives with respect to every parameter.
- The chain rule multiplies derivatives through composed functions; backpropagation is the chain rule applied systematically.
- Loss must be differentiable (or sub-differentiable) for gradient methods.
| Task | Loss | Why |
| --- | --- | --- |
| Regression | MSE or MAE | Distance from target |
| Binary classification | Binary cross-entropy | Probabilistic, convex for logistic regression |
| Multi-class | Categorical cross-entropy | Compares class probabilities |
? Why is accuracy not used directly as the training loss?
= Accuracy is a step function of the weights: small weight changes usually do not change any prediction, so its gradient is zero almost everywhere and undefined at the jumps. Gradient descent needs a smooth, differentiable loss such as cross-entropy that changes with predicted probabilities.
```python
import numpy as np

y = np.array([1.0, 0.0, 1.0])
p = np.array([0.9, 0.2, 0.4])          # predicted probabilities

bce = -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))
print(round(bce, 4))                    # 0.4126

# Numerical derivative of f(w) = (w - 3)^2 at w = 5 should be 2 (w - 3) = 4
f = lambda w: (w - 3) ** 2
eps = 1e-6
print((f(5 + eps) - f(5 - eps)) / (2 * eps))     # about 4.0
```

###### Gradient Descent and Optimization {p2}
> Gradient descent minimizes a loss by repeatedly stepping against the gradient: w becomes w minus the learning rate times the gradient. The learning rate is the most important hyperparameter: too small and training crawls, too large and the steps overshoot and the loss diverges. Batch gradient descent uses all data per step, stochastic uses one sample and mini-batch uses a small group, trading noise against speed. For convex losses such as linear regression there is one global minimum; neural network losses are non-convex with many local minima and saddle points.
- Update rule: w <- w - lr x dL/dw, repeated until the loss stops improving.
- Mini-batch SGD (batch size 32 to 512) is the standard in practice.
- Feature scaling makes the loss surface rounder and gradient descent faster.
- Momentum and Adam adapt step directions and sizes and are the common defaults for deep learning.
- Learning rate schedules reduce the step size as training proceeds.
- Monitor the loss curve: divergence, plateaus and oscillation reveal a bad learning rate.
? Why does feature scaling speed up gradient descent?
= When features have very different ranges the loss surface becomes a long, narrow valley, so a single learning rate is too big for one direction and too small for another and the path zigzags. Scaling makes the contours rounder so gradients point more directly at the minimum and larger steps are stable.
```python
import numpy as np

rng = np.random.default_rng(0)
X = rng.normal(size=(200, 1))
y = 3.0 * X[:, 0] + 1.0 + rng.normal(0, 0.1, 200)

def fit(lr: float, steps: int = 100):
    w, b = 0.0, 0.0
    for _ in range(steps):
        err = X[:, 0] * w + b - y
        w -= lr * (2 * err * X[:, 0]).mean()
        b -= lr * (2 * err).mean()
    return w, b, float(((X[:, 0] * w + b - y) ** 2).mean())

for lr in (0.001, 0.1, 1.5):
    print(lr, fit(lr))      # slow, good, diverges (loss explodes)
```

###### Regularization, Overfitting and the Bias-Variance Trade-off {p2}
> A model that is too flexible memorizes noise in the training set (overfitting, high variance); a model that is too simple misses real structure (underfitting, high bias). Regularization adds a penalty on the size of the weights to the loss so the model prefers simpler explanations. L2 (ridge) penalizes squared weights and shrinks them smoothly; L1 (lasso) penalizes absolute values and drives some weights exactly to zero, giving feature selection. The penalty strength is a hyperparameter chosen with validation data.
- Regularized loss = loss + lambda x penalty(w); larger lambda means a simpler model.
- L2 penalty: sum of w^2; L1 penalty: sum of |w|.
- Training error falls with complexity, while validation error falls and then rises.
- Cross-validation estimates generalization and selects lambda.
- Features should be standardized before regularizing so the penalty treats them fairly.
- More data and early stopping are other ways to reduce overfitting.
| Penalty | Effect on weights | Use when |
| --- | --- | --- |
| L2 (ridge) | Shrinks all weights | Many correlated features |
| L1 (lasso) | Sets some weights to 0 | Want sparse, selectable features |
| Elastic net | Mix of both | Correlated features plus sparsity |
? Why can an L1 penalty produce exactly zero weights but L2 cannot?
= The L1 penalty's gradient has a constant size regardless of how small the weight is, so it keeps pushing weights all the way to zero, and its corners make zero an optimum. The L2 gradient is proportional to the weight, so the push shrinks as the weight gets small and weights approach zero without reaching it.
```python
import numpy as np
from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.preprocessing import StandardScaler

rng = np.random.default_rng(0)
X = rng.normal(size=(40, 10))
y = 3 * X[:, 0] + rng.normal(0, 0.5, 40)          # only feature 0 matters
Xs = StandardScaler().fit_transform(X)

for name, m in [("ols", LinearRegression()), ("ridge", Ridge(alpha=10)),
                ("lasso", Lasso(alpha=0.1))]:
    m.fit(Xs, y)
    print(name, m.coef_.round(2))       # lasso zeros the irrelevant features
```

###### Computer Vision: Images as Numerical Data {p2}
> Computer vision (CV) teaches computers to extract information from images and video: classifying photos, detecting objects, reading text or measuring defects. Mathematically an image is just an array of numbers. A grayscale image is a matrix of pixel intensities (0 black to 255 white); a colour image is a 3D array of height x width x 3 channels (red, green, blue). Because of this, statistics apply directly: the mean intensity measures brightness, the standard deviation measures contrast, and a histogram of pixel values describes the tonal distribution. Such statistical features can already separate simple classes (day versus night photos) before any deep learning. The common mistake is forgetting that pixel values must be scaled (for example to 0 to 1) before modeling.
- Grayscale image: 2D matrix (H, W); colour image: 3D tensor (H, W, 3) with RGB channels.
- Pixel values are usually 8-bit integers from 0 to 255; divide by 255 to normalize.
- Brightness = mean pixel value; contrast = standard deviation of pixel values.
- Histogram of intensities (per channel) summarizes the tonal distribution and exposure.
- Convolution slides a small kernel (matrix) over the image to detect edges and textures; CNNs learn these kernels.
- Statistical features (mean, std, histogram bins, colour ratios) can feed a classic classifier.
| Feature | Formula | Describes |
| --- | --- | --- |
| Mean intensity | mean of all pixels | Brightness |
| Std of intensity | std of all pixels | Contrast |
| Channel means | mean of R, G, B separately | Dominant colour |
| Histogram | counts per intensity bin | Tonal distribution |
? Two images have the same mean intensity but different standard deviations. How do they look different?
= They have the same overall brightness, but the one with a higher standard deviation has more contrast, with strong darks and lights, while the low-deviation image looks flat and greyish with pixel values close to the mean.
```python
import numpy as np

rng = np.random.default_rng(0)
dark = rng.integers(0, 80, size=(64, 64), dtype=np.uint8)        # grayscale matrix
bright = rng.integers(150, 256, size=(64, 64, 3), dtype=np.uint8) # colour: H x W x RGB

print(dark.shape, bright.shape)                 # (64, 64) (64, 64, 3)
print(dark.mean().round(1), dark.std().round(1))        # brightness and contrast
print(bright.reshape(-1, 3).mean(axis=0).round(1))      # mean of each RGB channel

hist, _ = np.histogram(dark, bins=8, range=(0, 256))
print(hist)                                     # all mass in the low bins: a dark image

edge_kernel = np.array([[-1, 0, 1]])            # horizontal gradient kernel
grad = np.abs(np.diff(dark.astype(float), axis=1))     # same idea as convolving with it
print(grad.mean().round(1))
```

###### NLP: Word Frequencies and Bag-of-Words {p2}
> Natural language processing (NLP) turns text into numbers so algorithms can analyze it. The first step is preprocessing: lowercase, remove punctuation and stop words (the, and, of), and split into tokens. Counting tokens gives a word frequency distribution, which typically follows Zipf's law: a few words are extremely common and most are rare. A word cloud visualizes this distribution by drawing frequent words larger, which is a quick exploratory view but not a precise chart. The bag-of-words model represents each document as a vector of word counts over a shared vocabulary, ignoring order. It is simple and surprisingly effective, but its vectors are long and sparse and it loses meaning carried by word order ("not good").
- Tokenization splits text into words; normalization lowercases and strips punctuation.
- Stop words carry little meaning and are usually removed before counting.
- Zipf's law: word frequency is roughly inversely proportional to its rank.
- Word cloud: word size proportional to frequency; good for a first impression only.
- Bag-of-words: document-term matrix, one row per document, one column per vocabulary word.
- N-grams (pairs of words) recover a little word order, at the cost of a larger vocabulary.
| Document | free | meeting | prize | win |
| --- | --- | --- | --- | --- |
| "win a free prize" | 1 | 0 | 1 | 1 |
| "meeting moved, free lunch" | 1 | 1 | 0 | 0 |
? What information about a sentence does the bag-of-words model throw away?
= Word order and grammar, and therefore context: it keeps only which words occur and how often, so "dog bites man" and "man bites dog" get identical vectors, and negation or phrasing is lost.
```python
from collections import Counter
from sklearn.feature_extraction.text import CountVectorizer

docs = ["Win a free prize today", "Free lunch at the meeting", "The meeting is today"]

tokens = " ".join(docs).lower().split()
print(Counter(tokens).most_common(3))            # word frequency distribution

vec = CountVectorizer(stop_words="english")      # bag-of-words without stop words
X = vec.fit_transform(docs)
print(vec.get_feature_names_out())
print(X.toarray())                               # one count vector per document
# A word cloud draws the same Counter with font size proportional to frequency:
# from wordcloud import WordCloud; WordCloud().generate_from_frequencies(Counter(tokens))
```

###### NLP: TF-IDF Weighting {p2}
> Raw counts overweight words that appear everywhere. TF-IDF (term frequency times inverse document frequency) fixes this by rewarding words that are frequent in a document but rare across the collection. Term frequency measures how often a word appears in this document; inverse document frequency, log(N / df), shrinks toward zero for words that appear in most documents. The product highlights the words that characterize a document, which makes TF-IDF vectors better than raw counts for search, keyword extraction and text classification. The common mistake is fitting the vectorizer on the test data too, which leaks vocabulary statistics.
- TF(t, d): count of term t in document d (often normalized by document length).
- IDF(t) = log(N / df(t)), where df is the number of documents containing t; scikit-learn adds smoothing.
- TF-IDF(t, d) = TF x IDF; words in every document get weights near zero.
- Vectors are usually L2-normalized so long documents do not dominate.
- Fit `TfidfVectorizer` on training text only, then `transform` new text.
- Use for search ranking, keyword extraction and as features for linear classifiers.
| Word | Appears in | IDF effect |
| --- | --- | --- |
| "the" | All documents | Weight near 0 |
| "meeting" | Some documents | Medium weight |
| "prize" | One document | High weight |
? Why does a word that appears in every document receive a TF-IDF weight close to zero?
= IDF is the log of the total number of documents divided by the number containing the word; if a word is in every document that ratio is 1 and its log is 0 (or near zero with smoothing). Such a word cannot distinguish one document from another, so it carries no weight.
```python
import math
from sklearn.feature_extraction.text import TfidfVectorizer

docs = ["win a free prize", "free lunch meeting", "team meeting today"]

# Manual IDF for 'free' (in 2 of 3 docs) vs 'prize' (in 1 of 3)
print(round(math.log(3 / 2), 3), round(math.log(3 / 1), 3))   # 0.405 vs 1.099

vec = TfidfVectorizer()
X = vec.fit_transform(docs)
row = dict(zip(vec.get_feature_names_out(), X.toarray()[0].round(2)))
print(row)            # in doc 0, 'prize' and 'win' outweigh the shared word 'free'
```

###### NLP: Word Embeddings and Cosine Similarity {p2}
> Count-based vectors treat every word as unrelated: "good" and "great" share nothing. Word embeddings fix this by representing each word as a dense vector of, say, 100 to 300 real numbers learned from large text so that words used in similar contexts get similar vectors (Word2Vec, GloVe, fastText; contextual models such as BERT go further). Similarity between vectors is measured with cosine similarity, the cosine of the angle between them: 1 means same direction, 0 unrelated, -1 opposite. Cosine ignores vector length, so a long document and a short one about the same topic still match. Vector arithmetic even captures relations, as in king - man + woman close to queen. The common mistake is using Euclidean distance on unnormalized text vectors, where length dominates.
- Embedding: dense, low-dimensional vector learned so that similar contexts give similar vectors.
- Word2Vec learns by predicting a word from its neighbours (CBOW) or the neighbours from the word (skip-gram).
- Document vector: average of word embeddings, or a sentence-embedding model.
- Cosine similarity = (a . b) / (|a| |b|), from -1 to 1.
- Applications: semantic search, recommendations, duplicate detection, clustering of texts.
- Cosine works on TF-IDF vectors too, which is the classic way to rank documents for a query.
| Pair | Cosine similarity (typical) |
| --- | --- |
| good, great | High (about 0.8) |
| good, table | Low (about 0.1) |
| identical vectors | 1.0 |
? Why is cosine similarity preferred over Euclidean distance for comparing documents of very different lengths?
= Cosine similarity measures the angle between vectors, ignoring their length, so a long document and a short one about the same topic still point in a similar direction. Euclidean distance grows with raw word counts, so it would call them dissimilar mainly because one is longer.
```python
import numpy as np

# Toy 3-dimensional embeddings (real ones have hundreds of dimensions)
emb = {
    "good":  np.array([0.9, 0.8, 0.1]),
    "great": np.array([0.85, 0.9, 0.15]),
    "table": np.array([0.1, 0.05, 0.95]),
}

def cosine(a, b):
    return float(a @ b / (np.linalg.norm(a) * np.linalg.norm(b)))

print(round(cosine(emb["good"], emb["great"]), 3))   # close to 1: similar meaning
print(round(cosine(emb["good"], emb["table"]), 3))   # small: unrelated
print(round(cosine(emb["good"], 5 * emb["good"]), 3))  # 1.0: length does not matter
```

###### Time Series: Components and Stationarity {p2}
> A time series is a sequence of observations ordered in time, such as daily sales. It is usually described by components: trend (long-term direction), seasonality (repeating patterns with a fixed period, such as weekly or yearly), cycles (longer irregular swings) and residual noise. Decomposition separates them, additively (y = trend + seasonal + residual) or multiplicatively when seasonal swings grow with the level. Many statistical models, including ARIMA, assume stationarity: the mean, variance and autocorrelation do not change over time. Trending or seasonal series are non-stationary, and differencing (subtracting the previous value) is the standard fix. The Augmented Dickey-Fuller (ADF) test checks stationarity formally. The common mistake is fitting a model to a trending series and mistaking the trend for predictive skill.
- Trend, seasonality, cycle and residual are the four classic components.
- `seasonal_decompose(series, model="additive", period=7)` splits a series into components.
- Rolling mean and rolling standard deviation reveal changing level and spread.
- Stationarity: constant mean, constant variance, autocorrelation depends only on the lag.
- First differencing removes a trend; seasonal differencing (lag 7, 12) removes seasonality; a log transform stabilizes growing variance.
- ADF test: H0 is "non-stationary"; p < 0.05 suggests the series is stationary.
| Component | Example in daily sales |
| --- | --- |
| Trend | Sales rise steadily over two years |
| Seasonality | Weekends are always higher |
| Cycle | Slowdown during an economic downturn |
| Residual | Random day-to-day noise |
? A series has a clear upward trend. What transformation would you apply before fitting an ARIMA model, and how would you verify it worked?
= Apply first-order differencing (subtract each value from the previous one), which is the d in ARIMA, possibly after a log transform if variance grows. Verify by plotting the differenced series to see a flat mean and running an ADF test whose p-value should fall below 0.05, indicating stationarity.
```python
import numpy as np
import pandas as pd
from statsmodels.tsa.seasonal import seasonal_decompose
from statsmodels.tsa.stattools import adfuller

rng = np.random.default_rng(0)
idx = pd.date_range("2024-01-01", periods=140, freq="D")
sales = pd.Series(100 + 0.5 * np.arange(140) + 10 * (idx.dayofweek >= 5) + rng.normal(0, 3, 140), index=idx)

parts = seasonal_decompose(sales, model="additive", period=7)
print(parts.seasonal.head(7).round(1))                    # weekly pattern

print("ADF p (raw):", round(adfuller(sales)[1], 3))       # high: trend makes it non-stationary
diffed = sales.diff().dropna()
print("ADF p (differenced):", round(adfuller(diffed)[1], 3))   # low: stationary after differencing
```

###### Time Series: ACF and PACF {p2}
> Autocorrelation measures how strongly a series is correlated with its own past values. The autocorrelation function (ACF) plots this correlation for each lag k: the correlation between y at time t and y at time t - k. The partial autocorrelation function (PACF) shows the correlation at lag k after removing the effect of the shorter lags in between, so it isolates the direct link. Together they diagnose structure and guide ARIMA order selection: an autoregressive AR(p) process has a PACF that cuts off after lag p while its ACF decays gradually; a moving-average MA(q) process has an ACF that cuts off after lag q while its PACF decays. Bars outside the confidence band (about plus or minus 2 / sqrt(n)) are significant. The common mistake is reading ACF plots of a non-stationary series, where slow decay just reflects the trend.
- ACF at lag k: corr(y_t, y_(t-k)); lag 0 is always 1.
- PACF at lag k: direct correlation after controlling for lags 1 to k - 1.
- AR(p) signature: PACF cuts off after p, ACF tails off.
- MA(q) signature: ACF cuts off after q, PACF tails off.
- Seasonal spikes (at lag 7 or 12) reveal seasonality.
- Make the series stationary first; a slowly decaying ACF is a sign that differencing is needed.
| Process | ACF | PACF |
| --- | --- | --- |
| AR(p) | Tails off gradually | Cuts off after lag p |
| MA(q) | Cuts off after lag q | Tails off gradually |
| ARMA(p, q) | Tails off | Tails off |
? The PACF of a stationary series has one significant spike at lag 1 and nothing after. Which model does that suggest?
= An **AR(1)** model, that is ARIMA(1, 0, 0) for an already stationary series: a PACF that cuts off after lag p points to an AR(p) process, typically with an ACF that decays gradually.
```python
import numpy as np
from statsmodels.tsa.stattools import acf, pacf

rng = np.random.default_rng(1)
n = 500
y = np.zeros(n)
for t in range(1, n):                     # simulate an AR(1) process: y_t = 0.7 y_(t-1) + noise
    y[t] = 0.7 * y[t - 1] + rng.normal()

print("ACF :", acf(y, nlags=4).round(2))  # decays: 1, 0.7, 0.49, 0.34, ...
print("PACF:", pacf(y, nlags=4).round(2)) # spike at lag 1, then near 0 -> AR(1)
print("band:", round(2 / np.sqrt(n), 3))  # values beyond this are significant
```

###### Time Series: Building ARIMA Models {p2}
> ARIMA(p, d, q) combines three components. AR(p), autoregression, predicts the value from its own last p values. I(d), integration, is the number of differences applied to make the series stationary. MA(q), moving average, predicts from the last q forecast errors. Building a model follows the Box-Jenkins steps: make the series stationary and choose d (ADF test), read candidate p and q from the PACF and ACF, fit candidates, compare them with an information criterion (AIC, lower is better), check that residuals look like white noise (Ljung-Box test), and finally forecast with intervals and evaluate on a held-out final period. SARIMA adds seasonal terms for repeating patterns. The common mistake is evaluating with a random train/test split, which leaks the future into training.
- AR(p): y_t depends on y_(t-1) ... y_(t-p); MA(q): y_t depends on errors e_(t-1) ... e_(t-q).
- d: number of differences needed for stationarity, usually 0, 1 or 2.
- Choose among candidate orders with AIC or BIC; prefer the simpler model when close.
- Residual diagnostics: no remaining autocorrelation (Ljung-Box p > 0.05), roughly normal.
- Split by time: train on the past, test on the most recent period; measure MAE or RMSE.
- Forecast intervals widen with the horizon; SARIMA(p, d, q)(P, D, Q, s) handles seasonality.
| Step | Tool |
| --- | --- |
| Check stationarity, choose d | Plot, ADF test, differencing |
| Choose p and q | PACF and ACF |
| Fit and compare | `ARIMA(...).fit()`, AIC |
| Validate | Residual Ljung-Box test, time-based holdout |
| Forecast | `get_forecast(steps)` with intervals |
? Why must the test period for a time series model come after the training period?
= In real use you forecast the future from the past, so the test must mimic that; random splits let the model learn from later data and leak information, giving optimistic scores. Use a chronological split or time-series cross-validation with expanding windows.
```python
import numpy as np
import pandas as pd
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.stats.diagnostic import acorr_ljungbox

rng = np.random.default_rng(0)
idx = pd.date_range("2023-01-01", periods=200, freq="D")
y = pd.Series(np.cumsum(0.3 + rng.normal(0, 1, 200)), index=idx)   # trending: needs d = 1

train, test = y[:-20], y[-20:]                                   # split by time
for order in [(1, 1, 0), (0, 1, 1), (1, 1, 1)]:
    print(order, round(ARIMA(train, order=order).fit().aic, 1))  # lower AIC is better

model = ARIMA(train, order=(1, 1, 1)).fit()
print(acorr_ljungbox(model.resid, lags=[10]))                    # p > 0.05: residuals look like noise
forecast = model.get_forecast(steps=20)
mae = np.mean(np.abs(forecast.predicted_mean.values - test.values))
print("MAE on last 20 days:", round(mae, 2))
```

#### Applied Data Science {p3} {#course-applied-data-science}
> Industry-style data science: managing projects, technical skills, dashboards, segmentation, credit scoring, big data with PySpark and deployment in the cloud. After it you can deliver a data project from brief to production. (Advanced level.)
- Real projects need a process (CRISP-DM style), version control and communication, not just models.
- Unsupervised learning (clustering) and supervised learning (classification) solve distinct business problems.
- Big data moves compute to a cluster; PySpark scales pandas-like code across machines.
- Evaluation must follow the business cost of errors, so choose metrics and thresholds with stakeholders.
- Production means reproducible environments, scheduled jobs, monitoring and secure credentials.
- **Projects:** a customer segmentation analysis, a credit scoring model and a final data science project deployed in the cloud.
? Why is the business metric, not the model metric, the success criterion?
= The project exists to change something the business cares about, such as revenue, churn or cost; a better AUC or RMSE only matters if it moves that number. A model can score well offline yet produce no value if it doesn't change decisions or outcomes.

##### Data Science Project Management {p3}
> Data science projects fail more from unclear goals than from bad models. This module covers how to frame a problem as a decision with a measurable outcome, how a methodology such as CRISP-DM structures the work, and how to keep experiments, data and decisions reproducible and communicated. The sub-topics go from the project brief, through the iterative lifecycle, to tracking and collaboration.
- CRISP-DM phases: business understanding, data understanding, preparation, modeling, evaluation, deployment.
- Define success metrics, constraints and stakeholders up front.
- Iterate in small increments and ship a baseline before complex models.
- Track experiments, data versions and decisions for reproducibility.
- Plan for deployment and monitoring from the first week, not the last.
- Communicate in the stakeholder's language: decisions, costs and risks, not algorithms.
| Brief field | Example |
| --- | --- |
| Goal | Reduce churn by 10% in Q3 |
| Decision | Which customers get a retention offer |
| Metric | Recall of churners at a fixed offer budget |
| Data | CRM, billing and app events (2 years) |
| Baseline | Rule: "no login in 30 days" |
| Deliverable | Weekly scored list plus a dashboard |

###### Framing the Problem and the Project Brief {p3}
> The most valuable step in a data science project is turning a vague business wish into a precise, testable problem. A good brief states the decision that will change, the metric that measures success in business terms, the available data, the constraints (latency, budget, privacy, fairness) and the simplest baseline to beat. It also states whether data science is the right tool at all: sometimes a rule, a report or a process change is cheaper and good enough.
- Start from the decision and who acts on the output, not from a dataset or an algorithm.
- Map the business goal to an ML task: classification, regression, clustering, ranking, forecasting.
- Choose a business metric and a model metric, and the link between them.
- Write the baseline (a rule, last period, the majority class) that the model must beat.
- Identify constraints: data availability at prediction time, latency, explainability, regulation.
- Agree the definition of done and the cost of a wrong prediction in each direction.
- Common project challenges: vague or shifting goals, poor or inaccessible data, unrealistic stakeholder expectations, skill gaps and no path to deployment.
- Many models never reach production; mitigate early with a clear owner, a data access check in week one and an agreed deployment target.
| Business goal | ML task | Model metric | Business metric |
| --- | --- | --- | --- |
| Reduce churn | Binary classification | Recall at fixed precision | Retained revenue |
| Forecast demand | Regression, time series | MAPE or RMSE | Stock-outs and waste |
| Group customers | Clustering | Silhouette | Campaign response rate |
| Detect fraud | Imbalanced classification | PR-AUC | Loss prevented |
? Why can a model with 95% accuracy still have no business value?
= Accuracy can be high just by predicting the majority class (for example on 5% fraud), it may optimize a metric unrelated to the business goal, or its predictions may not lead to any action or decision that someone actually takes. Value comes from changing a decision, not from the score.
```yaml
project: churn-retention
business_goal: Reduce 90-day churn from 8% to 7.2% by end of Q3
decision: Which customers receive a retention offer each week
success_metric: Net retained revenue after offer cost
model_metric: Recall among the top 10% highest-risk customers
baseline: Rule "no login in 30 days" (recall 0.31 at 10% budget)
data_available_at_prediction_time:
  - crm_profile
  - billing_history
  - app_events_last_90d
constraints:
  latency: batch, weekly
  explainability: reason codes per customer
  privacy: no sensitive attributes as features
owner: retention-team
```

###### The CRISP-DM Lifecycle {p3}
> CRISP-DM is the most widely used process model for data projects, and its six phases form a loop rather than a line. Business understanding sets the goal; data understanding explores quality and signal; data preparation builds the modelling table; modelling trains and tunes; evaluation checks results against the business goal, not only the metric; deployment puts the model into use and monitoring. Findings in later phases routinely send you back, for example poor data quality returning you to business understanding to adjust scope.
- Business understanding: objectives, success criteria, plan.
- Data understanding: collect, describe, explore, verify quality.
- Preparation: select, clean, construct features, integrate; usually the longest phase.
- Modelling: pick techniques, split data, train, tune.
- Evaluation: assess against business goals and review the process before deploying.
- Deployment: serving or batch scoring, monitoring, documentation, handover.
| Phase | Key output |
| --- | --- |
| Business understanding | Brief with metric and baseline |
| Data understanding | Data quality report |
| Preparation | Reproducible modelling table |
| Modelling | Tracked experiments and a chosen model |
| Evaluation | Business-case sign-off |
| Deployment | Scheduled pipeline plus monitoring |
? Which phase usually takes the largest share of project time?
= **Data preparation** (understanding, cleaning, joining and feature building) usually consumes the largest share, often quoted as more than half of project time.
```text
Iteration 1 (week 1-2): baseline
  - Rule-based score + simple logistic regression
  - End-to-end pipeline: data -> features -> score -> dashboard
  - Result: recall 0.38 at 10% budget (rule: 0.31)

Iteration 2 (week 3-4): better features
  - Add 90-day usage trend, support tickets, payment failures
  - Result: recall 0.52

Iteration 3 (week 5-6): better model and deployment
  - Gradient boosting, threshold chosen with the retention team
  - Scheduled weekly scoring, drift monitor, handover document

Each iteration ships something usable and is reviewed by stakeholders.
```

###### Project Management Methodologies: Agile, Scrum and Kanban {p3}
> CRISP-DM says what work a data project contains; a project management methodology says how the team organizes and delivers it. Waterfall plans every phase up front and suits fixed, well-understood scope, which data science rarely has. Agile approaches deliver in short iterations and adapt to what the data reveals. Scrum uses fixed-length sprints (usually two weeks) with planning, daily stand-ups, a review demo and a retrospective, and roles of product owner, scrum master and team. Kanban visualizes work on a board (to do, in progress, review, done) and limits work in progress, which suits research-heavy or support-style work. Data teams often combine CRISP-DM phases with Scrum or Kanban, or use frameworks such as Microsoft's TDSP. The common mistake is committing to exact model accuracy in a sprint; commit to experiments and learning instead.
- Waterfall: sequential, fixed scope; risky when the data may not support the goal.
- Agile: short iterations, working increments, frequent stakeholder feedback.
- Scrum: sprints, backlog, sprint planning, daily stand-up, review, retrospective.
- Kanban: continuous flow, a visual board and work-in-progress limits.
- Write backlog items as questions or experiments with a time box ("Test whether payment history improves recall, 3 days").
- Hybrid: CRISP-DM defines the phases, Scrum or Kanban schedules the work inside them.
| Method | Rhythm | Fits |
| --- | --- | --- |
| Waterfall | Phase by phase | Fixed, well-known requirements |
| Scrum | Time-boxed sprints | Product teams with regular deliveries |
| Kanban | Continuous flow | Research spikes, ad-hoc analysis requests |
| CRISP-DM + Agile | Iterative phases in sprints | Most data science projects |
? Why is a time-boxed experiment a better sprint commitment than "reach 0.85 AUC"?
= Model performance is uncertain, so a metric target may be impossible to hit within a sprint no matter how hard the team works. A time-boxed experiment commits to work you control and a learning outcome (we tried X and measured Y), which keeps sprints predictable and lets the team decide what to try next.
```yaml
sprint: 3
goal: Decide whether behavioural features improve churn recall
backlog:
  - id: DS-21
    item: Build 90-day usage trend features
    type: feature work
    estimate_days: 2
  - id: DS-22
    item: "Experiment: payment-failure features, time box 3 days"
    type: experiment
    done_when: Recall at 10% budget compared with baseline and logged in MLflow
  - id: DS-23
    item: Review results with retention team
    type: stakeholder review
board_columns: [To do, In progress, Review, Done]
wip_limit_in_progress: 3
```

###### Estimating Resources: People, Time, Data and Compute {p3}
> Before committing to a data science project you need a realistic estimate of what it will take. Resources fall into four groups: people (data scientist, data engineer, analyst, domain expert, ML engineer), time (per CRISP-DM phase, with preparation usually the largest), data (access, labeling, purchase and privacy reviews) and infrastructure (storage, compute, GPUs, licences, cloud spend). Estimates are uncertain, so give ranges, add contingency for data problems and re-estimate after the first iteration. The common mistake is estimating only modeling time and forgetting data access, deployment and maintenance.
- Roles: who owns data pipelines, modeling, deployment and the business decision.
- Time: break work into phases and give optimistic, likely and pessimistic estimates.
- Data: check availability, quality, labeling cost and legal approval before planning modeling work.
- Compute: estimate storage size, training runs and serving traffic; GPUs only when deep learning needs them.
- Cost: cloud usage, tools and licences, plus ongoing monitoring and retraining.
- Add contingency (often 20 to 30 percent) and revisit the plan after the first iteration.
| Phase | Share of effort (typical) | Main resources |
| --- | --- | --- |
| Business and data understanding | 10 to 20% | Analyst, domain expert |
| Data preparation | 40 to 60% | Data engineer, data scientist |
| Modeling and evaluation | 15 to 25% | Data scientist, compute |
| Deployment and monitoring | 10 to 20% | ML engineer, cloud services |
? Why should the plan include time and budget for after the model is deployed?
= Deployed models need ongoing work: monitoring, retraining when data drifts, fixing pipelines, infrastructure costs and support. Without budget for this the model degrades silently or gets switched off, so operating it is part of the project cost.
```python
phases = {                        # (optimistic, likely, pessimistic) person-days
    "understanding": (3, 5, 8),
    "preparation": (10, 15, 25),
    "modeling": (5, 8, 12),
    "deployment": (4, 6, 10),
}
pert = {p: (o + 4 * m + w) / 6 for p, (o, m, w) in phases.items()}   # PERT weighted estimate
total = sum(pert.values())
print({p: round(v, 1) for p, v in pert.items()})
print("total person-days with 25% contingency:", round(total * 1.25, 1))

gpu_hours, gpu_rate = 40, 2.5            # rough cloud compute budget
print("compute budget:", gpu_hours * gpu_rate)
```

###### Experiment Tracking, Reproducibility and Collaboration {p3}
> A result that cannot be reproduced cannot be trusted or deployed. Reproducibility means fixing random seeds, pinning library versions, versioning the data and code used for each run and recording parameters and metrics. Tools such as MLflow log runs so you can compare experiments and recover the best one. Collaboration also means regular stakeholder reviews, written decisions and a handover document, because a model usually outlives the person who built it.
- Fix seeds (`random_state=0`, `np.random.default_rng(0)`) and record them.
- Pin dependencies in `requirements.txt` or a lock file; record the Python version.
- Version data snapshots or hashes alongside code commits.
- Log parameters, metrics, artifacts and the Git commit for every run (for example MLflow).
- Hold short, regular reviews with stakeholders and record decisions and assumptions.
- Write a model card: purpose, data, metrics, limits, owner, retraining plan.
? Why is logging the Git commit and data version with each experiment important?
= A metric is only reproducible if you know exactly which code and which data produced it. Logging the commit hash and data version lets you rerun an experiment, compare runs fairly, debug regressions and let colleagues trust and build on the result.
```python
import mlflow
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.metrics import roc_auc_score

mlflow.set_experiment("churn")

with mlflow.start_run(run_name="gbm-baseline"):
    params = {"n_estimators": 200, "learning_rate": 0.05, "random_state": 0}
    model = GradientBoostingClassifier(**params).fit(X_train, y_train)
    auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])

    mlflow.log_params(params)
    mlflow.log_metric("auc", auc)
    mlflow.set_tag("data_version", "2025-06-01")
    mlflow.sklearn.log_model(model, "model")
```

##### Technical Skills for Data Scientists {p3}
> Beyond algorithms, a data scientist needs engineering habits that make work reliable, shareable and deployable: clean modular code, Git, isolated environments and leak-free pipelines. This module turns notebooks into projects: structure and testing, version control with Git, reproducible environments and scikit-learn pipelines that bundle preprocessing with the model.
- Structure code into functions and modules instead of one giant notebook.
- Use Git branches and meaningful commits; keep data and secrets out of the repo.
- scikit-learn `Pipeline` bundles preprocessing and model to prevent data leakage.
- Write tests for data transformations and fix random seeds.
- Use virtual environments and pinned dependencies for reproducibility.
- Notebooks are for exploration; production logic lives in tested modules.
- The skill set of a reliable data scientist: SQL, Python for data processing, statistics, machine learning and deep learning basics, data storytelling, and software engineering habits.
```python
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import RandomForestClassifier

pre = ColumnTransformer([
    ("num", StandardScaler(), ["age", "income"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = Pipeline([("pre", pre), ("clf", RandomForestClassifier(random_state=0))])
# model.fit(X_train, y_train) fits the scaler only on training data
```

###### SQL for Data Scientists {p3}
> Most company data lives in relational databases and warehouses, so SQL is usually the first tool a data scientist uses on a project. Beyond simple SELECT queries, applied work relies on joins to combine tables, common table expressions (CTEs) to break a query into readable steps, conditional aggregation to build features, and window functions to compute running totals, ranks and previous values without collapsing rows. Doing heavy filtering and aggregation in the database is faster than pulling raw tables into pandas. The common mistake is a join that silently duplicates rows, inflating totals.
- Joins: `INNER` keeps matches, `LEFT` keeps all rows of the left table; check row counts after every join.
- CTEs (`WITH name AS (...)`) make multi-step queries readable and testable.
- Conditional aggregation: `SUM(CASE WHEN status = 'paid' THEN amount END)` builds features per entity.
- Window functions: `ROW_NUMBER()`, `RANK()`, `LAG()`, `SUM() OVER (PARTITION BY ... ORDER BY ...)`.
- Date functions and `GROUP BY` build time-based features such as orders in the last 90 days.
- Load query results into pandas with `pd.read_sql` and keep the SQL in version control.
| Need | SQL feature |
| --- | --- |
| Combine customers with orders | `LEFT JOIN` |
| Multi-step logic | CTE with `WITH` |
| Last order per customer | `ROW_NUMBER() OVER (PARTITION BY ...)` |
| Change from previous month | `LAG()` |
? Why can a `JOIN` between orders and payments make total revenue look larger than it is?
= If an order has several payment rows (split or retried payments), the join repeats the order row for each match, so summing the order amount counts it multiple times. Aggregate payments per order first, or check join cardinality before summing.
```sql
WITH paid AS (
  SELECT customer_id, order_id, order_date, amount
  FROM orders
  WHERE status = 'paid'
),
ranked AS (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY order_date DESC) AS rn,
         SUM(amount)  OVER (PARTITION BY customer_id)                          AS lifetime_value
  FROM paid
)
SELECT c.customer_id, c.city, r.order_date AS last_order, r.lifetime_value
FROM customers AS c
LEFT JOIN ranked AS r
  ON r.customer_id = c.customer_id AND r.rn = 1;     -- one row per customer
```

###### Clean Code, Project Structure and Testing {p3}
> Notebooks are excellent for exploration and terrible for production: hidden state, out-of-order cells and copy-pasted logic make results unreproducible. Move stable logic into functions in a package, keep notebooks thin and call the package from them. A conventional project layout separates raw data, source code, notebooks, tests and configuration. Tests for data transformations catch silent bugs such as a join that duplicates rows, which no error message will ever flag.
- Layout: `data/` (git-ignored), `src/` (package), `notebooks/`, `tests/`, `pyproject.toml`.
- Small pure functions with type hints and docstrings are easy to test and reuse.
- Put parameters (paths, thresholds, dates) in config, not scattered in code.
- Test with `pytest`: check shapes, no nulls in keys, value ranges and idempotence.
- Format and lint automatically (`ruff`, `black`) and run checks in CI.
- Restart and run all cells before sharing a notebook.
```python
# src/features.py
import pandas as pd

def add_recency(orders: pd.DataFrame, snapshot: pd.Timestamp) -> pd.DataFrame:
    """Return one row per customer with days since the last order."""
    out = orders.groupby("customer_id", as_index=False)["order_date"].max()
    out["recency_days"] = (snapshot - out["order_date"]).dt.days
    return out[["customer_id", "recency_days"]]

# tests/test_features.py
def test_add_recency_one_row_per_customer():
    orders = pd.DataFrame({
        "customer_id": [1, 1, 2],
        "order_date": pd.to_datetime(["2025-01-01", "2025-01-10", "2025-01-05"]),
    })
    res = add_recency(orders, pd.Timestamp("2025-01-11"))
    assert res["customer_id"].is_unique
    assert res.set_index("customer_id").loc[1, "recency_days"] == 1
```

###### Python for Data Processing {p3}
> pandas is the workhorse for preparing data in Python. A typical processing script loads data with explicit types, cleans it (missing values, duplicates, wrong types), transforms it (new columns, joins, reshaping) and aggregates it into a modeling table. Writing these steps as a method chain or small functions keeps them readable and testable, and vectorized operations are orders of magnitude faster than loops over rows. For data that is too large for memory, read in chunks, use efficient dtypes (category, smaller ints) and Parquet, or move to Polars or Spark. The common mistake is using `apply` with a Python function where a vectorized method exists.
- Load with explicit `dtype` and `parse_dates`; prefer Parquet over CSV for speed and types.
- Clean: `drop_duplicates`, `fillna` or flag missing values, `pd.to_numeric(errors="coerce")`.
- Transform: `assign`, `np.where`, `merge` with `validate="many_to_one"`, `pivot_table`, `melt`.
- Aggregate: `groupby().agg()` with named aggregations to build one row per entity.
- Performance: vectorize, use `category` dtype for repeated strings, process in chunks when needed.
- Method chaining with `.pipe(func)` keeps each step a testable function.
| Step | pandas tools |
| --- | --- |
| Load | `read_csv`, `read_parquet`, `read_sql` |
| Clean | `drop_duplicates`, `fillna`, `to_numeric`, `to_datetime` |
| Transform | `assign`, `merge`, `pivot_table`, `melt` |
| Aggregate | `groupby().agg()`, `resample` |
? Why pass `validate="many_to_one"` to `merge` when joining orders to customers?
= It makes pandas raise an error if a customer key appears more than once in the right table. Without it, duplicate customers would silently multiply order rows and inflate counts and totals.
```python
import numpy as np
import pandas as pd

def clean(df: pd.DataFrame) -> pd.DataFrame:
    return (df.drop_duplicates("order_id")
              .assign(amount=lambda d: pd.to_numeric(d["amount"], errors="coerce"))
              .dropna(subset=["customer_id", "amount"]))

def add_features(df: pd.DataFrame) -> pd.DataFrame:
    return df.assign(is_large=lambda d: np.where(d["amount"] >= 100, 1, 0),
                     month=lambda d: d["order_date"].dt.to_period("M"))

orders = pd.read_csv("orders.csv", parse_dates=["order_date"], dtype={"city": "category"})
customers = pd.read_csv("customers.csv")

table = (orders.pipe(clean).pipe(add_features)
               .merge(customers, on="customer_id", how="left", validate="many_to_one")
               .groupby("customer_id")
               .agg(orders=("order_id", "nunique"), revenue=("amount", "sum"),
                    large_share=("is_large", "mean")))
print(table.head())
```

###### Git for Data Science Work {p3}
> Git records the history of your code so you can collaborate, review and roll back. The core workflow is to make a branch for each change, commit small logical steps with clear messages, push and open a pull request for review. Data science adds special rules: never commit large data files, credentials or notebook outputs containing personal data; keep them out with `.gitignore`, and version data with a tool such as DVC or by storing dated snapshots in object storage.
- Branch per task: `git switch -c feature/rfm-features`; merge through a reviewed pull request.
- Commit small units with imperative messages ("Add recency feature").
- `.gitignore` data folders, `.env` files, model binaries and notebook checkpoints.
- Secrets in the history stay there; rotate any key that was ever committed.
- Strip notebook outputs before committing (`nbstripout`) to avoid leaks and noisy diffs.
- Tag releases of models and the data version they used.
? You committed an API key then deleted it in the next commit. Is it safe?
= No. The key is still in the Git history and in every clone or fork, so anyone can check out the earlier commit. Revoke and rotate the key immediately, then rewrite history if needed, and use environment variables or a secret manager going forward.
```bash
git switch -c feature/churn-features
printf "data/\n.env\n*.pkl\n.ipynb_checkpoints/\n" >> .gitignore

git add src/features.py tests/test_features.py .gitignore
git commit -m "Add recency feature with tests"
git push -u origin feature/churn-features

pip install nbstripout && nbstripout --install     # clean notebook outputs on commit
pip install dvc                                     # optional: version large data
dvc add data/raw/orders.parquet
git add data/raw/orders.parquet.dvc
git commit -m "Track raw orders snapshot with DVC"
```

###### Data Storytelling {p3}
> Data storytelling is the skill of turning an analysis into a message that makes an audience understand and act. It combines three parts: data (accurate, relevant evidence), visuals (charts that make the pattern obvious) and narrative (context, conflict and resolution). A good story starts from the audience and the decision they face, leads with the key insight, shows only the evidence that supports it, and ends with a clear recommendation and its expected impact. The common mistake is presenting the analysis in the order you did it, with every chart you made, instead of the order the audience needs.
- Know the audience: what they already know, what they care about, what decision they own.
- Structure: context (where we are), problem or insight (what changed), resolution (what to do).
- Lead with the "so what": one sentence a stakeholder could repeat.
- One chart, one message; use action titles that state the finding.
- Remove clutter and highlight the key data point with colour or annotation.
- Quantify the recommendation (expected impact, cost, risk) and state limitations honestly.
| Part | Purpose | Example |
| --- | --- | --- |
| Context | Shared starting point | "Churn has been stable at 8% for a year" |
| Insight | What changed and why it matters | "Since May, churn among new users doubled" |
| Evidence | Proof | Cohort chart highlighting May sign-ups |
| Recommendation | Action and impact | "Fix onboarding step 3; recovers about 40k per month" |
? Why should the recommendation, not the method, come first in a presentation to executives?
= Executives want to know what to decide and why, not how the analysis was done; leading with the recommendation and its business impact gets the message across even if attention or time runs out. Methods belong in the backup or appendix for those who ask.
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
new_user_churn = [8, 8, 9, 8, 15, 16]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.plot(months, new_user_churn, color="#bbbbbb", linewidth=2)
ax.plot(months[3:], new_user_churn[3:], color="#d62728", linewidth=3)     # highlight the change
ax.annotate("Onboarding redesign", xy=(4, 15), xytext=(1.5, 14), arrowprops={"arrowstyle": "->"})
ax.set_title("New-user churn doubled after the May onboarding redesign")  # action title
ax.set_ylabel("Churn within 30 days (%)")
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

###### Pipelines and Preventing Data Leakage {p3}
> Data leakage means information from outside the training set, usually from the test set or the future, influences the model, giving optimistic scores that vanish in production. The classic mistake is fitting a scaler or imputer on the whole dataset before splitting, so test statistics leak into training. A scikit-learn `Pipeline` fixes this by fitting every step on the training fold only, including inside cross-validation, and it also ensures that exactly the same transformations are applied at prediction time.
- Split first, then fit preprocessing on the training data only.
- `Pipeline` chains transformers and an estimator; `fit` fits each step in order.
- `ColumnTransformer` applies different preprocessing to numeric and categorical columns.
- `cross_val_score(pipeline, X, y)` refits the whole pipeline per fold, so there is no leakage.
- Target leakage: features that are only known after the outcome, such as "account closed date" in a churn model.
- Time-dependent data needs time-based splits (`TimeSeriesSplit`), never random ones.
- Save the whole fitted pipeline with `joblib` so serving uses identical preprocessing.
| Leak | Example | Fix |
| --- | --- | --- |
| Preprocessing leak | Scaling before the split | Put the scaler in the pipeline |
| Target leak | Feature derived from the outcome | Remove, audit feature timing |
| Temporal leak | Random split of time series | Split by time |
| Duplicate leak | Same customer in train and test | Group split |
? Why is scaling the full dataset before splitting a leak?
= The scaler computes the mean and standard deviation from all rows, including the test rows, so information about the test set leaks into training and the evaluation looks better than it will on truly new data. Split first, fit the scaler on train only (ideally inside a pipeline) and only transform test.
```python
import joblib
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.ensemble import RandomForestClassifier

num = Pipeline([("imp", SimpleImputer(strategy="median")), ("sc", StandardScaler())])
pre = ColumnTransformer([
    ("num", num, ["age", "income"]),
    ("cat", OneHotEncoder(handle_unknown="ignore"), ["city"]),
])
model = Pipeline([("pre", pre), ("clf", RandomForestClassifier(random_state=0))])

X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, stratify=y, random_state=0)
print(cross_val_score(model, X_tr, y_tr, cv=5, scoring="roc_auc").mean())  # leak-free CV
model.fit(X_tr, y_tr)
joblib.dump(model, "model.joblib")        # preprocessing + model saved together
```

###### Deep Learning Essentials for Data Scientists {p3}
> Deep learning trains neural networks with many layers and is the method of choice for unstructured data: images, audio and text. A network is a stack of layers, each computing weighted sums followed by a non-linear activation; training adjusts the weights with backpropagation and an optimizer such as Adam to minimize a loss. For tabular business data, gradient boosting usually matches or beats deep learning with far less effort, so reach for neural networks when the data is unstructured, very large, or when pretrained models can be fine-tuned (transfer learning). The common mistake is training a large network on a small tabular dataset and overfitting.
- Layers: dense for tabular inputs, convolutional for images, recurrent or transformer for sequences and text.
- Activations: ReLU in hidden layers; sigmoid for binary output, softmax for multi-class.
- Loss and optimizer: binary cross-entropy or categorical cross-entropy with Adam.
- Regularize with dropout, early stopping and a validation split.
- Transfer learning: reuse a pretrained network and fine-tune it on your data.
- Frameworks: TensorFlow with Keras, PyTorch; GPUs speed up training.
| Data | Typical choice |
| --- | --- |
| Tabular, small or medium | Gradient boosting, logistic regression |
| Images | CNN or pretrained vision model |
| Text | Pretrained transformer, fine-tuned |
| Sequences, sensors | RNN, 1D CNN or transformer |
? When would you choose gradient boosting over a neural network for a business problem?
= For tabular, structured data such as customer or transaction tables, especially with modest data size, a need for explainability and limited compute, because gradient boosting usually matches or beats neural networks there with less tuning. Neural networks shine on images, text and audio or very large datasets.
```python
import numpy as np
import tensorflow as tf

rng = np.random.default_rng(0)
X = rng.normal(size=(1000, 8)).astype("float32")
y = (X[:, 0] + X[:, 1] * X[:, 2] > 0).astype("float32")

model = tf.keras.Sequential([
    tf.keras.Input(shape=(8,)),
    tf.keras.layers.Dense(32, activation="relu"),
    tf.keras.layers.Dropout(0.2),
    tf.keras.layers.Dense(1, activation="sigmoid"),
])
model.compile(optimizer="adam", loss="binary_crossentropy", metrics=["accuracy"])
stop = tf.keras.callbacks.EarlyStopping(patience=5, restore_best_weights=True)
model.fit(X, y, validation_split=0.2, epochs=100, callbacks=[stop], verbose=0)
print(model.evaluate(X, y, verbose=0))
```

##### Business Dashboard {p3}
> A business dashboard tracks KPIs for decision makers. This case study designs and builds one from raw data: choose the decisions and KPIs first, prepare the data with aggregation in SQL or pandas, then build clear visuals with filters and comparison to targets. The dashboard layer should stay thin, with definitions and refresh schedules documented so numbers can be trusted.
- Start from decisions and KPIs (revenue, conversion, retention), then choose visuals.
- Aggregate in SQL or pandas first; keep the dashboard layer thin.
- Show trend, comparison to target and drill-down filters.
- Refresh schedule and data definitions must be documented.
- One page, one audience: avoid crowding every chart into a single view.
- Check totals against a trusted source before release.
```python
import pandas as pd
import plotly.express as px

df = pd.read_csv("orders.csv", parse_dates=["order_date"])
monthly = (df.set_index("order_date")
             .resample("MS")["amount"].sum()
             .reset_index())

fig = px.line(monthly, x="order_date", y="amount", title="Monthly revenue")
fig.show()
```

###### Building Dashboards with Metabase {p3}
> Metabase is an open-source business intelligence tool that lets teams build dashboards on top of a database without writing application code. You connect it to a data source (PostgreSQL, MySQL, BigQuery and others), then create questions: either with the visual query builder (pick a table, filter, summarize, group) or with native SQL. Each question is saved with a visualization (line, bar, number, table, map) and added to a dashboard, where filters can be wired to several cards at once. It is quick to self-host with Docker and suits teams that want shareable, self-service dashboards. The common mistake is writing complex business logic inside many separate questions instead of in one prepared table or saved model.
- Run locally with Docker; the first login creates an admin and connects a database.
- Question = a saved query plus a visualization; built with the query builder or SQL editor.
- Dashboard = a grid of question cards with shared filters (date range, region).
- Use SQL variables (`{{start_date}}`) so dashboard filters reach native SQL questions.
- Models and saved questions centralize metric logic so every card uses the same definition.
- Share via links, embedding, scheduled email or Slack subscriptions; manage access with groups and permissions.
| Concept | What it is |
| --- | --- |
| Data source | The connected database or warehouse |
| Question | Saved query with a chart |
| Model | Curated, reusable table definition |
| Dashboard | Cards plus filters, shared with users |
| Subscription | Scheduled delivery by email or chat |
? Why connect dashboard cards to a single prepared KPI table instead of raw transaction tables?
= A prepared KPI table holds metrics already computed with one agreed definition, so every card shows consistent numbers and queries are fast. Pointing cards at raw transaction tables repeats complex logic in each question, risks different definitions and makes the dashboard slow.
```bash
# Run Metabase locally, then open http://localhost:3000 and connect a database
docker run -d -p 3000:3000 --name metabase metabase/metabase

# A native SQL question with a dashboard filter variable:
#   SELECT day, region, revenue
#   FROM daily_kpis
#   WHERE day >= {{start_date}}
#   ORDER BY day
docker logs -f metabase     # wait for "Metabase Initialization COMPLETE"
```

###### Defining KPIs and the Data Model {p3}
> A KPI is a metric tied to a goal with a clear definition, owner and target. Define each one precisely: "monthly active users" must say what counts as active, which time zone and which accounts are excluded, or two teams will report different numbers. Build a small, stable modelling table (often one row per day and dimension) with a SQL query or pandas so the dashboard only displays it. Separating computation from display makes numbers testable and the dashboard fast.
- A KPI definition includes formula, filters, grain, time zone, owner and target.
- Leading indicators (sign-ups) predict outcomes; lagging indicators (revenue) report them.
- Pre-aggregate to the grain the dashboard needs (day by region by product).
- Keep definitions in one place (a semantic layer or a documented view), not in each chart.
- Validate against a source of truth and test for duplicates and missing days.
- Prefer ratios with a clear numerator and denominator (conversion = orders / sessions).
| KPI | Formula | Grain |
| --- | --- | --- |
| Revenue | Sum of paid order amounts excluding refunds | Day, region |
| Conversion rate | Orders / sessions | Day, channel |
| Retention (30 day) | Customers active in days 30-37 / cohort size | Signup week |
| Average order value | Revenue / orders | Day |
? Why can two teams report different "active users" from the same data?
= They define it differently, for example logged in versus performed a purchase, a 7-day versus 30-day window, or including test and internal accounts. Without one documented definition in a shared data model, both numbers are "correct" but not comparable.
```sql
-- Daily KPI table: one row per day and region
SELECT
  DATE(o.order_ts)                              AS day,
  o.region,
  COUNT(DISTINCT o.order_id)                    AS orders,
  SUM(o.amount) FILTER (WHERE o.status = 'paid') AS revenue,
  SUM(o.amount) FILTER (WHERE o.status = 'paid')
    / NULLIF(COUNT(DISTINCT o.order_id), 0)     AS avg_order_value
FROM orders AS o
WHERE o.order_ts >= DATE '2025-01-01'
GROUP BY 1, 2
ORDER BY 1, 2;
```

###### Designing Dashboard Visuals and Interactivity {p3}
> Dashboard design is about answering the stakeholder's questions in seconds. Put the headline KPIs at the top with change versus the previous period or target, then the trend, then breakdowns, then detail. Use interactive charts (Plotly) with filters for date range and segment, consistent colours and formats, and clear titles. Avoid decoration, dual axes and pie charts with many slices; every chart should answer one question.
- Top row: KPI cards with delta versus previous period and target.
- Trends as line charts with a target line; comparisons as horizontal bars sorted by value.
- Filters (date, region, product) should change every relevant chart consistently.
- Plotly Express gives hover, zoom and export with a few lines.
- Use colour to encode meaning (good, bad, one highlight) and keep palettes consistent.
- Test with the real stakeholder: can they find the answer in under 30 seconds?
? Why show a target line next to a trend instead of the trend alone?
= A trend alone shows direction but not whether it is good or bad; a target line gives the context, so viewers instantly see whether performance is ahead of or behind plan and by how much.
```python
import pandas as pd
import plotly.express as px
from plotly.subplots import make_subplots

df = pd.read_csv("daily_kpis.csv", parse_dates=["day"])
monthly = df.resample("MS", on="day")["revenue"].sum().reset_index()

fig = px.line(monthly, x="day", y="revenue", markers=True,
              title="Monthly revenue vs target")
fig.add_hline(y=500_000, line_dash="dash", annotation_text="Target")
fig.update_layout(yaxis_title="Revenue (USD)", xaxis_title=None)

by_region = (df.groupby("region")["revenue"].sum()
               .sort_values().reset_index())
bar = px.bar(by_region, x="revenue", y="region", orientation="h",
             title="Revenue by region")
fig.show()
bar.show()
```

###### Refresh, Definitions and Delivery {p3}
> A dashboard is a product, and trust is its main feature. Numbers must refresh on a schedule, show when they were last updated and be defined in documentation that stakeholders can read. Decide the delivery: a Streamlit or BI-tool app, a scheduled email or a shared report. Assign an owner, monitor the data pipeline for failures and stale data, and keep a changelog, because a silent change in a definition destroys credibility faster than any bug.
- Refresh through a scheduler (cron, Airflow) with failure alerts; show "last updated" on the page.
- Document each metric and filter in a data dictionary linked from the dashboard.
- Check data freshness and row counts automatically before publishing.
- Use role-based access; restrict sensitive columns and row-level data.
- Version the dashboard code and keep a changelog of metric changes.
- Collect feedback and retire charts that nobody uses.
? What should the dashboard show if the nightly refresh failed?
= It should clearly show that data is stale, for example a visible last-refreshed timestamp or a warning banner, rather than silently presenting old numbers as current. The team should also be alerted so the refresh is fixed.
```python
import pandas as pd
import streamlit as st

@st.cache_data(ttl="30m")
def load() -> pd.DataFrame:
    return pd.read_parquet("daily_kpis.parquet")

df = load()
last = df["day"].max()
age_days = (pd.Timestamp.today().normalize() - pd.Timestamp(last)).days

st.caption(f"Data through {last:%Y-%m-%d}")
if age_days > 1:
    st.warning(f"Data is {age_days} days old; the refresh job may have failed.")

with st.expander("Metric definitions"):
    st.markdown("**Revenue**: paid orders only, refunds excluded, UTC days.")
```

##### Customer Segmentation {p3}
> Segmentation groups customers by behaviour so each group can be treated differently. This case study builds behavioural features with RFM, uses K-Means clustering to find groups, chooses the number of clusters and then turns clusters into named, actionable segments. It is unsupervised learning, so there is no single correct answer: the test of a segmentation is whether it is stable, interpretable and useful to the business.
- RFM features: recency, frequency, monetary value per customer.
- Scale features before K-Means because it uses Euclidean distance.
- Choose k with the elbow method or silhouette score, then label clusters with business meaning.
- Validate segments for stability and actionability.
- Skewed features (monetary) benefit from a log transform before scaling.
- Profile each cluster with the original, unscaled values to explain it.
- Business understanding and scope first: which decision the segments drive (targeted campaigns, retention offers), which customers and period are in scope, and how success will be measured.
? Why must features be scaled before K-Means?
= K-Means assigns points by Euclidean distance, so a feature with a large numeric range dominates the distance and the clusters end up driven almost entirely by it. Scaling puts features on comparable ranges so each contributes fairly.
```python
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

X = StandardScaler().fit_transform(rfm[["recency", "frequency", "monetary"]])
for k in range(2, 7):
    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)
    print(k, round(silhouette_score(X, labels), 3))   # pick the best k
```

###### Building RFM Features {p3}
> The raw input is a transaction log; the model needs one row per customer. RFM aggregates each customer to recency (days since last purchase), frequency (number of purchases) and monetary value (total or average spend), measured at a fixed snapshot date so the numbers are reproducible. These three features capture engagement, loyalty and value. Money and counts are usually right-skewed, so a log transform stops a few huge customers from dominating the clustering.
- Snapshot date = day after the last transaction in the period.
- Recency: days since last purchase; low values are good.
- Frequency: count of distinct orders; Monetary: sum of spend.
- Exclude cancelled orders and test accounts before aggregating.
- Apply `np.log1p` to frequency and monetary when they are skewed.
- One row per customer; verify with `rfm.index.is_unique`.
- Data preparation: drop rows without a customer ID, remove returns or negative quantities and duplicates, and compute line revenue as quantity x unit price.
- Explore before modeling: orders over time, revenue by country, the distribution of orders per customer and the top products show what the segments should capture.
- Rule-based RFM analysis: score R, F and M into quintiles (1 to 5, recency reversed), concatenate them ("555" = Champions) and map score patterns to named segments; clustering is the machine learning alternative.
? Why compute recency from a fixed snapshot date instead of today's date?
= A fixed snapshot date, typically the day after the last transaction in the data, makes recency reproducible and consistent with the data's time window. Using today's date makes every value drift as time passes and adds a large gap if the data extract is old.
```python
import numpy as np
import pandas as pd

tx = pd.read_csv("transactions.csv", parse_dates=["order_date"])
tx = tx[tx["status"] == "completed"]
snapshot = tx["order_date"].max() + pd.Timedelta(days=1)

rfm = tx.groupby("customer_id").agg(
    recency=("order_date", lambda d: (snapshot - d.max()).days),
    frequency=("order_id", "nunique"),
    monetary=("amount", "sum"),
)
assert rfm.index.is_unique
print(rfm.describe().round(1))               # note the long right tails

rfm_log = rfm.assign(
    frequency=np.log1p(rfm["frequency"]),
    monetary=np.log1p(rfm["monetary"]),
)
```

###### K-Means Clustering and Feature Scaling {p3}
> K-Means partitions data into k clusters by repeating two steps: assign each point to its nearest centroid, then move each centroid to the mean of its points, until assignments stop changing. It minimizes the within-cluster sum of squared distances (inertia). Because it relies on Euclidean distance, a feature measured in thousands (monetary) will dominate one measured in single digits (frequency) unless every feature is standardized. It assumes roughly spherical clusters of similar size and depends on the random initialization.
- Standardize features first with `StandardScaler`; distance-based methods are scale sensitive.
- Use `n_init=10` or more and a fixed `random_state` to avoid poor local optima.
- K-Means++ initialization (the default) spreads the initial centroids.
- Inertia always falls as k increases, so it cannot choose k on its own.
- Sensitive to outliers; consider log transforms or removing extreme points.
- Alternatives: Gaussian mixtures (soft, elliptical), DBSCAN (arbitrary shapes, outliers), hierarchical clustering.
| Algorithm | Cluster shape | Needs k? | Handles outliers |
| --- | --- | --- | --- |
| K-Means | Spherical | Yes | Poorly |
| Gaussian mixture | Elliptical | Yes | Moderate |
| DBSCAN | Arbitrary | No | Marks noise |
| Hierarchical | Flexible | Cut a tree | Moderate |
? What changes if you run K-Means on unscaled income in dollars and frequency in counts?
= Income in dollars has values in the thousands while frequency is in small counts, so distances are almost entirely about income and the segments simply slice customers by income, ignoring purchase frequency.
```python
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

scaler = StandardScaler()
X = scaler.fit_transform(rfm_log[["recency", "frequency", "monetary"]])

km = KMeans(n_clusters=4, n_init=10, random_state=0).fit(X)
rfm["cluster"] = km.labels_

print(km.inertia_)                       # within-cluster sum of squares
print(rfm["cluster"].value_counts())     # check for tiny or dominant clusters
centers = scaler.inverse_transform(km.cluster_centers_)   # back to log units
print(centers.round(2))
```

###### Choosing k and Validating Segments {p3}
> There is no single right k, so use evidence and judgement together. The elbow method plots inertia against k and looks for the bend where extra clusters stop helping much. The silhouette score measures how close each point is to its own cluster compared with the nearest other cluster, from -1 to 1, so higher is better. Then test the result: rerun with different seeds or subsamples to check stability, profile each cluster to see if it has a distinct, explainable behaviour and ask whether marketing could treat the groups differently.
- Elbow: inertia versus k; choose where the curve flattens.
- Silhouette: average over points; above 0.5 is strong, below 0.25 weak.
- Stability: segments should reappear on resampled data (compare with adjusted Rand index).
- Interpretability: name each cluster from its mean RFM values (Champions, At risk, Lost, New).
- Actionability: each segment needs a different action; otherwise merge them.
- Segments drift over time, so re-run on a schedule and track migration between segments.
| Cluster profile | Recency | Frequency | Monetary | Action |
| --- | --- | --- | --- | --- |
| Champions | Low | High | High | Reward, early access |
| At risk | High | Medium | Medium | Win-back offer |
| New | Low | Low | Low | Onboarding sequence |
| Lost | Very high | Low | Low | Low-cost reactivation or stop |
? A silhouette of 0.15 at k = 4 but 0.40 at k = 2. How do you decide?
= Silhouette favors k = 2 as better separated, but the choice also depends on usefulness: check whether four segments are distinct, stable and actionable for the business. If two groups are too coarse for marketing, k = 4 may still be worth it, but the low silhouette means those segments overlap and need careful profiling.
```python
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score, adjusted_rand_score

rows = []
for k in range(2, 8):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X)
    rows.append({"k": k, "inertia": km.inertia_,
                 "silhouette": silhouette_score(X, km.labels_)})
print(pd.DataFrame(rows).round(3))

# Stability: two different seeds should find similar groups
a = KMeans(4, n_init=10, random_state=1).fit_predict(X)
b = KMeans(4, n_init=10, random_state=2).fit_predict(X)
print("ARI:", round(adjusted_rand_score(a, b), 3))      # near 1 means stable

profile = rfm.groupby("cluster")[["recency", "frequency", "monetary"]].mean().round(1)
print(profile)                                           # name clusters from this table
```

##### Credit Scoring Analytics {p3}
> Credit scoring estimates the probability that a borrower defaults, and it is the standard example of a high-stakes, imbalanced classification problem. This case study covers the problem setup and leakage rules, handling rare defaults, evaluating with the right metrics and choosing a decision threshold from costs, and the explainability and fairness requirements that regulated lending adds. The model is only useful if its probabilities are well ranked and the threshold matches business economics.
- Defaults are rare, so accuracy is misleading; use ROC-AUC, precision-recall and recall at a threshold.
- Handle imbalance with class weights, resampling or threshold tuning.
- Avoid leakage: no features that are only known after the loan outcome.
- Models used in lending must be explainable and checked for bias.
- Use stratified splits so train and test keep the same default rate.
- Calibrated probabilities matter because the score drives pricing and limits.
```python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, classification_report

clf = LogisticRegression(class_weight="balanced", max_iter=1000)
clf.fit(X_train, y_train)

proba = clf.predict_proba(X_test)[:, 1]
print("AUC:", roc_auc_score(y_test, proba))
print(classification_report(y_test, proba > 0.4))   # tune the threshold
```

###### Problem Setup, Features and Leakage {p3}
> The target is whether the borrower defaults within a defined window (for example 90 days past due within 12 months of the loan), and that definition must be fixed before modelling. Features must be available at application time: income, existing debt, employment length, payment history. The most dangerous bug is target leakage, a feature that encodes the outcome, such as "collections status" or "days overdue" recorded after the loan was issued; it produces an excellent score in testing and fails in production. Use a time-based split to mimic deployment.
- Define the target and observation window precisely with the risk team.
- Only use information that exists at the decision time.
- Typical features: debt-to-income, utilization, delinquency counts, age of credit history.
- Time-based split: train on older loans, test on newer ones.
- Missingness can be informative; add indicators before imputing.
- Exclude protected attributes and check proxies (such as postal code) for bias.
- Data understanding: check the default rate overall and by key features, missing values, outliers (income, utilization) and how each feature relates to default before modeling.
- Preprocessing: impute missing values, cap extreme values, encode categories (one-hot or weight of evidence) and scale numeric features inside a pipeline.
| Feature | Known at application? | Verdict |
| --- | --- | --- |
| Income, existing debt | Yes | Use |
| Number of late payments in last 24 months | Yes | Use |
| Days overdue on this loan | No | Leakage, drop |
| Collections status | No | Leakage, drop |
? A feature gives AUC 0.99 on its own. What should you suspect?
= Data leakage: the feature probably contains information only available after the outcome, such as a collections flag or a post-default status, or is a proxy for the target. Check when the feature is recorded relative to the prediction time and drop it if it isn't available at decision time.
```python
import pandas as pd

loans = pd.read_csv("loans.csv", parse_dates=["issue_date"])
loans["debt_to_income"] = loans["monthly_debt"] / loans["monthly_income"]
loans["missing_income"] = loans["monthly_income"].isna()

leaky = ["days_overdue", "collections_status", "recovery_amount"]
features = ["debt_to_income", "utilization", "late_24m", "credit_age_years",
            "missing_income"]

cutoff = pd.Timestamp("2024-01-01")                       # time-based split
train = loans[loans["issue_date"] < cutoff]
test = loans[loans["issue_date"] >= cutoff]
X_train, y_train = train[features], train["default"]
X_test, y_test = test[features], test["default"]
print(y_train.mean(), y_test.mean())                      # check the default rates
```

###### Imbalanced Data: Class Weights, Resampling and Thresholds {p3}
> When 2% of loans default, a model that predicts "no default" for everyone is 98% accurate and useless. There are three levers. Class weights make errors on the rare class cost more during training. Resampling changes the training set: oversample the minority (including synthetic examples with SMOTE) or undersample the majority. Threshold tuning changes the decision rule after training and is often the simplest and most effective. Resample only the training data, never the test set, and do it inside cross-validation to avoid leakage.
- `class_weight="balanced"` reweights classes inversely to their frequency.
- Oversampling duplicates or synthesizes minority rows; undersampling discards majority rows.
- SMOTE (imbalanced-learn) interpolates new minority examples; apply it inside a pipeline.
- Moving the threshold from 0.5 trades precision against recall without retraining.
- Gradient boosting libraries have `scale_pos_weight` or `class_weight` parameters.
- Always evaluate on data with the real class distribution.
| Technique | Changes | Risk |
| --- | --- | --- |
| Class weights | Loss function | May distort probabilities, recalibrate |
| Oversampling or SMOTE | Training set | Overfitting duplicates, leakage if done before the split |
| Undersampling | Training set | Throws away information |
| Threshold tuning | Decision rule | Needs a validation set and a cost model |
? Why must you never resample before splitting into train and test?
= Resampling before splitting puts copies or synthetic versions of the same minority samples in both train and test, so the model is evaluated on near-duplicates of training data and scores look far too good. The test set must also keep the real class balance to reflect production.
```python
from imblearn.pipeline import Pipeline
from imblearn.over_sampling import SMOTE
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score, StratifiedKFold

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=0)

weighted = LogisticRegression(class_weight="balanced", max_iter=1000)
smote = Pipeline([
    ("scale", StandardScaler()),
    ("smote", SMOTE(random_state=0)),         # applied to training folds only
    ("clf", LogisticRegression(max_iter=1000)),
])

for name, est in [("class_weight", weighted), ("smote", smote)]:
    score = cross_val_score(est, X_train, y_train, cv=cv, scoring="average_precision")
    print(name, score.mean().round(3))
```

###### Evaluation: ROC-AUC, Precision-Recall and Cost-Based Thresholds {p3}
> Accuracy hides the failures that matter, so use metrics that respect the imbalance. ROC-AUC measures how well the model ranks defaulters above non-defaulters regardless of threshold. Precision-recall curves and average precision are more informative when positives are rare because they ignore the huge number of true negatives. Finally choose an operating threshold from business costs: approving a borrower who defaults costs far more than rejecting a good one, so the optimal threshold minimizes expected cost, not maximizes accuracy.
- Confusion matrix: true and false positives and negatives at a chosen threshold.
- Precision = TP / (TP + FP); recall = TP / (TP + FN).
- ROC-AUC is threshold independent; PR-AUC is better for rare positives.
- KS statistic and Gini (2 x AUC - 1) are standard in credit risk.
- Choose the threshold from a cost matrix on a validation set; confirm on the test set once.
- Check calibration (`calibration_curve`) if probabilities are used directly.
| Outcome | Example cost |
| --- | --- |
| False negative (approve a defaulter) | Lose principal, 1000 |
| False positive (reject a good customer) | Lose margin, 100 |
| True positive or negative | 0 |
? If a missed defaulter costs 10 times a rejected good customer, should the threshold go up or down?
= Down (in terms of the default-probability threshold for rejecting): because missing a defaulter is much costlier, you should reject applicants at a lower predicted default probability, accepting more rejected good customers to catch more defaulters.
```python
import numpy as np
from sklearn.metrics import roc_auc_score, average_precision_score, confusion_matrix

proba = clf.predict_proba(X_val)[:, 1]
print("ROC-AUC:", roc_auc_score(y_val, proba).round(3))
print("PR-AUC :", average_precision_score(y_val, proba).round(3))

COST_FN, COST_FP = 1000, 100
best = None
for t in np.linspace(0.05, 0.95, 91):
    tn, fp, fn, tp = confusion_matrix(y_val, proba >= t).ravel()
    cost = fn * COST_FN + fp * COST_FP
    if best is None or cost < best[1]:
        best = (t, cost)
print("threshold with lowest expected cost:", round(best[0], 2), best[1])
```

###### Explainability, Fairness and Model Risk {p3}
> Lending decisions affect people's lives and are regulated, so a credit model must be explainable and fair, not only accurate. Logistic regression coefficients give direct reasons; for tree ensembles, SHAP values attribute each prediction to features so you can produce reason codes for declined applicants. Fairness checks compare outcomes and error rates across groups, and remember that dropping a protected attribute does not remove bias carried by proxies. Document the model, monitor it for drift and keep a human review path for borderline cases.
- Global explanations: coefficients, permutation importance; local: SHAP reason codes per applicant.
- Monotonic constraints keep relationships sensible (more debt never lowers risk).
- Compare approval rates, false positive and false negative rates across groups.
- Proxies (postal code, device type) can encode protected attributes.
- Monitor population drift with the population stability index (PSI) and recalibrate.
- Maintain model documentation, validation and an audit trail for regulators.
- Deployment: save the full pipeline, score applications in batch or through an API with the approval threshold, log reason codes and monitor PSI and default rates on matured loans.
? Why is removing the gender column not enough to make a model fair?
= Other features such as postcode, occupation, name or purchase history can act as proxies that encode gender, so the model can still learn the same bias. Fairness has to be measured by comparing outcomes and error rates across groups, which actually requires keeping the attribute for auditing.
```python
import numpy as np
import pandas as pd
import shap
from sklearn.ensemble import GradientBoostingClassifier

gbm = GradientBoostingClassifier(random_state=0).fit(X_train, y_train)

explainer = shap.TreeExplainer(gbm)
sv = explainer.shap_values(X_test)             # one contribution per feature per row
row = 0
reasons = pd.Series(sv[row], index=X_test.columns).sort_values(ascending=False)
print(reasons.head(3))                          # top features pushing risk up

# Fairness check: approval rate by group at the chosen threshold
approved = gbm.predict_proba(X_test)[:, 1] < 0.4
print(pd.Series(approved).groupby(test["age_band"].values).mean())
```

##### Big Data Processing with PySpark {p3}
> When data no longer fits one machine, Spark distributes it across a cluster. PySpark exposes DataFrames that look like pandas but are executed lazily and in parallel, with an optimizer that plans the work. This module explains the execution model (driver, executors, partitions, lazy evaluation), the DataFrame API for transformations and aggregations, joins and shuffles where performance is won or lost, and how to read and write efficient formats like Parquet.
- Transformations (`filter`, `groupBy`) are lazy; actions (`show`, `count`, `write`) trigger execution.
- Data is split into partitions processed in parallel; shuffles are expensive.
- Prefer built-in `pyspark.sql.functions` over Python UDFs for speed.
- Store data as Parquet for columnar, compressed reads.
- Use Spark when data or compute exceed one machine; otherwise pandas or Polars is simpler.
- The Spark UI shows stages, shuffles and skew, which is where you debug performance.
```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.appName("sales").getOrCreate()
df = spark.read.parquet("data/orders.parquet")

result = (df.filter(F.col("amount") > 0)
            .groupBy("city")
            .agg(F.sum("amount").alias("revenue"))
            .orderBy(F.desc("revenue")))
result.show(10)     # action: triggers the job
```

###### Spark Architecture and Lazy Evaluation {p3}
> A Spark application has a driver, which holds your program and builds the plan, and executors on worker machines, which run tasks on partitions of the data. Transformations such as `filter` and `select` only add to a logical plan; nothing runs until an action such as `count`, `show` or `write`. Spark's Catalyst optimizer then rewrites the plan (pushing filters down, pruning columns) and splits it into stages at shuffle boundaries. Lazy evaluation lets Spark optimize the whole pipeline at once, but it also means errors and slowness appear only at the action.
- Driver coordinates; executors do the work; the cluster manager (YARN, Kubernetes, standalone) allocates resources.
- A partition is the unit of parallelism: one task processes one partition.
- Narrow transformations (`filter`, `select`, `withColumn`) need no data movement.
- Wide transformations (`groupBy`, `join`, `orderBy`) trigger a shuffle across the network.
- `explain()` prints the physical plan; `cache()` keeps a reused DataFrame in memory.
- `collect()` and `toPandas()` pull everything to the driver and can crash it on big data.
| Kind | Examples | Cost |
| --- | --- | --- |
| Narrow transformation | filter, select, map | Cheap, no shuffle |
| Wide transformation | groupBy, join, distinct | Shuffle, network and disk |
| Action | count, show, write, collect | Triggers execution |
? Why does a long chain of transformations run instantly until you call `show()`?
= Spark evaluates lazily: transformations only build a logical plan, and nothing is computed until an action such as `show()`, `count()` or `write` triggers a job. This lets the optimizer combine and reorder steps before running them.
```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.master("local[*]").appName("lazy").getOrCreate()

df = spark.read.parquet("data/orders.parquet")        # lazy: only reads metadata
big = df.filter(F.col("amount") > 100)                 # lazy: narrow
agg = big.groupBy("city").count()                      # lazy: wide, will shuffle

agg.explain()                  # shows the optimized plan, no job yet
print(agg.count())             # action: now the job actually runs
print(df.rdd.getNumPartitions())
```

###### The DataFrame API: Select, Filter, Aggregate, Window {p3}
> The DataFrame API is declarative: you describe columns and operations, and Spark decides how to run them. Columns are expressions built with `F.col`, so `withColumn("revenue", F.col("price") * F.col("qty"))` creates a new column without mutating the original, because DataFrames are immutable. Aggregations use `groupBy().agg()`; window functions compute values over ordered partitions of rows, such as a running total or rank within each city, without collapsing them like groupBy does. Spark SQL is equivalent and can be mixed in with temporary views.
- `select`, `filter` (or `where`), `withColumn`, `drop`, `withColumnRenamed`.
- `groupBy("city").agg(F.sum("amount").alias("revenue"), F.countDistinct("customer_id"))`.
- Window functions: `Window.partitionBy("city").orderBy(F.desc("amount"))` with `F.row_number()`.
- Null handling with `F.coalesce`, `dropna`, `fillna`; conditional logic with `F.when().otherwise()`.
- `df.createOrReplaceTempView("orders")` then `spark.sql("SELECT ...")`.
- DataFrames are immutable; each operation returns a new DataFrame.
? What is the difference between `groupBy().agg()` and a window function?
= `groupBy().agg()` collapses each group into one output row, while a window function computes a value over a group of related rows but keeps every input row, for example adding a running total or rank alongside each record.
```python
from pyspark.sql import SparkSession, Window, functions as F

spark = SparkSession.builder.getOrCreate()
df = spark.read.parquet("data/orders.parquet")

df = (df.withColumn("order_month", F.date_trunc("month", "order_date"))
        .withColumn("size", F.when(F.col("amount") >= 100, "large").otherwise("small")))

monthly = (df.groupBy("city", "order_month")
             .agg(F.sum("amount").alias("revenue"),
                  F.countDistinct("customer_id").alias("customers")))

w = Window.partitionBy("city").orderBy(F.desc("revenue"))
top = monthly.withColumn("rank", F.row_number().over(w)).filter("rank <= 3")
top.show()                       # top 3 months per city, rows are kept
```

###### Joins, Shuffles and Performance {p3}
> Performance in Spark is mostly about moving less data. A shuffle redistributes rows across the cluster by key and is the slowest operation, because it writes to disk and uses the network. Joins are the common cause: a join of two large tables shuffles both, while a broadcast join sends a small table to every executor and avoids shuffling the large one. Data skew, where one key holds most rows, makes a single task run far longer than the rest. Python UDFs are slow because they serialize rows to a Python process, so prefer built-in functions.
- Use `F.broadcast(small_df)` or let Spark auto-broadcast tables below `spark.sql.autoBroadcastJoinThreshold`.
- Filter and select columns early so less data is shuffled.
- `spark.sql.shuffle.partitions` (default 200) controls partitions after a shuffle; adjust to data size.
- Adaptive Query Execution (Spark 3) coalesces partitions and handles skew automatically.
- `repartition(n, "key")` redistributes; `coalesce(n)` reduces partitions without a full shuffle.
- Cache only DataFrames that are reused, and unpersist them afterward.
- Check the Spark UI for tasks with much longer duration than the median (skew).
| Join strategy | When | Shuffle |
| --- | --- | --- |
| Broadcast hash join | One side is small | None for the large side |
| Sort-merge join | Both sides large | Both sides |
| Shuffled hash join | Medium sides, unsorted | Both sides |
? Why is a Python UDF slower than `F.upper`?
= A Python UDF forces Spark to serialize each row out of the JVM to a Python worker and back, and the optimizer cannot see inside it. Built-in functions like `F.upper` run natively in the JVM on optimized code, so they are much faster.
```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.getOrCreate()
orders = spark.read.parquet("data/orders.parquet")        # large
cities = spark.read.parquet("data/cities.parquet")        # small lookup

joined = (orders.filter(F.col("amount") > 0)              # reduce rows first
                .join(F.broadcast(cities), on="city_id", how="left"))
joined.explain()                    # look for BroadcastHashJoin in the plan

# Slow: Python UDF. Fast: built-in function
# upper_udf = F.udf(lambda s: s.upper())
joined = joined.withColumn("city_upper", F.upper("city_name"))

daily = joined.groupBy("order_date").agg(F.sum("amount").alias("revenue"))
daily.write.mode("overwrite").partitionBy("order_date").parquet("out/daily_revenue")
```

###### Data Cleansing with PySpark {p3}
> Cleaning big data follows the same logic as in pandas, but with Spark's DataFrame functions so the work runs in parallel across the cluster. Typical steps are removing duplicates, handling missing values, fixing types, standardizing text and filtering invalid or outlying values. Because DataFrames are immutable and lazy, you build the cleaning steps as a chain and Spark executes them in one optimized pass. Always measure the effect: count rows and nulls before and after, since a careless filter can silently drop a large share of the data.
- Duplicates: `dropDuplicates()` or `dropDuplicates(["order_id"])` on a key.
- Missing values: `dropna(subset=[...])`, `fillna({"city": "unknown", "amount": 0})`, or impute with an aggregate.
- Types: `F.col("amount").cast("double")`, `F.to_date("order_date", "yyyy-MM-dd")`.
- Text: `F.trim`, `F.lower`, `F.regexp_replace` to standardize categories.
- Invalid values: `filter(F.col("amount") > 0)`; cap outliers with `approxQuantile` bounds.
- Null counts per column: `df.select([F.sum(F.col(c).isNull().cast("int")).alias(c) for c in df.columns])`.
| Problem | PySpark function |
| --- | --- |
| Duplicate rows | `dropDuplicates` |
| Missing values | `dropna`, `fillna` |
| Wrong types | `cast`, `to_date`, `to_timestamp` |
| Inconsistent text | `trim`, `lower`, `regexp_replace` |
| Outliers | `approxQuantile` plus `when` or `filter` |
? Why use `approxQuantile` instead of an exact percentile on a billion-row DataFrame?
= An exact percentile requires sorting or shuffling the whole dataset across the cluster, which is very expensive at a billion rows. `approxQuantile` uses a sketch algorithm with a configurable relative error, giving a close enough answer in a fraction of the time and memory.
```python
from pyspark.sql import SparkSession, functions as F

spark = SparkSession.builder.getOrCreate()
raw = spark.read.csv("data/orders.csv", header=True)

clean = (raw.dropDuplicates(["order_id"])
            .withColumn("amount", F.col("amount").cast("double"))
            .withColumn("order_date", F.to_date("order_date", "yyyy-MM-dd"))
            .withColumn("city", F.lower(F.trim(F.col("city"))))
            .dropna(subset=["customer_id", "amount"])
            .fillna({"city": "unknown"})
            .filter(F.col("amount") > 0))

low, high = clean.approxQuantile("amount", [0.01, 0.99], 0.01)
clean = clean.withColumn("amount", F.least(F.greatest("amount", F.lit(low)), F.lit(high)))  # cap outliers

print(raw.count(), clean.count())          # always compare row counts
clean.select([F.sum(F.col(c).isNull().cast("int")).alias(c) for c in clean.columns]).show()
```

###### Feature Preprocessing and Pipelines with Spark ML {p3}
> Spark ML prepares features and trains models on distributed data with an API similar to scikit-learn. Its models expect all features in a single vector column, so preprocessing typically indexes string categories (`StringIndexer`), one-hot encodes them (`OneHotEncoder`), imputes missing numbers (`Imputer`), combines everything with `VectorAssembler` and optionally scales with `StandardScaler`. Chaining these stages in a `Pipeline` means one `fit` learns every step on the training data and one `transform` applies them identically to new data, which is also the core of a reproducible data pipeline: read, clean, transform, write. The common mistake is fitting the indexers or scaler on the full dataset before splitting, which leaks information.
- `StringIndexer` maps categories to numeric indices; `handleInvalid="keep"` handles unseen values.
- `OneHotEncoder` turns indices into sparse vectors; `Imputer` fills missing numeric values.
- `VectorAssembler` combines feature columns into the single `features` vector.
- `StandardScaler` or `MinMaxScaler` scale vectors for distance or gradient-based models.
- `Pipeline(stages=[...]).fit(train)` returns a `PipelineModel`; save it with `.write().overwrite().save(path)`.
- An end-to-end data pipeline: read raw data, clean, preprocess, write Parquet or train a model, on a schedule.
| Stage | Input | Output |
| --- | --- | --- |
| StringIndexer | String column | Numeric index |
| OneHotEncoder | Index | Sparse vector |
| Imputer | Numeric with nulls | Filled numeric |
| VectorAssembler | Many columns | One features vector |
| StandardScaler | Features vector | Scaled vector |
? Why must the pipeline be fitted on the training split only?
= Fitting computes statistics such as means, scaling factors, vocabularies or imputation values; if the test split is included, those statistics leak test information into training and the evaluation becomes optimistic. Fit on train and only call `transform` on test.
```python
from pyspark.sql import SparkSession
from pyspark.ml import Pipeline
from pyspark.ml.feature import StringIndexer, OneHotEncoder, Imputer, VectorAssembler, StandardScaler
from pyspark.ml.classification import LogisticRegression

spark = SparkSession.builder.getOrCreate()
df = spark.read.parquet("data/customers_clean.parquet")
train, test = df.randomSplit([0.8, 0.2], seed=0)

stages = [
    StringIndexer(inputCol="city", outputCol="city_idx", handleInvalid="keep"),
    OneHotEncoder(inputCols=["city_idx"], outputCols=["city_vec"]),
    Imputer(inputCols=["age", "income"], outputCols=["age_f", "income_f"], strategy="median"),
    VectorAssembler(inputCols=["city_vec", "age_f", "income_f"], outputCol="raw_features"),
    StandardScaler(inputCol="raw_features", outputCol="features"),
    LogisticRegression(featuresCol="features", labelCol="churned"),
]
model = Pipeline(stages=stages).fit(train)              # every stage learns from train only
model.transform(test).select("churned", "prediction").show(5)
model.write().overwrite().save("models/churn_pipeline")
```

###### Parquet, Partitioning and Spark Data Formats {p3}
> Row-based text formats like CSV are slow and lose types. Parquet stores data by column with compression and schema, so a query that reads three columns out of fifty only reads those three, and filters can skip whole chunks using statistics. Writing data partitioned by a column such as date lays files out in folders so queries filtering on that column read only the relevant folders (partition pruning). Choose partition columns with moderate cardinality: too many produces millions of tiny files.
- Parquet: columnar, compressed, typed, splittable; the default choice for analytics.
- Always give CSV or JSON an explicit schema; schema inference reads the data twice and can mis-type columns.
- `df.write.partitionBy("year", "month").parquet(path)` enables partition pruning.
- Aim for files of roughly 128 MB to 1 GB; avoid thousands of tiny files.
- Write modes: `overwrite`, `append`, `ignore`, `error` (default).
- Table formats such as Delta Lake and Apache Iceberg add transactions and schema evolution on top of Parquet.
| Format | Layout | Best for |
| --- | --- | --- |
| CSV | Row, text | Interchange, small files |
| JSON | Row, text, nested | Semi-structured logs |
| Parquet | Columnar, binary | Analytics, ML features |
| Delta or Iceberg | Parquet plus transaction log | Updates, time travel, reliable pipelines |
? Why does filtering on the partition column read less data than filtering on another column?
= Partitioned data is stored in separate directories per partition value, so Spark can skip whole directories that don't match (partition pruning). Filtering on another column still requires opening the files, though Parquet statistics may skip some row groups.
```python
from pyspark.sql import SparkSession, functions as F
from pyspark.sql.types import StructType, StructField, StringType, DoubleType, DateType

spark = SparkSession.builder.getOrCreate()

schema = StructType([
    StructField("order_id", StringType()),
    StructField("city", StringType()),
    StructField("amount", DoubleType()),
    StructField("order_date", DateType()),
])
raw = spark.read.csv("data/orders.csv", header=True, schema=schema)   # no inference

(raw.withColumn("year", F.year("order_date"))
    .write.mode("overwrite").partitionBy("year").parquet("data/orders_parquet"))

recent = spark.read.parquet("data/orders_parquet").filter("year = 2025")  # prunes folders
recent.select("city", "amount").show(5)                                   # reads two columns
```

##### Data Science Projects in the Cloud {p3}
> Production work happens in the cloud: managed storage, compute and scheduled jobs, with security and monitoring around them. This module deploys a data science project there: where data lives (object storage and warehouses), how to package code in a container so it runs identically everywhere, how to schedule and serve models, and how to handle secrets, permissions and drift. The goal is a pipeline that runs without you and fails loudly when it breaks.
- Store raw and processed data in object storage (S3, GCS) and query with a warehouse.
- Package code in a container so the environment is identical everywhere.
- Schedule training or batch scoring with a job scheduler; monitor for data drift.
- Manage secrets and IAM roles; never hard-code credentials.
- Choose batch scoring for periodic decisions and an online API only when real-time answers are required.
- Control cost: right-size compute, stop idle resources and set budgets and alerts.
```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Batch job: score new data and write results to storage
CMD ["python", "score.py"]
```

###### Cloud Computing and Google Cloud Platform Basics {p3}
> Cloud computing rents computing resources (servers, storage, databases, ML services) over the internet on demand, paying only for what you use instead of buying hardware. Services come in three models: infrastructure as a service (IaaS, virtual machines you manage), platform as a service (PaaS, managed runtimes where you deploy code) and software as a service (SaaS, finished applications). Google Cloud Platform (GCP) organizes everything into projects, which hold resources, billing and permissions; resources live in regions and zones; and Identity and Access Management (IAM) grants roles to users and service accounts. You work through the web console, the `gcloud` command-line tool or client libraries. The common mistake is leaving resources running with no budget alert.
- Benefits: elastic scale, no upfront hardware, managed services, global reach; cost needs active control.
- IaaS: Compute Engine VMs; PaaS: Cloud Run, App Engine; managed data and ML: BigQuery, Vertex AI.
- Project: the unit of billing, APIs and IAM; enable each API you use.
- Region and zone: choose close to users and data to reduce latency and egress costs.
- IAM: grant roles to service accounts with least privilege; avoid using owner accounts in code.
- Free tier and budgets with alerts keep learning projects cheap.
| Model | You manage | GCP example |
| --- | --- | --- |
| IaaS | OS, runtime, app | Compute Engine |
| PaaS | App code | Cloud Run, App Engine |
| SaaS | Only usage | Looker Studio, Workspace |
| Managed data / ML | Queries, models | BigQuery, Vertex AI |
? What is the main operational difference between running a script on a VM and deploying it to a PaaS?
= On a VM you manage the operating system, patches, runtime, scaling and restarts yourself; on a PaaS you just deploy code or a container and the platform handles servers, scaling and much of the operations.
```bash
gcloud auth login
gcloud projects create ds-demo-12345 --name="DS demo"
gcloud config set project ds-demo-12345
gcloud config set compute/region asia-southeast1

gcloud services enable compute.googleapis.com run.googleapis.com bigquery.googleapis.com
gcloud iam service-accounts create pipeline-sa --display-name="Pipeline runner"
gcloud projects add-iam-policy-binding ds-demo-12345 \
  --member="serviceAccount:pipeline-sa@ds-demo-12345.iam.gserviceaccount.com" \
  --role="roles/bigquery.dataEditor"            # least privilege for the pipeline
```

###### Running Data Pipelines on Compute Engine {p3}
> Compute Engine provides virtual machines (VMs) in Google's data centres. You choose a machine type (vCPUs and memory, optional GPUs), a boot disk image and a zone, and get a full Linux server you control over SSH. For data science it is the simplest way to run a pipeline that outgrows a laptop: install Python, copy the code, and run the job manually or on a cron schedule. Because you manage the operating system, you are also responsible for updates, security and turning the machine off. Attach a service account so the VM can read Cloud Storage and write to BigQuery without key files. The common mistake is leaving a large VM running idle, paying for every hour.
- Machine families: general purpose (e2, n2), compute optimized, memory optimized, GPU-attached.
- Create with the console or `gcloud compute instances create`; connect with `gcloud compute ssh`.
- Attach a service account and scopes instead of copying credential files onto the VM.
- Run jobs with `nohup`, `tmux` or a cron entry; log to files or Cloud Logging.
- Spot (preemptible) VMs are much cheaper for interruptible batch jobs.
- Stop or delete the VM after the job; disks still cost money while stopped.
| Option | Use when |
| --- | --- |
| Small e2 VM | Light scheduled ETL scripts |
| High-memory VM | Large pandas jobs that need RAM |
| GPU VM | Deep learning training |
| Spot VM | Cheap, restartable batch jobs |
? Why is attaching a service account to the VM safer than uploading a JSON key file?
= A service account gives the VM short-lived credentials automatically through the metadata server, so there is no long-lived key file that can be copied, leaked or committed to Git. Permissions can be controlled and revoked centrally with IAM.
```bash
gcloud compute instances create etl-vm \
  --zone=asia-southeast1-b --machine-type=e2-standard-4 \
  --image-family=debian-12 --image-project=debian-cloud \
  --service-account=pipeline-sa@ds-demo-12345.iam.gserviceaccount.com \
  --scopes=cloud-platform

gcloud compute scp --zone=asia-southeast1-b --recurse ./pipeline etl-vm:~
gcloud compute ssh etl-vm --zone=asia-southeast1-b --command \
  "sudo apt-get update && sudo apt-get install -y python3-venv && \
   python3 -m venv ~/venv && ~/venv/bin/pip install -r ~/pipeline/requirements.txt && \
   (crontab -l 2>/dev/null; echo '0 2 * * * ~/venv/bin/python ~/pipeline/run.py >> ~/run.log 2>&1') | crontab -"

gcloud compute instances stop etl-vm --zone=asia-southeast1-b    # stop paying for compute when idle
```

###### Cloud Storage and Data Warehouses {p3}
> Cloud data platforms separate storage from compute. Object storage (Amazon S3, Google Cloud Storage) holds raw files cheaply and durably in buckets, organized by prefixes such as `raw/`, `clean/` and `features/`. A warehouse (BigQuery, Redshift, Snowflake) runs SQL over large tables with parallel compute and charges for data scanned or compute time. A typical flow lands raw files in a bucket, loads them into the warehouse and publishes curated tables that dashboards and models read. Partition and cluster large tables so queries scan less data and cost less.
- Layered layout: raw (immutable), cleaned, curated features, model outputs.
- Use columnar formats (Parquet) and date-partitioned paths such as `dt=2025-06-01/`.
- Warehouses charge by bytes scanned or compute time: select only needed columns and filter on partitions.
- Use lifecycle rules to move old data to cheaper storage classes or delete it.
- Version buckets or snapshot data so any model run can be reproduced.
- Control access with IAM, not shared keys, and encrypt data at rest and in transit.
| Service type | AWS | Google Cloud |
| --- | --- | --- |
| Object storage | S3 | Cloud Storage |
| Warehouse | Redshift, Athena | BigQuery |
| Managed Spark | EMR, Glue | Dataproc |
| Container jobs | ECS, Batch | Cloud Run jobs |
? Why does selecting fewer columns make a columnar warehouse query cheaper?
= A columnar warehouse stores each column separately and bills or works by data scanned, so a query reads only the columns it references. `SELECT *` reads every column and costs far more than selecting the few you need.
```bash
# Upload a dated snapshot to object storage
aws s3 cp data/orders.parquet s3://example-ds-bucket/raw/orders/dt=2025-06-01/orders.parquet

# Equivalent on Google Cloud
gcloud storage cp data/orders.parquet gs://example-ds-bucket/raw/orders/dt=2025-06-01/

# Load into BigQuery as a partitioned table, then query only what is needed
bq load --source_format=PARQUET --time_partitioning_field=order_date \
  analytics.orders "gs://example-ds-bucket/raw/orders/dt=2025-06-01/*.parquet"
bq query --use_legacy_sql=false \
  'SELECT city, SUM(amount) AS revenue FROM analytics.orders
   WHERE order_date >= "2025-06-01" GROUP BY city'
```

###### Google Cloud Data Processing Services {p3}
> GCP offers managed services for each step of a data pipeline, so you do not run servers yourself. Cloud Storage holds raw files; Pub/Sub ingests streaming events; Dataflow (managed Apache Beam) runs batch and streaming transformations that scale automatically; Dataproc runs managed Spark and Hadoop clusters for existing PySpark code; BigQuery is the serverless warehouse for SQL analytics and even ML (BigQuery ML); and Cloud Composer (managed Airflow) orchestrates the steps on a schedule. Picking the right service depends on data volume, latency (batch or streaming) and the code you already have. The common mistake is spinning up a Spark cluster for work a single BigQuery query could do.
- Cloud Storage: durable object storage; the landing zone for files.
- Pub/Sub: messaging for streaming ingestion of events.
- Dataflow: serverless Apache Beam pipelines for batch and streaming ETL.
- Dataproc: managed Spark clusters; good for lifting existing PySpark jobs; delete clusters after use.
- BigQuery: serverless SQL warehouse, charged by bytes scanned or reserved slots; BigQuery ML trains models with SQL.
- Cloud Composer: managed Airflow for scheduling and dependencies between tasks.
| Need | Service |
| --- | --- |
| Store raw files | Cloud Storage |
| Ingest real-time events | Pub/Sub |
| Transform at scale, batch or stream | Dataflow |
| Run existing Spark code | Dataproc |
| SQL analytics and simple ML | BigQuery, BigQuery ML |
| Orchestrate the pipeline | Cloud Composer |
? Which service would you choose to run an existing PySpark job with minimal changes?
= **Dataproc**, the managed Spark and Hadoop service, because it runs existing PySpark code with little or no change, unlike rewriting the job for Dataflow's Beam model.
```bash
# Run an existing PySpark job on a short-lived Dataproc cluster
gcloud dataproc clusters create etl-cluster --region=asia-southeast1 --num-workers=2
gcloud dataproc jobs submit pyspark gs://example-ds-bucket/jobs/clean_orders.py \
  --cluster=etl-cluster --region=asia-southeast1
gcloud dataproc clusters delete etl-cluster --region=asia-southeast1 --quiet

# Or do the aggregation directly in BigQuery and train a model with BigQuery ML
bq query --use_legacy_sql=false '
CREATE OR REPLACE MODEL analytics.churn_model
OPTIONS (model_type = "logistic_reg", input_label_cols = ["churned"]) AS
SELECT tenure_months, monthly_spend, support_tickets, churned FROM analytics.customers'
```

###### Containerizing and Scheduling Pipelines {p3}
> A container packages code, dependencies and the Python runtime into an image that runs the same on a laptop and in the cloud, which removes "works on my machine" problems. A good image pins dependency versions, installs requirements before copying code so layers cache, runs as a non-root user and takes configuration from environment variables. The image is pushed to a registry and run by a scheduler on a cron schedule or by an orchestrator such as Airflow, which handles dependencies between tasks, retries and alerts.
- Order Dockerfile layers by change frequency: base, requirements, then code.
- Pin versions and use slim base images; add a `.dockerignore` to exclude data and `.git`.
- Configuration through environment variables, never baked into the image.
- Jobs must be idempotent: rerunning for the same date gives the same result.
- Schedule with cron-style triggers (Kubernetes CronJob, Cloud Scheduler, Airflow).
- Add retries, timeouts and failure alerts; log to stdout for the platform to collect.
? Why should a scheduled job be idempotent?
= Scheduled jobs often get retried or run twice after failures, so an idempotent job produces the same result whether it runs once or several times, for example by overwriting a date partition instead of appending. That prevents duplicate rows and makes reruns safe.
```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: score-customers
spec:
  schedule: "0 2 * * 1"            # every Monday 02:00
  concurrencyPolicy: Forbid
  jobTemplate:
    spec:
      backoffLimit: 2
      template:
        spec:
          restartPolicy: Never
          containers:
            - name: score
              image: registry.example.com/ds/score:1.4.0
              args: ["--date", "$(RUN_DATE)"]
              env:
                - name: OUTPUT_BUCKET
                  value: s3://example-ds-bucket/scores/
                - name: DB_PASSWORD
                  valueFrom:
                    secretKeyRef: {name: warehouse-creds, key: password}
```

###### Serving Models: Batch Scoring versus Online APIs {p3}
> A trained model creates value only when its predictions reach a decision. Batch scoring runs the model on a schedule over many records and writes results to a table; it is simple, cheap and enough for weekly retention lists or nightly risk scores. Online serving wraps the model in an API for real-time predictions such as fraud checks at payment, and needs low latency, scaling and availability. Whichever you choose, ship the full fitted pipeline so serving uses exactly the preprocessing used in training, and version the model.
- Batch: read features, score, write predictions with a model version and timestamp.
- Online: a FastAPI or similar service that loads the model once at startup and exposes `/predict`.
- Validate input schemas (Pydantic) and return clear errors for bad data.
- Keep training and serving features identical to avoid training-serving skew.
- Version models in a registry and support rollback.
- Log inputs and predictions (privacy permitting) to enable monitoring and retraining.
| Aspect | Batch scoring | Online API |
| --- | --- | --- |
| Latency | Minutes to hours | Milliseconds |
| Complexity | Low | Higher (scaling, uptime) |
| Cost | Pay per run | Always-on capacity |
| Fits | Retention lists, risk reports | Fraud at checkout, recommendations |
? Why is a weekly churn list better served by batch scoring than by an API?
= The list is needed once a week for a campaign, so scoring all customers in one scheduled job is simpler and cheaper than running an always-on API, and nobody needs a prediction within milliseconds. An online API only pays off when each prediction is needed in real time at request time.
```python
from contextlib import asynccontextmanager
import joblib
import pandas as pd
from fastapi import FastAPI
from pydantic import BaseModel, Field

state = {}

@asynccontextmanager
async def lifespan(app: FastAPI):
    state["model"] = joblib.load("model.joblib")      # load once at startup
    yield

app = FastAPI(lifespan=lifespan)

class Applicant(BaseModel):
    age: int = Field(ge=18, le=100)
    income: float = Field(gt=0)
    city: str

@app.post("/predict")
def predict(a: Applicant):
    X = pd.DataFrame([a.model_dump()])
    p = float(state["model"].predict_proba(X)[0, 1])
    return {"default_probability": round(p, 4), "model_version": "1.4.0"}
```

###### Deploying ML Prototypes with Cloud Run {p3}
> Cloud Run runs containers on Google's serverless platform: you give it an image, and it provides an HTTPS endpoint, scales the number of instances with traffic (down to zero when idle) and charges only while requests are handled. It is a fast way to put a machine learning prototype behind an API or to run a container as a scheduled job without managing servers. The container must listen on the port given in the `PORT` environment variable and should load the model once at startup. Cold starts (the first request after scaling to zero) add latency, which you can avoid with a minimum instance count. The common mistake is baking secrets into the image instead of mounting them from Secret Manager.
- Build an image with Cloud Build (`gcloud builds submit`) and store it in Artifact Registry.
- `gcloud run deploy --source .` builds and deploys in one step.
- The service reads `PORT`; keep it stateless and store data in Cloud Storage or a database.
- Set memory, CPU, concurrency, `--min-instances` and `--max-instances` to balance latency and cost.
- Use `--no-allow-unauthenticated` plus IAM for internal APIs; mount secrets with `--set-secrets`.
- Cloud Run jobs run a container to completion, a good fit for batch scoring on a schedule.
| Setting | Effect |
| --- | --- |
| min-instances 0 | Cheapest, cold starts possible |
| min-instances 1 | Warm, always billed |
| max-instances | Caps cost and protects downstream systems |
| concurrency | Requests handled per instance at once |
? Why must a Cloud Run service avoid writing important state to its local disk?
= Cloud Run containers are stateless and ephemeral: instances are started, scaled to zero and replaced at any time, and the local filesystem is in memory and lost when the instance stops, and it isn't shared between instances. Store state in Cloud Storage, a database or another managed service.
```bash
# Dockerfile ends with: CMD exec uvicorn app:app --host 0.0.0.0 --port ${PORT:-8080}
gcloud run deploy churn-api \
  --source . \
  --region=asia-southeast1 \
  --memory=1Gi --min-instances=0 --max-instances=5 \
  --service-account=pipeline-sa@ds-demo-12345.iam.gserviceaccount.com \
  --set-secrets=DB_PASSWORD=warehouse-password:latest \
  --no-allow-unauthenticated

URL=$(gcloud run services describe churn-api --region=asia-southeast1 --format='value(status.url)')
curl -s -X POST "$URL/predict" -H "Authorization: Bearer $(gcloud auth print-identity-token)" \
  -H "Content-Type: application/json" -d '{"age": 35, "income": 4200, "city": "Jakarta"}'
```

###### Vertex AI Workbench {p3}
> Vertex AI Workbench provides managed JupyterLab notebook instances on Google Cloud. Instead of running notebooks on a laptop, you create an instance with the machine type (and optional GPU) the work needs, and it comes with common data science libraries and built-in access to BigQuery and Cloud Storage through the instance's service account. It is the natural environment for exploring large data in the cloud, training models and handing them to the wider Vertex AI platform (training jobs, model registry, endpoints, pipelines). Notebooks should still read from and write to cloud storage rather than the instance disk, so work survives the instance. The common mistake is forgetting to stop an instance, especially one with a GPU, which bills by the hour.
- Create an instance from the console or `gcloud workbench instances create`, choosing machine type and GPU.
- Open JupyterLab from the console; libraries such as pandas, scikit-learn and TensorFlow are preinstalled.
- Query BigQuery directly with the `%%bigquery` magic or the BigQuery client library.
- Read and write data in Cloud Storage; push code to Git so it is not locked in one instance.
- Idle shutdown and stopping the instance control cost; GPU instances are the most expensive.
- Move repeatable work out of notebooks into Vertex AI training jobs or pipelines when it matures.
| Task | Workbench approach |
| --- | --- |
| Explore warehouse data | `%%bigquery df` cell into a DataFrame |
| Train a model | Notebook on a larger VM or GPU |
| Save artifacts | Write to Cloud Storage, register in Model Registry |
| Productionize | Vertex AI pipelines or Cloud Run |
? Why should notebooks on a Workbench instance save outputs to Cloud Storage rather than the local disk?
= The local disk lives with that one instance, so outputs are lost if the instance is deleted or recreated and are hard for colleagues or pipelines to reach. Cloud Storage is durable, shareable and accessible from other services, decoupling results from the notebook machine.
```python
# Inside a Vertex AI Workbench notebook (service account credentials are automatic)
from google.cloud import bigquery, storage
import joblib
from sklearn.linear_model import LogisticRegression

client = bigquery.Client()
df = client.query("""
    SELECT tenure_months, monthly_spend, support_tickets, churned
    FROM analytics.customers
""").to_dataframe()

model = LogisticRegression(max_iter=1000).fit(df.drop(columns="churned"), df["churned"])
joblib.dump(model, "model.joblib")
storage.Client().bucket("example-ds-bucket").blob("models/churn/model.joblib") \
    .upload_from_filename("model.joblib")            # persist outside the instance
```

###### Secrets, Permissions and Monitoring {p3}
> Production pipelines handle credentials and personal data, so security is part of the design. Never put passwords or keys in code, images or Git; inject them at runtime from a secret manager and give each job an IAM role with only the permissions it needs (least privilege). After deployment, models degrade as the world changes. Monitor pipeline health (did the job run, row counts, freshness), data drift (input distributions shifting from training) and model performance once real outcomes arrive, and define when to retrain or roll back.
- Store secrets in a manager (AWS Secrets Manager, Google Secret Manager, Kubernetes Secrets) and read them via environment or API.
- Least privilege: a scoring job needs read on features and write on one output location, nothing more.
- Rotate keys and revoke any credential that was committed or logged.
- Data drift: compare current feature distributions with training (PSI, KS test).
- Concept drift: the relationship between features and target changes; detect with delayed ground truth.
- Alerting: failed runs, empty outputs, stale data, sudden prediction shifts.
- Document retraining triggers, such as drift above a threshold or a quarterly schedule.
| Signal | What it detects | Example check |
| --- | --- | --- |
| Pipeline health | Job failures, stale data | Run status, max timestamp |
| Data drift | Input distribution shift | PSI above 0.2 |
| Prediction drift | Score distribution shift | Mean score moves sharply |
| Performance | Accuracy against real outcomes | AUC on matured cohort |
? Why can a model degrade even when the code and infrastructure never change?
= Because the world changes: **data drift** in the input distribution or **concept drift** in the relationship between inputs and the target, from new customer behavior, seasonality, prices or upstream data changes, makes patterns learned earlier less accurate. Monitor inputs and prediction quality and retrain when needed.
```python
import numpy as np

def psi(expected: np.ndarray, actual: np.ndarray, bins: int = 10) -> float:
    """Population stability index between training and current data."""
    edges = np.quantile(expected, np.linspace(0, 1, bins + 1))
    edges[0], edges[-1] = -np.inf, np.inf
    e = np.histogram(expected, edges)[0] / len(expected)
    a = np.histogram(actual, edges)[0] / len(actual)
    e, a = np.clip(e, 1e-6, None), np.clip(a, 1e-6, None)
    return float(np.sum((a - e) * np.log(a / e)))

rng = np.random.default_rng(0)
train_income = rng.normal(50, 10, 10_000)
live_income = rng.normal(56, 12, 5_000)          # the population has shifted
score = psi(train_income, live_income)
print(round(score, 3), "-> investigate" if score > 0.2 else "-> stable")
```

### Data Analyst {p1}
> Read, clean and analyse data to produce business insight: visualisation, SQL, Python, spreadsheet and BI analysis, and a Python analysis project. 5 courses.
| Step | Course | Level |
| --- | --- | --- |
| 1 | Data Visualization Fundamentals | Foundation |
| 2 | Structured Query Language (SQL) Fundamentals | Foundation |
| 3 | Getting Started with Python Programming | Foundation |
| 4 | Data Analysis for Beginners | Beginner |
| 5 | Data Analysis Fundamentals | Intermediate |

#### Data Visualization Fundamentals {p1} {#course-data-visualization-fundamentals}
> Core techniques for representing data visually so you can tell a clear story. After it you can prepare a dataset and choose and build charts that communicate effectively. (Foundation level.)
- Visualization starts with the audience and message, then the data, then the chart.
- Prepare data first: clean, aggregate and reshape to the grain the chart needs.
- Pick encodings by perception: position and length read more accurately than area or color.
- Remove clutter; highlight the one thing you want the viewer to see.
- A chart answers one question; if it needs a paragraph of explanation, redesign it.
- Honest design matters: zero baselines for bars, consistent scales and labelled units.
? Why is a bar chart usually better than a pie chart for comparing categories?
= Bars compare lengths along a common baseline, which people judge accurately, whereas pie slices require comparing angles and areas, which we judge poorly, especially when slices are similar in size or there are many categories.

##### Pre-Visualization Data Preparation {p1}
> Charts are only as good as their data. This module covers the steps between a raw table and a plot-ready dataset: checking quality, choosing the right grain, reshaping between wide and long formats, and simplifying categories and numeric ranges. Together these steps prevent the most common cause of misleading charts, which is wrong or unprepared data.
- Check types, missing values and duplicates; wrong types silently produce wrong charts.
- Aggregate to the right grain (per day, per category) before plotting.
- Long (tidy) format suits most plotting libraries; use `melt` to reshape from wide.
- Bin continuous values or limit categories to keep charts readable.
- Sort categories by value, not alphabetically, unless the order is natural (months, ratings).
- Keep the raw data untouched and script every transformation.
```python
import pandas as pd

wide = pd.DataFrame({"month": ["Jan", "Feb"], "web": [10, 14], "app": [7, 9]})
tidy = wide.melt(id_vars="month", var_name="channel", value_name="sales")
print(tidy)
print(tidy.groupby("channel")["sales"].sum())
```

###### Spreadsheet Basics and Navigation {p1}
> A spreadsheet is a grid of cells organized in rows (numbered 1, 2, 3) and columns (lettered A, B, C), where each cell holds a value or a formula. Google Sheets is a free, browser-based spreadsheet that saves automatically and lets several people edit the same file at once. A file (spreadsheet) contains one or more sheets shown as tabs at the bottom; every cell has an address such as `B3`, and a range such as `A1:C10` covers a block. Spreadsheets are the most common first tool for preparing data before a chart because they are visual and familiar. The common mistake is mixing several tables, notes and totals on one sheet, which makes sorting, filtering and charting unreliable.
- Cell address = column letter + row number (`C5`); a range uses a colon (`A2:A100`).
- One table per sheet: a single header row, one record per row, one type per column.
- Navigate with arrow keys, `Ctrl` + arrow to jump to the edge of data, `Ctrl+Home` to return to `A1`.
- The formula bar shows the real content of the selected cell (value or formula).
- Rows and columns: insert, delete, resize, hide and freeze (View > Freeze) to keep headers visible.
- Sharing settings control who can view, comment or edit; version history restores earlier states.
| Element | What it is |
| --- | --- |
| Spreadsheet (file) | The whole document |
| Sheet (tab) | One grid inside the file |
| Row / column | Horizontal line numbered, vertical line lettered |
| Cell | One intersection, for example `B3` |
| Range | A rectangular block, for example `A1:D20` |
? Why is it a problem to put a total row in the middle of a data table?
= Sorting, filtering, pivot tables and SUM ranges treat it as just another data row, so it gets sorted into the data, double-counted in totals and breaks charts. Keep the table as one header plus pure data rows and put totals outside it or compute them separately.
```text
Set up a clean sheet named "orders" before charting:
1. Row 1 holds the headers: order_date, city, channel, amount
2. Each following row is one order; no blank rows, notes or subtotals inside the table
3. Select row 1 and choose View > Freeze > 1 row
4. Click a cell in column D and press Ctrl + Down arrow to jump to the last order
5. Type a range in the Name box (A1:D100) to select the whole table at once
```

###### The Google Sheets Menu Bar {p1}
> The title bar and menu bar hold every command in Google Sheets. The title bar shows the file name (click to rename), the star and move buttons, and the save status. The menus group commands by purpose: File (create, import, download, share, version history), Edit (undo, copy, paste special, find and replace), View (freeze, gridlines, zoom, formula bar), Insert (rows, columns, charts, pivot tables, functions, checkboxes), Format (number formats, text styles, alignment, conditional formatting), Data (sort, filter, data validation, cleanup, named ranges), Tools (spelling, notifications, accessibility), Extensions or Add-ons (third-party tools and Apps Script) and Help (documentation and shortcuts). Knowing where commands live saves time and reveals features such as data cleanup that many users never find.
- File > Import brings in CSV or Excel data; File > Download exports CSV, XLSX or PDF.
- Edit > Paste special > Values only removes formulas and keeps results.
- View > Freeze keeps header rows visible while scrolling.
- Insert > Chart and Insert > Pivot table start the two main analysis tools.
- Format > Number sets currency, percent and date formats; Format > Conditional formatting colors cells by rule.
- Data > Data cleanup removes duplicates and trims whitespace; Data > Data validation restricts allowed values.
| Menu | Commands used most in data preparation |
| --- | --- |
| File | Import, Download, Version history, Share |
| Edit | Undo, Paste special, Find and replace |
| View | Freeze, Show formula bar, Zoom |
| Insert | Rows, Columns, Chart, Pivot table, Function |
| Format | Number formats, Conditional formatting |
| Data | Sort range, Create a filter, Data validation, Data cleanup |
| Tools, Extensions, Help | Spelling, Add-ons and Apps Script, Keyboard shortcuts |
? Which menu would you use to remove duplicate rows before making a chart?
= The **Data** menu: Data > Data cleanup > Remove duplicates.
```text
Prepare an imported CSV for charting using the menus:
1. File > Import > Upload > orders.csv > Insert new sheet
2. View > Freeze > 1 row
3. Data > Data cleanup > Trim whitespace
4. Data > Data cleanup > Remove duplicates (data has header row)
5. Format > Number > Currency on column D
6. Insert > Chart
```

###### Sorting and Filtering Data {p1}
> Sorting reorders rows by one or more columns; filtering hides rows that do not match a condition without deleting them. Both are basic preparation steps before visualizing: sorting reveals the largest and smallest values and gives charts a meaningful order, and filtering focuses on the subset the chart should show. In Google Sheets, always sort the whole range with the header row marked, otherwise a column can be sorted on its own and break every record. Filter views let each person filter the same sheet without changing what others see. Formula versions (`SORT`, `FILTER`) produce a live copy that updates when the source changes.
- Data > Sort range > Advanced: mark "Data has header row", then add one or more sort columns.
- Sort by several keys: for example city A to Z, then amount Z to A within each city.
- Data > Create a filter adds dropdowns to the header to filter by value or condition.
- Filter by condition: greater than, text contains, date is after, or a custom formula.
- Filter views (Data > Filter views) save named filters without affecting other editors.
- `=SORT(A2:D100, 4, FALSE)` and `=FILTER(A2:D100, B2:B100="Jakarta")` give dynamic results.
| Task | Menu | Formula |
| --- | --- | --- |
| Largest amounts first | Data > Sort range, Z to A | `=SORT(A2:D, 4, FALSE)` |
| Only Jakarta rows | Create a filter, filter by value | `=FILTER(A2:D, B2:B="Jakarta")` |
| Amounts above 100 | Filter by condition, greater than | `=FILTER(A2:D, D2:D>100)` |
? Why can sorting a single selected column corrupt a table?
= Only that column is reordered while the others stay put, so values get detached from their rows and every record is scrambled. Always select the whole table, or use Data > Sort range with a header row, so complete rows move together.
```python
import pandas as pd

# The same sort and filter in pandas, for comparison with the spreadsheet steps
df = pd.DataFrame({"city": ["Jakarta", "Bandung", "Jakarta"], "amount": [100, 50, 80]})
print(df.sort_values(["city", "amount"], ascending=[True, False]))   # multi-key sort
print(df[df["city"] == "Jakarta"])                                  # filter rows
```

###### Formulas, Operators and Cell References {p1}
> A formula is an instruction that calculates a value; in a spreadsheet it always starts with `=`. Formulas are built from elements: references to cells or ranges, constants, operators and functions. Arithmetic operators (`+ - * / ^`) compute numbers, comparison operators (`= <> > < >= <=`) return TRUE or FALSE, and `&` joins text. References can be relative (`A2`, which shifts when the formula is copied), absolute (`$A$2`, which stays fixed) or mixed (`$A2`, `A$2`). Understanding references is what lets one formula be filled down a whole column correctly. The common mistake is typing a result as a number instead of a formula, so it never updates when the data changes.
- Every formula starts with `=`; the cell shows the result, the formula bar shows the formula.
- Arithmetic: `+`, `-`, `*`, `/`, `^` (power); precedence follows normal math, use parentheses.
- Comparison: `=`, `<>`, `>`, `<`, `>=`, `<=` return TRUE or FALSE.
- Text: `&` concatenates (`=B2 & " - " & C2`).
- Relative `A2` changes when copied; absolute `$A$2` stays fixed; press F4 to toggle.
- Errors to recognize: `#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`.
| Element | Example | Meaning |
| --- | --- | --- |
| Reference | `B2`, `A2:A10` | Cell or range |
| Constant | `0.11` | Fixed value |
| Operator | `*`, `>`, `&` | Calculation or comparison |
| Function | `SUM(...)` | Built-in calculation |
| Absolute reference | `$F$1` | Fixed cell when copying |
? You copy `=B2*$F$1` from row 2 to row 3. What does the formula become?
= `=B3*$F$1`: the relative reference `B2` moves down one row, while the absolute reference `$F$1` stays fixed.
```text
F1 holds the tax rate: 0.11

D2: =B2 * C2                  price x quantity (relative, fill down to D3, D4, ...)
E2: =D2 * $F$1                tax, always uses F1 (absolute)
G2: =D2 > 100                 TRUE when the line total exceeds 100
H2: =A2 & " (" & B2 & ")"     joins text: "Pen (2.5)"
```

###### Common Spreadsheet Functions {p1}
> Functions are named, built-in formulas that take arguments in parentheses. A handful cover most data preparation. `SUM`, `AVERAGE` and `COUNT` summarize numbers; `COUNTA` counts non-empty cells. `MIN` and `MAX` find the extremes. Text cleanup uses `TRIM` (remove extra spaces) and `REPLACE` or `SUBSTITUTE` (change part of a text). `UNIQUE` lists distinct values, useful for building category lists. `IF` returns one value when a condition is true and another when it is false, which lets you create flags and categories. Conditional versions (`SUMIF`, `COUNTIF`, `AVERAGEIF`) summarize only matching rows. The common mistake is forgetting that `COUNT` counts only numbers, so text entries are silently skipped.
- `=SUM(D2:D100)`, `=AVERAGE(D2:D100)`, `=COUNT(D2:D100)` (numbers only), `=COUNTA(A2:A100)` (any value).
- `=MIN(D2:D100)`, `=MAX(D2:D100)` find the smallest and largest values.
- `=TRIM(B2)` removes leading, trailing and repeated spaces that break grouping.
- `=REPLACE(text, start, length, new)` replaces by position; `=SUBSTITUTE(text, old, new)` by content.
- `=UNIQUE(B2:B100)` returns distinct values as a spilled list.
- `=IF(D2>=100, "Large", "Small")` creates categories; nest or use `IFS` for more branches.
| Function | Purpose | Example |
| --- | --- | --- |
| SUM / AVERAGE | Total and mean | `=SUM(D2:D100)` |
| COUNT / COUNTA | Count numbers / non-empty cells | `=COUNTA(A2:A100)` |
| MIN / MAX | Extremes | `=MAX(D2:D100)` |
| TRIM | Clean spaces | `=TRIM(B2)` |
| REPLACE | Change characters by position | `=REPLACE(A2, 1, 3, "INV")` |
| UNIQUE | Distinct values | `=UNIQUE(B2:B100)` |
| IF | Conditional value | `=IF(D2>=100, "Large", "Small")` |
? A column of amounts contains some values typed as text. How will `SUM` and `COUNT` behave?
= `SUM` silently ignores text values, so the total is too low, and `COUNT` counts only numeric cells, so it undercounts. Convert them to numbers with `VALUE()` or Format > Number (and use `COUNTA` if you need to count non-empty cells).
```text
B column has city names with stray spaces, D column has amounts.

F2: =TRIM(B2)                         "  Jakarta " -> "Jakarta"
G2: =IF(D2>=100, "Large", "Small")    size category for each order
I2: =UNIQUE(F2:F100)                  distinct cleaned city list
J2: =SUMIF(F2:F100, I2, D2:D100)      total amount per city (fill down)
K1: =AVERAGE(D2:D100)    K2: =MIN(D2:D100)    K3: =MAX(D2:D100)    K4: =COUNT(D2:D100)
```

###### Pivot Tables {p1}
> A pivot table summarizes a large table into a compact one by grouping rows and aggregating values, without writing formulas. In Google Sheets you insert one from Insert > Pivot table and then configure four elements in the editor: Rows (categories down the side), Columns (categories across the top), Values (the numbers to aggregate with SUM, COUNT, AVERAGE and so on) and Filters (which records to include). Pivot tables are ideal for preparing chart data, such as total sales per month per channel, and update when the source data changes. Tips: start from a clean table with one header row, use the whole column range so new rows are included, group dates by month or year, show values as a percentage of the total, and sort rows by value. The common mistake is building a pivot on a range that excludes newly added rows.
- Rows and Columns define the groups; Values define the aggregation; Filters limit the records.
- Summarize by SUM, COUNT, COUNTA, AVERAGE, MIN, MAX, COUNTUNIQUE.
- Show as: percentage of row, column or grand total for composition.
- Group dates (right-click > Create pivot date group) by month, quarter or year.
- Use open ranges such as `A1:D` so new data is included on refresh.
- Insert a chart directly from the pivot table to visualize the summary.
| Element | Role | Example |
| --- | --- | --- |
| Rows | Groups down the side | City |
| Columns | Groups across the top | Channel |
| Values | Aggregated numbers | SUM of amount |
| Filters | Records to include | Year = 2024 |
? Which pivot table elements would you set to get the number of orders per city per month?
= Put **city** in Rows, the **month** (order date grouped by month) in Columns, and the order ID in Values summarized by `COUNTA` (or `COUNTUNIQUE` to avoid double-counting).
```python
import pandas as pd

# The pandas equivalent of a pivot table: rows=city, columns=channel, values=SUM(amount)
df = pd.DataFrame({"city": ["Jakarta", "Jakarta", "Bandung", "Bandung"],
                   "channel": ["web", "app", "web", "web"],
                   "amount": [100, 80, 50, 30]})
print(pd.pivot_table(df, index="city", columns="channel", values="amount",
                     aggfunc="sum", fill_value=0, margins=True))
```

###### Checking Types, Missing Values and Duplicates {p1}
> Before plotting, confirm that each column has the right type and that nothing silently corrupts the chart. Numbers stored as text sort alphabetically ("10" before "9"), dates stored as strings cannot form a time axis, and missing values may be dropped or drawn as zero depending on the library. Duplicate rows double-count totals. Inspect first, then fix deliberately and record each decision.
- `df.info()` and `df.dtypes` reveal text columns that should be numeric or dates.
- `pd.to_numeric(col, errors="coerce")` and `pd.to_datetime(col)` convert types.
- `df.isna().sum()` counts missing values; decide to drop, fill or show them as a gap.
- `df.duplicated().sum()` finds repeats; `drop_duplicates()` removes them.
- Check ranges (`df.describe()`) for impossible values such as negative ages.
- A line chart with silent gaps can mislead; mark missing periods explicitly.
? Why would a bar chart of values stored as text list "9" after "10"?
= Text is sorted alphabetically character by character, so "1" in "10" comes before "9". Converting the values to numbers restores numeric order.
```python
import pandas as pd

df = pd.DataFrame({"date": ["2024-01-01", "2024-01-02", "2024-01-02"],
                   "units": ["10", "12", "12"]})
print(df.dtypes)                                   # both object: need conversion

df["date"] = pd.to_datetime(df["date"])            # real time axis
df["units"] = pd.to_numeric(df["units"], errors="coerce")
df = df.drop_duplicates()                          # the repeated 2024-01-02 row
print(df.dtypes, len(df))
```

###### Aggregating to the Right Grain {p1}
> The grain of a dataset is what one row represents: one transaction, one customer-day, one product. A chart of monthly revenue needs one row per month, so transactional data must be aggregated first. Plotting at too fine a grain produces noise, and too coarse hides the pattern. Choose the grain from the question, then use `groupby` or `resample` to get there. Be careful averaging averages: compute ratios from sums and counts instead.
- `df.groupby("category")["sales"].sum()` aggregates to one row per category.
- `df.resample("MS", on="date")["sales"].sum()` aggregates to month-start periods.
- Match the grain to the question: daily for operations, monthly for strategy.
- Averaging pre-averaged values is wrong when group sizes differ; use `sum(x) / sum(n)`.
- Percent of total: divide each group by the overall total after aggregating.
- Reset the index (`reset_index()`) so the grouped result is a plain table ready to plot.
```python
import pandas as pd

orders = pd.DataFrame({
    "date": pd.to_datetime(["2024-01-03", "2024-01-20", "2024-02-02", "2024-02-15"]),
    "amount": [100, 50, 80, 120],
})
monthly = orders.resample("MS", on="date")["amount"].sum().reset_index()
monthly["share"] = monthly["amount"] / monthly["amount"].sum()   # percent of total
print(monthly)      # one row per month: ready for a line or bar chart
```

###### Reshaping Wide and Long Data {p1}
> Wide tables have one column per category (web, app), which is easy to read but awkward to plot with one color per series. Long (tidy) tables have one row per observation with a column naming the category, which most plotting libraries expect. `melt` converts wide to long and `pivot` converts back. Pivoting is also how you build a heatmap matrix or a table for a stacked bar.
- Tidy data: each variable is a column, each observation a row.
- `df.melt(id_vars="month", var_name="channel", value_name="sales")` goes wide to long.
- `df.pivot(index="month", columns="channel", values="sales")` goes long to wide.
- `pivot_table` also aggregates when there are duplicate index and column pairs.
- Libraries such as seaborn and Plotly Express map a column to color directly, so they want long data.
- Keep month order with an ordered categorical, not alphabetical sorting.
| Format | One row per | Best for |
| --- | --- | --- |
| Wide | Entity, one column per measure | Reading as a table, matrices |
| Long (tidy) | Observation | Plotting with color or facets |

```python
import pandas as pd

long = pd.DataFrame({"month": ["Jan", "Jan", "Feb", "Feb"],
                     "channel": ["web", "app", "web", "app"],
                     "sales": [10, 7, 14, 9]})
wide = long.pivot(index="month", columns="channel", values="sales")
print(wide)                                   # matrix: months by channel
print(wide.reset_index().melt(id_vars="month"))   # back to long
```

###### Binning and Simplifying Categories {p1}
> Raw data is often too detailed to read. A continuous variable such as age or price becomes understandable when binned into ranges, and a column with 200 categories becomes readable when you keep the top few and group the rest as "Other". Binning is a design decision: different bin edges can change the shape you see, so choose edges that are meaningful and say what they are. Keep the long tail visible as a single group rather than silently deleting it.
- `pd.cut(df["age"], bins=[0, 18, 35, 55, 120])` makes fixed-width or custom-edge bins.
- `pd.qcut(df["income"], q=4)` makes quantile bins with equal counts.
- Keep the top N categories and group the rest with `where` or `map` into "Other".
- Label bins clearly (`labels=["Teen", "Young", "Mid", "Senior"]`).
- Histograms bin automatically; try several bin counts before concluding.
- Too many categories in a legend or axis is a sign to aggregate.
```python
import pandas as pd

df = pd.DataFrame({"age": [15, 22, 34, 41, 67], "country": ["ID", "SG", "ID", "MY", "TH"]})

df["age_group"] = pd.cut(df["age"], bins=[0, 18, 35, 55, 120],
                         labels=["<18", "18-35", "36-55", "56+"])

top = df["country"].value_counts().nlargest(2).index         # keep the top 2
df["country_g"] = df["country"].where(df["country"].isin(top), "Other")
print(df)
```

##### Turning Data into Visuals {p1}
> This module maps data types and questions to chart types, then builds charts that communicate. You will learn how people read visual encodings, which chart fits comparison, trend, distribution, relationship and composition, and how design choices such as baselines, color, titles and annotation decide whether a chart informs or misleads.
- Comparison: bar; trend over time: line; distribution: histogram or box plot; relationship: scatter; part-to-whole: stacked bar (pie only for few slices).
- Start bar charts at zero; truncated axes exaggerate differences.
- Titles state the insight; annotate key points directly.
- Color for meaning (highlight vs grey context), not decoration.
- Position and length are decoded more accurately than angle, area and color.
- Check accessibility: contrast, colorblind-safe palettes and not relying on color alone.
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
sales = [120, 135, 110, 160]

fig, ax = plt.subplots()
ax.plot(months, sales, marker="o", color="#1f77b4")
ax.set_title("Sales rebounded in April")
ax.set_ylabel("Units")
ax.annotate("Campaign", xy=(3, 160), xytext=(2, 165), arrowprops={"arrowstyle": "->"})
plt.show()
```

###### Visual Encodings and Perception {p1}
> A chart encodes data in visual properties: position, length, angle, area, color and shape. People decode these with very different accuracy. Position along a common scale and length are read most precisely, angle and area less so, and color hue is weak for quantities. This is the real reason bars beat pies for comparison: you compare aligned lengths, not wedge angles. Choose the most accurate encoding that fits your data and reserve color for categories or emphasis.
- Accuracy ranking (best to worst): position on a common scale, length, angle or slope, area, color intensity.
- Use hue (different colors) for categories and lightness (one color from light to dark) for ordered quantities.
- Avoid 3D effects and decorative shadows; they distort perception.
- Pre-attentive attributes (color, size, position) make one item pop out instantly; use them for the key message.
- Limit categories to roughly 5 to 7 distinct colors.
- Provide direct labels instead of forcing eye travel to a legend.
| Encoding | Accuracy | Use for |
| --- | --- | --- |
| Position on a common axis | Highest | Scatter, line, dot plots |
| Length | High | Bars |
| Angle, slope | Medium | Pie, slope charts |
| Area | Lower | Bubbles, treemaps |
| Color hue or lightness | Lowest for quantities | Categories, emphasis, heatmaps |

###### Choosing the Right Chart Type {p1}
> Start from the question, not from the chart menu. Comparing categories calls for a bar chart, change over time for a line, the shape of one variable for a histogram or box plot, the relationship between two numbers for a scatter plot, and composition for a stacked bar. Pie charts work only for very few slices that sum to a whole. When several charts fit, choose the one that makes the intended comparison easiest.
- Comparison across categories: horizontal bars (long labels read well), sorted by value.
- Trend over time: line chart with time on the x axis; markers if points are few.
- Distribution: histogram, box plot, or violin plot to compare groups.
- Relationship: scatter plot; add a trend line or color by group.
- Part-to-whole: stacked bar or 100 percent stacked bar; pie only for 2 to 4 slices.
- Ranking and change between two points: bar chart or slope chart.
| Question | Chart |
| --- | --- |
| Which is bigger? | Bar |
| How did it change? | Line |
| How is it spread? | Histogram, box plot |
| Are two variables related? | Scatter |
| What makes up the total? | Stacked bar |

```python
import matplotlib.pyplot as plt

cities = ["Jakarta", "Bandung", "Surabaya", "Medan"]
orders = [420, 310, 280, 150]

fig, ax = plt.subplots()
ax.barh(cities[::-1], orders[::-1])         # horizontal bars, largest on top
ax.set_xlabel("Orders")
ax.set_title("Jakarta leads in orders")
plt.show()
```

###### Honest Charts: Axes, Scale and Baselines {p1}
> A chart can be technically accurate and still mislead through its axes. Bars encode value as length, so a bar chart axis must start at zero; a truncated axis makes a 3 percent difference look like a collapse. Line charts may use a non-zero baseline because they show change, but the range should still be reasonable. Use the same scale across charts that are compared, label units, and avoid dual axes that let you imply any correlation you like.
- Bar charts: always start the value axis at zero.
- Line charts: a non-zero baseline is acceptable; avoid exaggerating tiny changes.
- Use identical axis ranges on small multiples that are compared.
- Log scales suit data spanning orders of magnitude; label them clearly.
- Avoid dual y axes; they invite spurious correlation. Use two aligned charts.
- Show the source and time period so viewers can verify the data.
- Other common mistakes: the wrong chart type for the question, too many series or categories in one chart, pie slices that do not sum to 100 percent, and inconsistent colors for the same category across charts.
? How can a truncated y axis change what a bar chart seems to say?
= Starting the axis above zero exaggerates differences: bars that differ by a few percent can look several times taller than one another, so a small change reads as a dramatic one. Bars encode value by length, so their axis should start at zero.
```python
import matplotlib.pyplot as plt

labels, values = ["A", "B"], [98, 100]

fig, (bad, good) = plt.subplots(1, 2, figsize=(7, 3))
bad.bar(labels, values)
bad.set_ylim(97, 100.5)            # truncated: B looks twice as large as A
bad.set_title("Misleading")
good.bar(labels, values)
good.set_ylim(0, 110)              # zero baseline: a 2 percent difference
good.set_title("Honest")
plt.show()
```

###### Documenting Data {p1}
> Data documentation records what a dataset contains and where it came from, so anyone reading a chart can trust and reproduce it. The core document is a data dictionary: for each column, its name, meaning, type, unit, allowed values and how missing values are coded. Around it sit metadata (source, owner, collection date, refresh frequency, license) and a log of transformations applied before visualization, such as filters, aggregations and excluded records. Documentation matters because a chart built on misunderstood columns is confidently wrong, and because the next person (or you in six months) needs to update it. The common mistake is documenting nothing until someone questions a number.
- Data dictionary: column name, description, type, unit, allowed values, missing-value code.
- Metadata: source, owner, date collected or extracted, refresh schedule, license or usage rules.
- Transformation log: every filter, join, aggregation and exclusion applied before charting.
- Put the source and date range on the chart itself (a caption or footnote).
- Keep documentation next to the data (a sheet tab, README or catalog) and update it with each change.
- Good documentation speeds up onboarding, prevents misuse and makes errors traceable.
| Column | Description | Type | Unit or values |
| --- | --- | --- | --- |
| order_date | Date the order was placed (UTC) | Date | YYYY-MM-DD |
| city | Delivery city | Text | Cleaned city name |
| amount | Paid amount, refunds excluded | Number | IDR |
| channel | Order source | Category | web, app |
? Two analysts chart "revenue" and get different totals from the same file. Which piece of documentation would have prevented it?
= A **data dictionary** (with a cleaning log) that defines each field, for example whether revenue is gross or net of refunds, tax and discounts, and which rows to include, so both analysts compute it the same way.
```python
import pandas as pd

df = pd.DataFrame({"order_date": pd.to_datetime(["2024-01-03", "2024-02-02"]),
                   "city": ["Jakarta", "Bandung"], "amount": [100.0, None]})

descriptions = {"order_date": "Date the order was placed (UTC)",
                "city": "Delivery city, trimmed", "amount": "Paid amount in IDR, refunds excluded"}
dictionary = pd.DataFrame({
    "column": df.columns,
    "type": df.dtypes.astype(str).values,
    "missing": df.isna().sum().values,
    "description": [descriptions[c] for c in df.columns],
})
print(dictionary)
dictionary.to_csv("data_dictionary.csv", index=False)     # keep it next to the data
```

###### Storytelling with Data {p1}
> Storytelling with data turns charts into a message an audience understands and acts on. A data story has three parts: context (who the audience is and what they need to decide), the insight (the one thing the data shows) and the call to action (what should happen next). Like any story it has a beginning that sets up the situation, a middle that reveals the tension or change, and an end that resolves it with a recommendation. Each chart in the story should support one point, titled with that point, with the key data highlighted. The common mistake is showing every chart from the analysis in the order it was made instead of building the narrative the audience needs.
- Start with the audience: what they know, what they care about, what decision they own.
- Write the main message in one sentence before choosing any chart (the "big idea").
- Structure: setup (context), conflict (what changed or is at risk), resolution (recommended action).
- One chart, one point; use the title to state it and color to highlight it.
- Order charts to build the argument; move supporting detail to an appendix.
- End with a specific, measurable call to action.
| Part | Question it answers | Example |
| --- | --- | --- |
| Context | Where are we? | Orders grew steadily all year |
| Conflict | What changed? | Medan orders dropped 30 percent in Q4 |
| Resolution | What should we do? | Restore the Medan courier partner by January |
? What is the difference between a chart title that states a topic and one that states an insight?
= A topic title only names the subject, such as "Monthly sales 2024"; an insight title states the takeaway, such as "Sales fell 15% after the price increase in May", so the reader knows what to see before studying the chart.
```python
import matplotlib.pyplot as plt

quarters = ["Q1", "Q2", "Q3", "Q4"]
medan = [150, 155, 160, 112]
others = [400, 420, 440, 455]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.plot(quarters, others, color="#c8c8c8", linewidth=2, label="Other cities (avg)")
ax.plot(quarters, medan, color="#d62728", linewidth=3, label="Medan")
ax.annotate("Courier partner left", xy=(3, 112), xytext=(1.6, 200), arrowprops={"arrowstyle": "->"})
ax.set_title("Medan orders fell 30% in Q4 after the courier change: restore delivery by January")
ax.set_ylabel("Orders")
ax.legend(frameon=False)
ax.spines[["top", "right"]].set_visible(False)
plt.show()
```

###### Color, Titles and Annotation {p1}
> Use color to carry meaning: highlight the one series or bar that matters in a strong color and render everything else in grey. A title should state the insight ("Sales rebounded in April"), not just the topic ("Sales by month"). Direct labels and annotations on the chart reduce the work of matching legend to line. Check accessibility: roughly 8 percent of men have a color vision deficiency, so use colorblind-safe palettes and add a second cue such as labels or direction.
- Highlight and mute: one accent color against grey context.
- Sequential palettes for ordered values, diverging for values around a midpoint, qualitative for categories.
- Avoid red and green as the only distinguishing pair.
- Titles state the takeaway; subtitles give units and period.
- Annotate events (campaign start, outage) directly at the data point.
- Remove clutter: heavy gridlines, borders, redundant legends and chart junk.
- Maximize the data-ink ratio: delete each element (borders, background fills, tick marks, duplicate labels) and keep it out if the chart still reads correctly.
```python
import matplotlib.pyplot as plt

cities = ["Jakarta", "Bandung", "Surabaya", "Medan"]
orders = [420, 310, 280, 150]
colors = ["#d62728" if c == "Medan" else "#c8c8c8" for c in cities]   # highlight one bar

fig, ax = plt.subplots()
bars = ax.bar(cities, orders, color=colors)
ax.set_title("Medan lags the other cities by 50 percent")      # insight as title
ax.bar_label(bars)                                            # direct value labels
ax.spines[["top", "right"]].set_visible(False)                # remove clutter
plt.show()
```

###### Distributions, Relationships and Composition {p1}
> Beyond simple bars and lines, three question types need their own charts. Distribution charts show how values spread: histograms count values per bin and box plots summarize median, quartiles and outliers across groups. Relationship charts, mainly scatter plots, show how two numeric variables move together, and a trend line helps but does not prove cause. Composition charts show how a total divides, with stacked bars preferred over pies when there are many parts or several groups.
- Histogram: choose bin width carefully; too few bins hide shape, too many add noise.
- Box plot: line is the median, box is Q1 to Q3, whiskers and dots show range and outliers.
- Scatter plot: overplotting hides density; use transparency (`alpha`) or hexbin for large data.
- Correlation shown in a scatter is not causation.
- Stacked bars compare totals well but make the upper segments hard to compare.
- 100 percent stacked bars show composition change when totals differ.
```python
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
price = rng.normal(50, 10, 300)
qty = 100 - price + rng.normal(0, 8, 300)       # inverse relationship plus noise

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3))
ax1.hist(price, bins=20)                         # distribution of one variable
ax1.set_title("Price distribution")
ax2.scatter(price, qty, alpha=0.4)               # relationship, transparent points
ax2.set_title("Higher price, lower quantity")
plt.tight_layout()
plt.show()
```

###### Gestalt Principles of Visual Perception {p1}
> Gestalt principles describe how people automatically group what they see into patterns. Designers use them to make related elements read as a group without extra lines or labels. Proximity: objects close together are seen as a group, so bars for the same category should sit together. Similarity: objects with the same color, shape or size are seen as related, so one category should keep one color across charts. Enclosure: objects inside a shaded area or border belong together, useful for highlighting a period. Closure: the eye completes incomplete shapes, so charts do not need heavy borders. Continuity: the eye follows smooth paths, so a line or aligned elements are read in sequence. Connection: objects linked by a line are seen as related, stronger than proximity or similarity. The common mistake is using these cues accidentally, for example a random color match that suggests a relationship that does not exist.
- Proximity: place things that should be compared close together; add space between unrelated groups.
- Similarity: consistent color or shape for the same category across every chart.
- Enclosure: a light shaded band marks a period or group (for example a promotion).
- Closure: remove chart borders and backgrounds; the eye still sees the chart area.
- Continuity: align elements and sort bars so the eye moves smoothly.
- Connection: lines connecting points (line charts, slope charts) show they belong together.
| Principle | Viewer sees | Use it to |
| --- | --- | --- |
| Proximity | Close objects as a group | Group related bars |
| Similarity | Same color or shape as related | Tie a category across charts |
| Enclosure | Objects in a shaded area as a set | Highlight a time period |
| Closure | Incomplete shapes as whole | Drop unnecessary borders |
| Continuity | Smooth paths as one | Align and sort elements |
| Connection | Linked objects as related | Line and slope charts |
? Which Gestalt principle explains why a shaded band behind March to May makes those months read as one period?
= The principle of **enclosure** (common region): elements enclosed in the same area are perceived as a group.
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]
sales = [100, 104, 130, 138, 135, 108, 106]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.axvspan(1.5, 4.5, color="#f2f2f2")                         # enclosure: the promotion period
ax.plot(months, sales, color="#1f77b4", marker="o")           # connection: points joined by a line
ax.text(3, 142, "Promotion", ha="center", color="#555555")
ax.spines[["top", "right"]].set_visible(False)                # closure: no full border needed
ax.set_title("Sales rose during the March to May promotion")
plt.show()
```

###### Preattentive Attributes {p1}
> Preattentive attributes are visual properties the brain processes in a fraction of a second, before conscious attention. They include color (hue and intensity), size, position, orientation, shape, length, width, enclosure and added marks. Because they are noticed instantly, they are the most powerful tool for directing the viewer's eye to the key message: one red bar among grey bars is found immediately, while one specific bar among many colored bars requires searching. They also have limits: using several attributes at once, or highlighting everything, cancels the effect. Use them sparingly and purposefully, ideally one attribute for the main point. The common mistake is decorating every series with a different bright color so nothing stands out.
- Common attributes: color hue, color intensity, size, position, orientation, shape, length, enclosure, bold text.
- Highlight one item with a strong attribute and push everything else to the background (grey, thin).
- Color intensity and size can encode order (more or less), hue cannot.
- Combine with text: bold the key number in the title or annotation.
- Too many highlights compete; if everything stands out, nothing does.
- Check the highlight still works in grayscale and for colorblind readers.
| Attribute | Good for |
| --- | --- |
| Color hue | Making one category stand out |
| Color intensity | Showing more or less |
| Size | Emphasizing magnitude or importance |
| Position | Grouping and ordering |
| Enclosure | Marking a region or period |
| Bold or added marks | Pointing at a key value or text |
? Why does a single colored bar among grey bars work better than giving every bar its own color?
= Color is a preattentive attribute, so a single highlighted bar pops out instantly and directs attention to the point. When every bar has its own color nothing stands out, the reader must decode a legend and the chart becomes noisy.
```python
import matplotlib.pyplot as plt

products = ["A", "B", "C", "D", "E", "F"]
returns = [2.1, 1.8, 6.4, 2.3, 1.9, 2.0]

fig, (busy, focused) = plt.subplots(1, 2, figsize=(9, 3))
busy.bar(products, returns, color=["C0", "C1", "C2", "C3", "C4", "C5"])     # nothing stands out
busy.set_title("Return rate by product")

colors = ["#d62728" if r == max(returns) else "#c8c8c8" for r in returns]
focused.bar(products, returns, color=colors)                               # one preattentive cue
focused.set_title("Product C returns are 3x the others")
plt.tight_layout()
plt.show()
```

###### Design Principles for Communicating with Data {p1}
> Good chart design borrows from general visual design. Visual hierarchy tells the viewer what to read first: the title and key number are largest and darkest, supporting details smaller and lighter. Alignment and consistent spacing make a chart or dashboard look orderly and easy to scan; align text left and line up elements on a grid. White space separates groups and gives the eye room, so do not fill every gap. Contrast draws attention to what matters. Consistency (the same fonts, colors and formats for the same things) reduces mental effort. Accessibility makes the chart usable by everyone: sufficient contrast, readable font sizes, and color not used as the only cue. Design for the audience: a chart that is clear to you may not be to them, so test it with someone from the target group. The common mistake is treating design as decoration added at the end rather than part of the message.
- Visual hierarchy: size, weight and position signal what to read first.
- Alignment: left-align titles and text; line up charts on a grid.
- White space: separates sections and reduces clutter.
- Contrast: strong for the key element, weak for context.
- Consistency: same color for the same category, same number format everywhere.
- Accessibility: readable fonts, high contrast, labels in addition to color; test with a real viewer.
| Principle | Applied to a chart |
| --- | --- |
| Hierarchy | Insight title large, subtitle smaller, footnote smallest |
| Alignment | Title, subtitle and axis labels share a left edge |
| White space | Margins around the plot, gap between panels |
| Contrast | Key series dark, others light grey |
| Consistency | One palette and number format across the report |
| Accessibility | Font of 10 pt or larger, colorblind-safe palette |
? How does a left-aligned title help the viewer read a chart faster?
= People in left-to-right languages scan from the top left in a Z or F pattern, so a left-aligned title is read first and sets up the message before the eye moves into the chart, with no hunting for a centered heading.
```python
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
signups = [1200, 1250, 1180, 1600, 1720, 1810]

fig, ax = plt.subplots(figsize=(7, 4))
fig.subplots_adjust(top=0.8)                                       # white space for the header
fig.text(0.125, 0.93, "Sign-ups up 50% since the April referral launch",
         fontsize=14, weight="bold", ha="left")                     # hierarchy: insight first
fig.text(0.125, 0.87, "Monthly new accounts, 2024", fontsize=10, color="#666666", ha="left")
ax.plot(months, signups, color="#1f77b4", linewidth=2.5)
ax.set_ylim(0, 2000)
ax.spines[["top", "right"]].set_visible(False)
ax.tick_params(colors="#666666")                                   # low contrast for context
fig.text(0.125, 0.02, "Source: product database, extracted 2024-07-01", fontsize=8, color="#888888")
plt.show()
```

#### Structured Query Language (SQL) Fundamentals {p1}
> Shared course (Foundation level). It is mapped in full under the Data Scientist path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-structured-query-language-sql-fundamentals

#### Getting Started with Python Programming {p1}
> Shared course (Foundation level). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-getting-started-with-python-programming

#### Data Analysis for Beginners {p1} {#course-data-analysis-for-beginners}
> A beginner path through the analysis process using spreadsheets, SQL, Looker Studio and Orange. After it you can frame a business question, clean data, analyze it, build a dashboard and try a simple prediction. (Beginner level.)
- The process: define the business problem, prepare and clean data, analyze and visualize, then predict.
- A well-formed problem names the metric, scope and decision it supports.
- Spreadsheets and SQL cover most cleaning and aggregation; Looker Studio presents results; Orange offers no-code ML.
- Every step should be reproducible: keep raw data, saved queries and notes on each change.
- Insight means a recommendation backed by evidence, not a pile of charts.
- **Final project:** a complete data analysis for a business case, from question to recommendation.
? What makes a business question answerable with data?
= It is specific, tied to a decision, and maps to data that exists or can be collected with a measurable outcome and timeframe, for example "Which product category had the largest drop in repeat purchases last quarter?" rather than a vague "How are we doing?"

##### Data Analysis Foundations {p1}
> This module explains what data analysis is, what an analyst does, and the main types of analysis. It also introduces the data types and the first tools you will use. The sub-topics move from the role and the four analysis levels, to the types of data, to the tool stack from spreadsheets up to SQL and BI.
- Descriptive, diagnostic, predictive and prescriptive analysis answer what, why, what next and what to do.
- Analysts translate between business and data: questions in, insights and recommendations out.
- Data types (numeric, categorical, date) determine which operations make sense.
- Spreadsheets are the entry tool; SQL and BI tools scale it.
- The analysis process is iterative: findings often change the question.
- Communication is half the job: a correct result nobody understands has no impact.
| Formula | What it returns |
| --- | --- |
| `=SUM(B2:B100)` | Total of the range |
| `=AVERAGEIF(A:A,"Jakarta",B:B)` | Average of column B where column A is "Jakarta" |
| `=COUNTA(C2:C100)` | Number of non-empty cells |

###### Data as a Business Asset {p1}
> In the digital era almost every action leaves data behind: purchases, clicks, deliveries, payments and messages. Treated well, that data is an asset like money or equipment: it helps a business understand customers, spot problems early, measure what works and find new opportunities. Companies use it to set prices, plan stock, target marketing, detect fraud and improve products. Like any asset it has costs and risks: storing it, keeping it accurate and protecting it. Data creates value only when someone turns it into a decision; data that is collected but never used is just cost. The common mistake is collecting everything "just in case" without a question it will answer.
- Data is recorded facts; information is data organized with context; insight is what the information means for a decision.
- Businesses use data to understand customers, improve operations, reduce risk and measure results.
- Data-driven decisions replace guesses with evidence and make it possible to check whether a change worked.
- Examples: stock planning from sales history, fraud alerts from payment patterns, product changes from usage data.
- Data has a cost (storage, cleaning, security) and value only when it changes an action.
- Poor-quality or misused data is a liability that can lead to wrong decisions and legal trouble.
| Area | Example use of data |
| --- | --- |
| Marketing | Target promotions to customers likely to respond |
| Operations | Plan stock from past sales and seasonality |
| Finance | Detect unusual transactions |
| Product | See which features customers actually use |
? Give an example from a shop where data could change a decision.
= Sales data might show that a product sells out every Friday, so the shop increases Friday stock or reorders earlier; or it might show a slow item that should be discounted or dropped, changing purchasing decisions based on evidence instead of gut feel.
```sql
-- A simple question that turns stored data into a decision: which products need restocking?
SELECT product_id,
       SUM(quantity)                AS sold_last_30d,
       MAX(stock_on_hand)           AS stock_now
FROM sales
WHERE sale_date >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY product_id
HAVING MAX(stock_on_hand) < SUM(quantity) / 2;   -- less than about two weeks of stock left
```

###### The Data Life Cycle {p1}
> Data passes through a life cycle from the moment it is planned to the moment it is deleted. A common version has six stages: plan (decide what data is needed, who owns it and how it will be managed), capture (collect it from systems, forms, sensors or external sources), manage (store, secure and maintain it), analyze (use it to answer questions), archive (move data no longer in active use to cheaper storage) and destroy (delete it securely when it is no longer needed or allowed). The life cycle is about the data itself, while the analysis process is about a project that uses it. Each stage has its own risks: poor planning yields useless data, weak management leaks it, and never destroying it breaks privacy rules. The common mistake is keeping personal data forever.
- Plan: define what to collect, why, its format, owner and retention period.
- Capture: collect from apps, forms, transactions, sensors, partners or public sources.
- Manage: store securely, back up, control access and keep it accurate.
- Analyze: use the data to answer business questions.
- Archive: move old data to cheaper storage while keeping it retrievable.
- Destroy: securely delete data past its retention period or when consent is withdrawn.
| Stage | Key question |
| --- | --- |
| Plan | What do we need and why? |
| Capture | Where and how is it collected? |
| Manage | Is it stored safely and kept accurate? |
| Analyze | What does it tell us? |
| Archive | Do we still need it handy? |
| Destroy | Is it time to delete it securely? |
? Why is the destroy stage important for customer data?
= Keeping personal data longer than needed increases the risk and impact of breaches and can break privacy laws and retention policies. Securely deleting it when it is no longer needed reduces liability and respects customers' rights.
```sql
-- Archive and destroy stages expressed as scheduled housekeeping queries
INSERT INTO orders_archive
SELECT * FROM orders WHERE order_date < CURRENT_DATE - INTERVAL '3 years';     -- archive

DELETE FROM orders WHERE order_date < CURRENT_DATE - INTERVAL '3 years';          -- keep active table small

DELETE FROM marketing_contacts WHERE consent_withdrawn = TRUE;                    -- destroy when consent ends
```

###### The Analyst's Role and the Analysis Process {p1}
> A data analyst turns business questions into evidence-based answers. The work follows a loop: define the problem, collect and prepare data, clean it, analyze and visualize, then communicate a recommendation and follow up on the result. Analysts sit between stakeholders who know the business and data that holds the facts, so listening and translating are as important as technical skill. The common mistake is starting with the data or the tool instead of the decision that needs support.
- Stakeholders bring a problem; the analyst brings a precise question and the evidence.
- Core skills: spreadsheets, SQL, statistics basics, visualization and storytelling.
- Deliverables vary: one-off analysis, recurring report, dashboard or model.
- Agree on definitions (what counts as an active customer) before computing anything.
- Document assumptions and limitations alongside every result.
- Follow up: check whether the recommendation was acted on and what happened.
| Step | Output |
| --- | --- |
| Define the problem | Question, metric, decision |
| Prepare data | Extract with documented source |
| Clean data | Trusted dataset and change log |
| Analyze and visualize | Findings and charts |
| Communicate | Recommendation with evidence |

###### Descriptive, Diagnostic, Predictive and Prescriptive Analysis {p1}
> The four kinds of analysis answer increasingly hard questions. Descriptive analysis says what happened (revenue fell 8 percent), diagnostic says why (the drop is concentrated in one region), predictive estimates what will happen next, and prescriptive recommends what to do about it. Beginners spend most of their time on the first two, and that is enough to solve many business problems. Do not jump to prediction before you can describe and explain the past.
- Descriptive: totals, averages, trends, rankings.
- Diagnostic: segment, compare periods and drill down to find drivers.
- Predictive: use patterns in history to estimate future or unknown values.
- Prescriptive: choose an action, often via experiments or optimization.
- Correlation found in diagnostics suggests a cause but does not prove it.
- Match the level of analysis to the decision at hand.
| Type | Question | Example |
| --- | --- | --- |
| Descriptive | What happened? | Monthly revenue |
| Diagnostic | Why? | Drop is only in new customers |
| Predictive | What next? | Churn probability |
| Prescriptive | What should we do? | Target the discount to at-risk users |

###### Analytical Thinking {p1}
> Analytical thinking is the habit of breaking a problem into parts, looking for patterns and causes, and reaching conclusions supported by evidence. It has several components: visualization (picturing the problem and its parts), strategy (planning the approach before diving in), problem orientation (keeping the real problem in view), correlation (spotting relationships between variables) and big-picture plus detail-oriented thinking (seeing both the overall context and the specifics). Analysts also ask "why" repeatedly to reach the root cause instead of stopping at a symptom. The five whys technique and a simple driver tree are practical tools. The common mistake is jumping to the first plausible explanation and looking only for evidence that confirms it.
- Break the problem into smaller parts and tackle them one at a time.
- Look for patterns and relationships, but test whether they are real and not coincidence.
- Ask "why" up to five times to move from a symptom to a root cause.
- Balance the big picture (business context) with details (data quality, definitions).
- Look for evidence that could prove your idea wrong, not only evidence that supports it.
- Write down assumptions so they can be checked.
| Component | What it means |
| --- | --- |
| Visualization | Picture the problem, draw it out |
| Strategy | Plan the approach and the data needed |
| Problem orientation | Keep the actual problem in focus |
| Correlation | Spot relationships between factors |
| Big picture and detail | See the context and the specifics |
? A shop's sales fell. Ask "why" three times to move toward a root cause.
= Why did sales fall? Fewer customers visited. Why fewer visitors? Online traffic dropped. Why did traffic drop? A promotion ended and the shop stopped posting on social media, suggesting a root cause to test and fix.
```text
Five whys: "Online sales fell 15% in March"
Why? Fewer orders were completed.
Why? Many customers abandoned checkout.
Why? Checkout errors rose after the March 3 app update.
Why? The new payment page fails on older Android versions.
Why? The update was not tested on those versions.
Root cause: missing test coverage for older devices, not "customers lost interest".
```

###### Data Types and Variables {p1}
> Every column has a type that decides which operations are meaningful. Numeric data supports arithmetic; categorical data (city, plan) supports counting and grouping; dates support ordering and intervals; text needs cleaning before use. Numeric data splits further into discrete counts and continuous measurements. Treating a category code such as a postal code as a number is a classic error, since averaging it has no meaning.
- Numeric: discrete (counts) or continuous (price, weight); mean and sum make sense.
- Categorical: nominal (no order, like city) or ordinal (ordered, like rating).
- Date and time: store as real dates so you can filter, sort and compute intervals.
- Identifiers (customer id, postal code) are labels, not quantities.
- Boolean flags (is_returning) are useful for segmentation.
- Check the type of each column right after loading the data.
? Why is the average of postal codes meaningless even though they look like numbers?
= Postal codes are labels (nominal categorical data), not quantities; the numbers have no meaningful order or distance, so averaging them yields a code that may not exist and says nothing about where customers are. Count or group by them instead.
```sql
-- Confirm what a column actually holds before you aggregate it
SELECT
  MIN(order_date)           AS first_order,    -- date: ordering makes sense
  MAX(order_date)           AS last_order,
  AVG(amount)               AS avg_amount,     -- numeric: average is meaningful
  COUNT(DISTINCT channel)   AS channel_count   -- categorical: count unique values
FROM orders;
```

###### Spreadsheets and Basic Formulas {p1}
> Spreadsheets are the entry tool for analysis: you see the data, and formulas calculate on it directly. Learn cell references (relative `B2`, absolute `$B$2`), ranges, and conditional functions such as `SUMIF`, `COUNTIF` and `AVERAGEIF`. Lookup functions (`VLOOKUP` or `XLOOKUP`) join tables, and pivot tables summarize without formulas. Spreadsheets struggle with very large data and hidden manual edits, which is when SQL becomes the better tool.
- Absolute references (`$B$2`) stay fixed when you copy a formula; relative ones shift.
- `SUMIF`, `COUNTIF`, `AVERAGEIF` aggregate with one condition; `SUMIFS` and friends take several.
- `XLOOKUP` or `VLOOKUP` look up a value in another table by key.
- Pivot tables aggregate by rows and columns interactively.
- Keep raw data on its own sheet and calculations on another.
- Avoid merged cells and manual edits that break formulas.
| Function | Purpose |
| --- | --- |
| `=SUMIFS(C:C, A:A, "Jakarta", B:B, "Q3")` | Sum with two conditions |
| `=COUNTIF(A:A, "Jakarta")` | Count rows meeting a condition |
| `=XLOOKUP(E2, A:A, B:B)` | Find the value for a key |
| `=IFERROR(B2/C2, 0)` | Avoid divide-by-zero errors |

###### The Analyst's Tool Stack: Processing, Visualization and Machine Learning {p1}
> Analysts combine tools for three jobs. Processing tools store, clean and summarize data: spreadsheets (Google Sheets, Excel) for small data and quick work, SQL with databases or warehouses such as BigQuery for large data, and Python or R for automation and advanced analysis. Visualization tools turn results into charts and dashboards: spreadsheet charts for quick views, and BI tools such as Looker Studio, Tableau and Power BI for interactive, shareable dashboards. Machine learning tools build predictive models: no-code tools such as Orange let beginners build and evaluate models by connecting widgets, while code libraries such as scikit-learn give full control. Choose by data size, how often the work repeats and who will use the result. The common mistake is forcing one tool to do every job.
- Spreadsheets: fast, visual and familiar; limited for big data and hard to audit.
- SQL and BigQuery: query millions of rows where the data lives; queries are saved and repeatable.
- Python or R: automate cleaning, statistics and modeling beyond what spreadsheets handle.
- Looker Studio, Tableau, Power BI: dashboards with filters for business users.
- Orange: drag-and-drop machine learning for exploring data, training and testing models without code.
- scikit-learn and similar libraries: the code-based route once you need flexibility.
| Job | Beginner tool | Scales to |
| --- | --- | --- |
| Clean and summarize | Google Sheets | SQL, BigQuery, Python |
| Visualize and share | Sheets charts | Looker Studio, Tableau, Power BI |
| Predict | Orange | scikit-learn, cloud ML services |
? Which tool would you pick to share a weekly sales view with managers who do not write SQL?
= A **BI dashboard tool** such as Looker Studio, Tableau or Power BI connected to the sales data, because managers can view and filter an automatically refreshed report without writing any SQL.
```sql
-- Typical hand-off between tools: SQL (e.g. in BigQuery) prepares a small table,
-- Looker Studio charts it, and the same table can be exported to Orange for modeling.
SELECT DATE_TRUNC(order_date, WEEK) AS week,
       channel,
       COUNT(DISTINCT order_id)     AS orders,
       SUM(amount)                  AS revenue
FROM shop.orders
GROUP BY week, channel
ORDER BY week;
```

##### Framing Business Problems {p1}
> Good analysis starts from a precise problem. This module turns vague requests into measurable questions, and then into a plan. It is mostly non-technical: you learn to ask what decision is at stake, to define a metric, scope and success threshold, to decompose a broad problem into testable pieces, and to agree on scope and data availability with stakeholders.
- Ask why the question matters and what decision will change with the answer.
- Define the metric, time window, segment and success threshold.
- Break a broad problem into a tree of smaller, testable questions.
- Agree on scope and data availability with stakeholders early.
- A hypothesis states what you expect to find, so the analysis can disprove it.
- Write the problem statement down and get it confirmed before opening the data.
| | Problem statement |
| --- | --- |
| **Vague** | "Sales are bad." |
| **Precise** | "Why did the monthly repeat purchase rate fall from 32% to 27% in Q3 for new customers acquired via paid ads?" |
| **Metric** | Repeat purchase rate within 30 days |
| **Data** | orders, customers, acquisition_channel |

###### From Vague Request to Precise Question {p1}
> Stakeholders usually describe symptoms ("sales are bad"), not answerable questions. Your job is to ask follow-ups until the question has a metric, a population, a time window and a comparison. Ask what decision the answer will change, what would count as a meaningful difference, and what has been tried. If no decision depends on the answer, the analysis is probably not worth doing. The common mistake is accepting the first wording and delivering an answer to the wrong question.
- Ask "what decision will this support?" and "what would you do differently if the answer is X?".
- Name the metric exactly, including numerator, denominator and time window.
- Specify the population (new customers, one country) and the comparison (versus last quarter).
- State a success threshold, for example "a drop of more than 2 points matters".
- Record the final wording and have the stakeholder confirm it.
- Revisit the question if early findings show it was off target.
- Turning data into decisions: data-driven decisions rest mainly on the numbers, while data-inspired decisions combine the data with experience and context; know which one the stakeholder needs.
| Weak question | Sharper question |
| --- | --- |
| "Why are users leaving?" | "Which user segments show the largest rise in 30-day churn since June?" |
| "Is the campaign working?" | "Did customers who saw the campaign have a higher 14-day conversion rate than a matched group?" |

###### Common Types of Business Problems {p1}
> Most business questions fall into a few recurring problem types, and recognizing the type tells you which data and method to use. Analysts commonly list six: making predictions (using past data to estimate future outcomes), categorizing things (assigning items to groups by shared traits), spotting something unusual (finding data that differs from the norm), identifying themes (grouping categories into broader patterns), discovering connections (finding how separate factors or entities relate) and finding patterns (using historical data to see trends over time). Naming the type early helps you ask the right follow-up questions and choose between a simple query, a chart or a model. The common mistake is treating every problem as a prediction problem.
- Making predictions: forecast next month's demand from past sales.
- Categorizing things: group support tickets by topic or customers by value.
- Spotting something unusual: detect a sudden spike in refunds or a fraudulent payment.
- Identifying themes: group customer feedback into themes such as delivery or price.
- Discovering connections: see how a courier delay affects repeat purchases.
- Finding patterns: identify seasonality or the time of day when orders peak.
| Problem type | Example question | Typical approach |
| --- | --- | --- |
| Making predictions | How many orders next month? | Trend, regression |
| Categorizing things | Which customers are high value? | Segmentation, classification |
| Spotting the unusual | Why did refunds spike on Tuesday? | Outlier checks, drill-down |
| Identifying themes | What do reviews complain about? | Grouping text or categories |
| Discovering connections | Do late deliveries reduce repeat orders? | Joins, comparison |
| Finding patterns | When do orders peak? | Time series, aggregation |
? Which problem type is "Why did refunds suddenly jump last week?"
= A **diagnostic** problem: it asks why something happened, looking for the cause of an unexpected change.
```sql
-- "Spotting something unusual": days where refunds exceed twice the daily average
WITH daily AS (
  SELECT refund_date, COUNT(*) AS refunds
  FROM refunds
  GROUP BY refund_date
)
SELECT refund_date, refunds
FROM daily
WHERE refunds > 2 * (SELECT AVG(refunds) FROM daily)
ORDER BY refund_date;
```

###### SMART Questions {p1}
> SMART is a checklist for writing questions that data can actually answer. A SMART question is specific (focused on one clear topic), measurable (its answer can be quantified), action-oriented (the answer leads to a possible action), relevant (it matters to the business problem) and time-bound (it covers a defined period). Good questions are also open-ended enough to produce insight and avoid leading the stakeholder toward an expected answer. Questions to avoid: leading questions that suggest the answer, closed yes or no questions that give no detail, and vague questions with no context. The common mistake is asking "Are customers happy?" instead of a question with a metric and a time frame.
- Specific: one topic, one population ("first-time buyers in Jakarta").
- Measurable: a number answers it ("repeat purchase rate").
- Action-oriented: the answer points to something the business can change.
- Relevant: tied to the business problem and the decision owner.
- Time-bound: a clear period ("in Q3 2024" or "within 30 days of first order").
- Avoid leading, closed and context-free questions.
| Not SMART | SMART |
| --- | --- |
| Are customers happy? | What share of customers rated delivery 4 or 5 stars in September 2024, by city? |
| Is the app good? | Which checkout step had the highest drop-off rate last month on Android? |
| Did the promo work? | Did 14-day conversion of promo visitors exceed non-promo visitors in October? |
? Rewrite "How can we sell more?" as a SMART question.
= "Which two actions could increase online sales of our top product category by 10% in the next quarter, based on last year's customer purchase data?", which is specific, measurable, action-oriented, relevant and time-bound.
```sql
-- SMART: "Which checkout step had the highest drop-off rate on Android in September 2024?"
SELECT step_name,
       COUNT(*)                                             AS sessions_reached,
       ROUND(100.0 * AVG(CASE WHEN dropped THEN 1 ELSE 0 END), 1) AS drop_off_pct
FROM checkout_steps
WHERE platform = 'android'
  AND event_date >= DATE '2024-09-01' AND event_date < DATE '2024-10-01'
GROUP BY step_name
ORDER BY drop_off_pct DESC;
```

###### Metrics, KPIs and Hypotheses {p1}
> A metric is a defined, measurable quantity; a KPI is a metric tied to a business goal. A good metric has an unambiguous formula (repeat purchase rate = customers with a second order within 30 days divided by new customers), a time window and an owner. A hypothesis is a testable statement ("the drop is concentrated in paid-ad customers") that the analysis can confirm or reject. Beware vanity metrics such as total page views, which grow without reflecting business value.
- Write the formula, filters and time grain for every metric; ambiguity causes conflicting numbers.
- Distinguish leading indicators (early signals) from lagging ones (final results).
- Ratios and rates compare fairly across groups of different size.
- Pair a metric with a guardrail so improving one does not hurt another (conversion and refund rate).
- A hypothesis should be falsifiable: say what result would prove it wrong.
- Choose few metrics: too many dilute focus.
```sql
-- Metric definition made explicit: 30-day repeat purchase rate of new customers
SELECT
  COUNT(DISTINCT CASE WHEN second_order_date <= first_order_date + INTERVAL '30 days'
                      THEN customer_id END) * 1.0
  / COUNT(DISTINCT customer_id) AS repeat_rate_30d
FROM customer_orders
WHERE first_order_date >= DATE '2024-07-01'
  AND first_order_date <  DATE '2024-10-01';
```

###### Breaking Problems into Questions and Scoping {p1}
> Broad problems are too big to answer directly, so decompose them into a tree. "Why did revenue fall?" splits into traffic, conversion and average order value, and each splits further by channel, region or product. Each leaf becomes a small question you can answer with data. Then scope the work: confirm which data exists, how fresh and complete it is, how long the analysis may take, and who needs the answer. Scope that is agreed early prevents endless revisions.
- Use a driver tree: revenue = visitors x conversion rate x average order value.
- Prioritize branches by likely impact and ease of checking.
- Check that the data for each branch exists before promising an answer.
- Write what is in scope, out of scope and the delivery date.
- Share a short plan with stakeholders before starting.
- Keep a list of assumptions and open questions.
- Structured thinking: recognize the problem, organize the information, find gaps and opportunities, then list options before diving into data.
- Scope of work (SoW): an agreed document listing deliverables, milestones, timeline, data sources, what is out of scope and how results will be reported.
| Branch | Question | Data needed |
| --- | --- | --- |
| Traffic | Did visits drop? | sessions by channel |
| Conversion | Did fewer visits convert? | sessions, orders |
| Order value | Did baskets get smaller? | orders, items |

##### Preparing Data for Analysis {p1}
> Collecting and structuring data so it is usable: sources, formats and loading. This module covers where data comes from, how to shape it into an analysis-ready layout, how to pull only what you need with SQL, and how to document it so others can trust it.
- Identify sources (databases, exports, APIs, surveys) and check licensing and privacy.
- Prefer one row per record and one column per variable.
- Use SQL to extract only the needed columns and dates.
- Keep a data dictionary describing every column.
- Save the extraction query so the dataset can be rebuilt on demand.
- Treat personal data carefully: minimize, anonymize and restrict access.
```sql
SELECT order_id, customer_id, order_date, amount, channel
FROM orders
WHERE order_date >= DATE '2024-07-01'
  AND order_date <  DATE '2024-10-01';
```

###### Data Sources, Formats and Privacy {p1}
> Analysis data arrives from databases, spreadsheet exports, CSV and JSON files, APIs and surveys. Each has a format and caveats: CSV has no types, JSON can be nested, survey data has response bias, and exports can be stale. Before using a source, check who owns it, how fresh it is, what it excludes, and whether you may use it. Personal data brings legal and ethical limits, so request only the fields you need and avoid sharing identifiable information.
- CSV is universal but untyped: encodings, delimiters and date formats vary.
- JSON is nested and flexible; flatten it to a table before analysis.
- Databases hold the freshest data; exports are snapshots that can go out of date.
- Record source, extraction date and any filters applied.
- Check licensing and terms for external datasets.
- Minimize personal data and mask or aggregate it when possible.
? Why should you record the extraction date of an exported file?
= Exports are snapshots: data in the source keeps changing, so the extraction date tells you how current the data is, explains differences from later pulls and lets you reproduce or refresh the analysis.
| Source | Strength | Caution |
| --- | --- | --- |
| Database | Fresh, queryable | Needs access, schema knowledge |
| CSV export | Easy to share | No types, goes stale |
| API | Programmatic, current | Rate limits, nested JSON |
| Survey | Captures opinions | Sampling and response bias |

###### Bias and Credibility in Data {p1}
> Before trusting a dataset, check whether it is biased and whether it is credible. Bias is a systematic error that pushes results in one direction. Sampling bias happens when the sample does not represent the population (surveying only app users about all customers); observer bias when people record the same thing differently; interpretation bias when ambiguous results are read to fit expectations; confirmation bias when you look only for evidence that supports what you already believe. Credibility can be checked with the ROCCC test: reliable, original, comprehensive, current and cited. Good data sources pass all five; bad ones are inaccurate, incomplete, outdated or of unknown origin. The common mistake is assuming a large dataset cannot be biased.
- Sampling bias: the data overrepresents some groups; fix with better or random sampling, or weighting.
- Observer bias: different people measure or record differently; fix with clear definitions.
- Interpretation and confirmation bias: decide the analysis and success criteria before looking at results.
- Reliable: accurate, complete and unbiased; Original: from the primary source or validated against it.
- Comprehensive: has the fields and coverage the question needs; Current: recent enough.
- Cited: the source, collector and date are known so others can check them.
| ROCCC check | Good sign | Warning sign |
| --- | --- | --- |
| Reliable | Consistent, plausible values | Many errors or gaps |
| Original | First-party or official source | Unknown copy of a copy |
| Comprehensive | All needed segments and fields | Key region missing |
| Current | Covers the recent period | Years old |
| Cited | Named source and date | No source given |
? A satisfaction survey was sent only to customers who ordered more than five times. What bias does it have?
= **Sampling (selection) bias**: only loyal, frequent customers were surveyed, so the results overstate satisfaction and miss the views of occasional or lost customers.
```sql
-- Check representativeness: compare the sample's mix with the full customer base
SELECT 'all customers' AS dataset, city, ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1) AS pct
FROM customers GROUP BY city
UNION ALL
SELECT 'survey respondents', c.city, ROUND(100.0 * COUNT(*) / SUM(COUNT(*)) OVER (), 1)
FROM survey_responses s JOIN customers c ON c.id = s.customer_id
GROUP BY c.city
ORDER BY city, dataset;
```

###### Privacy, Ethics and Data Security {p1}
> Analysts handle data about real people, so ethics and security are part of the job. Data ethics principles include ownership (people own their personal data), transaction transparency (they can know how it is processed), consent (they agree to how it is used), currency (they know about financial transactions involving their data), privacy (their identity is protected) and openness (data is shared responsibly). Privacy laws such as GDPR and Indonesia's personal data protection law set legal duties. Security protects data from unauthorized access, change or loss: limit access to those who need it, protect files with passwords and sharing settings, encrypt sensitive data, and never share raw personal data when an aggregate will do. The common mistake is sharing a spreadsheet link set to "anyone with the link can view" that contains customer phone numbers.
- Collect and keep only the personal data you need (minimization) and only for the agreed purpose.
- Anonymize or pseudonymize: remove names, mask phone numbers, aggregate small groups.
- Respect consent and retention rules; delete data when it is no longer allowed.
- Access control: share with specific people, view-only where possible; review access regularly.
- Protect sheets and ranges, use strong passwords and two-factor authentication, and encrypt sensitive files.
- Report suspected leaks immediately according to company policy.
| Principle | Meaning |
| --- | --- |
| Consent | People agree to how their data is used |
| Privacy | Identity and personal details are protected |
| Transparency | People can know how their data is processed |
| Security | Only authorized people can access or change data |
| Minimization | Keep only what is needed |
? Why is aggregated data by city usually safer to share than a customer-level export?
= Aggregated totals contain no individual names, contacts or transactions, so they reveal much less about specific people and greatly reduce privacy risk if leaked, while still answering most business questions. Very small groups can still identify people, though, so suppress tiny counts.
```sql
-- Share an aggregate and a masked view instead of raw personal data
CREATE VIEW customer_summary AS
SELECT city,
       COUNT(*)            AS customers,
       ROUND(AVG(age), 1)  AS avg_age
FROM customers
GROUP BY city
HAVING COUNT(*) >= 10;                                   -- hide tiny groups that could identify people

CREATE VIEW customers_masked AS
SELECT id,
       LEFT(phone, 4) || '****' || RIGHT(phone, 2) AS phone_masked,
       city
FROM customers;
-- GRANT SELECT ON customer_summary TO analyst_role;     -- access only to what is needed
```

###### Storing and Organizing Data {p1}
> Where and how data is stored affects whether it can be found, trusted and shared. Small datasets may live in spreadsheets or files on a shared drive; larger or shared data belongs in a database or a cloud data warehouse such as BigQuery, which keeps one current version that many people can query. Data can be stored in a central place or distributed across systems, and in cloud or on-premises servers. Whatever the storage, organize it: a clear folder structure, consistent file naming (project, content, date, version), one source of truth instead of many copies, and regular backups. Good organization makes work easy to find and reproduce; bad organization produces "final_v2_really_final.xlsx". The common mistake is emailing copies of a file so nobody knows which one is current.
- Files and spreadsheets: simple, good for small and personal work.
- Databases and warehouses (BigQuery): large, shared, queryable data with access control.
- Cloud storage is accessible anywhere; on-premises storage is managed in-house.
- File naming convention: project, content, date in `YYYYMMDD` and version, no spaces (`sales_q3_20241005_v02.csv`).
- Folder structure: separate raw, cleaned, analysis and output folders.
- Keep one source of truth, back up regularly and archive old versions instead of deleting blindly.
| Storage | Good for | Watch out for |
| --- | --- | --- |
| Spreadsheet file | Small, quick work | Many copies, manual edits |
| Shared drive folder | Team files | Naming and version chaos |
| Database | Operational data | Needs SQL and access rights |
| Cloud warehouse (BigQuery) | Large analytical data | Query cost, permissions |
? Why does a date in `YYYYMMDD` format at the start of the date part make file lists sort correctly?
= File names sort as text, character by character; putting the year first, then month, then day means alphabetical order is the same as chronological order, whereas formats like `DDMMYYYY` mix up months and years.
```text
project_sales_analysis/
  01_raw/        orders_export_20241005.csv          (never edited)
  02_clean/      orders_clean_20241005_v01.csv
  03_analysis/   repeat_rate_by_channel_20241006_v02.sql
  04_output/     sales_report_q3_20241010_v01.pdf
  README.md      purpose, sources, how to refresh, naming rules
```

###### Relational Databases: Tables, Keys and Relationships {p1}
> A relational database stores data in several tables that are linked to each other. Each table holds one kind of thing (customers, orders, products), with rows as records and columns as fields. A primary key is a column whose value uniquely identifies each row, such as `customer_id`. A foreign key is a column in one table that refers to the primary key of another, such as `orders.customer_id`, which is how tables are connected. Splitting data this way avoids repeating customer details on every order and keeps it consistent. To answer questions that need several tables you join them on these keys. The relationships are usually one-to-many (one customer, many orders) or many-to-many through a linking table (orders and products through order items). The common mistake is joining on a column that is not unique and multiplying rows.
- Table: one entity; row: one record; column: one attribute (field).
- Primary key: unique and never empty; identifies each row.
- Foreign key: refers to another table's primary key and links the tables.
- One-to-many: a customer has many orders; many-to-many needs a linking table.
- `JOIN ... ON a.key = b.key` combines tables; `LEFT JOIN` keeps rows without a match.
- After a join, check that the row count is what you expect.
| Table | Primary key | Foreign key |
| --- | --- | --- |
| customers | customer_id | none |
| orders | order_id | customer_id references customers |
| order_items | order_id + product_id | order_id, product_id |
| products | product_id | none |
? Why is the customer's city stored in the customers table rather than on every order?
= Normalization: the city belongs to the customer, so storing it once avoids repeating it on every order, which wastes space and risks inconsistencies when the customer moves or one copy is misspelled. Orders link to it through the customer key.
```sql
-- Link three tables through their keys to get revenue per city and product category
SELECT c.city,
       p.category,
       SUM(oi.quantity * oi.unit_price) AS revenue
FROM orders o
JOIN customers   c  ON c.customer_id = o.customer_id     -- foreign key -> primary key
JOIN order_items oi ON oi.order_id   = o.order_id
JOIN products    p  ON p.product_id  = oi.product_id
GROUP BY c.city, p.category
ORDER BY revenue DESC;
```

###### Structuring Data: One Row per Record {p1}
> Analysis tools expect tidy data: each row is one record, each column is one variable, and each cell holds one value. Reports designed for reading often break this, with months as columns, merged header cells, subtotals mixed into the data and several values packed in one cell. Restructure these before analysis, because formulas, pivot tables and SQL all depend on a clean grid. Decide what one row represents (an order, an order line, a customer-day) and keep it consistent.
- One header row with unique, descriptive column names, no merged cells.
- Remove subtotals and notes from inside the data range.
- Split packed values ("Jakarta, ID") into separate columns.
- Use consistent formats for dates, currency and categories.
- Name columns in `snake_case` without spaces or special characters.
- Define the grain of the table (what one row means) and write it in the data dictionary.
| Messy layout | Tidy layout |
| --- | --- |
| Columns Jan, Feb, Mar with sales in cells | Columns month and sales, one row per month |
| Subtotal rows inside the table | Totals computed afterwards |
| "Jakarta, ID" in one cell | `city` and `country` columns |

###### Extracting Data with SQL {p1}
> SQL lets you pull exactly the data an analysis needs from a database instead of copying whole tables. Select only the required columns, filter dates in the `WHERE` clause with a half-open range (`>=` start and `<` next period start) so no timestamps are missed, and join tables on their keys to combine facts with descriptions. Saving the query makes the extraction repeatable and reviewable.
- Select named columns, not `*`, to cut size and avoid surprises.
- Filter early: `WHERE order_date >= ... AND order_date < ...` handles timestamps correctly.
- `JOIN` combines tables on keys; `LEFT JOIN` keeps rows with no match.
- Use aliases for readability and `LIMIT` while exploring.
- Check row counts after joins: unexpected growth means a duplicate key.
- Save queries in version control or a shared folder with a clear name and date.
```sql
SELECT o.order_id,
       o.order_date,
       o.amount,
       c.city,
       c.signup_date,
       o.channel
FROM orders o
JOIN customers c ON c.id = o.customer_id          -- attach customer attributes
WHERE o.order_date >= DATE '2024-07-01'
  AND o.order_date <  DATE '2024-10-01'           -- half-open range: no missed timestamps
ORDER BY o.order_date;
```

###### Documenting Data: Dictionaries and Lineage {p1}
> A data dictionary lists every column with its name, type, meaning, allowed values and source. Without one, people guess what `status = 3` or `amount` (before or after tax) means and reach different answers. Lineage records where the data came from and what was done to it. Together they make the analysis understandable and reproducible, and they let a colleague pick up your work.
- For each column write: name, type, definition, units, allowed values, example.
- Note known quirks: "amount includes tax before 2023".
- Record source system, extraction query and date.
- Keep the dictionary next to the data and update it when things change.
- Use consistent naming so the dictionary stays short.
- Link the dictionary from the final report.
- Metadata is data about data: descriptive (what it is: title, description, author), structural (how it is organized: tables, columns, relationships) and administrative (source, owner, date, access rights).
- Metadata is the bridge to understanding a dataset; check it before analysis to confirm the data fits the question.
| Column | Type | Meaning | Notes |
| --- | --- | --- | --- |
| `order_id` | integer | Unique order | Primary key |
| `amount` | numeric | Order value in IDR | Includes tax |
| `channel` | text | Acquisition channel | paid, organic, referral |

##### Cleaning Data {p1}
> Cleaning fixes errors so results can be trusted. This module covers finding problems, handling missing values, removing duplicates, standardizing text and formats, and dealing with outliers, all while keeping the raw data and a log of every change. The sub-topics give you a repeatable checklist.
- Find problems first: blanks, duplicates, inconsistent labels, impossible values.
- Standardize text (trim, case) and formats (dates, currency).
- Decide per column: delete, fill or flag missing values.
- Keep the raw data and log every change.
- Cleaning decisions affect results, so state them in the report.
- Re-check after cleaning: row counts and totals should reconcile with the source.
? Why not simply delete all rows with missing values?
= Deleting can throw away a large part of the data and bias the result if values are not missing at random, for example if a group of customers often skips a field. Investigate why data is missing first, then decide whether to delete, impute, or flag the values.
```sql
SELECT
  customer_id,
  TRIM(LOWER(city))        AS city,
  COALESCE(amount, 0)      AS amount     -- document this assumption
FROM orders
WHERE amount IS NULL OR amount >= 0;      -- drop impossible negatives
-- Detect duplicates
-- SELECT order_id, COUNT(*) FROM orders GROUP BY order_id HAVING COUNT(*) > 1;
```

###### Cleaning Data in Google Sheets {p1}
> Clean data is data that is complete, correct and consistent; dirty data (duplicates, typos, extra spaces, mixed formats, wrong types) leads to wrong totals and misleading charts, so cleaning comes before any analysis. Google Sheets has menu tools and functions for most cleaning tasks on small and medium datasets. Work on a copy of the raw sheet, and do each fix in a helper column or with a menu command you can describe in your cleaning log. Use conditional formatting to make problems visible, data validation to prevent new ones, and functions to standardize text and split or combine columns. The common mistake is fixing values by hand one by one, which is slow, error-prone and impossible to repeat.
- Data > Data cleanup > Remove duplicates and Trim whitespace handle the most common issues.
- `=TRIM()`, `=PROPER()`, `=LOWER()` and `=UPPER()` standardize text; Find and replace fixes known variants.
- Data > Split text to columns separates packed values ("Jakarta, ID"); `=CONCATENATE()` or `&` joins them.
- Format > Number sets consistent date and currency formats; `=VALUE()` and `=DATEVALUE()` convert text.
- Conditional formatting highlights blanks, duplicates and out-of-range values.
- Data validation restricts future entries to allowed values (dropdown lists, number ranges).
| Problem | Google Sheets fix |
| --- | --- |
| Duplicate rows | Data > Data cleanup > Remove duplicates |
| Extra spaces | Trim whitespace or `=TRIM(A2)` |
| Inconsistent capitals | `=PROPER(A2)` |
| Two values in one cell | Data > Split text to columns |
| Numbers stored as text | `=VALUE(A2)` |
| Invalid entries | Data validation, conditional formatting |
? Why is a helper column with `=PROPER(TRIM(B2))` better than retyping city names by hand?
= The formula applies the same rule to every row, fast and consistently, and is easy to document and repeat on new data. Retyping is slow, error-prone, and impossible to audit or reproduce.
```text
Cleaning steps on a copy of sheet "orders_raw":
1. Data > Data cleanup > Remove duplicates (data has header row)
2. Data > Data cleanup > Trim whitespace on column B (city)
3. F2: =PROPER(TRIM(B2))                     "  jakarta " -> "Jakarta" (fill down)
4. G2: =IF(D2="", "missing", VALUE(D2))      convert amounts, flag blanks
5. Select column A > Data > Split text to columns (separator: comma)
6. Format > Conditional formatting: custom formula =COUNTIF($A:$A, $A2)>1 to highlight duplicate ids
7. Record each step and the number of rows affected in the cleaning log
```

###### Profiling Data to Find Problems {p1}
> Before fixing anything, profile the data to learn what is wrong. Count rows, null rates per column, distinct values, minimum and maximum, and duplicate keys. Look at the actual values of categorical columns to spot variants such as "Jakarta", "jakarta " and "JKT". Profiling tells you where cleaning effort is needed and gives a baseline to compare against afterwards.
- Row count and distinct count of the key column show duplicates immediately.
- Null rate per column: `SUM(CASE WHEN col IS NULL THEN 1 ELSE 0 END)`.
- `SELECT col, COUNT(*) ... GROUP BY col` lists every variant of a category.
- `MIN` and `MAX` expose impossible values such as negative amounts or future dates.
- Compare against the source: totals before and after must reconcile.
- Save the profile to show what changed.
```sql
SELECT
  COUNT(*)                                       AS rows_total,
  COUNT(DISTINCT order_id)                       AS distinct_orders,   -- less than rows_total: duplicates
  SUM(CASE WHEN amount IS NULL THEN 1 ELSE 0 END) AS null_amounts,
  MIN(amount)                                    AS min_amount,        -- negative means bad data
  MAX(order_date)                                AS latest_date
FROM orders;
```

###### Handling Missing Values {p1}
> Missing values appear as NULL, empty cells or placeholders such as "N/A" and 0. Why they are missing matters: random gaps are mostly harmless, but values missing for a reason (income left blank by high earners) can bias results. Per column you can delete the rows, fill with a sensible value, or keep the gap and flag it. Deleting is simple but may remove a large share of data or a special group; filling with zero is dangerous when zero is a real value.
- Count missing values per column first; the share decides your options.
- Delete rows only when few are affected and the gaps look random.
- Fill with the median or mean for numeric columns, the mode or "Unknown" for categories.
- Add a flag column (`amount_missing`) so the fact is not lost.
- Do not fill with 0 unless zero genuinely means none.
- State every fill rule in the cleaning log.
| Option | Use when | Risk |
| --- | --- | --- |
| Delete rows | Few, random gaps | Loses data, may bias |
| Fill with median or mode | Moderate gaps | Reduces variance |
| Fill with "Unknown" | Categorical gaps | Keeps rows, adds a category |
| Flag and keep | Missingness is informative | Needs handling later |

```sql
SELECT order_id,
       COALESCE(city, 'Unknown')            AS city,              -- categorical fill
       COALESCE(amount, 0)                  AS amount_filled,
       CASE WHEN amount IS NULL THEN 1 ELSE 0 END AS amount_missing  -- keep the evidence
FROM orders;
```

###### Duplicates, Inconsistent Text and Formats {p1}
> Duplicates inflate counts and totals, and inconsistent labels split one group into several. The same city typed three ways becomes three bars in a chart. Standardize text with `TRIM`, `LOWER` and mapping tables, and convert dates and currency to one format. For duplicates, decide what makes a record unique (the order id), then keep one copy, usually the latest. Always check that totals still reconcile after removing rows.
- Find duplicate keys: `GROUP BY order_id HAVING COUNT(*) > 1`.
- Keep the latest record with `ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC)`.
- `TRIM(LOWER(city))` removes spaces and case differences.
- Map variants ("jkt", "Jakarta ") to one canonical label with a lookup table or `CASE`.
- Use one date format (ISO `YYYY-MM-DD`) and one currency.
- Compare row count and total before and after cleaning.
```sql
WITH ranked AS (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM orders
)
SELECT order_id,
       CASE WHEN TRIM(LOWER(city)) IN ('jkt', 'jakarta') THEN 'jakarta'
            ELSE TRIM(LOWER(city)) END AS city,
       amount
FROM ranked
WHERE rn = 1;                       -- keep only the latest copy of each order
```

###### Outliers and Impossible Values {p1}
> An outlier is a value far from the rest. It may be an error (a price typed with extra zeros), an impossible value (negative age) or a genuine rare event (a huge corporate order). Never delete outliers automatically: first decide which of the three it is. Errors are corrected or removed, genuine values are kept but may need robust statistics such as the median, and separate reporting. The IQR rule flags values beyond 1.5 times the interquartile range from the quartiles.
- Look at min, max and percentiles; plot a box plot or histogram.
- IQR rule: flag values below Q1 - 1.5 x IQR or above Q3 + 1.5 x IQR.
- Impossible values (negative quantity, birth year 1800) are errors by definition.
- Genuine outliers: keep them, use the median, and report with and without.
- Winsorizing (capping at a percentile) limits their influence when appropriate.
- Log the rule and the number of affected rows.
```sql
WITH bounds AS (
  SELECT PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY amount) AS q1,
         PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY amount) AS q3
  FROM orders
)
SELECT o.order_id, o.amount
FROM orders o, bounds b
WHERE o.amount > b.q3 + 1.5 * (b.q3 - b.q1)    -- unusually high: investigate, do not delete blindly
   OR o.amount < 0;                             -- impossible value
```

##### Analysis and Visualization {p1}
> Summarize and visualize cleaned data to find patterns and answer the framed question. This module covers aggregating and comparing, segmenting to expose hidden differences, choosing and building charts and dashboards, and presenting insight with a recommendation. Each sub-topic maps back to the question you defined at the start.
- Aggregate with `GROUP BY` or pivot tables; compare against a baseline or prior period.
- Segment by channel, region or cohort to expose differences hidden in totals.
- Pick the chart that fits the question; build dashboards in Looker Studio with filters.
- Present insight, evidence and recommendation, not only charts.
- Check that numbers reconcile with a known total before trusting a result.
- Keep a record of every query and chart so findings can be reproduced.
```sql
SELECT channel,
       COUNT(DISTINCT customer_id) AS customers,
       SUM(amount)                 AS revenue,
       ROUND(AVG(amount), 2)       AS avg_order
FROM orders
GROUP BY channel
ORDER BY revenue DESC;
```

###### Aggregating and Comparing with Baselines {p1}
> A number alone means little; it needs a comparison. Aggregate with `GROUP BY` in SQL or pivot tables in a spreadsheet, then compare against a baseline such as the previous period, the same period last year, a target or another group. Percent change and ratios make comparisons fair across different sizes. Watch the time window: comparing a full month to a partial one misleads.
- Totals, averages, counts and ratios per group are the core summaries.
- Compare to previous period, year over year, target or peer group.
- Percent change = (new - old) / old.
- Use rates (per customer, per 1,000 users) when group sizes differ.
- Compare like with like: same length of period, same definitions.
- Use `LAG` window function to bring the previous period into the same row.
- In Google Sheets, aggregate with `SUMIF`, `COUNTIF` or a pivot table; for large data run the same `GROUP BY` query in BigQuery, which scans millions of rows in seconds.
```sql
WITH monthly AS (
  SELECT DATE_TRUNC('month', order_date) AS month, SUM(amount) AS revenue
  FROM orders
  GROUP BY 1
)
SELECT month,
       revenue,
       LAG(revenue) OVER (ORDER BY month) AS prev_revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS pct_change   -- month over month
FROM monthly
ORDER BY month;
```

###### Segmentation and Cohorts {p1}
> Totals hide differences. Splitting the data by channel, region, product, customer type or sign-up month often shows that one segment drives the whole change. A cohort is a group of customers that share a starting point, such as the month they first ordered, tracked over time to compare behavior. Segmentation is the main diagnostic tool, but beware very small segments whose rates swing randomly.
- Segment by one dimension at a time, then combine two.
- Always show segment size beside its rate.
- Cohort analysis groups customers by start month and follows retention.
- Simpson's paradox: the overall trend can reverse inside every segment.
- Avoid slicing into many tiny groups; random noise looks like a pattern.
- Check that segments do not overlap unexpectedly.
| Channel | Customers | Repeat rate |
| --- | --- | --- |
| Organic | 4,200 | 34% |
| Paid ads | 3,100 | 21% |
| Referral | 800 | 41% |

```sql
SELECT channel,
       COUNT(*)                                            AS customers,
       ROUND(100.0 * AVG(CASE WHEN repeat_30d THEN 1 ELSE 0 END), 1) AS repeat_rate_pct
FROM customers
WHERE first_order_date >= DATE '2024-07-01'
GROUP BY channel
ORDER BY repeat_rate_pct;          -- size and rate side by side
```

###### Choosing Charts and Building Dashboards in Looker Studio {p1}
> Pick the chart from the question: bars to compare categories, lines for trends, scatter for relationships, tables for exact values, scorecards for headline numbers. Looker Studio connects to sources such as Google Sheets, BigQuery and CSV files, and lets you build interactive dashboards with filters, date ranges and calculated fields. Design for the audience: put the key metric at the top, use consistent colors, and limit the number of charts. A dashboard is a tool for a recurring decision, not a place to show everything.
- Connect a data source, set field types (dimension versus metric) and check aggregation.
- Scorecards for headline KPIs; time series for trend; bar for comparison; table for detail.
- Add filter controls and a date range so users can explore.
- Calculated fields create metrics such as `SUM(revenue) / COUNT_DISTINCT(customer_id)`.
- Limit each page to one theme and few charts; use consistent colors.
- Test with a stakeholder and check numbers against the source query.
- For a quick chart without a dashboard, select the data in Google Sheets and use Insert > Chart, then pick the chart type and customize titles, axes and colors in the chart editor.
| Goal | Looker Studio component |
| --- | --- |
| Headline number | Scorecard |
| Change over time | Time series chart |
| Compare categories | Bar chart |
| Exact values | Table |
| Let users slice data | Filter control, date range |

###### Telling the Story: Insight, Evidence, Recommendation {p1}
> Stakeholders act on conclusions, not on charts. A strong finding has three parts: the insight (what is true), the evidence (the numbers and chart that show it) and the recommendation (what to do and the expected impact). Lead with the answer, then support it. Give each chart a title that states the takeaway, mention limitations honestly, and tailor the depth to the audience: executives want the decision, analysts want the method.
- Start with the answer to the framed question, then the support.
- One message per chart, with a title that states the insight.
- Quantify the impact: "fixing this could recover about 5 percent of revenue".
- State limitations and confidence honestly.
- Separate fact (what the data shows) from interpretation (why you think so).
- End with a clear next step and an owner.
? Rewrite the title "Revenue by channel" as an insight title.
= For example, "Paid search brings 45% of revenue, more than any other channel", which states the takeaway instead of only naming what the chart shows.
| Weak | Strong |
| --- | --- |
| "Revenue by channel" | "Paid ads brought the most revenue but the lowest repeat rate" |
| "Here are the findings" | "Shift 20 percent of ad budget to referrals to lift repeat purchases" |

##### From Insights to Predictions {p1}
> Predictive models estimate future outcomes. This module introduces simple prediction with no-code tools like Orange. You will learn the difference between regression and classification, how to split data and evaluate honestly, how to compare a model with a naive baseline, and how to keep predictions in the service of decisions.
- Regression predicts numbers; classification predicts categories.
- Split data into training and test sets to evaluate honestly.
- Compare accuracy with a naive baseline before trusting a model.
- Predictions support decisions; they do not replace understanding of the business.
- Features carry the signal: good features usually beat clever algorithms.
- Models degrade as behavior changes, so monitor and retrain.
```text
Orange workflow
File -> Data Sampler (70% train / 30% test)
     -> Logistic Regression + Random Forest
     -> Test and Score (accuracy, AUC)
     -> Confusion Matrix
```

###### Regression vs Classification {p1}
> The type of prediction depends on the target column. If you predict a number such as next month's revenue or an order's delivery time, it is a regression problem. If you predict a category such as will churn or will not, it is classification. The distinction decides which models and which metrics apply. Start with simple, explainable models like linear or logistic regression and decision trees; they are often good enough and easier to defend.
- Target numeric: regression (linear regression, random forest regression).
- Target categorical: classification (logistic regression, decision tree, random forest).
- Features are the input columns; the target is the column to predict.
- Features should be available at prediction time, not only afterwards.
- Simple models are easier to explain to stakeholders.
- A prediction is an estimate with uncertainty, not a fact.
| | Regression | Classification |
| --- | --- | --- |
| Predicts | A number | A category |
| Example | Delivery days | Will the customer churn? |
| Metrics | MAE, RMSE | Accuracy, precision, recall, AUC |

###### Training, Testing and Evaluating Models in Orange {p1}
> A model fitted and scored on the same data only measures memory, so split the data into a training set that fits the model and a test set that judges it. Orange is a visual tool where you connect widgets: load the file, sample it into train and test, add learners, and evaluate with Test and Score. A big gap between training and test performance means overfitting. Use cross-validation for small data, and look at the confusion matrix to see which mistakes the model makes.
- Data Sampler splits the data, for example 70 percent train and 30 percent test.
- Test and Score reports accuracy, AUC, precision, recall and F1 for each learner.
- Confusion Matrix shows which classes are mixed up.
- Cross-validation repeats the split several times for a steadier estimate.
- Overfitting: excellent training score, poor test score.
- Do not let information from the test set influence your choices.
- Explore the data first in Orange with the Data Table, Feature Statistics, Distributions and Scatter Plot widgets to spot missing values, skew and relationships.
- For regression, connect learners such as Linear Regression or Random Forest to Test and Score, which reports MAE, MSE, RMSE and R squared, and use the Predictions widget to compare predicted and actual values.
? Why can a model scoring 99% on its training data still fail on new customers?
= It may have **overfit**, memorizing training records including noise instead of general patterns. Training accuracy says nothing about new data; evaluate on a held-out test set or with cross-validation to estimate real performance.
```text
Orange widget chain
File (customers.csv, target = churned)
  -> Select Columns (remove customer_id: it is an identifier, not a feature)
  -> Data Sampler (Fixed proportion 70%)
       -> Data Sample ----> Logistic Regression, Random Forest
       -> Remaining Data -> Test and Score (Test on test data)
  -> Confusion Matrix, ROC Analysis
```

###### Baselines and Judging Whether a Model Helps {p1}
> A model's accuracy only means something compared with a simple baseline. If 90 percent of customers do not churn, a model that always predicts "no churn" is 90 percent accurate and useless. Compare against the majority-class rule for classification or the average for regression, and measure the improvement in terms of the business decision: how many more at-risk customers do we catch, at what false alarm cost? Precision and recall describe those trade-offs.
- Baseline for classification: always predict the most common class.
- Baseline for regression: always predict the average.
- Accuracy misleads with imbalanced classes; check precision, recall and AUC.
- Precision: of those flagged, how many were right; recall: of the real cases, how many were found.
- Translate metrics into money or time: cost of a false alarm versus a missed case.
- Prefer a simple model that is slightly less accurate but understood by stakeholders.
| Metric | Meaning |
| --- | --- |
| Accuracy | Share of correct predictions |
| Precision | Flagged cases that are truly positive |
| Recall | Real positives that were found |
| AUC | Ranking quality across all thresholds |

###### From Prediction to Decision {p1}
> A prediction is useful only if it changes an action. Predicting which customers will churn matters when there is an intervention, such as a discount, and a way to measure whether it works. Decide a threshold that balances the cost of contacting someone unnecessarily against the cost of losing them. Models also decay: customer behavior changes, so track performance over time and retrain. Be transparent about limitations and avoid decisions that harm groups unfairly.
- Define the action first, then the model that supports it.
- Choose the probability threshold from costs, not by default 0.5.
- Test the intervention (an A/B test) to see if acting on predictions pays off.
- Monitor accuracy on new data and retrain when it drops.
- Explain which features drive the prediction to build trust.
- Check for bias: inputs that proxy for sensitive attributes can cause unfair outcomes.
| Outcome | Cost example |
| --- | --- |
| Flag a loyal customer (false alarm) | Wasted discount |
| Miss a customer who leaves (missed case) | Lost lifetime value |

##### Building a Data Analysis Project {p1}
> Putting every step together into a coherent, communicable analysis. This module shows how to structure a project, keep it reproducible, and present the result to a specific audience. It is mostly non-technical: the goal is a final deliverable others can understand, check and act on.
- Structure: problem, data, method, findings, recommendation, limitations.
- Keep every step reproducible: saved queries, documented cleaning, versioned files.
- Tailor the story to the audience; executives want the decision, analysts want the method.
- Publish the result as a dashboard or report others can verify.
- Review your own work against the original question before delivering.
- Expect feedback and iterate: the first version is rarely the last.
```text
Report skeleton
Context & question
Data & cleaning notes
Key findings (3 max, each with a chart)
Recommendation and expected impact
Limitations & next steps
```

###### Structuring the Analysis from Question to Recommendation {p1}
> A complete analysis reads as a story with a clear arc. It starts with the context and the precise question, describes the data and the cleaning decisions, presents at most three key findings each backed by a chart, ends with a recommendation and expected impact, and honestly lists limitations. Writing the structure first keeps you focused on the question and prevents including every chart you made. Check each finding against the question: if it does not help answer it, cut it.
- Context: who asked, why, what decision depends on it.
- Data: source, period, size, key cleaning decisions and assumptions.
- Findings: maximum three, each with a chart and a one-line takeaway.
- Recommendation: specific action, owner and expected impact.
- Limitations: data gaps, assumptions, what the analysis cannot say.
- Appendix: details for readers who want to verify.
| Section | Question it answers |
| --- | --- |
| Context and question | Why are we doing this? |
| Data and cleaning | Can I trust the inputs? |
| Findings | What did you learn? |
| Recommendation | What should we do? |
| Limitations | How sure are you? |

###### Analysis with QUERY and Advanced Formulas in Google Sheets {p1}
> Google Sheets can automate much of a beginner project with a few advanced formulas. Lookup formulas (`VLOOKUP`, `XLOOKUP`, `INDEX` with `MATCH`) bring reference data such as product names or prices from another table by key. `ARRAYFORMULA` applies one formula to a whole column so new rows are calculated automatically, and `IMPORTRANGE` pulls data from another spreadsheet. The `QUERY` function runs a SQL-like statement on a range: `SELECT`, `WHERE`, `GROUP BY`, `PIVOT`, `ORDER BY` and `LIMIT`, with columns referred to by letter (`Col1` style when the data comes from another function). Together with pivot tables, these turn a raw sheet into answers to business questions that refresh when the data changes. The common mistake is mixing text and numbers in one column, which makes `QUERY` treat the minority type as empty.
- `=XLOOKUP(A2, products!A:A, products!C:C, "not found")` fetches reference data by key.
- `=ARRAYFORMULA(IF(A2:A="", "", C2:C * D2:D))` fills a whole column automatically.
- `=QUERY(data!A1:E, "select B, sum(E) where C = 'paid' group by B order by sum(E) desc", 1)` summarizes like SQL.
- `QUERY` supports `select`, `where`, `group by`, `pivot`, `order by`, `limit` and `label`.
- `=IMPORTRANGE(url, "sheet!A1:E")` links data from another file (grant access once).
- Pivot tables answer business questions interactively: rows for the dimension, values for the metric, filters for the period.
| Need | Formula or tool |
| --- | --- |
| Reference data by key | `XLOOKUP`, `VLOOKUP`, `INDEX` + `MATCH` |
| Calculate a whole column | `ARRAYFORMULA` |
| SQL-like summary | `QUERY` |
| Data from another file | `IMPORTRANGE` |
| Interactive summary | Pivot table |
? How would you write a `QUERY` that returns total revenue per city for paid orders, largest first?
= With orders in `A:D` where B is city, C is status and D is revenue: `=QUERY(A1:D, "select B, sum(D) where C = 'paid' group by B order by sum(D) desc", 1)`.
```text
Sheet "orders": A order_id | B city | C status | D order_date | E amount

Revenue per city (paid only), largest first, with a readable header:
=QUERY(orders!A1:E, "select B, sum(E) where C = 'paid' group by B order by sum(E) desc label sum(E) 'revenue'", 1)

Monthly revenue by city as a matrix:
=QUERY(orders!A1:E, "select month(D)+1, sum(E) where C = 'paid' group by month(D)+1 pivot B", 1)

Product name for each order line from a reference sheet:
=ARRAYFORMULA(IF(F2:F="", "", XLOOKUP(F2:F, products!A:A, products!B:B, "not found")))
```

###### Reproducibility and Documentation {p1}
> Someone else, or you in three months, should be able to rebuild every number. Keep the raw data untouched, save each SQL query in a file, write cleaning steps in a log, version your files, and name things consistently. In a spreadsheet, keep raw data, calculations and outputs on separate sheets and avoid hand-typed overrides. Reproducibility also helps you catch errors, because rerunning the whole pipeline after a fix is cheap.
- Never overwrite raw data; write cleaned data to a new file or table.
- Save queries as `.sql` files with a header comment: purpose, author, date, source.
- Keep a change log: what you changed, why and how many rows were affected.
- Use clear file names with versions or dates (`orders_clean_2024-10-05.csv`).
- Separate raw, cleaned and output sheets in a workbook.
- Share a README explaining how to refresh the results.
```sql
-- File: queries/02_repeat_rate_by_channel.sql
-- Purpose: 30-day repeat purchase rate of new customers by channel, Q3 2024
-- Source: warehouse.orders (extracted 2024-10-05), cleaned per cleaning_log.md
SELECT channel,
       COUNT(*) AS new_customers,
       ROUND(100.0 * AVG(CASE WHEN repeat_30d THEN 1 ELSE 0 END), 1) AS repeat_rate_pct
FROM customers_clean
WHERE first_order_date >= DATE '2024-07-01'
  AND first_order_date <  DATE '2024-10-01'
GROUP BY channel;
```

###### Presenting to Your Audience {p1}
> The same analysis must be told differently to different readers. Executives want the decision, the impact and the risk in a minute; managers want the supporting evidence; analysts want the method and the data. Lead with the conclusion, keep slides or dashboard pages focused, and use plain language instead of jargon. Publish the result as a dashboard or report others can open and check, and be ready for questions about how numbers were computed.
- Executives: one-page summary with the recommendation and impact first.
- Managers: key findings with charts and the segments that matter.
- Analysts: method, queries, data dictionary and cleaning log.
- Use plain words; define any metric the first time it appears.
- Prepare for the question "how did you compute this?" with the saved query.
- Collect feedback and record decisions taken after the presentation.
| Audience | Wants | Format |
| --- | --- | --- |
| Executives | Decision, impact, risk | One page or dashboard top |
| Managers | Evidence by segment | Short deck, dashboard |
| Analysts | Method and reproducibility | Notebook, queries, documentation |

#### Data Analysis Fundamentals {p2}
> Shared course (Intermediate level). It is mapped in full under the Data Scientist path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-data-analysis-fundamentals
