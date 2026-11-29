## Data
> Paths for turning raw data into decisions: querying, cleaning, analysing and visualising data, and applying statistics and machine learning to business problems.
- **Analyst vs scientist**: analysts explain what happened and why; data scientists also model and predict
- **Shared core**: SQL, Python and Data Analysis Fundamentals appear in both paths
- **Main tools**: SQL, pandas, Matplotlib and Seaborn, Streamlit, spreadsheets and BI dashboards, PySpark
| Path | Courses | Study time |
| --- | --- | --- |
| Data Scientist | 7 | about 422 h |
| Data Analyst | 5 | about 207 h |

### Data Scientist {p1}
> Data science foundations, SQL and Python, machine learning, data analysis and the maths behind it, ending with industry case studies, PySpark and the cloud. 7 courses, about 422 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Data Science Fundamentals | Foundation | 11 h |
| 2 | Structured Query Language (SQL) Fundamentals | Foundation | 11 h |
| 3 | Getting Started with Python Programming | Foundation | 60 h |
| 4 | Machine Learning for Beginners | Beginner | 90 h |
| 5 | Data Analysis Fundamentals | Intermediate | 70 h |
| 6 | Mathematics for Data Science | Intermediate | 70 h |
| 7 | Applied Data Science | Advanced | 110 h |

#### Data Science Fundamentals {p1} {#course-data-science-fundamentals}
> A first tour of the data science field: what data is, the workflow from question to insight, the tooling, and where machine learning fits. After it you can describe the role, pick tools for a task and plan a portfolio. (Foundation level · 11 h.)
- Data science is a loop: ask a question, collect, clean, explore, model, communicate, then iterate.
- Roles differ: data analyst (describe), data scientist (predict, experiment), data engineer (pipelines).
- Python, SQL and notebooks are the core toolkit; ML is one tool among several, not the whole job.
- **Final output:** a portfolio plan (projects, GitHub, write-ups) for entering the job market.
? Why is a clean, well-framed question usually worth more than a fancier model?

##### Data and Its Value {p1}
> Data becomes valuable when it is turned into decisions. This module introduces data types, sources and the idea of data-driven organizations.
- Structured (tables), semi-structured (JSON, logs) and unstructured (text, images) data need different tools.
- Quantitative data is numeric; qualitative is categorical or free text.
- Sources: transactional systems, APIs, sensors, surveys, web scraping.
- Data volume, velocity and variety (the "3 Vs") shape the architecture you choose.
- Data without context or quality is a liability: garbage in, garbage out.
```python
import pandas as pd

# The same fact as structured rows vs semi-structured JSON
rows = pd.DataFrame({"user": ["a", "b"], "spend": [12.5, 40.0]})
events = [{"user": "a", "event": "click", "meta": {"page": "home"}}]

print(rows.dtypes)                      # numeric column -> quantitative
print(pd.json_normalize(events))        # flatten nested JSON into columns
```

##### Core Data Science Concepts {p1}
> Data science combines statistics, programming and domain knowledge. This module covers the lifecycle and the roles around it.
- Lifecycle: business understanding, data collection, preparation, modeling, evaluation, deployment.
- Descriptive, diagnostic, predictive and prescriptive analytics answer progressively harder questions.
- Domain knowledge decides which features and metrics are meaningful.
- Reproducibility (versioned data, seeded randomness, notebooks or scripts) is part of the craft.
? What is the difference between descriptive and predictive analytics?
```python
import numpy as np

rng = np.random.default_rng(42)          # seeded -> reproducible results
sales = rng.normal(loc=100, scale=15, size=1000)

print(sales.mean(), sales.std())         # descriptive: what happened
```

##### Exploring Data Analysis {p1}
> Analysis is how raw tables turn into findings. This module surveys the main techniques and the questions each answers.
- Summarize with mean, median, spread and counts before plotting or modeling.
- Compare groups with `groupby` and look at correlations for relationships, not causes.
- Visualize distributions (histogram), relationships (scatter) and trends (line).
- Always check missing values, duplicates and outliers first; they distort every statistic.
```python
import pandas as pd

df = pd.DataFrame({
    "city": ["SG", "SG", "ID", "ID"],
    "price": [10, 12, 8, 9],
})
print(df.describe())                         # quick numeric summary
print(df.groupby("city")["price"].mean())    # compare groups
```

##### Data Science Tools and Technology {p1}
> The ecosystem spans languages, notebooks, databases, BI tools and cloud platforms. This module maps tools to tasks.
- Python (pandas, NumPy, scikit-learn, Matplotlib) is the default; R is strong in statistics.
- Jupyter and Colab notebooks mix code, output and narrative for exploration.
- SQL is the way to pull data from relational stores and warehouses.
- BI tools (Looker Studio, Tableau, Power BI) serve non-programmers; cloud platforms provide storage and compute.
- Pin dependencies in `requirements.txt` so notebooks run elsewhere.
```bash
python -m venv .venv && source .venv/bin/activate
pip install pandas numpy matplotlib scikit-learn jupyter
pip freeze > requirements.txt     # reproducible environment
jupyter lab
```

##### Machine Learning for Data Science {p1}
> Machine learning learns patterns from data to predict or group. This module explains supervised, unsupervised learning and the train/test workflow.
- Supervised learning uses labels (classification, regression); unsupervised finds structure (clustering).
- Split data into train and test sets; evaluating on training data hides overfitting.
- Features matter more than algorithm choice for tabular data.
- Choose metrics by problem: accuracy, precision/recall, RMSE.
? Why can a model with 100% training accuracy still be useless?
```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=0)

model = LogisticRegression(max_iter=200).fit(X_tr, y_tr)
print(model.score(X_te, y_te))   # accuracy on unseen data
```

##### Career Opportunities and Portfolio {p1}
> Turning skills into a career means showing real work. This module covers job paths, exploring datasets and building a portfolio.
- Pick public datasets (Kaggle, government open data) and answer a clear business question.
- A good portfolio project states the problem, method, result and limitations.
- Publish code and a short write-up on GitHub; make notebooks readable and runnable.
- Network and keep learning: communities, competitions, internships.
```text
Project README outline
1. Problem and why it matters
2. Data source and license
3. Method (cleaning, features, model)
4. Results with one key chart
5. Limitations and next steps
```


#### Structured Query Language (SQL) Fundamentals {p1} {#course-structured-query-language-sql-fundamentals}
> Learn how relational databases store data and how to read it with SQL. After it you can write basic SELECT queries with filters, sorting and aggregation. (Foundation level · 11 h.)
- A relational database stores data in tables of rows and columns linked by keys.
- A DBMS manages storage, access, concurrency and security; SQL is the language to talk to it.
- SQL is declarative: you describe the result, the engine picks the plan.
- Core query clauses, in written order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.
? Why does `WHERE` not work on aggregate results while `HAVING` does?

##### Data and Databases {p1}
> Data is organized in databases so it can be stored reliably and queried efficiently. This module covers database concepts and the relational model.
- A table has rows (records) and typed columns (fields); a primary key uniquely identifies a row.
- A foreign key references another table's primary key and models relationships.
- Relational databases enforce schema and integrity; NoSQL stores trade this for flexibility.
- Normalization reduces duplication by splitting data into related tables.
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

##### Database Management Systems {p1}
> A DBMS is the software layer that stores data and serves queries. This module compares common systems and their roles.
- Popular relational systems: PostgreSQL, MySQL, SQLite, SQL Server, Oracle.
- A DBMS handles transactions (ACID), concurrency, indexing, backup and access control.
- Client tools (psql, DBeaver, DB Browser) connect to a server and send SQL.
- SQL dialects differ slightly (e.g. `LIMIT` vs `TOP`), so check your engine's docs.
```bash
# Connect to PostgreSQL and list tables
psql -h localhost -U postgres -d shop
\dt
# Or use a file-based database with no server
sqlite3 shop.db ".tables"
```

##### Introduction to SQL {p1}
> SQL is split into sublanguages by purpose. This module introduces them and the basic statement anatomy.
- DDL defines structure (CREATE, ALTER, DROP); DML changes data (INSERT, UPDATE, DELETE); DQL reads (SELECT); DCL controls access (GRANT).
- Keywords are case-insensitive; statements end with a semicolon.
- Common types: INTEGER, NUMERIC, TEXT/VARCHAR, DATE, TIMESTAMP, BOOLEAN.
- `UPDATE` and `DELETE` without `WHERE` affect every row; always test with `SELECT` first.
```sql
INSERT INTO customers (id, name, email)
VALUES (1, 'Sari', 'sari@example.com');

UPDATE customers
SET email = 'sari@new.example'
WHERE id = 1;                 -- never omit WHERE

DELETE FROM customers WHERE id = 1;
```

##### Basic Queries {p1}
> SELECT retrieves data. This module covers filtering, sorting, limiting and simple aggregation.
- `WHERE` filters rows with `=`, `<>`, `BETWEEN`, `IN`, `LIKE` and `IS NULL`.
- `NULL` is unknown: `= NULL` never matches, use `IS NULL`.
- `ORDER BY ... DESC` sorts; `LIMIT` caps rows.
- Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) collapse rows; `GROUP BY` sets the groups.
- `HAVING` filters groups after aggregation.
? What is the difference between `COUNT(*)` and `COUNT(column)`?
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


#### Getting Started with Python Programming {p1}
> Shared course (Foundation level · 60 h). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-getting-started-with-python-programming

#### Machine Learning for Beginners {p1}
> Shared course (Beginner level · 90 h). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-machine-learning-for-beginners

#### Data Analysis Fundamentals {p2} {#course-data-analysis-fundamentals}
> The full data analysis workflow in Python: framing questions, descriptive statistics, wrangling, EDA, visualization and a dashboard. After it you can take a raw dataset to a defensible insight. (Intermediate level · 70 h.)
- Workflow: wrangling (gather, assess, clean) then EDA, then visualization and explanatory analysis.
- Tools: pandas, NumPy, Matplotlib, Seaborn and Streamlit.
- Every cleaning decision should be documented because it changes the numbers.
- **Final project:** an end-to-end analysis of a public dataset with a Streamlit dashboard.
? Why do you assess data quality before computing any statistic?

##### The Data Analysis Process {p2}
> Data analysis turns data into decisions. This module covers analysis types and the stages of the process.
- Stages: ask, prepare, process, analyze, share, act.
- Good questions are specific and measurable (SMART), not "analyze sales".
- Descriptive explains what happened; diagnostic why; predictive what next.
- Correlation is not causation; confounders can create spurious links.
```python
import pandas as pd

orders = pd.DataFrame({
    "month": ["Jan", "Feb", "Mar"],
    "revenue": [120, 150, 90],
})
orders["change_pct"] = orders["revenue"].pct_change() * 100
print(orders)    # descriptive: how did revenue move month over month?
```

##### Descriptive Statistics in Practice {p2}
> Descriptive statistics summarize a dataset's centre, spread and shape. This module applies them with pandas.
- Centre: mean (sensitive to outliers), median (robust), mode.
- Spread: variance, standard deviation, range, IQR.
- Shape: skewness and quantiles; right-skewed data has mean above median.
- Correlation (`.corr()`) measures linear association from -1 to 1.
? When is the median a better summary than the mean?
```python
import pandas as pd

s = pd.Series([3, 4, 4, 5, 6, 50])        # one outlier
print(s.mean(), s.median())               # 12.0 vs 4.5
q1, q3 = s.quantile([0.25, 0.75])
print("IQR:", q3 - q1)
print(s.describe())
```

##### Data Processing Considerations {p2}
> Before cleaning, decide what is acceptable: data quality dimensions, ethics and privacy.
- Quality dimensions: accuracy, completeness, consistency, timeliness, uniqueness.
- Personal data needs consent, minimization and anonymization.
- Sampling bias and selection bias can invalidate conclusions before analysis begins.
- Document assumptions and data lineage so results can be audited.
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

##### Data Wrangling {p2}
> Wrangling has three steps: gathering, assessing and cleaning. This module shows each with pandas.
- Gather from CSV, JSON, SQL or APIs; assess with `info()`, `describe()`, `isna()`, `duplicated()`.
- Handle missing values by dropping, imputing (median, mode) or flagging; choose by cause.
- Fix types with `astype` and `pd.to_datetime`; normalize text with `.str` methods.
- Remove duplicates with `drop_duplicates`; inspect outliers before deleting them.
- Never clean in place on the only copy; keep raw data untouched.
```python
import pandas as pd

df = pd.read_csv("sales.csv")
df = df.drop_duplicates()
df["date"] = pd.to_datetime(df["date"], errors="coerce")
df["city"] = df["city"].str.strip().str.title()
df["amount"] = df["amount"].fillna(df["amount"].median())
df.info()
```

##### Exploratory Data Analysis {p2}
> EDA is open-ended investigation to understand structure, relationships and anomalies before formal analysis.
- Univariate: distributions; bivariate: group comparisons and correlation; multivariate: pivots and heatmaps.
- `groupby().agg()` and `pivot_table` summarize across categories.
- RFM (recency, frequency, monetary) is a classic customer-analysis recipe.
- Record each finding with a chart or table that supports it.
? How would you check whether two numeric columns are related?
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

##### Data Visualization with Python {p2}
> Visualization communicates findings. This module covers choosing chart types and building them with Matplotlib and Seaborn.
- Match chart to question: line for trend, bar for comparison, histogram for distribution, scatter for relationship, heatmap for matrices.
- Label axes, add titles and avoid truncated axes or 3D effects that mislead.
- Seaborn gives statistical plots with less code; Matplotlib gives full control.
- Use color purposefully and keep it colorblind-safe.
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

##### Dashboard Development {p2}
> A dashboard lets stakeholders explore results interactively. This module builds one with Streamlit.
- Streamlit reruns the script top to bottom on every interaction.
- Widgets (`st.sidebar.selectbox`, `st.date_input`) filter the data.
- Cache loading with `st.cache_data` so reruns stay fast.
- Lead with key metrics (`st.metric`), then supporting charts.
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


#### Mathematics for Data Science {p2} {#course-mathematics-for-data-science}
> The statistics and math behind data science: describing variables, probability, distributions, inference, A/B testing and the maths inside AI algorithms. After it you can justify conclusions quantitatively. (Intermediate level · 70 h.)
- Statistics quantifies uncertainty: sample statistics estimate population parameters.
- Probability and distributions are the language for modeling randomness.
- Inference (confidence intervals, hypothesis tests) tells you whether an effect is real.
- **Final project:** a statistical analysis applying the techniques to a real dataset.
? What does a p-value measure, and what does it not?

##### Univariate and Multivariate Data {p2}
> Univariate data describes one variable; multivariate describes several and their relationships.
- Univariate: mean, median, variance, standard deviation, quartiles.
- Multivariate: covariance and correlation; the Pearson coefficient assumes linearity.
- Variables can be numerical (discrete or continuous) or categorical (nominal or ordinal).
- Standardizing (z-score) puts variables on a comparable scale.
```python
import numpy as np

x = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([2, 4, 5, 4, 5], dtype=float)

print(x.mean(), x.std(ddof=1))        # sample std uses ddof=1
print(np.cov(x, y)[0, 1])             # covariance
print(np.corrcoef(x, y)[0, 1])        # Pearson r
z = (x - x.mean()) / x.std(ddof=1)    # z-scores
```

##### Probability Basics {p2}
> Probability measures how likely events are. This module covers rules, conditional probability and Bayes' theorem.
- P(A) is between 0 and 1; P(A or B) = P(A) + P(B) - P(A and B).
- Independent events satisfy P(A and B) = P(A) P(B).
- Conditional probability: P(A|B) = P(A and B) / P(B).
- Bayes' theorem inverts conditionals: P(A|B) = P(B|A) P(A) / P(B); ignoring base rates is a classic mistake.
? A test is 99% accurate for a 1% prevalence disease; why is a positive result far from certain?
```python
# Bayes: P(disease | positive)
prevalence = 0.01
sensitivity = 0.99          # P(pos | disease)
false_pos = 0.01            # P(pos | healthy)

p_pos = sensitivity * prevalence + false_pos * (1 - prevalence)
posterior = sensitivity * prevalence / p_pos
print(round(posterior, 3))  # ~0.5
```

##### Statistical Distributions {p2}
> A distribution describes how values spread. This module covers the normal, binomial and Poisson families and the central limit theorem.
- Normal: bell-shaped, defined by mean and standard deviation; 68-95-99.7 rule.
- Binomial: number of successes in n independent trials with probability p.
- Poisson: counts of events in a fixed interval at a constant rate.
- Central limit theorem: sample means approach normal as n grows, whatever the source distribution.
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

##### Inferential Statistics {p2}
> Inference draws conclusions about a population from a sample. This module covers estimation and hypothesis testing.
- Standard error shrinks with sqrt(n); a 95% confidence interval is estimate +/- about 1.96 SE.
- Null hypothesis H0 is the default; the p-value is P(data at least this extreme | H0).
- Type I error (false positive) is controlled by alpha; Type II (false negative) relates to power.
- Pick the test by data: t-test for means, chi-square for categorical counts.
- Statistical significance is not practical significance; report effect sizes.
```python
from scipy import stats
import numpy as np

a = np.array([5.1, 4.9, 5.6, 5.8, 6.0, 5.5])
b = np.array([6.2, 6.5, 6.1, 6.8, 7.0, 6.4])

t, p = stats.ttest_ind(a, b, equal_var=False)   # Welch's t-test
print(t, p)                                     # p < 0.05 -> reject H0
```

##### A/B Testing in Python {p2}
> A/B testing compares two variants with randomized users to measure a causal effect. This case study runs the analysis in Python.
- Define one primary metric, the minimum detectable effect and the sample size before starting.
- Randomize assignment; do not peek and stop early on a good p-value.
- For conversion rates use a two-proportion z-test; check the confidence interval, not just p.
- Beware multiple comparisons and novelty effects.
```python
from statsmodels.stats.proportion import proportions_ztest, proportion_confint

conversions = [200, 245]     # control, variant
visitors = [4000, 4000]

z, p = proportions_ztest(conversions, visitors)
print(f"z={z:.2f} p={p:.4f}")
print(proportion_confint(conversions[1], visitors[1], alpha=0.05))
```

##### Mathematics in AI Algorithms {p2}
> Machine learning algorithms are built from linear algebra, calculus and optimization. This module shows where each appears.
- Data are vectors and matrices; a linear model is a dot product `w . x + b`.
- Loss functions measure error; gradients tell which way to adjust the weights.
- Gradient descent updates `w <- w - lr * dL/dw`; learning rate too high diverges, too low is slow.
- Regularization (L1, L2) penalizes large weights to curb overfitting.
? What happens to gradient descent if the learning rate is too large?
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


#### Applied Data Science {p3} {#course-applied-data-science}
> Industry-style data science: managing projects, technical skills, dashboards, segmentation, credit scoring, big data with PySpark and deployment in the cloud. After it you can deliver a data project from brief to production. (Advanced level · 110 h.)
- Real projects need a process (CRISP-DM style), version control and communication, not just models.
- Unsupervised learning (clustering) and supervised learning (classification) solve distinct business problems.
- Big data moves compute to a cluster; PySpark scales pandas-like code across machines.
- **Projects:** a customer segmentation analysis, a credit scoring model and a final data science project deployed in the cloud.
? Why is the business metric, not the model metric, the success criterion?

##### Data Science Project Management {p3}
> Data science projects fail more from unclear goals than from bad models. This module covers framing, methodology and collaboration.
- CRISP-DM phases: business understanding, data understanding, preparation, modeling, evaluation, deployment.
- Define success metrics, constraints and stakeholders up front.
- Iterate in small increments and ship a baseline before complex models.
- Track experiments, data versions and decisions for reproducibility.
| Brief field | Example |
| --- | --- |
| Goal | Reduce churn by 10% in Q3 |
| Decision | Which customers get a retention offer |
| Metric | Recall of churners at a fixed offer budget |
| Data | CRM, billing and app events (2 years) |
| Baseline | Rule: "no login in 30 days" |
| Deliverable | Weekly scored list plus a dashboard |

##### Technical Skills for Data Scientists {p3}
> Beyond algorithms, a data scientist needs engineering habits: clean code, Git, environments and pipelines.
- Structure code into functions and modules instead of one giant notebook.
- Use Git branches and meaningful commits; keep data and secrets out of the repo.
- scikit-learn `Pipeline` bundles preprocessing and model to prevent data leakage.
- Write tests for data transformations and fix random seeds.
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

##### Business Dashboard {p3}
> A business dashboard tracks KPIs for decision makers. This case study designs and builds one from raw data.
- Start from decisions and KPIs (revenue, conversion, retention), then choose visuals.
- Aggregate in SQL or pandas first; keep the dashboard layer thin.
- Show trend, comparison to target and drill-down filters.
- Refresh schedule and data definitions must be documented.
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

##### Customer Segmentation {p3}
> Segmentation groups customers by behaviour so each group can be treated differently. This case study uses RFM and K-Means clustering.
- RFM features: recency, frequency, monetary value per customer.
- Scale features before K-Means because it uses Euclidean distance.
- Choose k with the elbow method or silhouette score, then label clusters with business meaning.
- Validate segments for stability and actionability.
? Why must features be scaled before K-Means?
```python
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

X = StandardScaler().fit_transform(rfm[["recency", "frequency", "monetary"]])
for k in range(2, 7):
    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X)
    print(k, round(silhouette_score(X, labels), 3))   # pick the best k
```

##### Credit Scoring Analytics {p3}
> Credit scoring estimates the probability that a borrower defaults. This case study builds a classifier on imbalanced data.
- Defaults are rare, so accuracy is misleading; use ROC-AUC, precision-recall and recall at a threshold.
- Handle imbalance with class weights, resampling or threshold tuning.
- Avoid leakage: no features that are only known after the loan outcome.
- Models used in lending must be explainable and checked for bias.
```python
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score, classification_report

clf = LogisticRegression(class_weight="balanced", max_iter=1000)
clf.fit(X_train, y_train)

proba = clf.predict_proba(X_test)[:, 1]
print("AUC:", roc_auc_score(y_test, proba))
print(classification_report(y_test, proba > 0.4))   # tune the threshold
```

##### Big Data Processing with PySpark {p3}
> When data no longer fits one machine, Spark distributes it. PySpark exposes DataFrames that run on a cluster.
- Transformations (`filter`, `groupBy`) are lazy; actions (`show`, `count`, `write`) trigger execution.
- Data is split into partitions processed in parallel; shuffles are expensive.
- Prefer built-in `pyspark.sql.functions` over Python UDFs for speed.
- Store data as Parquet for columnar, compressed reads.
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

##### Data Science Projects in the Cloud {p3}
> Production work happens in the cloud: managed storage, compute and scheduled jobs. This module deploys a data science project there.
- Store raw and processed data in object storage (S3, GCS) and query with a warehouse.
- Package code in a container so the environment is identical everywhere.
- Schedule training or batch scoring with a job scheduler; monitor for data drift.
- Manage secrets and IAM roles; never hard-code credentials.
```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
# Batch job: score new data and write results to storage
CMD ["python", "score.py"]
```


### Data Analyst {p1}
> Read, clean and analyse data to produce business insight: visualisation, SQL, Python, spreadsheet and BI analysis, and a Python analysis project. 5 courses, about 207 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Data Visualization Fundamentals | Foundation | 16 h |
| 2 | Structured Query Language (SQL) Fundamentals | Foundation | 11 h |
| 3 | Getting Started with Python Programming | Foundation | 60 h |
| 4 | Data Analysis for Beginners | Beginner | 50 h |
| 5 | Data Analysis Fundamentals | Intermediate | 70 h |

#### Data Visualization Fundamentals {p1} {#course-data-visualization-fundamentals}
> Core techniques for representing data visually so you can tell a clear story. After it you can prepare a dataset and choose and build charts that communicate effectively. (Foundation level · 16 h.)
- Visualization starts with the audience and message, then the data, then the chart.
- Prepare data first: clean, aggregate and reshape to the grain the chart needs.
- Pick encodings by perception: position and length read more accurately than area or color.
- Remove clutter; highlight the one thing you want the viewer to see.
? Why is a bar chart usually better than a pie chart for comparing categories?

##### Pre-Visualization Data Preparation {p1}
> Charts are only as good as their data. This module covers cleaning and reshaping before plotting.
- Check types, missing values and duplicates; wrong types silently produce wrong charts.
- Aggregate to the right grain (per day, per category) before plotting.
- Long (tidy) format suits most plotting libraries; use `melt` to reshape from wide.
- Bin continuous values or limit categories to keep charts readable.
```python
import pandas as pd

wide = pd.DataFrame({"month": ["Jan", "Feb"], "web": [10, 14], "app": [7, 9]})
tidy = wide.melt(id_vars="month", var_name="channel", value_name="sales")
print(tidy)
print(tidy.groupby("channel")["sales"].sum())
```

##### Turning Data into Visuals {p1}
> This module maps data types and questions to chart types and builds them.
- Comparison: bar; trend over time: line; distribution: histogram or box plot; relationship: scatter; part-to-whole: stacked bar (pie only for few slices).
- Start bar charts at zero; truncated axes exaggerate differences.
- Titles state the insight; annotate key points directly.
- Color for meaning (highlight vs grey context), not decoration.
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


#### Structured Query Language (SQL) Fundamentals {p1}
> Shared course (Foundation level · 11 h). It is mapped in full under the Data Scientist path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-structured-query-language-sql-fundamentals

#### Getting Started with Python Programming {p1}
> Shared course (Foundation level · 60 h). It is mapped in full under the AI Engineer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-getting-started-with-python-programming

#### Data Analysis for Beginners {p1} {#course-data-analysis-for-beginners}
> A beginner path through the analysis process using spreadsheets, SQL, Looker Studio and Orange. After it you can frame a business question, clean data, analyze it, build a dashboard and try a simple prediction. (Beginner level · 50 h.)
- The process: define the business problem, prepare and clean data, analyze and visualize, then predict.
- A well-formed problem names the metric, scope and decision it supports.
- Spreadsheets and SQL cover most cleaning and aggregation; Looker Studio presents results; Orange offers no-code ML.
- **Final project:** a complete data analysis for a business case, from question to recommendation.
? What makes a business question answerable with data?

##### Data Analysis Foundations {p1}
> What data analysis is, the analyst's role and the main types of analysis.
- Descriptive, diagnostic, predictive and prescriptive analysis answer what, why, what next and what to do.
- Analysts translate between business and data: questions in, insights and recommendations out.
- Data types (numeric, categorical, date) determine which operations make sense.
- Spreadsheets are the entry tool; SQL and BI tools scale it.
| Formula | What it returns |
| --- | --- |
| `=SUM(B2:B100)` | Total of the range |
| `=AVERAGEIF(A:A,"Jakarta",B:B)` | Average of column B where column A is "Jakarta" |
| `=COUNTA(C2:C100)` | Number of non-empty cells |

##### Framing Business Problems {p1}
> Good analysis starts from a precise problem. This module turns vague requests into measurable questions.
- Ask why the question matters and what decision will change with the answer.
- Define the metric, time window, segment and success threshold.
- Break a broad problem into a tree of smaller, testable questions.
- Agree on scope and data availability with stakeholders early.
| | Problem statement |
| --- | --- |
| **Vague** | "Sales are bad." |
| **Precise** | "Why did the monthly repeat purchase rate fall from 32% to 27% in Q3 for new customers acquired via paid ads?" |
| **Metric** | Repeat purchase rate within 30 days |
| **Data** | orders, customers, acquisition_channel |

##### Preparing Data for Analysis {p1}
> Collecting and structuring data so it is usable: sources, formats and loading.
- Identify sources (databases, exports, APIs, surveys) and check licensing and privacy.
- Prefer one row per record and one column per variable.
- Use SQL to extract only the needed columns and dates.
- Keep a data dictionary describing every column.
```sql
SELECT order_id, customer_id, order_date, amount, channel
FROM orders
WHERE order_date >= DATE '2024-07-01'
  AND order_date <  DATE '2024-10-01';
```

##### Cleaning Data {p1}
> Cleaning fixes errors so results can be trusted. This module covers missing values, duplicates, typos and outliers.
- Find problems first: blanks, duplicates, inconsistent labels, impossible values.
- Standardize text (trim, case) and formats (dates, currency).
- Decide per column: delete, fill or flag missing values.
- Keep the raw data and log every change.
? Why not simply delete all rows with missing values?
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

##### Analysis and Visualization {p1}
> Summarize and visualize cleaned data to find patterns and answer the framed question.
- Aggregate with `GROUP BY` or pivot tables; compare against a baseline or prior period.
- Segment by channel, region or cohort to expose differences hidden in totals.
- Pick the chart that fits the question; build dashboards in Looker Studio with filters.
- Present insight, evidence and recommendation, not only charts.
```sql
SELECT channel,
       COUNT(DISTINCT customer_id) AS customers,
       SUM(amount)                 AS revenue,
       ROUND(AVG(amount), 2)       AS avg_order
FROM orders
GROUP BY channel
ORDER BY revenue DESC;
```

##### From Insights to Predictions {p1}
> Predictive models estimate future outcomes. This module introduces simple prediction with no-code tools like Orange.
- Regression predicts numbers; classification predicts categories.
- Split data into training and test sets to evaluate honestly.
- Compare accuracy with a naive baseline before trusting a model.
- Predictions support decisions; they do not replace understanding of the business.
```text
Orange workflow
File -> Data Sampler (70% train / 30% test)
     -> Logistic Regression + Random Forest
     -> Test and Score (accuracy, AUC)
     -> Confusion Matrix
```

##### Building a Data Analysis Project {p1}
> Putting every step together into a coherent, communicable analysis.
- Structure: problem, data, method, findings, recommendation, limitations.
- Keep every step reproducible: saved queries, documented cleaning, versioned files.
- Tailor the story to the audience; executives want the decision, analysts want the method.
- Publish the result as a dashboard or report others can verify.
```text
Report skeleton
Context & question
Data & cleaning notes
Key findings (3 max, each with a chart)
Recommendation and expected impact
Limitations & next steps
```

#### Data Analysis Fundamentals {p2}
> Shared course (Intermediate level · 70 h). It is mapped in full under the Data Scientist path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-data-analysis-fundamentals
