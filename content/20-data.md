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

##### Core Data Science Concepts {p1}
> Data science combines statistics, programming and domain knowledge. This module covers the lifecycle that structures a project, the four kinds of analytics, and the habits that make results trustworthy. Together they explain what a data scientist actually does between a vague request and a deployed answer.
- Lifecycle: business understanding, data collection, preparation, modeling, evaluation, deployment.
- Descriptive, diagnostic, predictive and prescriptive analytics answer progressively harder questions.
- Domain knowledge decides which features and metrics are meaningful.
- Reproducibility (versioned data, seeded randomness, notebooks or scripts) is part of the craft.
- Projects are iterative: evaluation findings often send you back to data preparation.
- Roles overlap, so communicate with analysts, engineers and product owners using shared definitions.
? What is the difference between descriptive and predictive analytics?
```python
import numpy as np

rng = np.random.default_rng(42)          # seeded -> reproducible results
sales = rng.normal(loc=100, scale=15, size=1000)

print(sales.mean(), sales.std())         # descriptive: what happened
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

##### Exploring Data Analysis {p1}
> Exploratory data analysis (EDA) is how raw tables turn into findings. You summarize, check quality, compare groups and visualize before building any model. The sub-topics follow the order a practitioner works in: inspect and clean, summarize and compare, then visualize.
- Summarize with mean, median, spread and counts before plotting or modeling.
- Compare groups with `groupby` and look at correlations for relationships, not causes.
- Visualize distributions (histogram), relationships (scatter) and trends (line).
- Always check missing values, duplicates and outliers first; they distort every statistic.
- EDA produces hypotheses; confirming them needs tests or experiments.
- Record what you found, including the dead ends.
? Why can the mean mislead where the median does not?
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

###### Python and Its Data Libraries {p1}
> Python is the default language of data science because its libraries cover the whole workflow. NumPy provides fast arrays, pandas provides DataFrames for tabular data, Matplotlib draws charts and scikit-learn trains models. They build on each other: a pandas column is backed by a NumPy array, and scikit-learn accepts both. R remains a strong alternative for statistics, and the concepts transfer between them.
- NumPy: n-dimensional arrays and vectorized math, far faster than Python loops.
- pandas: `DataFrame` and `Series` with labels, joins, `groupby` and time series support.
- Matplotlib (and seaborn on top) for static plots; Plotly for interactive ones.
- scikit-learn: consistent `fit`, `predict`, `score` API for classic ML.
- Prefer vectorized operations over `for` loops across rows.
- Use `.loc` with labels and boolean masks to select data explicitly.
```python
import numpy as np
import pandas as pd

prices = np.array([10.0, 12.0, 8.0])
print(prices * 1.1)                     # vectorized: applies to every element

df = pd.DataFrame({"city": ["SG", "ID", "SG"], "price": prices})
print(df.loc[df["price"] > 9, "city"])  # boolean mask selects rows, label picks the column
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
```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression

X, y = load_iris(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=0)

model = LogisticRegression(max_iter=200).fit(X_tr, y_tr)
print(model.score(X_te, y_te))   # accuracy on unseen data
```

###### Supervised vs Unsupervised Learning {p1}
> In supervised learning every training example has a known answer (the label), and the model learns to map features to it. If the label is a number it is regression; if it is a category it is classification. Unsupervised learning has no labels and looks for structure, such as clusters of similar customers. Choose by whether you have a target to predict: with a target use supervised, otherwise explore with clustering or dimensionality reduction.
- Regression predicts a number (price, demand); classification predicts a class (churn yes or no).
- Unsupervised examples: k-means clustering, PCA for dimensionality reduction.
- Features (X) are inputs; the target (y) is what you predict.
- Labels can be expensive; unsupervised results need human interpretation.
- scikit-learn estimators share `fit`, `predict` and `score`.
- Start with simple models (linear and logistic regression, decision trees) before complex ones.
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

#### Structured Query Language (SQL) Fundamentals {p1} {#course-structured-query-language-sql-fundamentals}
> Learn how relational databases store data and how to read it with SQL. After it you can write basic SELECT queries with filters, sorting and aggregation. (Foundation level.)
- A relational database stores data in tables of rows and columns linked by keys.
- A DBMS manages storage, access, concurrency and security; SQL is the language to talk to it.
- SQL is declarative: you describe the result, the engine picks the plan.
- Core query clauses, in written order: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.
- The engine evaluates clauses in a different logical order (FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT), which explains many beginner errors.
- Always test a destructive statement as a `SELECT` with the same `WHERE` first.
? Why does `WHERE` not work on aggregate results while `HAVING` does?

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

##### Basic Queries {p1}
> SELECT retrieves data. This module covers choosing columns, filtering rows, handling NULL, sorting and limiting, and collapsing rows with aggregates and groups. The sub-topics follow the logical flow of a query: pick columns, filter, order, then summarize.
- `WHERE` filters rows with `=`, `<>`, `BETWEEN`, `IN`, `LIKE` and `IS NULL`.
- `NULL` is unknown: `= NULL` never matches, use `IS NULL`.
- `ORDER BY ... DESC` sorts; `LIMIT` caps rows.
- Aggregates (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) collapse rows; `GROUP BY` sets the groups.
- `HAVING` filters groups after aggregation.
- Logical order is FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT, so aliases defined in SELECT are not visible in WHERE.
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

###### Ethics, Privacy and Bias {p2}
> Analysts routinely handle personal data, so privacy and fairness are part of the job, not an afterthought. The principles are consent (people agreed to this use), minimization (collect and keep only what you need), anonymization (remove or mask identifiers) and purpose limitation. Bias enters earlier than most people think: who is in the data, who was missed and how it was collected shape every later result.
- Personally identifiable information (PII): names, emails, phone numbers, precise locations, IDs.
- Pseudonymization replaces identifiers with tokens; it is reversible and still regulated.
- Anonymization must resist re-identification by combining fields such as zip code, birth date and gender.
- Selection bias: respondents who answer surveys differ from those who do not.
- Survivorship bias: only successful cases remain in the data.
- Report data limitations and who may be under-represented.
? Why is removing the name column not enough to anonymize a dataset?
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
? How would you check whether two numeric columns are related?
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
- Input widgets: `selectbox`, `multiselect`, `slider`, `date_input`, `text_input`, `checkbox`, `button`.
- Widgets in `st.sidebar` keep the main page for results.
- `st.session_state["key"]` stores values across reruns; widgets with `key=` sync automatically.
- A button returns `True` only on the run triggered by the click.
- `st.stop()` ends the script early, useful when required input is missing.
? Why does a normal Python variable reset after each widget interaction?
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
- Order: KPIs, then trend, then breakdown, then raw data in an expander.
- Use consistent colour and number formats (thousands separators, currency).
- Show the data date range and refresh time to build trust.
- Design for one audience and one decision rather than every possible question.
? Which comparison makes a revenue KPI more useful than the raw number alone?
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
? Why does the sample variance divide by n - 1 instead of n?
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
? Can two mutually exclusive events with positive probabilities be independent?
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
```python
def posterior(prior: float, sensitivity: float, false_pos_rate: float) -> float:
    evidence = sensitivity * prior + false_pos_rate * (1 - prior)
    return sensitivity * prior / evidence

for prior in (0.001, 0.01, 0.1, 0.5):
    print(prior, round(posterior(prior, 0.99, 0.01), 3))
# 0.001 -> 0.09, 0.01 -> 0.5, 0.1 -> 0.917, 0.5 -> 0.99
# the same test is far more informative when the condition is common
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
| Decision | H0 true | H0 false |
| --- | --- | --- |
| Reject H0 | Type I error (alpha) | Correct (power) |
| Fail to reject | Correct | Type II error (beta) |
? A p-value of 0.03 means the probability that H0 is true is 3%. Why is that wrong?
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

###### Pitfalls: Peeking, Multiple Comparisons and Novelty {p2}
> Most false A/B wins come from process errors, not arithmetic. Peeking at results repeatedly and stopping when p dips below 0.05 inflates the false positive rate far above 5%, because every look is another chance to be fooled. Testing many metrics, segments or variants without correction does the same. Behavioural effects can also be temporary: users click on something new simply because it is new (novelty), or get used to a change (primacy), so run long enough to cover weekly cycles.
- Peeking: stopping at the first significant result can multiply the false positive rate several times.
- Use sequential testing methods designed for continuous monitoring if early stopping is needed.
- Multiple comparisons: Bonferroni divides alpha by the number of tests; Benjamini-Hochberg controls false discoveries.
- Subgroup mining ("it works for iPhone users in Jakarta") is a hypothesis for a follow-up test, not a result.
- Novelty and primacy effects: check whether the lift decays over days.
- Interference: users who influence each other (marketplaces, social) break independence.
? You tested 20 metrics at alpha 0.05 and one was significant. Is it a win?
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

#### Applied Data Science {p3} {#course-applied-data-science}
> Industry-style data science: managing projects, technical skills, dashboards, segmentation, credit scoring, big data with PySpark and deployment in the cloud. After it you can deliver a data project from brief to production. (Advanced level.)
- Real projects need a process (CRISP-DM style), version control and communication, not just models.
- Unsupervised learning (clustering) and supervised learning (classification) solve distinct business problems.
- Big data moves compute to a cluster; PySpark scales pandas-like code across machines.
- Evaluation must follow the business cost of errors, so choose metrics and thresholds with stakeholders.
- Production means reproducible environments, scheduled jobs, monitoring and secure credentials.
- **Projects:** a customer segmentation analysis, a credit scoring model and a final data science project deployed in the cloud.
? Why is the business metric, not the model metric, the success criterion?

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
| Business goal | ML task | Model metric | Business metric |
| --- | --- | --- | --- |
| Reduce churn | Binary classification | Recall at fixed precision | Retained revenue |
| Forecast demand | Regression, time series | MAPE or RMSE | Stock-outs and waste |
| Group customers | Clustering | Silhouette | Campaign response rate |
| Detect fraud | Imbalanced classification | PR-AUC | Loss prevented |
? Why can a model with 95% accuracy still have no business value?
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

###### Experiment Tracking, Reproducibility and Collaboration {p3}
> A result that cannot be reproduced cannot be trusted or deployed. Reproducibility means fixing random seeds, pinning library versions, versioning the data and code used for each run and recording parameters and metrics. Tools such as MLflow log runs so you can compare experiments and recover the best one. Collaboration also means regular stakeholder reviews, written decisions and a handover document, because a model usually outlives the person who built it.
- Fix seeds (`random_state=0`, `np.random.default_rng(0)`) and record them.
- Pin dependencies in `requirements.txt` or a lock file; record the Python version.
- Version data snapshots or hashes alongside code commits.
- Log parameters, metrics, artifacts and the Git commit for every run (for example MLflow).
- Hold short, regular reviews with stakeholders and record decisions and assumptions.
- Write a model card: purpose, data, metrics, limits, owner, retraining plan.
? Why is logging the Git commit and data version with each experiment important?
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

###### Git for Data Science Work {p3}
> Git records the history of your code so you can collaborate, review and roll back. The core workflow is to make a branch for each change, commit small logical steps with clear messages, push and open a pull request for review. Data science adds special rules: never commit large data files, credentials or notebook outputs containing personal data; keep them out with `.gitignore`, and version data with a tool such as DVC or by storing dated snapshots in object storage.
- Branch per task: `git switch -c feature/rfm-features`; merge through a reviewed pull request.
- Commit small units with imperative messages ("Add recency feature").
- `.gitignore` data folders, `.env` files, model binaries and notebook checkpoints.
- Secrets in the history stay there; rotate any key that was ever committed.
- Strip notebook outputs before committing (`nbstripout`) to avoid leaks and noisy diffs.
- Tag releases of models and the data version they used.
? You committed an API key then deleted it in the next commit. Is it safe?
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

###### Building RFM Features {p3}
> The raw input is a transaction log; the model needs one row per customer. RFM aggregates each customer to recency (days since last purchase), frequency (number of purchases) and monetary value (total or average spend), measured at a fixed snapshot date so the numbers are reproducible. These three features capture engagement, loyalty and value. Money and counts are usually right-skewed, so a log transform stops a few huge customers from dominating the clustering.
- Snapshot date = day after the last transaction in the period.
- Recency: days since last purchase; low values are good.
- Frequency: count of distinct orders; Monetary: sum of spend.
- Exclude cancelled orders and test accounts before aggregating.
- Apply `np.log1p` to frequency and monetary when they are skewed.
- One row per customer; verify with `rfm.index.is_unique`.
? Why compute recency from a fixed snapshot date instead of today's date?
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
| Feature | Known at application? | Verdict |
| --- | --- | --- |
| Income, existing debt | Yes | Use |
| Number of late payments in last 24 months | Yes | Use |
| Days overdue on this loan | No | Leakage, drop |
| Collections status | No | Leakage, drop |
? A feature gives AUC 0.99 on its own. What should you suspect?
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
? Why is removing the gender column not enough to make a model fair?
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

###### Containerizing and Scheduling Pipelines {p3}
> A container packages code, dependencies and the Python runtime into an image that runs the same on a laptop and in the cloud, which removes "works on my machine" problems. A good image pins dependency versions, installs requirements before copying code so layers cache, runs as a non-root user and takes configuration from environment variables. The image is pushed to a registry and run by a scheduler on a cron schedule or by an orchestrator such as Airflow, which handles dependencies between tasks, retries and alerts.
- Order Dockerfile layers by change frequency: base, requirements, then code.
- Pin versions and use slim base images; add a `.dockerignore` to exclude data and `.git`.
- Configuration through environment variables, never baked into the image.
- Jobs must be idempotent: rerunning for the same date gives the same result.
- Schedule with cron-style triggers (Kubernetes CronJob, Cloud Scheduler, Airflow).
- Add retries, timeouts and failure alerts; log to stdout for the platform to collect.
? Why should a scheduled job be idempotent?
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

###### Checking Types, Missing Values and Duplicates {p1}
> Before plotting, confirm that each column has the right type and that nothing silently corrupts the chart. Numbers stored as text sort alphabetically ("10" before "9"), dates stored as strings cannot form a time axis, and missing values may be dropped or drawn as zero depending on the library. Duplicate rows double-count totals. Inspect first, then fix deliberately and record each decision.
- `df.info()` and `df.dtypes` reveal text columns that should be numeric or dates.
- `pd.to_numeric(col, errors="coerce")` and `pd.to_datetime(col)` convert types.
- `df.isna().sum()` counts missing values; decide to drop, fill or show them as a gap.
- `df.duplicated().sum()` finds repeats; `drop_duplicates()` removes them.
- Check ranges (`df.describe()`) for impossible values such as negative ages.
- A line chart with silent gaps can mislead; mark missing periods explicitly.
? Why would a bar chart of values stored as text list "9" after "10"?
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
? How can a truncated y axis change what a bar chart seems to say?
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

###### Color, Titles and Annotation {p1}
> Use color to carry meaning: highlight the one series or bar that matters in a strong color and render everything else in grey. A title should state the insight ("Sales rebounded in April"), not just the topic ("Sales by month"). Direct labels and annotations on the chart reduce the work of matching legend to line. Check accessibility: roughly 8 percent of men have a color vision deficiency, so use colorblind-safe palettes and add a second cue such as labels or direction.
- Highlight and mute: one accent color against grey context.
- Sequential palettes for ordered values, diverging for values around a midpoint, qualitative for categories.
- Avoid red and green as the only distinguishing pair.
- Titles state the takeaway; subtitles give units and period.
- Annotate events (campaign start, outage) directly at the data point.
- Remove clutter: heavy gridlines, borders, redundant legends and chart junk.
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

###### Data Types and Variables {p1}
> Every column has a type that decides which operations are meaningful. Numeric data supports arithmetic; categorical data (city, plan) supports counting and grouping; dates support ordering and intervals; text needs cleaning before use. Numeric data splits further into discrete counts and continuous measurements. Treating a category code such as a postal code as a number is a classic error, since averaging it has no meaning.
- Numeric: discrete (counts) or continuous (price, weight); mean and sum make sense.
- Categorical: nominal (no order, like city) or ordinal (ordered, like rating).
- Date and time: store as real dates so you can filter, sort and compute intervals.
- Identifiers (customer id, postal code) are labels, not quantities.
- Boolean flags (is_returning) are useful for segmentation.
- Check the type of each column right after loading the data.
? Why is the average of postal codes meaningless even though they look like numbers?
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
| Weak question | Sharper question |
| --- | --- |
| "Why are users leaving?" | "Which user segments show the largest rise in 30-day churn since June?" |
| "Is the campaign working?" | "Did customers who saw the campaign have a higher 14-day conversion rate than a matched group?" |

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
| Source | Strength | Caution |
| --- | --- | --- |
| Database | Fresh, queryable | Needs access, schema knowledge |
| CSV export | Easy to share | No types, goes stale |
| API | Programmatic, current | Rate limits, nested JSON |
| Survey | Captures opinions | Sampling and response bias |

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
? Why can a model scoring 99% on its training data still fail on new customers?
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
