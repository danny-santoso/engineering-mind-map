## Cloud & DevOps
> Paths for running software: DevOps culture, Linux, networking, CI/CD, containers and Kubernetes, and designing and operating systems on Google Cloud.
- **DevOps Engineer**: the delivery pipeline and the platform it deploys to
- **Google Cloud Professional**: cloud services, IAM, networking and architecture on Google Cloud
- **Shared mindset**: automate everything, measure everything, design for failure
| Path | Courses |
| --- | --- |
| DevOps Engineer | 5 |
| Google Cloud Professional | 5 |

### DevOps Engineer {p1}
> DevOps culture and practice, networking, Linux administration and CI/CD pipelines, then containers, Kubernetes, service meshes and asynchronous microservices. 5 courses.
| Step | Course | Level |
| --- | --- | --- |
| 1 | DevOps Fundamentals | Foundation |
| 2 | Computer Networking for Beginners | Beginner |
| 3 | Becoming a Linux System Administrator | Intermediate |
| 4 | Implementing CI/CD | Intermediate |
| 5 | Building a Microservices Architecture | Advanced |

#### DevOps Fundamentals {p1} {#course-devops-fundamentals}
> Introduces DevOps culture, principles, the CALMS framework and everyday practices and tools that let teams ship software faster, safer and more reliably. (Foundation level.)
- DevOps is a culture first (shared ownership between dev and ops) and tooling second.
- The goal is fast, frequent, low-risk delivery with quick feedback.
- Automation, measurement and sharing are recurring themes across all practices.
- Speed and stability are not a trade-off: high-performing teams achieve both.
- Every practice exists to shorten a feedback loop or to remove a manual, error-prone step.
- Start small, measure the result, and improve continuously.
? Why is buying a CI tool not the same as adopting DevOps?
= DevOps is mainly a change in culture and ways of working: shared ownership between development and operations, small batches, fast feedback and continuous improvement. A CI tool only automates steps; without changing team structure, collaboration and practices, the old handoffs and bottlenecks remain.

##### DevOps Overview {p1}
> DevOps joins development and operations so the same team builds, ships and runs the software. It emerged to remove the wall between teams who want change and teams who want stability. This module explains the problem DevOps solves, what the lifecycle looks like, and how neighbouring terms such as SRE and DevSecOps relate to it.
- Traditional silos cause slow handoffs, blame and large risky releases.
- DevOps shortens the loop from idea to production and back with feedback.
- It covers the full lifecycle: plan, code, build, test, release, deploy, operate, monitor.
- Related terms: SRE, DevSecOps, platform engineering.
- Ownership means the team that writes the code also carries the pager for it.
- DevOps is not a job title or a tool; it is a way of working.
```text
Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor
  ^                                                              |
  +-------------------------- feedback --------------------------+
```

###### The Problem DevOps Solves: Silos and Handoffs {p1}
> In a traditional organization developers are rewarded for shipping change and operations for keeping systems stable, so the two groups have opposite incentives. Code is thrown over a wall, deployed rarely and manually, and failures lead to blame. Releases batch many changes together, so when something breaks it is hard to find which change caused it. DevOps aligns the incentives by giving one team shared responsibility for delivery and for running the product.
- Handoffs add waiting time that is invisible in the code but dominates lead time.
- Big infrequent releases carry more risk than small frequent ones.
- Manual deployment steps differ between runs and cause "works on my machine" failures.
- Misaligned goals lead to blame instead of learning.
- Long feedback loops mean bugs are found weeks after they were written.
- Shared on-call makes developers feel the cost of fragile code.
- Benefits of adopting DevOps: faster time to market, higher release quality, quicker recovery from failures and less stressful releases for the team.
- Automation also lowers cost, because people stop spending hours on repetitive manual deployments and firefighting.
| Aspect | Siloed model | DevOps model |
| --- | --- | --- |
| Ownership | Dev builds, Ops runs | Team builds and runs |
| Release size | Large, rare | Small, frequent |
| Deployment | Manual runbooks | Automated pipeline |
| Failure response | Blame | Blameless learning |
| Feedback | Weeks | Minutes to hours |

###### The DevOps Lifecycle and Feedback Loop {p1}
> The DevOps lifecycle is drawn as an infinity loop: plan, code, build, test, release, deploy, operate and monitor, then back to plan. Each stage hands a small, verified change to the next, and automated checks stop bad changes early. Monitoring data from production feeds the next round of planning, so the loop is closed by evidence rather than guesses. The mistake is treating the stages as a one-way assembly line that ends at deployment.
- Plan: backlog, small stories, clear acceptance criteria.
- Code and build: version control, short-lived branches, reproducible builds.
- Test and release: automated tests, packaged artifacts, versioned releases.
- Deploy and operate: automated rollout, configuration as code, on-call.
- Monitor: metrics, logs and alerts that show real user impact.
- The fastest loop wins: shorter cycles mean cheaper mistakes.
- Each stage should be automated enough to repeat without a person.
| Stage | Typical output | Example tool |
| --- | --- | --- |
| Plan | Backlog items | Issue tracker |
| Code | Commits and pull requests | Git |
| Build and test | Tested artifact | CI server |
| Deploy | Running release | Kubernetes, Terraform |
| Monitor | Dashboards and alerts | Prometheus, logs |

###### DevOps, SRE, DevSecOps and Platform Engineering {p1}
> Several terms overlap with DevOps, and learners often confuse them. Site Reliability Engineering (SRE) is a concrete way of doing operations with software engineering practices, using SLOs and error budgets to decide when to ship and when to stabilize. DevSecOps builds security checks into the pipeline instead of reviewing at the end. Platform engineering creates an internal platform, such as self-service pipelines and environments, so product teams can deliver without becoming infrastructure experts. They share the goals of automation, shared ownership and fast feedback.
- SRE: reliability targets (SLOs), error budgets, toil reduction, incident response.
- DevSecOps: dependency scanning, secret detection and policy checks in CI.
- Platform engineering: a "paved road" of reusable tooling and templates.
- A DevOps team that becomes a separate silo defeats the purpose.
- The error budget turns reliability into a shared, measurable decision.
- Choose the practice that fits your team size; small teams rarely need a platform team.
| Term | Focus |
| --- | --- |
| DevOps | Culture and delivery flow |
| SRE | Reliability through engineering and SLOs |
| DevSecOps | Security inside the pipeline |
| Platform engineering | Internal self-service platform |

##### DevOps Principles {p1}
> A few principles guide DevOps decisions, often framed as The Three Ways: flow, feedback and continual learning. They explain why practices such as small batches, automated tests and blameless post-mortems work. Principles matter more than tools because tools change while the principles keep guiding what to improve next. The sub-topics take each of the three ideas and the small-batch habit behind them.
- Flow: make work visible, limit work in progress and use small batch sizes.
- Feedback: detect problems early with tests, monitoring and short loops.
- Continual learning: blameless post-mortems and experimentation.
- Small, frequent releases are less risky than big infrequent ones.
- Automate repetitive work to remove human error.
- Optimize the whole system, not one team's local speed.
| Way | Question it asks | Typical practice |
| --- | --- | --- |
| Flow | How quickly does work reach users? | Small batches, WIP limits |
| Feedback | How fast do we learn it is wrong? | Tests, monitoring |
| Learning | How do we get better? | Post-mortems, experiments |

###### The First Way: Flow and Small Batches {p1}
> Flow is about how fast work moves from idea to production. Work waiting in queues is waste, so you make the work visible, for example on a board, and limit how many items are in progress at once. Small batches such as one small change per pull request move faster, are reviewed more carefully, and are far easier to roll back. Large batches hide risk because many changes interact. A common mistake is starting many tasks to look busy, which slows everything down.
- Visualize work on a board with columns from backlog to done.
- Limit work in progress (WIP) so items finish instead of piling up.
- Identify the bottleneck stage; improving other stages does not help.
- Smaller changes mean smaller blast radius and quicker debugging.
- Trunk-based development with short-lived branches supports small batches.
- Feature flags let unfinished code ship safely, turned off.
- Measure lead time to see where work waits.
? Why does limiting work in progress make delivery faster?
= Less work in progress means less context switching and less waiting in queues, so each item finishes sooner (Little's law: cycle time grows with WIP). Finishing small batches quickly also exposes bottlenecks and gets feedback earlier.

###### The Second and Third Ways: Feedback and Continual Learning {p1}
> The Second Way amplifies feedback: the earlier a problem is found, the cheaper it is to fix, so you add automated tests, code review, and production monitoring to learn within minutes. The Third Way builds a culture of experimentation and learning, where failures are treated as information about the system and not as a person's fault. A blameless post-mortem asks what conditions allowed the failure and what will prevent it, and produces concrete action items. Teams that practice recovering from failure, for example with game days, recover faster in real incidents.
- Shift left: run tests, linters and security checks as early as possible.
- Fast, reliable test suites matter more than a large slow one.
- Monitoring and alerting give feedback from real users.
- Blameless post-mortems record timeline, contributing factors and follow-up actions.
- Share learnings in writing so other teams avoid the same failure.
- Experiment safely with canary releases and feature flags.
- Reserve time for improving the system, not only for features.
| Post-mortem section | Content |
| --- | --- |
| Summary | What happened and the impact |
| Timeline | Key events with timestamps |
| Contributing factors | System conditions, not individuals |
| Action items | Owner and due date for each fix |

##### CALMS Framework {p1}
> CALMS is a checklist to assess DevOps adoption: Culture, Automation, Lean, Measurement and Sharing. It helps a team see which dimension is weakest, because adding tools without culture or measurement rarely works. This module explains what each letter means in practice and how the DORA metrics make measurement concrete.
- **Culture:** shared responsibility, trust and collaboration across roles.
- **Automation:** build, test, deploy and infrastructure steps run without manual work.
- **Lean:** eliminate waste, deliver value in small increments.
- **Measurement:** track deployment frequency, lead time, change failure rate and time to restore (DORA metrics).
- **Sharing:** open knowledge, documentation and tools across teams.
- Use CALMS as a self-assessment: score each letter and improve the lowest.
| Letter | Looks like | Warning sign |
| --- | --- | --- |
| Culture | Shared ownership, blameless reviews | Blame, hand-offs |
| Automation | One-click pipelines | Manual deploy checklists |
| Lean | Small batches, limited WIP | Long queues, big releases |
| Measurement | Dashboards and DORA metrics | Decisions by opinion |
| Sharing | Docs, demos, inner source | Knowledge in one person |
? Which DORA metric measures stability and which measure speed?
= Change failure rate and time to restore service measure stability, while deployment frequency and lead time for changes measure speed (throughput).

###### Culture, Lean and Sharing {p1}
> Culture, Lean and Sharing are the human side of CALMS. Culture means trust and shared responsibility, where people speak up about problems without fear. Lean thinking removes waste, such as waiting, rework, handoffs and unused features, so value flows to users faster. Sharing spreads knowledge through documentation, demos, pairing, runbooks and shared tools, so no single person is a bottleneck. Leaders shape culture most by how they react to failure.
- Psychological safety lets people report mistakes early.
- Cross-functional teams reduce dependencies and handoffs.
- The seven wastes of lean include waiting, defects, extra processing and unused work.
- Value stream mapping shows where work waits.
- Runbooks and written decisions make knowledge reusable.
- Regular demos and blameless reviews spread learning.
- Do not reward heroics; reward systems that do not need heroes.
| Lean waste | Software example |
| --- | --- |
| Waiting | Pull request sits unreviewed for days |
| Defects | Bug found in production |
| Overproduction | Feature nobody uses |
| Handoffs | Ticket bounces between teams |

###### Automation and Measurement with DORA Metrics {p1}
> Automation replaces repeatable manual steps with scripts and pipelines, which makes them fast, consistent and auditable. Measurement turns improvement into evidence, and the DORA research identified four metrics that predict delivery performance. Deployment frequency and lead time for changes measure speed, while change failure rate and time to restore service measure stability. Elite teams are good at both, which shows speed and stability support each other. Measure the team's system, never use the numbers to rank individuals.
- Deployment frequency: how often you release to production.
- Lead time for changes: from commit to running in production.
- Change failure rate: share of deployments that cause a failure needing a fix.
- Time to restore service: how fast you recover from an incident.
- Track trends over time instead of chasing a single number.
- Gather data automatically from the pipeline and incident tool.
- Using metrics as targets for individuals makes people game them.
| Metric | Dimension | Question |
| --- | --- | --- |
| Deployment frequency | Speed | How often do we ship? |
| Lead time for changes | Speed | How long from commit to production? |
| Change failure rate | Stability | How often do changes fail? |
| Time to restore | Stability | How fast do we recover? |
```text
Last 30 days (example data)
deployments:            60   -> deployment frequency = 2 per day
median commit-to-prod:  3 h  -> lead time = 3 hours
failed deployments:      6   -> change failure rate = 6 / 60 = 10 percent
incident durations:     [20, 45, 30] min -> mean time to restore = 32 minutes
```

##### DevOps Practices {p1}
> Practical DevOps combines version control, continuous integration and delivery, infrastructure as code, monitoring and feedback. These practices turn the principles into daily routines that automate the path from a commit to a running, observed release. The sub-topics go through them in the order a change travels: source control, pipeline, infrastructure and production feedback.
- Version control (Git) is the single source of truth for code and configuration.
- CI builds and tests every change; CD ships passing builds automatically or with one approval.
- Infrastructure as code makes environments reproducible and reviewable.
- Monitoring and logging close the loop by feeding production data back to developers.
- Common tools: Git, Jenkins/GitHub Actions, Docker, Kubernetes, Terraform, Prometheus.
- Each practice is valuable alone but most powerful when connected end to end.
| Practice | Removes which problem |
| --- | --- |
| Version control | Lost and untraceable changes |
| CI | Late integration bugs |
| CD | Risky manual releases |
| Infrastructure as code | Inconsistent environments |
| Monitoring | Blindness in production |
```yaml
# Minimal pipeline illustrating the practices together
name: pipeline
on: [push]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: make test
      - run: docker build -t app:${{ github.sha }} .
```

###### Version Control and Branching Strategies {p1}
> Version control records every change to code and configuration with who, when and why, and makes collaboration and rollback possible. Git is the standard. A branching strategy decides how work is integrated: long-lived feature branches cause painful merges, while trunk-based development merges small changes into the main branch at least daily, protected by automated checks. Pull requests add review and trigger the CI pipeline. Store everything that defines the system, including pipeline and infrastructure files, in the repository.
- Commit small, focused changes with meaningful messages.
- Protect the main branch: require review and passing CI.
- Trunk-based development keeps branches short, under a day or two.
- Feature flags decouple deployment from release.
- Tag releases with semantic versions so you know what is deployed.
- Never commit secrets; use a secret manager and scan for leaks.
- Revert by committing a new change instead of rewriting shared history.
| Strategy | Branch life | Fit |
| --- | --- | --- |
| Trunk-based | Hours to a day | Fast CI/CD teams |
| Feature branches | Days to weeks | Slower release cadence |
| Gitflow | Long-lived release branches | Versioned packaged software |
```bash
git switch -c fix/login-timeout
git add -A && git commit -m "Fix login timeout when session store is slow"
git push -u origin fix/login-timeout
# open a pull request; CI runs; after review it is merged into main
git tag -a v1.4.2 -m "Release 1.4.2"
git push origin v1.4.2
```

###### Continuous Integration and Continuous Delivery {p1}
> Continuous integration (CI) means every change is merged often and automatically built and tested, so integration problems show up within minutes. Continuous delivery keeps the main branch always releasable, with the deployment to production one approval away, while continuous deployment removes the approval and releases every passing change. A pipeline is a series of stages such as lint, unit tests, build, integration tests and deploy, and a failure stops the line. A slow or flaky test suite undermines the whole idea, because people stop trusting it.
- Build once and promote the same artifact through environments.
- Run fast checks first so failures show up early.
- Keep the pipeline under about ten minutes for fast feedback.
- Fix a broken build immediately; it blocks everyone.
- Cache dependencies to speed up runs.
- Deployment strategies: rolling, blue-green and canary reduce risk.
- Delivery means ready to release; deployment means actually released.
| Term | Meaning | Human approval |
| --- | --- | --- |
| Continuous integration | Build and test every change | Not applicable |
| Continuous delivery | Always releasable, deploy on demand | Yes |
| Continuous deployment | Every passing change goes live | No |
```yaml
name: ci-cd
on:
  push:
    branches: [main]
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production        # can require a manual approval
    steps:
      - uses: actions/checkout@v4
      - run: docker build -t registry.example.com/app:${{ github.sha }} .
      - run: ./scripts/deploy.sh ${{ github.sha }}
```

###### Infrastructure as Code and Containers {p1}
> Infrastructure as code (IaC) defines servers, networks and databases in text files that are versioned, reviewed and applied by a tool, so any environment can be recreated on demand. Declarative tools such as Terraform compare the desired state with the real state and apply the difference, which removes configuration drift and manual snowflakes. Containers package an app with its dependencies into an image that runs the same on a laptop, in CI and in production, and orchestrators such as Kubernetes schedule and heal them. Together they make environments disposable and consistent.
- Treat infrastructure changes like code: pull request, review, pipeline.
- Declarative describes the end state; imperative scripts describe the steps.
- Immutable infrastructure replaces servers rather than patching them in place.
- A Docker image is built once and promoted unchanged to every environment.
- Keep IaC state in a remote, locked backend and never commit secrets.
- Drift happens when someone changes things by hand in the console.
- Start small: containerise one service and codify one environment.
? What problem does immutable infrastructure avoid compared with patching servers by hand?
= Servers patched by hand drift apart over time (configuration drift), becoming unique "snowflakes" that are hard to reproduce, debug or recover. Immutable infrastructure replaces servers with fresh ones built from a versioned image, so every environment is identical and rollback is just redeploying the previous image.
```dockerfile
FROM node:20-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

###### Monitoring, Logging and Incident Feedback {p1}
> Deploying is not the end, because you need to know whether the release works for real users. Monitoring collects metrics such as request rate, errors and latency, logging records events with context, and alerting tells a person when users are affected. Good alerts target symptoms, such as a rising error rate, rather than causes, and every alert should need action. After an incident a blameless review turns the lesson into fixes, and the data feeds back into planning, closing the DevOps loop. Observability lets you ask new questions of a running system without shipping new code.
- Four golden signals: latency, traffic, errors and saturation.
- Metrics show that something is wrong; logs and traces help find why.
- Structured logs with request ids are searchable.
- Define an on-call rotation and a clear incident process.
- Track error budgets against service level objectives.
- Use dashboards for trends and alerts for action.
- Feed incident learnings into the backlog as real work.
| Signal | Example question |
| --- | --- |
| Latency | How long do requests take? |
| Traffic | How many requests per second? |
| Errors | What fraction of requests fail? |
| Saturation | How full are CPU, memory, queues? |
```yaml
# Prometheus alert: page when more than 5 percent of requests fail for 10 minutes
groups:
  - name: app
    rules:
      - alert: HighErrorRate
        expr: sum(rate(http_requests_total{status=~"5.."}[5m])) / sum(rate(http_requests_total[5m])) > 0.05
        for: 10m
        labels:
          severity: page
        annotations:
          summary: "More than 5 percent of requests are failing"
```

##### DevOps Adoption Stories {p1}
> Case studies show how real organisations adopted DevOps, which obstacles they hit and the results they measured. Reading them helps you recognise patterns, such as starting with one team and a clear pain point, and avoid common traps. This module summarises how a successful adoption usually unfolds and how to measure whether it worked.
- Adoption is mostly cultural change, so start small with one team and one pipeline.
- Typical outcomes: higher deployment frequency, lower lead time and fewer failed releases.
- Common obstacles: resistance to change, legacy systems and unclear ownership.
- Measure before and after so the benefits are visible.
- Executive sponsorship and visible early wins build momentum.
- Expand by sharing what worked, not by mandating a toolset.
| Phase | Action | Outcome |
| --- | --- | --- |
| Assess | Baseline DORA metrics and CALMS | Shared view of pain points |
| Pilot | One team, one service, one pipeline | Early measurable win |
| Scale | Templates, training, platform | Repeatable practice |
| Sustain | Review metrics, retrospectives | Continuous improvement |

###### Case Study: Amazon's DevOps Transformation {p1}
> In the early 2000s Amazon's retail site ran as one large monolithic application. Hundreds of developers changed the same codebase, every release needed heavy coordination, and a single bad change could hold up everyone. Amazon responded by changing its architecture and its organisation together: teams were required to expose their data and functions only through service interfaces, the monolith was split into many independent services, and each small team owned its service end to end, captured in CTO Werner Vogels' phrase "you build it, you run it". Amazon then built internal tooling, including a deployment system called Apollo, so any team could release on its own. By 2011 Amazon reported deploying to production on average every few seconds on weekdays, and the same internal infrastructure skills grew into Amazon Web Services.
- Starting point: a tightly coupled monolith, slow coordinated releases and teams waiting on each other.
- Service interfaces became the only way teams could use each other's data, which forced clear boundaries.
- "Two-pizza teams" kept each team small enough to move fast and own one service fully.
- Ownership included operations: the team that wrote the service was paged when it failed.
- Automated deployment tooling turned releases from events into routine, frequent, small changes.
- The transformation took years and was driven from the top, not by buying a tool.
| Before | After |
| --- | --- |
| One monolithic codebase | Many independent services |
| Releases coordinated across teams | Each team deploys on its own |
| Separate operations group | Teams run what they build |
| Manual, infrequent deployments | Automated, many deployments a day |
? Why did Amazon change its team structure at the same time as its architecture?
= Because of Conway's law: systems mirror the communication structure of the organisation. Splitting the monolith into services only lets teams move independently if each small team owns its service end to end, so architecture and team boundaries had to change together.
```text
Early 2000s   monolith, coordinated releases, long lead times
~2002         rule: teams talk only through service interfaces (APIs)
mid 2000s     services owned by small teams, "you build it, you run it"
2006          the internal infrastructure know-how becomes AWS
2011          reported average of one production deployment every few seconds
```

###### Lessons from Amazon's Transformation {p1}
> The most useful lesson from Amazon is that architecture, team structure and culture must change together. Small, autonomous teams with clear ownership can only move independently if the system is split along the same lines, which is Conway's law in action. Automation made frequent releases safe, and frequent releases made each change smaller and easier to fix. The common mistake is copying the visible outcome, such as microservices or thousands of deployments a day, without the ownership, tooling and years of gradual change behind it. Most organisations should take the principles and apply them at their own scale.
- Align team boundaries with system boundaries so teams do not block each other.
- Give teams full ownership, including running their service in production.
- Treat interfaces between teams as contracts that can evolve without coordination.
- Invest in shared, self-service tooling so every team benefits from automation.
- Small, frequent deployments reduce the risk and impact of each change.
- Leadership commitment and patience matter more than any single tool.
| Lesson | How a smaller company can apply it |
| --- | --- |
| Ownership | Each service has one owning team and on-call rotation |
| Clear interfaces | Versioned APIs between team-owned components |
| Automation | One pipeline template reused by all teams |
| Small batches | Merge and deploy small changes daily |
? Which Amazon practice would you apply first in a team of ten developers, and why?
= A reasonable first step is small, frequent, automated deployments with a reliable pipeline, because it reduces the risk of each change and builds the safety net everything else needs. Splitting into many independent teams and services rarely pays off at ten developers; clear ownership of components is a lighter version of the same idea.
```text
Apply the lessons at your own scale (example plan for one team)
1. Name an owner and an on-call rotation for each service
2. Put the build, tests and deployment into one automated pipeline
3. Release small changes at least weekly, then daily
4. Track deployment frequency and failure rate before and after
```

###### A Typical Adoption Journey {p1}
> Successful adoptions rarely start with a big-bang reorganization. A team picks a painful, visible problem, such as a monthly manual release that regularly fails, and applies DevOps practices to it: version everything, automate the build and tests, then automate deployment. They record baseline numbers first, so improvements are provable. Once the pilot shows results, other teams adopt the same practices by choice, supported by shared templates and a champions network. The usual mistake is mandating tools across the company before one team has shown the practices actually work.
- Pick a pilot with real pain and a supportive team.
- Capture baselines: release frequency, lead time, failure rate, restore time.
- Automate the riskiest manual step first.
- Share demos and metrics openly to spread interest.
- Build reusable pipeline templates from what the pilot learned.
- Keep improving with regular retrospectives.
- Celebrate learning from failures, not only successes.
```text
Example before and after for one pilot team (illustrative numbers)
metric                 before            after 6 months
deployment frequency   once a month      several per week
lead time              3 weeks           2 days
change failure rate    30 percent        10 percent
time to restore        1 day             1 hour
```

###### Obstacles, Pitfalls and Measuring Success {p1}
> Most obstacles are organizational, not technical. Teams resist change because it threatens habits and roles, legacy systems without tests are hard to automate, and unclear ownership leaves nobody responsible for production. A frequent pitfall is renaming the operations team "DevOps" without changing responsibilities, which creates yet another silo. Tools bought before the process is understood automate a bad process faster. You know adoption is working when delivery metrics improve and people report less stress around releases, so measure both numbers and team sentiment.
- Address fear directly: explain what changes and what does not.
- Add tests around legacy code gradually before automating its release.
- Define clear ownership for each service, including on-call.
- Avoid a "DevOps team" that becomes a gatekeeper.
- Use DORA metrics and short surveys to track results.
- Do not turn metrics into individual targets.
- Expect progress in steps; keep investing in small improvements.
| Pitfall | Why it fails | Better approach |
| --- | --- | --- |
| Tools first | Automates a broken process | Fix the process, then automate |
| Rename Ops to DevOps | New silo, same incentives | Share ownership |
| Big-bang rollout | Resistance, no evidence | Pilot then scale |
| Metrics as targets | People game the numbers | Use metrics to learn |

#### Computer Networking for Beginners {p1} {#course-computer-networking-for-beginners}
> Covers computer networking from the ground up: network types, the OSI and TCP/IP models, IP addressing, DNS, network security and networking services on AWS. (Beginner level.)
- Networks move data in layers; each layer adds its own header (encapsulation) and the receiver removes them in reverse order.
- IP addresses locate hosts, ports locate applications, MAC addresses identify interfaces on one link, DNS maps names to addresses.
- Every problem can be debugged layer by layer: cable and Wi-Fi, then IP and routing, then TCP and ports, then the application.
- Security is layered: firewalls, segmentation, encryption and least privilege; no single control is enough.
- Cloud networks (VPCs) reuse the same concepts, only virtualised and configured through APIs.
- **Final project:** designing and configuring a network on AWS.
? What is the difference between an IP address and a MAC address?
= An IP address is a logical layer 3 address assigned by the network, used to route packets between networks, and it can change. A MAC address is a layer 2 hardware address burned into the network interface, used to deliver frames within the local network segment.

##### Computer Network Fundamentals {p1}
> A computer network connects devices to share data and resources. Networks are classified by scope, arranged in topologies, and built from a small set of devices. Understanding these building blocks and the three performance measures (bandwidth, latency, throughput) gives you the vocabulary for everything that follows.
- Scope runs from PAN (a few metres) through LAN, MAN and WAN; the Internet is a network of networks.
- Hosts send frames to a switch, the switch forwards them inside the LAN, and a router forwards packets between networks.
- Wired links (Ethernet, fibre) offer stable latency; wireless links share the air and suffer interference.
- Performance has three separate numbers: capacity, delay and what you really achieve.
- Basic tools such as `ping`, `traceroute` and `ip addr` answer the first debugging questions.
| Scope | Typical size | Example |
| --- | --- | --- |
| PAN | Around one person | Bluetooth headphones |
| LAN | Home, office, building | Office Ethernet and Wi-Fi |
| MAN | A city | City-wide fibre ring |
| WAN | Countries and continents | The Internet, corporate links between offices |

###### Network Types and Topologies {p1}
> A topology is the shape of how devices are connected. Modern LANs are almost always a **star**: every host connects to a central switch, so one broken cable affects only one host. Older **bus** and **ring** layouts shared one medium and are now mostly historical, while **mesh** designs (every node linked to several others) give redundancy and are used in the Internet backbone and Wi-Fi mesh systems. Choose a topology by weighing cost, fault tolerance and how easily you can add devices.
- Star: simple, easy to troubleshoot, but the central switch is a single point of failure.
- Bus: one shared cable, cheap but a break takes down everything and collisions are common.
- Ring: traffic circulates in one direction; one failure breaks the ring unless it is dual.
- Full mesh needs n(n-1)/2 links, which is why it is used only where redundancy is worth the cost.
- Hybrid designs combine them, such as stars connected in a tree.
- Logical topology (how data flows) can differ from physical topology (how cables run).
| Topology | Fault tolerance | Cost | Typical use |
| --- | --- | --- | --- |
| Star | Medium (switch is a single point) | Low | Office and home LANs |
| Bus | Low | Very low | Legacy Ethernet |
| Ring | Low to medium | Medium | Legacy token ring, metro fibre |
| Mesh | High | High | Backbones, Wi-Fi mesh |
? Why is a star topology more resilient to a single cable failure than a bus?
= In a star each device has its own cable to a central switch, so a broken cable disconnects only that device. In a bus all devices share one backbone cable, so a break or fault on it can take down communication for the whole network.
```text
Star:                   Full mesh (4 nodes, 6 links):

   A   B                 A ---- B
    \ /                  | \  / |
   [switch]              |  \/  |
    / \                  |  /\  |
   C   D                 C ---- D
```

###### Network Devices: Switch, Router, Access Point and Modem {p1}
> Each device works at a different layer. A **switch** learns which MAC address sits behind which port and forwards frames only to that port, so hosts in one LAN talk directly. A **router** connects different networks by looking at destination IP addresses in a routing table and forwarding to the next hop. An **access point** bridges Wi-Fi clients onto the wired LAN, and a **modem** converts the provider's signal (cable, DSL, fibre) to Ethernet. Home "routers" bundle all four roles in one box.
- A switch builds a MAC address table by watching source addresses; unknown destinations are flooded.
- A hub repeats every bit to every port; it is obsolete because it causes collisions.
- A router separates broadcast domains; a switch alone keeps everything in one.
- Routers also do NAT, DHCP and basic firewalling in home and small-office devices.
- A layer 3 switch routes between VLANs at switching speed.
- A default gateway is the router address that hosts use for any destination outside their subnet.
| Device | Layer | Forwards by | Connects |
| --- | --- | --- | --- |
| Hub | 1 | Nothing (repeats) | Hosts (obsolete) |
| Switch | 2 | MAC address | Hosts in one LAN |
| Router | 3 | IP address | Different networks |
| Access point | 1 and 2 | MAC address | Wi-Fi clients to wired LAN |
```bash
ip route                 # shows "default via 192.168.1.1 dev eth0"
ip neigh                 # ARP table: IP to MAC of neighbours on this LAN
arp -a                   # same idea on macOS and Windows
```

###### A Short History of the Internet {p1}
> The Internet grew out of ARPANET, a US research network that first linked four university computers in 1969. It proved that **packet switching**, cutting data into small packets that are routed independently, suits computer traffic better than reserving a dedicated circuit as a phone call does. In 1983 ARPANET switched to the **TCP/IP** protocols, which let separate networks interconnect into one "network of networks", and DNS soon replaced a single shared hosts file. In 1989 to 1991 Tim Berners-Lee at CERN created the World Wide Web (HTTP, HTML and URLs) on top of it, and in the 1990s commercial providers took over the backbone. A common confusion is treating the Web and the Internet as the same thing: the Web is one application that runs over the Internet.
- Packet switching shares links efficiently and routes around failed links, unlike circuit switching.
- TCP/IP was open and independent of any hardware vendor, which let it spread everywhere.
- Internet standards are published as RFCs by the IETF; anyone can read and implement them.
- Email and file transfer existed before the Web; the Web made the Internet usable for the public.
- IPv4 was designed in 1981, when 4.3 billion addresses looked like plenty.
- Mobile, cloud and IoT growth drove today's scale and the move to IPv6.
| Year | Milestone |
| --- | --- |
| 1969 | ARPANET connects its first four nodes |
| 1974 | Cerf and Kahn publish the TCP/IP design |
| 1983 | ARPANET adopts TCP/IP; DNS is introduced |
| 1991 | The World Wide Web becomes public |
| 1995 | Commercial backbones replace the government-funded NSFNET |
? Why is the World Wide Web not the same thing as the Internet?
= The Internet is the global network of interconnected networks that carries data using TCP/IP. The Web is one application running on top of it: documents and resources linked by URLs and transferred over HTTP, alongside other services like email, DNS and file transfer.
```text
Circuit switching (phone):   A ========= reserved path ========= B

Packet switching (Internet): A -> [p1] -> R1 -> R3 -> B
                             A -> [p2] -> R2 -> R3 -> B   (packets may take different paths)
```

###### How the Internet Works {p1}
> The Internet is tens of thousands of independent networks, called **autonomous systems** (ISPs, cloud providers, universities, large companies), that agree to exchange traffic. Your device sends packets to its home router, which passes them to your ISP. Each router looks only at the destination IP address and forwards the packet one hop closer, and between autonomous systems the **BGP** protocol announces which address ranges each network can reach. ISPs connect through paid transit and free peering at Internet exchange points, and undersea cables carry traffic between continents. Before any of this, DNS turns the name you typed into an IP address. The usual misconception is that a central computer runs the Internet; there is none, only cooperating networks.
- Opening a web page: DNS lookup, TCP (and TLS) handshake, HTTP request, response, then rendering.
- Routers forward hop by hop; no single router knows the full path.
- Each autonomous system has a number (ASN) and announces its address prefixes with BGP.
- Large networks reach each other through peering; smaller ISPs buy transit from them.
- Content delivery networks keep copies of content close to users to cut latency.
- `traceroute` reveals the hops, and often the networks, a packet crosses.
```bash
dig +short example.com                     # 1. name to IP address
traceroute -n example.com                  # 2. routers on the path, hop by hop
curl -sv https://example.com -o /dev/null 2>&1 | grep -E "Connected|SSL connection|HTTP/"   # 3. TCP, TLS, HTTP
whois -h whois.radb.net 8.8.8.8 | grep -i origin   # which autonomous system announces this address
```

###### Bandwidth, Latency and Throughput {p1}
> **Bandwidth** is the maximum data rate of a link (a six-lane road), **latency** is how long one bit takes to arrive (the length of the road), and **throughput** is the rate you really get once overhead, loss and congestion are counted. A fast link can still feel slow if latency is high, because each TCP round trip waits for an acknowledgement. Latency has a hard physical floor: light in fibre travels about 200,000 km/s, so a round trip between Singapore and London takes at least 100 ms.
- Bandwidth is measured in bits per second (Mbps); file sizes are in bytes, so divide by 8.
- Latency has propagation, transmission, queuing and processing parts.
- Jitter is variation in latency and hurts voice and video more than raw delay.
- Packet loss forces TCP retransmissions and cuts throughput sharply.
- The bandwidth-delay product is bandwidth times round-trip time and equals how much data must be in flight to fill the pipe.
- Use `ping` for latency and loss, and a tool such as `iperf3` for throughput.
```bash
ping -c 4 example.com          # min/avg/max/mdev round-trip time in ms
traceroute example.com         # latency per hop
iperf3 -s                      # on the server
iperf3 -c 203.0.113.10         # on the client: measures throughput
```

##### OSI and TCP/IP Models {p1}
> Layered models split networking into responsibilities so each layer can evolve independently: Wi-Fi can change without touching HTTP. The OSI model has seven layers and is used mainly as shared vocabulary, while TCP/IP has four layers and describes what the Internet actually runs. Sending data goes down the stack with each layer adding a header, and receiving goes back up.
- OSI: physical, data link, network, transport, session, presentation, application.
- TCP/IP: link, internet, transport, application.
- Encapsulation: data becomes segment, then packet, then frame going down the stack.
- Engineers say "layer 2" for switching, "layer 3" for IP routing and "layer 7" for application protocols.
- Troubleshooting bottom-up (link, IP, port, application) quickly narrows a fault.
| OSI layer | TCP/IP layer | Examples |
| --- | --- | --- |
| 7 Application, 6 Presentation, 5 Session | Application | HTTP, DNS, SSH, TLS |
| 4 Transport | Transport | TCP, UDP |
| 3 Network | Internet | IP, ICMP |
| 2 Data link, 1 Physical | Link | Ethernet, Wi-Fi, ARP |

###### The OSI Layers in Detail {p1}
> Each OSI layer solves one problem and hands a service to the layer above. The physical layer moves raw bits over cable, fibre or radio. The data link layer delivers frames between devices on one link using MAC addresses. The network layer routes packets between networks using IP addresses. The transport layer provides end-to-end delivery between processes using ports. The upper three layers manage sessions, data format (encoding, compression, encryption) and the application protocols users interact with. In practice TCP/IP merges layers 5 to 7 into one.
- Layer 1 deals with voltages, light pulses, radio frequencies and connectors.
- Layer 2 adds MAC addresses and a frame check sequence to detect corruption.
- Layer 3 adds IP addresses, TTL and fragmentation rules.
- Layer 4 adds ports, and for TCP sequence numbers, windows and flags.
- Layers 5 to 7 cover sessions, formatting such as TLS and JSON, and protocols such as HTTP.
- A mnemonic for bottom-up order: Please Do Not Throw Sausage Pizza Away.
| Layer | Name | Data unit | Addressing | Example device |
| --- | --- | --- | --- | --- |
| 1 | Physical | Bits | None | Cable, hub |
| 2 | Data link | Frame | MAC | Switch |
| 3 | Network | Packet | IP | Router |
| 4 | Transport | Segment or datagram | Port | Firewall (stateful) |
| 5 to 7 | Session, presentation, application | Data | Names, URLs | Proxy, load balancer |
? At which layer does a switch make its forwarding decision, and on what field?
= At the data link layer (layer 2), using the destination MAC address in the Ethernet frame, which it looks up in its MAC address table to pick the outgoing port.

###### Encapsulation and Data Units {p1}
> When a browser sends an HTTP request, the application hands bytes to TCP, which cuts them into segments and adds a header with ports and sequence numbers. IP wraps each segment in a packet with source and destination IP addresses. Ethernet wraps the packet in a frame with source and destination MAC addresses and a trailer checksum. At each router the frame is stripped and rebuilt for the next link, while the IP packet stays the same apart from a decremented TTL. The receiver peels the layers off in reverse order.
- The IP addresses stay constant end to end; the MAC addresses change at every hop.
- The Maximum Transmission Unit (MTU) is usually 1500 bytes for Ethernet, so large data is split into several segments.
- Headers cost bytes: Ethernet 14, IPv4 20, TCP 20 by default.
- A packet capture shows each header, which makes encapsulation visible.
- Tunnels (VPN, VXLAN) wrap packets inside another packet, adding overhead.
```text
HTTP data:  GET / HTTP/1.1 ...
TCP:        [src 51234 | dst 80 | seq | flags] + data       (segment)
IP:         [src 192.168.1.10 | dst 93.184.216.34] + segment (packet)
Ethernet:   [dst MAC of router | src MAC of host] + packet + FCS (frame)

Capture it:  sudo tcpdump -i eth0 -n port 80 -c 5
```

###### TCP vs UDP and Common Protocols {p1}
> **TCP** gives a reliable, ordered byte stream: it opens a connection with a three-way handshake (SYN, SYN-ACK, ACK), numbers every byte, retransmits lost segments and slows down when the network is congested. **UDP** just sends independent datagrams with no handshake, no ordering and no retransmission, which makes it lightweight and low-latency. Pick TCP when every byte must arrive (web, email, file transfer) and UDP when speed matters more than perfection or the application handles loss itself (DNS queries, voice, games, QUIC).
- A TCP connection is identified by source IP, source port, destination IP and destination port.
- Flow control uses the receive window; congestion control uses algorithms such as CUBIC.
- Closing a connection uses FIN and ACK, and the closing side lingers in TIME_WAIT for a while.
- Well-known ports: 22 SSH, 53 DNS, 80 HTTP, 443 HTTPS, 25 SMTP, 3306 MySQL.
- ICMP carries error and diagnostic messages (ping, unreachable) and sits beside IP.
- ARP maps an IPv4 address to a MAC address on the local link.
| Feature | TCP | UDP |
| --- | --- | --- |
| Connection | Handshake required | None |
| Reliability | Retransmits lost data | None |
| Ordering | Guaranteed | Not guaranteed |
| Overhead | 20+ byte header, state | 8 byte header |
| Used by | HTTP/1.1, HTTP/2, SSH, SMTP | DNS, VoIP, games, QUIC |
```bash
nc -zv example.com 443            # TCP connect test to a port
echo "ping" | nc -u -w1 203.0.113.5 9999   # send one UDP datagram
ss -tan | head                    # list TCP connections and states
```

##### IP Addressing and Subnetting {p1}
> An IP address identifies a host on a network and a subnet mask splits it into a network part and a host part. Understanding this split tells you whether two hosts can talk directly or must go through a router. Subnetting divides a larger block into smaller networks so you can separate teams, tiers or security zones without wasting addresses.
- IPv4 is 32 bits (for example `192.168.1.10`); IPv6 is 128 bits.
- CIDR notation `/24` means the first 24 bits are the network; it leaves 8 host bits, so 254 usable hosts.
- Usable hosts = 2^(host bits) - 2 (network and broadcast addresses).
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; NAT lets them reach the Internet.
- DHCP assigns addresses automatically; the default gateway is the router to other networks.
| Prefix | Mask | Host bits | Usable hosts |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 8 | 254 |
| /26 | 255.255.255.192 | 6 | 62 |
| /28 | 255.255.255.240 | 4 | 14 |
| /30 | 255.255.255.252 | 2 | 2 |

###### IPv4 Addresses, Classes and Private Ranges {p1}
> An IPv4 address is four 8-bit octets written in dotted decimal. Historically addresses were split into classes A, B and C by the first bits, but today everything is classless (CIDR). Some ranges are reserved: private blocks are not routable on the Internet, `127.0.0.0/8` is loopback, and `169.254.0.0/16` is link-local, which you see when DHCP fails. With only about 4.3 billion addresses, IPv4 ran out, which is why NAT and IPv6 exist.
- Convert by powers of two: 192 is 11000000 in binary.
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12` and `192.168.0.0/16` (RFC 1918).
- `127.0.0.1` is loopback and never leaves the machine.
- `169.254.x.x` means the host could not reach a DHCP server.
- Broadcast `255.255.255.255` or the last address of a subnet reaches all hosts on that segment.
- Public addresses are allocated by regional registries and are globally unique.
- Other reserved blocks: `0.0.0.0/8` (this network), `100.64.0.0/10` (carrier-grade NAT), `224.0.0.0/4` (multicast), `240.0.0.0/4` (reserved for future use) and `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` for documentation examples.
```python
import ipaddress

for text in ["10.4.2.1", "172.20.0.5", "8.8.8.8", "169.254.10.3", "127.0.0.1"]:
    ip = ipaddress.ip_address(text)
    print(text, "private" if ip.is_private else "public",
          "loopback" if ip.is_loopback else "",
          "link-local" if ip.is_link_local else "")
# 8.8.8.8 is the only public address in the list
print(f"{192:08b}.{168:08b}.{1:08b}.{10:08b}")   # binary view of 192.168.1.10
```

###### Subnet Masks and CIDR Notation {p1}
> A subnet mask is a 32-bit value with ones for the network bits and zeros for the host bits; `/26` is shorthand for 26 ones. A host applies the mask with a bitwise AND to its own address and to the destination. If the results match, the destination is on the same subnet and the host sends directly, otherwise it sends to the default gateway. The first address of a subnet is the network address and the last is the broadcast address, so neither can be assigned to a host.
- Block size in the interesting octet is 256 minus the mask value (mask 192 gives blocks of 64).
- `/32` identifies a single host and `/0` means "everything" (the default route).
- A larger prefix number means a smaller network.
- Overlapping subnets cause routing ambiguity, so plan address space carefully.
- Allow for growth: pick a subnet bigger than you need today.
- The `ipaddress` module and `ipcalc` tool remove manual arithmetic errors.
```python
import ipaddress

net = ipaddress.ip_network("192.168.10.0/26")
print(net.netmask)                 # 255.255.255.192
print(net.network_address)         # 192.168.10.0
print(net.broadcast_address)       # 192.168.10.63
print(net.num_addresses - 2)       # 62 usable hosts
print(ipaddress.ip_address("192.168.10.5") in net)    # True
print(ipaddress.ip_address("192.168.10.70") in net)   # False
```
? A host is 10.0.0.200/25 and wants to reach 10.0.0.20. Is that on the same subnet?
= No. A /25 splits 10.0.0.0/24 into 10.0.0.0–127 and 10.0.0.128–255, so 10.0.0.200 is in the .128 subnet and 10.0.0.20 is in the .0 subnet; the traffic must go through a router.

###### Subnetting a Network {p1}
> Subnetting means borrowing host bits to make more, smaller networks. To split `192.168.10.0/24` into four equal subnets, borrow 2 bits to get four `/26` networks of 64 addresses each. Use variable-length subnet masks (VLSM) when needs differ, giving a large prefix to a small point-to-point link and a small prefix to a big user network. Always allocate the largest subnets first so blocks stay aligned.
- Number of subnets = 2^(borrowed bits).
- Each subnet loses two addresses to the network and broadcast values.
- VLSM saves addresses compared with equal-size subnets.
- Cloud providers also reserve a few addresses per subnet (AWS reserves five).
- Document every allocation in an IP address management sheet or tool.
- Summarising contiguous subnets into one larger prefix keeps routing tables small.
```python
import ipaddress

block = ipaddress.ip_network("192.168.10.0/24")
for s in block.subnets(new_prefix=26):
    hosts = list(s.hosts())
    print(s, hosts[0], "-", hosts[-1])
# 192.168.10.0/26   192.168.10.1   - 192.168.10.62
# 192.168.10.64/26  192.168.10.65  - 192.168.10.126
# ...

print(ipaddress.ip_network("10.0.0.0/16").subnet_of(ipaddress.ip_network("10.0.0.0/8")))
```

###### DHCP, NAT and IPv6 {p1}
> **DHCP** lets a host join a network without manual setup: it broadcasts a discover message and a server offers an address, mask, gateway, DNS server and a lease time (the DORA exchange). **NAT** lets many private hosts share one public address; the router rewrites source addresses and ports and remembers each mapping to translate replies. **IPv6** uses 128-bit addresses such as `2001:db8::1`, which removes the shortage, so devices can have globally unique addresses and NAT is not needed. Hosts commonly run IPv4 and IPv6 together (dual stack).
- DHCP steps: Discover, Offer, Request, Acknowledge, using UDP ports 67 and 68.
- A lease expires and is renewed at half time; static reservations keep servers on fixed addresses.
- NAT (PAT) maps private IP and port to the public IP and a unique port.
- NAT breaks inbound connections unless you add port forwarding.
- IPv6 abbreviates runs of zeros with `::` and uses `/64` as the standard subnet size.
- IPv6 replaces ARP with Neighbor Discovery and has no broadcast.
```bash
ip addr show eth0              # shows inet (IPv4) and inet6 addresses
sudo dhclient -v eth0          # watch the DORA exchange
ping -6 -c 2 ipv6.google.com   # test IPv6 reachability
curl -4 https://ifconfig.me    # your public IPv4 as seen after NAT
```

##### Domain Name System Resolution {p1}
> DNS translates human-readable names to IP addresses through a hierarchy of servers and cached answers. It is a distributed database, and almost every connection starts with a lookup. Knowing how resolution, record types and caching work explains most "it works for me but not for them" problems after a change.
- Resolution path: stub resolver, recursive resolver, root, TLD, authoritative server.
- Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), TXT, NS.
- TTL controls how long a record is cached; lower it before a planned change.
- Use `dig` or `nslookup` to inspect records.
- DNS uses UDP port 53 by default, and TCP for large answers and zone transfers.

###### DNS Hierarchy and the Resolution Process {p1}
> Names are read right to left: `www.example.com.` has the root, then the `com` top-level domain, then `example`, then `www`. When your laptop (the stub resolver) needs an address it asks a recursive resolver, usually run by your ISP or a public service. If that resolver has no cached answer, it asks a root server, which refers it to the `.com` servers, which refer it to the authoritative servers for `example.com`, which return the final answer. The resolver caches every step, so later lookups are instant.
- Root servers know only where the TLD servers are; they do not hold your records.
- Authoritative servers hold the real zone data; recursive resolvers just fetch and cache.
- Referrals (NS records plus glue) tell the resolver where to ask next.
- Negative answers (NXDOMAIN) are cached too.
- Local caches exist in the browser, the OS and the resolver, so changes take time to appear.
- `/etc/hosts` is checked before DNS on most systems.
- Anatomy of a domain name: in `blog.example.com` the label `blog` is a subdomain, `example` is the second-level domain you register and `com` is the top-level domain (TLD); TLDs are generic (`.com`, `.org`) or country-code (`.id`, `.sg`).
- A fully qualified domain name (FQDN) ends with the root dot, as in `blog.example.com.`; each label is at most 63 characters.
```bash
dig +trace www.example.com
# .                  NS  a.root-servers.net. ...
# com.               NS  a.gtld-servers.net. ...
# example.com.       NS  ns.example.net. ...
# www.example.com.   A   93.184.216.34

cat /etc/resolv.conf       # which recursive resolver this host uses
```
? Why do root servers not need to know the address of www.example.com?
= DNS is hierarchical and delegated. A root server only knows where the top-level domain servers are, so it refers the resolver to the `.com` servers, which point to `example.com`'s authoritative servers, which hold the actual record.

###### DNS Record Types and TTL {p1}
> A zone is a list of records and each record type has a job. **A** and **AAAA** map a name to IPv4 and IPv6 addresses, **CNAME** makes one name an alias of another, **MX** names mail servers with a priority, **NS** delegates a zone to name servers, and **TXT** carries free text used for SPF, DKIM and domain verification. The **TTL** says how many seconds a resolver may cache the answer. Long TTLs reduce load but delay changes, so lower the TTL a day before a migration and raise it afterwards.
- A CNAME cannot coexist with other records on the same name, so it cannot be used at the zone apex.
- MX records have a preference number; lower is tried first.
- PTR records provide reverse lookups from IP to name.
- SOA holds zone metadata such as the serial number and refresh timers.
- Multiple A records give simple round-robin load distribution.
- Cloud DNS adds alias or weighted records to work around apex limits.
| Type | Maps | Example value |
| --- | --- | --- |
| A | Name to IPv4 | 93.184.216.34 |
| AAAA | Name to IPv6 | 2606:2800:220:1::1 |
| CNAME | Name to another name | app.example.net. |
| MX | Domain to mail server | 10 mail.example.com. |
| TXT | Name to text | "v=spf1 -all" |
| NS | Zone to name server | ns1.example.net. |

###### Inspecting DNS with dig and nslookup {p1}
> `dig` is the standard tool for looking at DNS because it shows exactly what the server returned. By default it asks your configured resolver; with `@server` you ask a specific one, which lets you compare the answer from your resolver with the answer from the authoritative server. The ANSWER section holds the result, the TTL column counts down as the answer sits in cache, and the status field tells you if the name does not exist (NXDOMAIN). `nslookup` is similar but less detailed.
- `+short` prints only the values, handy in scripts.
- `@1.1.1.1` queries a specific resolver; `@ns1.example.net` queries an authoritative server.
- `dig -x 203.0.113.5` does a reverse lookup.
- Status `NOERROR` with an empty answer means the name exists but not that record type.
- A decreasing TTL on repeated queries shows the answer is coming from a cache.
- Flush local caches after a change (for example `resolvectl flush-caches` on systemd-resolved).
```bash
dig example.com A +short                 # 93.184.216.34
dig example.com MX                       # mail servers
dig @1.1.1.1 example.com TXT             # ask a specific resolver
dig +noall +answer example.com           # only the answer section, with TTL
dig -x 93.184.216.34 +short              # reverse lookup
nslookup -type=NS example.com            # list name servers
```

##### Network Security Basics {p1}
> Network security protects confidentiality, integrity and availability using layered controls, so that the failure of one control does not expose everything. It starts with knowing how attacks work, then limits exposure with firewalls and segmentation, and protects data in transit with encryption. Everything is governed by least privilege: expose only what is needed, to those who need it.
- Firewalls filter traffic by IP, port and protocol; default deny is safest.
- Segmentation (VLANs, subnets) limits how far an attacker can move.
- TLS encrypts traffic in transit; VPNs create encrypted tunnels between networks.
- Common attacks: sniffing, spoofing, man-in-the-middle, DoS/DDoS, port scanning.
- Apply least privilege and keep exposed services minimal and patched.

###### Common Network Threats {p1}
> Most network attacks target one of the three security goals. Sniffing reads unencrypted traffic and breaks confidentiality. Spoofing forges addresses (ARP, IP, DNS) to impersonate a host, and a man-in-the-middle sits between two parties to read or alter their data. Denial-of-service floods a target with requests until legitimate users are refused, and a distributed version (DDoS) uses many sources. Port scans are reconnaissance that map which services are open before an attack.
- Plain HTTP, FTP and Telnet send credentials in clear text; use HTTPS, SFTP and SSH.
- ARP spoofing poisons the local ARP cache so traffic passes through the attacker.
- DNS spoofing or cache poisoning redirects users to a malicious address; DNSSEC adds signatures.
- Amplification attacks abuse UDP services that reply with much more data than the request.
- Phishing and credential theft often matter more than protocol attacks.
- Defence combines encryption, validation, rate limiting and monitoring.
| Attack | Goal broken | Typical defence |
| --- | --- | --- |
| Sniffing | Confidentiality | TLS, VPN, switched networks |
| Spoofing | Integrity, authenticity | Ingress filtering, DNSSEC, ARP inspection |
| Man-in-the-middle | Confidentiality, integrity | TLS with certificate validation |
| DoS or DDoS | Availability | Rate limits, CDN, scrubbing services |
| Port scan | Reconnaissance | Firewall default deny, minimal services |
```bash
# What is listening on this host and therefore attackable?
ss -tulpn
# Scan only machines you own or are authorised to test
nmap -sT -p 1-1024 192.168.1.10
```

###### Firewalls and Network Segmentation {p1}
> A firewall decides which traffic may pass using rules on addresses, ports and protocols. A **stateless** filter judges each packet alone, while a **stateful** firewall tracks connections so reply traffic to an allowed outbound request is accepted automatically. Order matters because rules are matched top-down, and the safest policy is default deny with explicit allows. **Segmentation** places systems in separate subnets or VLANs (public web tier, private application tier, database tier) and filters traffic between them, so a compromised web server cannot reach the database directly.
- Default deny inbound; allow only the ports a service needs.
- A DMZ holds internet-facing servers apart from the internal network.
- VLANs create separate layer 2 domains on one physical switch.
- Log denied traffic; it shows scans and misconfigurations.
- Host firewalls (ufw, nftables) complement network firewalls.
- Review rules regularly and remove ones nobody can justify.
- `ufw` is a front end to iptables or nftables; raw `iptables` rules sit in chains (`INPUT`, `OUTPUT`, `FORWARD`): allow established traffic and needed ports (`iptables -A INPUT -p tcp --dport 22 -j ACCEPT`), then set `iptables -P INPUT DROP`.
- Hardening goes beyond the firewall: remove unused services, patch regularly, use SSH keys instead of passwords and change default credentials on network devices.
```bash
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow 22/tcp                      # SSH
sudo ufw allow from 10.0.0.0/24 to any port 5432 proto tcp   # DB only from app subnet
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
```

###### Encryption in Transit: TLS and VPNs {p1}
> **TLS** secures a connection between a client and a server. During the handshake the server presents a certificate signed by a certificate authority, the client verifies it, and both sides agree session keys used for fast symmetric encryption. This gives confidentiality, integrity and server authentication, and it is what makes `https://` safe. A **VPN** applies the same idea at the network level: it creates an encrypted tunnel (IPsec, WireGuard, OpenVPN) so remote users or whole sites can reach private networks across the Internet as if directly connected.
- Asymmetric cryptography authenticates and exchanges keys; symmetric cryptography encrypts the data.
- Never disable certificate validation to "fix" an error; it removes the protection.
- Use TLS 1.2 or 1.3 and let certificates renew automatically (for example with ACME).
- Site-to-site VPNs join offices or a VPC to an office; remote-access VPNs join individual users.
- Split tunnelling sends only some traffic through the VPN.
- SSH also provides an encrypted channel and supports key-based authentication.
```bash
openssl s_client -connect example.com:443 -servername example.com </dev/null | head -20
curl -vI https://example.com 2>&1 | grep -E "SSL|TLS|subject|expire"
ssh -i ~/.ssh/id_ed25519 alice@203.0.113.10        # encrypted remote shell
ssh -L 5432:db.internal:5432 alice@bastion.example.com   # tunnel to a private DB
```
? What does the client verify in a server certificate during the TLS handshake?
= That the certificate chains to a trusted certificate authority, that it covers the hostname being visited (subject alternative name), that it is within its validity dates and not revoked, and that the server proves it holds the matching private key during the handshake.

##### Networking Services on AWS {p1}
> AWS provides virtual networking that mirrors a physical network: a VPC with subnets, route tables, gateways and security groups. The concepts are the same as in the rest of the course, but they are created with API calls. A well-designed VPC separates public and private tiers, spans multiple Availability Zones and puts a load balancer in front of the application.
- A VPC is your isolated network with a CIDR block; subnets live in one Availability Zone.
- Public subnets route to an Internet Gateway; private subnets reach out through a NAT Gateway.
- Security groups are stateful instance-level firewalls; network ACLs are stateless subnet-level.
- Route 53 provides DNS; Elastic Load Balancing distributes traffic.
- Design for failure: at least two Availability Zones per tier.

###### VPC, Subnets and Route Tables {p1}
> A Virtual Private Cloud is a logically isolated network where you choose the CIDR block (for example `10.0.0.0/16`) and carve it into subnets. Each subnet lives in exactly one Availability Zone. What makes a subnet "public" is not its name but its route table: it has a route for `0.0.0.0/0` pointing to an Internet Gateway. A private subnet has no such route; its outbound traffic goes through a NAT Gateway, which sits in a public subnet and lets private hosts initiate connections without being reachable from outside.
- The most specific route wins (longest prefix match); the `local` route covers traffic inside the VPC.
- Internet Gateway is horizontally scaled and free; NAT Gateway is billed per hour and per GB.
- Instances need a public or Elastic IP as well as the IGW route to be reachable from the Internet.
- AWS reserves 5 addresses in every subnet.
- Plan CIDRs so that VPCs you may later peer do not overlap.
- VPC endpoints reach AWS services such as S3 without going over the Internet.
- Network virtualisation runs many isolated logical networks on shared physical hardware; software, not cabling, defines the subnets, routes and firewalls, which is what makes a VPC possible.
| Component | Purpose |
| --- | --- |
| VPC | Isolated address space |
| Subnet | Slice of the VPC in one AZ |
| Route table | Decides where traffic to each CIDR goes |
| Internet Gateway | Two-way Internet access for public subnets |
| NAT Gateway | Outbound-only Internet access for private subnets |
```bash
VPC=$(aws ec2 create-vpc --cidr-block 10.0.0.0/16 --query Vpc.VpcId --output text)
SUBNET=$(aws ec2 create-subnet --vpc-id "$VPC" --cidr-block 10.0.1.0/24 \
  --availability-zone ap-southeast-1a --query Subnet.SubnetId --output text)
IGW=$(aws ec2 create-internet-gateway --query InternetGateway.InternetGatewayId --output text)
aws ec2 attach-internet-gateway --internet-gateway-id "$IGW" --vpc-id "$VPC"
RT=$(aws ec2 create-route-table --vpc-id "$VPC" --query RouteTable.RouteTableId --output text)
aws ec2 create-route --route-table-id "$RT" --destination-cidr-block 0.0.0.0/0 --gateway-id "$IGW"
aws ec2 associate-route-table --route-table-id "$RT" --subnet-id "$SUBNET"   # now the subnet is public
```

###### Running a Web Server on Amazon EC2 {p1}
> An EC2 instance is a virtual server. You pick an AMI (the operating system image), an instance type (CPU and memory), a subnet, a key pair for SSH and one or more security groups. To serve a website, launch it in a public subnet with a public or Elastic IP, connect over SSH, install a web server such as Nginx and allow port 80 (and 443) in the security group. A user data script can do the installation automatically at first boot, which makes instances reproducible. The classic mistake is a working Nginx that nobody can reach because the security group or route table does not allow the traffic.
- An AMI defines the OS; the instance type (`t3.micro`, `m6i.large`) defines size and cost.
- A public IP changes when the instance stops; an Elastic IP stays fixed.
- Keep the private key file safe and `chmod 400` it, or SSH refuses to use it.
- User data runs once as root at first boot, ideal for installing packages.
- Check reachability layer by layer: instance running, route table, security group, service listening.
- Stop or terminate unused instances so they do not keep costing money.
? Nginx answers on the instance itself but not from your laptop. What two AWS settings do you check first?
= The security group's inbound rules (allow TCP 80 from your IP or `0.0.0.0/0`) and the network path: that the instance is in a public subnet whose route table sends `0.0.0.0/0` to an internet gateway, with a public or Elastic IP. Network ACLs are the next thing to check.
```bash
aws ec2 run-instances --image-id ami-0abc1234 --instance-type t3.micro \
  --subnet-id subnet-0a --security-group-ids sg-0web --key-name my-key \
  --associate-public-ip-address \
  --user-data '#!/bin/bash
apt-get update && apt-get install -y nginx && systemctl enable --now nginx'
chmod 400 my-key.pem
ssh -i my-key.pem ubuntu@203.0.113.10      # connect to the instance
curl -I http://203.0.113.10                 # expect HTTP/1.1 200 OK from nginx
```

###### Security Groups and Network ACLs {p1}
> AWS gives you two firewall layers. A **security group** attaches to a network interface (an instance), is **stateful** and only has allow rules, so return traffic is permitted automatically. A **network ACL** attaches to a subnet, is **stateless** and has numbered allow and deny rules evaluated in order, so you must permit return traffic explicitly, including ephemeral ports. Most designs rely on security groups, referencing other security groups as sources (for example "the database accepts port 5432 only from the app group"), and keep the default network ACL.
- Security groups deny everything inbound by default and allow all outbound.
- Rules can use another security group as source, which survives IP changes.
- Network ACLs can deny specific IPs, which security groups cannot.
- Changes to a security group take effect immediately for running instances.
- Never open SSH (22) or database ports to `0.0.0.0/0`; use a bastion, Session Manager or a VPN.
- A single instance can have several security groups; rules are the union.
| Aspect | Security group | Network ACL |
| --- | --- | --- |
| Applies to | Instance interface | Subnet |
| State | Stateful | Stateless |
| Rule types | Allow only | Allow and deny |
| Evaluation | All rules together | In number order |
```bash
aws ec2 create-security-group --group-name web --description "web tier" --vpc-id vpc-0abc
aws ec2 authorize-security-group-ingress --group-id sg-0web \
  --protocol tcp --port 443 --cidr 0.0.0.0/0
aws ec2 create-security-group --group-name db --description "db tier" --vpc-id vpc-0abc
aws ec2 authorize-security-group-ingress --group-id sg-0db \
  --protocol tcp --port 5432 --source-group sg-0web    # only the web tier may connect
```

###### Reverse Proxy and Access Limits with Nginx {p1}
> A **reverse proxy** sits in front of one or more application servers and receives every client request on their behalf. Nginx on an EC2 instance can listen on port 80 and forward requests to an app on `127.0.0.1:3000`, so the app itself is never exposed directly. Because all traffic passes through the proxy, it is the natural place for TLS, caching, compression and access control: limiting the request rate per client to blunt brute-force and flood attacks, or allowing an admin path only from certain IP addresses. A forward proxy is the opposite: it acts on behalf of clients going out to the Internet.
- Keep the application port closed in the security group; only the proxy port should be public.
- `proxy_set_header` passes the original host and client IP to the backend.
- `limit_req_zone` defines a rate per client IP; `limit_req` applies it with a burst allowance.
- Clients over the limit get HTTP 503 by default; `limit_req_status 429` is clearer.
- `allow` and `deny` restrict a location to certain IP addresses.
- Test the configuration with `nginx -t` before `systemctl reload nginx`.
```nginx
# /etc/nginx/conf.d/app.conf (included inside the http block)
limit_req_zone $binary_remote_addr zone=perip:10m rate=10r/s;

server {
    listen 80;
    server_name app.example.com;

    location / {
        limit_req zone=perip burst=20 nodelay;
        limit_req_status 429;
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /admin {
        allow 203.0.113.0/24;   # office network only
        deny all;
        proxy_pass http://127.0.0.1:3000;
    }
}
```

###### Route 53 and Elastic Load Balancing {p1}
> **Route 53** is AWS's DNS service. A hosted zone holds your records, and alias records point a name (even the zone apex) at AWS resources such as a load balancer, with health checks and routing policies like weighted, latency-based and failover. **Elastic Load Balancing** spreads incoming traffic over healthy targets in several Availability Zones. The Application Load Balancer works at layer 7 and routes by host and path, while the Network Load Balancer works at layer 4 for high throughput and static IPs.
- A load balancer checks target health and stops sending traffic to failed targets.
- Place the load balancer in public subnets and the targets in private subnets.
- ALB terminates TLS using certificates from AWS Certificate Manager.
- Cross-zone balancing spreads load evenly between Availability Zones.
- Failover routing in Route 53 switches DNS to a standby when health checks fail.
- Low TTLs on records speed up failover but increase query volume.
- A subdomain such as `api.example.com` is just another record in the hosted zone: an A record to an instance's Elastic IP or an alias to a load balancer; delegate it with NS records only when another zone should manage it.
| Load balancer | Layer | Best for |
| --- | --- | --- |
| Application (ALB) | 7 | HTTP and HTTPS, path and host routing |
| Network (NLB) | 4 | TCP and UDP, extreme performance, static IPs |
| Gateway (GWLB) | 3 | Inserting virtual appliances such as firewalls |
```bash
aws elbv2 create-load-balancer --name web-alb --type application \
  --subnets subnet-0a subnet-0b --security-groups sg-0web
aws route53 change-resource-record-sets --hosted-zone-id Z0123456789 --change-batch '{
  "Changes": [{"Action": "UPSERT", "ResourceRecordSet": {
    "Name": "www.example.com", "Type": "A",
    "AliasTarget": {"HostedZoneId": "Z1LMS91P8CMLE5",
      "DNSName": "web-alb-123.ap-southeast-1.elb.amazonaws.com",
      "EvaluateTargetHealth": true}}}]}'
```

###### HTTPS and Encryption on AWS {p1}
> AWS encrypts data in two places. **In transit**, HTTPS protects traffic between users and your service: AWS Certificate Manager (ACM) issues free, automatically renewed certificates for load balancers, CloudFront and API Gateway, while on a single EC2 instance you usually install a certificate yourself, typically from Let's Encrypt with Certbot, which proves you control the domain, edits the Nginx configuration and renews the certificate on a timer. **At rest**, services such as EBS, S3 and RDS encrypt stored data with keys managed by AWS KMS. A certificate is issued for a name, so the domain's DNS record must already point at the server before validation can succeed.
- ACM certificates attach to integrated services such as an ALB listener and renew without any work.
- Certbot's HTTP-01 challenge needs port 80 open and the domain resolving to the instance.
- Redirect HTTP to HTTPS and add HSTS once HTTPS works.
- Allow port 443 in the security group.
- KMS key policies decide who may decrypt data, and every key use is logged in CloudTrail.
- Turn on default encryption for new EBS volumes and S3 buckets.
| Need | AWS option |
| --- | --- |
| HTTPS on a load balancer | ACM certificate on the ALB listener |
| HTTPS on one EC2 instance | Let's Encrypt certificate via Certbot |
| Encrypted disks | EBS encryption with KMS |
| Encrypted objects | S3 default encryption (SSE-S3 or SSE-KMS) |
? Why must the DNS record point at the instance before Certbot can issue a certificate?
= Certbot's HTTP challenge proves you control the domain: the certificate authority looks up the domain's DNS record and fetches a token from that address. If DNS does not resolve to your instance, the check reaches the wrong server or none and validation fails.
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d app.example.com --redirect   # obtain the certificate, edit nginx, force HTTPS
sudo certbot renew --dry-run                          # check that automatic renewal works
curl -I https://app.example.com                       # expect a 200 response over TLS
```

#### Becoming a Linux System Administrator {p2} {#course-becoming-a-linux-system-administrator}
> Covers Linux in depth: the shell, filesystem, shell scripting, services with systemd, system maintenance and containers built from Linux primitives. (Intermediate level.)
- Everything in Linux is a file, and the shell composes small tools with pipes.
- Permissions, users and processes are the core of administration and security.
- systemd manages services, timers and boot; logs live in the journal.
- Good administration is repeatable: scripts, version-controlled config and tested backups beat manual fixes.
- Containers are processes isolated with namespaces and limited with cgroups.
- **Projects:** a shell-script project and a final project administering a Linux system.
? What do namespaces and cgroups each provide for a container?
= Namespaces provide isolation of what a process can see, such as its own process IDs, network stack, mounts, hostname and users. Cgroups limit and account for what it can use, such as CPU, memory and I/O.

##### Introduction to Linux {p2}
> Linux is a Unix-like kernel; distributions (Ubuntu, Debian, Fedora, Alpine) bundle it with tools and package managers. The kernel sits between hardware and programs, and everything else is user space. Knowing this split, how distributions differ and how software is installed lets you work on any Linux system.
- The kernel manages hardware, memory and processes; user space programs talk to it via system calls.
- Distributions differ mainly in package manager (`apt`, `dnf`, `apk`) and release policy.
- Open-source licensing (GPL) is why Linux runs most servers and cloud workloads.
- Install software through the package manager so updates and dependencies are tracked.
- Long-term-support releases suit servers; rolling releases suit developer desktops.

###### Kernel, User Space and Distributions {p2}
> The **kernel** is the one privileged program that schedules processes, manages memory, drives hardware through drivers and enforces permissions. Everything else (shell, libraries, `ls`, web servers) runs in **user space** and asks the kernel for services through **system calls** such as `open`, `read`, `fork` and `execve`. A **distribution** packages the kernel with the GNU userland, an init system, a package manager and defaults. Alpine uses musl libc and BusyBox for tiny images, while Debian and Ubuntu use glibc and GNU tools, which sometimes changes behaviour of binaries and scripts.
- Pseudo filesystems `/proc` and `/sys` expose kernel state as files.
- `strace` shows the system calls a process makes, a great debugging tool.
- Kernel modules (`lsmod`, `modprobe`) add drivers at runtime.
- The kernel version and the distribution version are separate things.
- Containers share the host kernel, so a container cannot run a different kernel.
- PID 1 is the init process, which starts everything else.
- An operating system manages the hardware (CPU, memory, disks, network) and gives programs shared services such as files, processes and networking; Linux, Windows and macOS all do this job.
- Linux architecture in layers: hardware, then the kernel, then system libraries such as glibc, then the shell and utilities, with user applications on top.
| Distribution family | Package manager | Typical use |
| --- | --- | --- |
| Debian, Ubuntu | `apt`, `.deb` | Servers, desktops, containers |
| RHEL, Fedora, Rocky | `dnf`, `.rpm` | Enterprise servers |
| Alpine | `apk` | Minimal container images |
| Arch | `pacman` | Rolling-release desktops |
```bash
uname -r                    # kernel version
cat /etc/os-release         # distribution info
ps -p 1 -o comm=            # PID 1, usually systemd
ls /proc/self | head        # kernel exposes process info as files
strace -c ls /tmp 2>&1 | tail -5   # count system calls made by ls
```

###### Package Management {p2}
> A package manager installs software from signed repositories, resolves dependencies, records which files belong to which package and handles upgrades and removal. On Debian-based systems `apt` works with `.deb` packages; on Red Hat systems `dnf` works with `.rpm`. Refresh the package index before installing, because the index is a local copy of what the repository offers. Prefer distribution packages for system software, and only add third-party repositories when you trust and verify their signing key.
- `apt update` refreshes the index; `apt upgrade` installs newer versions.
- `apt show` and `apt search` inspect packages; `dpkg -L` lists a package's files.
- `apt remove` keeps configuration files; `apt purge` deletes them.
- Unattended security upgrades keep servers patched without manual work.
- Pin or hold versions only when you must, and record why.
- Snaps, Flatpaks and language managers (pip, npm) live outside the system package database.
| Task | apt (Debian, Ubuntu) | dnf (Fedora, RHEL) |
| --- | --- | --- |
| Refresh index | `apt update` | automatic |
| Install | `apt install nginx` | `dnf install nginx` |
| Upgrade all | `apt upgrade` | `dnf upgrade` |
| Remove | `apt remove nginx` | `dnf remove nginx` |
| Which package owns a file | `dpkg -S /usr/sbin/nginx` | `rpm -qf /usr/sbin/nginx` |
```bash
sudo apt update && sudo apt install -y htop
apt show htop | head -5
dpkg -L htop | head
sudo apt remove --purge -y htop
sudo apt autoremove -y                 # drop unused dependencies
sudo apt install unattended-upgrades   # automatic security patches
```

###### Open Source, Licensing and Choosing a Distribution {p2}
> Linux is released under the GNU General Public License (GPL), which lets anyone use, study, modify and redistribute the code as long as derived work stays under the same terms. This openness is why vendors, clouds and hobbyists all contribute, and why Linux dominates servers, containers, Android and embedded devices. For servers choose a distribution by support lifetime, security update policy and what your team already knows. Stable, long-term-support releases (Ubuntu LTS, Debian stable, Rocky Linux) are the safe default for production; rolling releases change constantly and suit personal machines.
- Free software means freedom to modify, not zero price; vendors sell support on top of it.
- LTS releases get security fixes for years (Ubuntu LTS: five years of standard support).
- Match production, staging and developer environments to avoid "works on my machine" surprises.
- Minimal base images (Alpine, Debian slim) shrink attack surface for containers.
- Check the end-of-life date of any release before building on it.
- Permissive licences (MIT, Apache 2.0) differ from copyleft (GPL): know which applies to your dependencies.
- Linux began in 1991 when Linus Torvalds released his kernel; combined with the GNU project's tools it became a complete free operating system, often called GNU/Linux.
- Advantages of Linux: no licence cost, a strong permission and security model, stability for long uptimes, full control and customisation, and a large community with extensive documentation.
| Need | Good choice | Why |
| --- | --- | --- |
| General-purpose server | Ubuntu LTS or Debian stable | Wide support, large community |
| Enterprise compatibility | Rocky Linux, AlmaLinux, RHEL | Binary compatible with RHEL |
| Tiny container image | Alpine | Around 5 MB base |
| Newest packages on a desktop | Fedora, Arch | Fast release cadence |
```bash
cat /etc/os-release | grep -E '^(NAME|VERSION)='
lsb_release -a 2>/dev/null          # release name, if installed
apt list --upgradable 2>/dev/null | head -3
```

##### Working with the Linux Shell {p2}
> The shell is the text interface to the system. Its power comes from small commands connected by pipes and redirection: each tool does one thing and you combine them. Learning to navigate, search, transform text and configure the environment makes you far faster than any graphical tool for administration tasks.
- Navigate with `pwd`, `ls`, `cd`; inspect with `cat`, `less`, `head`, `tail`.
- `|` pipes stdout to the next command; `>` overwrites, `>>` appends, `2>` redirects stderr.
- Search with `grep` and `find`; process text with `sed`, `awk`, `cut`, `sort`, `uniq`.
- Environment variables (`export`, `$PATH`) configure programs.
- `man <cmd>` and `--help` are the first stop for documentation.

###### Navigating and Inspecting Files {p2}
> Every shell session has a current working directory. `pwd` prints it, `cd` changes it, and `ls` lists contents. Paths can be absolute (start with `/`) or relative, and `~` means your home directory while `.` and `..` mean the current and parent directory. To read files use `cat` for short ones, `less` to scroll long ones, `head` and `tail` for the ends, and `tail -f` to follow a growing log. The shell expands wildcards (`*`, `?`, `[a-z]`) before the command runs.
- `ls -lah` shows details, hidden files and human-readable sizes.
- `cd -` jumps back to the previous directory.
- Tab completion and `Ctrl+R` history search save huge amounts of typing.
- `file` identifies a file type and `stat` shows metadata and timestamps.
- `wc -l` counts lines and `diff` compares two files.
- Globs are expanded by the shell, not by the command, so quote patterns you want passed literally.
- The terminal is the window that displays text; the shell (bash, zsh, sh) is the program inside it that reads and runs your commands, and `echo "$SHELL"` shows your login shell.
```bash
pwd                          # /home/alice
cd /var/log && ls -lah       # long listing with hidden files
less syslog                  # q to quit, / to search
tail -n 50 syslog            # last 50 lines
tail -f /var/log/nginx/access.log   # follow new lines live
stat /etc/passwd             # size, owner, permissions, timestamps
cd -                         # back to /home/alice
```

###### Pipes and Redirection {p2}
> Every process starts with three streams: standard input (fd 0), standard output (fd 1) and standard error (fd 2). Redirection connects them to files, and a pipe connects one command's output to the next command's input, so small tools build into powerful pipelines. Keeping errors on stderr separate from results on stdout is what lets you pipe data without mixing in messages. A common mistake is `cmd > file 2>&1` written in the wrong order, which sends stderr to the terminal instead of the file.
- `>` truncates the file, `>>` appends, `<` reads input from a file.
- `2>` redirects stderr; `2>&1` sends stderr to wherever stdout currently goes.
- `&> file` (bash) redirects both; `/dev/null` discards output.
- `tee` writes to a file and passes data along, useful with `sudo`.
- `xargs` turns lines of input into command arguments.
- A pipeline's exit status is the last command's unless `pipefail` is set.
| Operator | Meaning |
| --- | --- |
| `cmd > f` | stdout to file, overwrite |
| `cmd >> f` | stdout to file, append |
| `cmd 2> f` | stderr to file |
| `cmd > f 2>&1` | both to file |
| `a \| b` | stdout of a becomes stdin of b |
```bash
ls /etc /nonexistent > out.txt 2> err.txt     # split results and errors
ls /etc /nonexistent > all.txt 2>&1           # both into one file
cat /var/log/syslog | grep -i error | wc -l   # count error lines
echo "net.ipv4.ip_forward=1" | sudo tee -a /etc/sysctl.conf > /dev/null
find . -name "*.log" -print0 | xargs -0 gzip  # compress every log safely
```

###### Searching and Text Processing {p2}
> `grep` finds lines matching a pattern, `find` finds files by name, size, age or owner, and the text tools reshape output. `sed` edits streams (most often `s/old/new/`), `awk` treats each line as fields and can filter, sum and print columns, and `cut`, `sort` and `uniq` slice and count. Together they answer questions like "which IPs hit this server most?" in one line. Regular expressions are shared across these tools, with small dialect differences between basic and extended modes.
- `grep -rn pattern dir` searches recursively with line numbers; `-i` ignores case, `-v` inverts.
- `grep -E` enables extended regular expressions.
- `uniq` only collapses adjacent duplicates, so always `sort` first.
- `find ... -exec cmd {} +` runs a command on matches without a loop.
- `awk -F:` sets the field separator, for example to read `/etc/passwd`.
- `sed -i` edits files in place; test without `-i` first, or keep a backup with `-i.bak`.
```bash
# top 5 client IPs in an access log
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5

# find large files modified in the last week
find /var/log -type f -size +100M -mtime -7

grep -rn "TODO" src/ --include="*.py"
sed 's/foo/bar/g' config.txt                  # preview replacement
awk -F: '$3 >= 1000 {print $1}' /etc/passwd   # normal users
```
? Why must you sort before uniq -c?
= `uniq` only collapses adjacent duplicate lines, so identical lines scattered through the input would be counted separately. Sorting first brings duplicates together so `uniq -c` gives one accurate count per value.

###### Environment Variables and Shell Configuration {p2}
> Environment variables are key-value strings inherited by child processes. `PATH` lists directories searched for commands, `HOME` is your home directory and `EDITOR` picks your editor. A variable set with `VAR=value` is local to the shell; `export VAR=value` also passes it to programs you start. Startup files control what is loaded: login shells read `~/.profile` or `~/.bash_profile`, interactive bash reads `~/.bashrc`. Never put secrets in shared files or on command lines that other users can see with `ps`.
- `env` and `printenv` list the environment; `echo "$PATH"` prints one value.
- `VAR=value command` sets a variable for that single command only.
- Aliases and functions in `~/.bashrc` shorten frequent commands.
- Command order in `PATH` matters; a directory earlier in the list wins.
- `type cmd` and `which cmd` show what will actually run.
- `man`, `--help` and `apropos` are the built-in documentation.
```bash
echo "$PATH"
export PATH="$HOME/.local/bin:$PATH"     # prepend a personal bin directory
export EDITOR=vim
API_URL=https://staging.example.com ./run.sh   # variable only for this command
alias ll='ls -lah'
type ll                                  # ll is aliased to 'ls -lah'
man 7 signal                             # section 7 of the manual
```

##### Linux Filesystem and Permissions {p2}
> Linux uses a single directory tree starting at `/`, with every device and resource attached somewhere in that tree. Access is controlled by users, groups and a permission model of owner, group and others. Understanding the layout and permissions is the basis of both administration and security.
- Key directories: `/etc` (config), `/var` (logs, variable data), `/home`, `/usr`, `/tmp`, `/dev`.
- Permissions `rwx` map to 4, 2, 1; `chmod 750` gives owner rwx, group r-x, others none.
- `chown user:group` changes ownership; the execute bit on a directory allows entering it.
- Hard links share an inode; symbolic links point to a path.
- `df -h` shows disk usage per filesystem; `du -sh` shows per directory; `mount` attaches filesystems.

###### Filesystem Hierarchy and Mounting {p2}
> The Filesystem Hierarchy Standard gives every directory a purpose: `/etc` holds configuration, `/var` holds changing data such as logs and databases, `/usr` holds installed programs and libraries, `/home` holds user data, `/tmp` holds temporary files, and `/dev`, `/proc` and `/sys` expose devices and kernel state. There are no drive letters; a disk or partition is **mounted** at a directory, and its contents appear there. `/etc/fstab` lists filesystems to mount at boot, and a wrong entry can stop a machine booting, so test with `mount -a` before rebooting.
- Use `lsblk` to see disks and partitions, and `blkid` for UUIDs.
- Mount by UUID in `/etc/fstab`, because device names like `/dev/sdb1` can change.
- `df -h` shows free space; `df -i` shows free inodes, which can run out separately.
- `du -sh * | sort -h` finds what is using space.
- Common filesystems: ext4 (default), XFS, Btrfs; `tmpfs` lives in RAM.
- A full `/var` or `/` is a classic cause of outages, so monitor it.
```bash
lsblk -f                              # disks, filesystems, mount points, UUIDs
sudo mkfs.ext4 /dev/sdb1              # format a new partition (destroys data)
sudo mkdir -p /data && sudo mount /dev/sdb1 /data
echo 'UUID=1234-abcd /data ext4 defaults,nofail 0 2' | sudo tee -a /etc/fstab
sudo mount -a                         # validate the fstab before reboot
df -h /data
du -sh /var/* 2>/dev/null | sort -h | tail -5
```

###### Managing Directories and Files {p2}
> Day-to-day administration means creating, copying, moving and deleting files and directories. `mkdir -p` creates a directory and any missing parents, `touch` creates an empty file or updates its timestamp, `cp` copies, `mv` moves or renames, and `rm` deletes. There is no recycle bin on the command line: `rm -rf` deletes instantly and recursively, so a mistyped path, or an empty variable in `rm -rf "$dir/"`, can wipe the wrong tree. Copy directories with `cp -r`, or `cp -a` to keep owners, permissions and timestamps.
- `mkdir -p /srv/app/{logs,data}` creates several directories at once with brace expansion.
- `cp -i`, `mv -i` and `rm -i` ask before overwriting or deleting.
- `mv` within one filesystem is an instant rename; across filesystems it copies and then deletes.
- `rmdir` removes only empty directories, a safe alternative to `rm -r`.
- `tree` or `find dir -maxdepth 2` shows a directory structure.
- Hidden files start with a dot and are skipped by `*` globs.
| Task | Command |
| --- | --- |
| Create a directory tree | `mkdir -p a/b/c` |
| Create an empty file | `touch notes.txt` |
| Copy a directory, keeping attributes | `cp -a src/ backup/` |
| Rename or move | `mv old.txt new.txt` |
| Delete a directory tree | `rm -r dir` |
? Why is `rm -rf "$dir/"` dangerous in a script, and how does `"${dir:?}"` help?
= If `dir` is empty or unset, `"$dir/"` expands to `/`, so the command tries to delete the whole filesystem. `"${dir:?}"` makes the shell abort with an error when the variable is empty or unset, so `rm` never runs.
```bash
mkdir -p ~/project/{src,docs,tmp}
touch ~/project/src/app.sh
cp -a ~/project ~/project.bak            # copy with permissions and timestamps
mv ~/project/docs ~/project/manual       # rename a directory
rm -ri ~/project/tmp                     # interactive recursive delete
ls -R ~/project
```

###### Users, Groups and File Permissions {p2}
> Every file has an owner, a group and three permission sets: user, group and other, each with read (4), write (2) and execute (1). `chmod 750` means owner `rwx`, group `r-x` and others nothing. For directories, read lets you list names, write lets you create or delete entries, and execute lets you enter the directory. Identities live in `/etc/passwd` and `/etc/group`, and password hashes in `/etc/shadow`, which only root can read. Use groups to share access rather than opening files to everyone.
- Symbolic mode is clearer for small changes: `chmod g+w file`, `chmod -x file`.
- `umask` sets default permissions for new files; `022` yields 644 files and 755 directories.
- `id` shows your uid, gid and groups; log out and in to pick up new group membership.
- Never use `chmod 777`; find the right owner or group instead.
- Special bits: setuid (runs as file owner), setgid (inherits group on directories), sticky (only the owner can delete, as in `/tmp`).
- `sudo -l` shows what you are allowed to run as root.
| Octal | Symbolic | Meaning |
| --- | --- | --- |
| 755 | rwxr-xr-x | Programs and public directories |
| 644 | rw-r--r-- | Normal files |
| 600 | rw------- | Private keys and secrets |
| 750 | rwxr-x--- | Owner full, group read and run |
```bash
ls -l deploy.sh              # -rw-r--r-- 1 alice dev 120 ...
chmod 750 deploy.sh          # rwx for owner, r-x for group, none for others
chmod g+w,o-r notes.txt      # symbolic edits
sudo chown alice:dev deploy.sh
chmod 600 ~/.ssh/id_ed25519  # ssh refuses keys that are too open
id                           # uid=1000(alice) gid=1000(alice) groups=...,27(sudo)
```
? What permission does a directory need so you can cd into it and read a file inside?
= The directory needs execute (`x`) permission to enter it and access entries by name, and the file needs read (`r`) permission. Read on the directory is only needed to list its contents.

###### Links and Inodes {p2}
> A file's data and metadata live in an **inode**; a directory entry is just a name that points to an inode number. A **hard link** is another name for the same inode, so deleting one name leaves the data until the last link is gone. A **symbolic link** is a small file containing a path; it can cross filesystems and point to directories, but it breaks if the target moves. Hard links cannot cross filesystems and are not allowed for directories.
- `ls -li` shows inode numbers; equal numbers mean hard links to the same data.
- A file is freed only when its link count is zero and no process has it open.
- Deleting a large log that a process still holds open does not free the space until the process closes it.
- Symlinks are common for versioned deploys, switching `current` to a new release atomically.
- `readlink -f` resolves a symlink to its real path.
- `find -xtype l` finds broken symlinks.
| Aspect | Hard link | Symbolic link |
| --- | --- | --- |
| Points to | Inode | Path |
| Crosses filesystems | No | Yes |
| Works for directories | No | Yes |
| Survives target deletion | Yes (data remains) | No (dangling) |
```bash
echo hello > a.txt
ln a.txt b.txt                  # hard link
ln -s a.txt c.txt               # symlink
ls -li a.txt b.txt c.txt        # a and b share the inode, c has its own
rm a.txt
cat b.txt                       # hello, data survives
cat c.txt                       # error: dangling symlink
ln -sfn /opt/app/releases/42 /opt/app/current   # atomic release switch
```

###### File Archiving and Compression {p2}
> Archiving bundles many files into one and compression makes it smaller; on Linux these are separate steps that `tar` combines. `tar -czf backup.tar.gz dir/` creates (`c`) a gzip-compressed (`z`) archive file (`f`), `tar -tzf` lists it and `tar -xzf` extracts it. `gzip`, `bzip2` and `xz` trade speed for compression ratio, while `zip` both archives and compresses and is handy for sharing with Windows users. Archives keep paths, permissions and ownership, which makes `tar` the standard for backups and for moving directories between machines. Always list an archive before extracting it so you know where the files will land.
- Mnemonic: `c` create, `x` extract, `t` list, `v` verbose, `f` file name follows.
- `-C dir` changes directory first, so you control where files go.
- `gzip file` replaces the file with `file.gz`; `gunzip` or `gzip -d` reverses it, and `-k` keeps the original.
- `xz` (`-J` in tar) compresses best but slowest; `gzip` is fast and the most common.
- `--exclude='*.log'` skips files you do not want; put it before the paths.
- Use `sha256sum` to verify an archive after copying it.
| Format | Create | Extract |
| --- | --- | --- |
| `.tar.gz` | `tar -czf a.tar.gz dir` | `tar -xzf a.tar.gz` |
| `.tar.xz` | `tar -cJf a.tar.xz dir` | `tar -xJf a.tar.xz` |
| `.gz` | `gzip file` | `gunzip file.gz` |
| `.zip` | `zip -r a.zip dir` | `unzip a.zip` |
```bash
sudo tar -czvf etc-backup.tar.gz --exclude='etc/ssl/private' -C / etc
tar -tzf etc-backup.tar.gz | head          # look before extracting
mkdir -p /tmp/restore && tar -xzf etc-backup.tar.gz -C /tmp/restore
gzip -k big.log && ls -lh big.log big.log.gz
zip -r site.zip /var/www/html && unzip -l site.zip
sha256sum etc-backup.tar.gz
```

##### Shell Scripting {p2}
> A shell script automates command sequences with variables, conditions, loops and functions. Writing it defensively avoids silent failures that otherwise corrupt data or leave systems half-configured. Bash is best for gluing commands together; when logic grows complex, move to a language such as Python.
- Start with a shebang `#!/usr/bin/env bash` and make the file executable.
- `set -euo pipefail` aborts on errors, unset variables and failed pipe stages.
- Always quote expansions (`"$var"`) to survive spaces and globbing.
- Exit status `0` is success; check it with `$?` or `if command; then`.
- Use `$1`, `$@` for arguments and `trap` for cleanup.

###### Variables, Quoting and Expansion {p2}
> Variables are assigned without spaces (`name=value`) and read with `$name`. The shell expands variables before running the command and then splits the result on whitespace and expands globs, which is why an unquoted `$file` containing a space becomes two arguments. Double quotes keep spaces and still expand variables, while single quotes prevent all expansion. Parameter expansion offers defaults and checks: `${var:-default}`, `${var:?message}` and `${var%.txt}`. Command substitution `$(command)` captures output.
- Always write `"$var"` and `"$@"` unless you deliberately want splitting.
- `${1:?usage: script <dir>}` fails with a message when the argument is missing.
- Arrays hold lists safely: `files=(a.txt "b c.txt")` and `"${files[@]}"`.
- Arithmetic uses `$(( a + b ))`.
- Use `readonly` for constants and `local` for function variables.
- Backticks are legacy; use `$( )`, which nests cleanly.
- Bash has no real data types: every value is a string, and the context decides whether it is used as text or as a number.
- `declare -i n` makes an integer variable, `declare -a` an indexed array and `declare -A` an associative array (a key to value map), for example `declare -A port=([web]=80 [db]=5432)` and `"${port[db]}"`.
```bash
name="Story App"
echo "$name"            # Story App
echo '$name'            # $name (literal)
file="my report.txt"
touch "$file"           # correct: one argument
# touch $file           # wrong: creates "my" and "report.txt"

today=$(date +%F)
echo "${today}"
echo "${undefined:-fallback}"       # fallback
f="archive.tar.gz"; echo "${f%.gz}" # archive.tar
echo $(( 7 * 6 ))                   # 42
```

###### Conditions, Loops and Functions {p2}
> `if` runs a command and branches on its exit status. Inside `[[ ... ]]` (bash) you test files (`-f`, `-d`, `-e`), strings (`==`, `-z`) and numbers (`-eq`, `-lt`). `for` loops iterate over words or globs, `while read` processes input line by line, and `case` matches patterns. Functions group logic, take positional arguments and return an exit status, not a value; to return data, print it and capture with `$( )`. Prefer `[[ ]]` over the older `[ ]` because it handles empty values and patterns more safely.
- `&&` and `||` chain commands on success or failure.
- Use `while IFS= read -r line` to read files without mangling backslashes or spaces.
- `break` and `continue` work as in other languages.
- Guard globs with `[[ -e "$f" ]] || continue` in case nothing matches.
- Functions must be defined before they are called.
- `shellcheck` finds quoting and logic bugs automatically; run it on every script.
```bash
#!/usr/bin/env bash
set -euo pipefail

log() { echo "[$(date +%T)] $*" >&2; }

is_active() { systemctl is-active --quiet "$1"; }

for svc in nginx ssh cron; do
  if is_active "$svc"; then
    log "$svc ok"
  else
    log "$svc DOWN"
  fi
done

while IFS= read -r line; do
  [[ -z "$line" || "$line" == \#* ]] && continue   # skip blanks and comments
  echo "host: $line"
done < hosts.txt
```

###### Input and Output in Scripts {p2}
> Scripts receive input in three ways: command-line arguments (`$1`, `"$@"`, `$#`), standard input or interactive prompts read with `read`, and environment variables. They produce output on stdout for results and stderr for messages. `read -r -p "Name: " name` prompts and stores a line, `read -s` hides a password as it is typed, and `printf` gives precise formatting where `echo` behaves differently across shells. A here-document (`<<EOF`) feeds multi-line text, such as a configuration file, into a command. The usual mistake is mixing progress messages into stdout, which breaks anyone piping the script's output.
- `$#` is the number of arguments, `$0` the script name and `"$@"` all arguments with spacing preserved.
- `read -r` keeps backslashes literal; `-t 10` gives up after ten seconds.
- `printf '%-10s %5d\n' "$name" "$count"` aligns columns.
- `<<'EOF'` with quotes disables variable expansion inside the here-document.
- `getopts` parses short options such as `-v` and `-o file`.
- `[[ -t 0 ]]` tells whether input comes from a terminal or a pipe.
```bash
#!/usr/bin/env bash
set -euo pipefail

usage() { echo "usage: $0 [-v] <name>" >&2; exit 1; }
verbose=0
while getopts "v" opt; do
  case "$opt" in v) verbose=1 ;; *) usage ;; esac
done
shift $((OPTIND - 1))
[[ $# -ge 1 ]] || usage
name="$1"

read -r -p "Port for $name [8080]: " port
port="${port:-8080}"
if (( verbose )); then echo "writing config" >&2; fi

cat > "/tmp/$name.conf" <<EOF
name=$name
port=$port
EOF
printf '%-8s %s\n' "service:" "$name" "port:" "$port"
```

###### Robust Scripts: Exit Codes, Strict Mode and trap {p2}
> Every command returns an exit status where `0` means success. By default a script keeps going after a failure, which is dangerous. `set -e` exits on the first failing command, `set -u` errors on unset variables, and `set -o pipefail` makes a pipeline fail if any stage fails. These have edge cases (conditions in `if` and `||` are exempt), so combine them with explicit checks. `trap` runs cleanup on `EXIT` or errors, and a temporary directory created with `mktemp -d` should always be removed in a trap.
- Use meaningful exit codes: `exit 1` for errors, and document special codes.
- Send errors to stderr (`>&2`) so stdout stays usable.
- Validate arguments at the top of the script.
- Use `--` to mark the end of options when handling filenames.
- Use `flock` to prevent two copies of a cron job running at once.
- Make scripts idempotent: running twice should be safe.
```bash
#!/usr/bin/env bash
set -euo pipefail

backup_dir="${1:?usage: backup.sh <dir>}"
stamp=$(date +%F)
tmp=$(mktemp -d)
cleanup() { rm -rf "$tmp"; }
trap cleanup EXIT                       # always runs, even on error
trap 'echo "backup failed" >&2' ERR

for f in "$backup_dir"/*.conf; do
  [[ -e "$f" ]] || continue
  cp -- "$f" "$tmp/"
done
tar -czf "/var/backups/conf.$stamp.tar.gz" -C "$tmp" .
echo "done"
```
? What does set -o pipefail change about the exit status of a pipeline?
= Normally a pipeline's exit status is that of the last command, so a failure earlier in the pipe is hidden. With `pipefail` the status is that of the last command that failed (non-zero), so `set -e` and checks notice failures anywhere in the pipeline.

##### Linux Services with systemd {p2}
> A service is a long-running background process. systemd is the init system on most distributions: it starts, supervises and orders services using unit files, and it also handles timers, mounts, sockets and logging. Learning to control services, write unit files and read the journal covers most day-to-day server operations.
- `systemctl start|stop|restart|enable|status <unit>`; `enable` starts on boot.
- Unit files live in `/etc/systemd/system/`; run `systemctl daemon-reload` after editing them.
- `Restart=on-failure` brings crashed services back automatically.
- Logs go to the journal: `journalctl -u <unit> -f`.
- Run services as a dedicated unprivileged user.

###### Managing Services with systemctl {p2}
> `systemctl` is the control tool for systemd units. `start` and `stop` act now, while `enable` and `disable` control whether the unit starts at boot; they are independent, and `enable --now` does both. `status` shows the state, recent log lines and main PID, and `restart` versus `reload` differ in that reload asks the program to re-read its configuration without dropping connections. `systemctl list-units --failed` is the first command to run on a sick server, and `systemd-analyze blame` shows what slows boot.
- Unit types: `.service`, `.timer`, `.socket`, `.mount`, `.target`.
- Targets such as `multi-user.target` group units and replace old runlevels.
- `mask` prevents a unit from being started at all, even by dependencies.
- `systemctl cat` shows the effective unit file with drop-ins.
- `systemctl is-active` and `is-enabled` are script-friendly.
- Use `systemctl edit <unit>` for overrides instead of changing packaged files.
| Command | Effect |
| --- | --- |
| `start` / `stop` | Run or stop now |
| `enable` / `disable` | Start or skip at boot |
| `enable --now` | Enable and start together |
| `restart` | Stop and start again |
| `reload` | Re-read config without stopping |
| `mask` | Block all starts |
```bash
sudo systemctl enable --now nginx
systemctl status nginx --no-pager
sudo systemctl reload nginx             # apply config without dropping connections
systemctl list-units --type=service --state=failed
systemctl is-enabled nginx
systemd-analyze blame | head            # slowest boot units
sudo systemctl edit nginx               # create an override drop-in
```

###### Writing systemd Unit Files {p2}
> A service unit has three sections. `[Unit]` describes the service and its ordering and dependencies (`After=`, `Requires=`, `Wants=`), `[Service]` says how to run it (`ExecStart=`, `User=`, `Restart=`, `Environment=`), and `[Install]` says which target pulls it in when enabled. Always use absolute paths in `ExecStart`, run as a dedicated user and set `Restart=on-failure` with `RestartSec`. After editing, run `systemctl daemon-reload`, otherwise systemd keeps using the old definition. Hardening options such as `NoNewPrivileges` and `ProtectSystem` cheaply reduce risk.
- `After=` sets order only; use `Wants=` or `Requires=` for dependency.
- `Type=simple` (default) means the process in `ExecStart` stays in the foreground.
- `EnvironmentFile=` loads variables from a file with restricted permissions.
- `Restart=always` restarts even after clean exits; `on-failure` only after errors.
- `StartLimitBurst` stops endless crash loops.
- `systemd-analyze verify` checks a unit file for mistakes.
```text
# /etc/systemd/system/myapp.service
[Unit]
Description=My app
After=network-online.target
Wants=network-online.target

[Service]
User=myapp
Group=myapp
WorkingDirectory=/opt/myapp
EnvironmentFile=/etc/myapp/env
ExecStart=/opt/myapp/bin/server --port 8080
Restart=on-failure
RestartSec=3
NoNewPrivileges=true
ProtectSystem=strict
ReadWritePaths=/var/lib/myapp

[Install]
WantedBy=multi-user.target
```

###### Network Services and the SSH Server {p2}
> A network service is a daemon that listens on a port and answers clients: `sshd` for remote shells, Nginx or Apache for the web, `named` or `unbound` for DNS, `chronyd` for time and Postfix for mail. Each is installed as a package, configured under `/etc`, managed by systemd and reachable only if the firewall allows its port. The most important one on any server is OpenSSH: install `openssh-server`, then harden `/etc/ssh/sshd_config` so only key authentication is allowed and root cannot log in. Always validate the configuration and keep your current session open while testing, or a typo can lock you out.
- `ss -tulpn` lists listening sockets and the process behind each port.
- Bind internal services to `127.0.0.1` or a private address, not `0.0.0.0`.
- `ssh-keygen -t ed25519` creates a key pair; `ssh-copy-id` installs the public key on the server.
- `sshd -t` checks the configuration syntax before a reload.
- Allow the port in the host firewall, for example `ufw allow OpenSSH`.
- `AllowUsers` or `AllowGroups` limits who may log in over SSH.
| Service | Default port | Common daemon |
| --- | --- | --- |
| SSH | 22/tcp | `sshd` |
| HTTP, HTTPS | 80 and 443/tcp | `nginx`, `apache2` |
| DNS | 53/udp and tcp | `named`, `unbound` |
| NTP | 123/udp | `chronyd` |
| SMTP | 25/tcp | `postfix` |
```bash
sudo apt install -y openssh-server
sudo systemctl enable --now ssh
ssh-keygen -t ed25519 -C "alice@laptop"          # on your laptop
ssh-copy-id alice@203.0.113.10                   # install the public key
# on the server, in /etc/ssh/sshd_config:
#   PasswordAuthentication no
#   PermitRootLogin no
sudo sshd -t && sudo systemctl reload ssh        # validate, then apply
sudo ss -tlpn | grep ':22'
```

###### Encryption and Decryption with GPG and OpenSSL {p2}
> Encryption turns readable data into ciphertext that only a key holder can turn back. **Symmetric** encryption uses one shared secret in both directions and is fast, which suits files and backups. **Asymmetric** encryption uses a key pair: anyone can encrypt with the public key, only the private key decrypts, and the private key can also sign data to prove who produced it. On Linux, GnuPG (`gpg`) handles both modes for files and email, and `openssl` covers certificates and general-purpose ciphers. Hashing with `sha256sum` is different: it is one-way and only proves integrity. The usual mistake is encrypting data well and then storing the key or passphrase right next to it.
- `gpg -c file` encrypts with a passphrase (symmetric).
- `gpg --encrypt --recipient alice@example.com file` encrypts for someone's public key.
- `gpg --sign` and `gpg --verify` prove where a file or package came from.
- Package managers verify repository signatures with GPG keys before installing.
- Keep private keys at mode 600 and back them up separately from the data.
- With `openssl enc`, always add `-pbkdf2` for a strong key derivation from the passphrase.
| Kind | Keys | Typical use |
| --- | --- | --- |
| Symmetric | One shared secret | Encrypting backups and files |
| Asymmetric | Public and private pair | Sharing secrets, signatures, TLS, SSH |
| Hashing | No key, one-way | Checking the integrity of downloads |
```bash
gpg -c --cipher-algo AES256 secrets.txt          # creates secrets.txt.gpg
gpg -d secrets.txt.gpg > secrets.txt             # decrypt with the passphrase
gpg --full-generate-key                          # create a key pair
gpg --encrypt --recipient alice@example.com report.pdf
openssl enc -aes-256-cbc -pbkdf2 -salt -in db.sql -out db.sql.enc
openssl enc -d -aes-256-cbc -pbkdf2 -in db.sql.enc -out db.sql
sha256sum db.sql                                 # integrity, not secrecy
```

###### Logs with journalctl and Timers {p2}
> systemd collects the output of every service, plus kernel messages, into a structured binary journal. `journalctl -u myapp` shows one service, `-f` follows live, `--since` and `-p err` filter by time and priority, and `-b` limits to the current boot (`-b -1` is the previous one). The journal can be persistent if `/var/log/journal` exists, and its size is capped by `SystemMaxUse`. **Timers** are systemd's alternative to cron: a `.timer` unit activates a matching `.service`, logs its output in the journal and can catch up on runs missed while the machine was off.
- `journalctl -k` shows kernel messages (like `dmesg`).
- `-o json` gives structured output for tools.
- `journalctl --vacuum-time=7d` removes old entries to free space.
- Timers support calendar expressions (`OnCalendar=daily`) and `Persistent=true`.
- `systemctl list-timers` shows next and last run times.
- Services started by timers should be `Type=oneshot`.
```bash
journalctl -u myapp -f                       # follow live
journalctl -u myapp --since "1 hour ago" -p err
journalctl -b -1 -p warning                  # warnings from the previous boot
sudo journalctl --vacuum-time=7d

# /etc/systemd/system/backup.timer
# [Timer]
# OnCalendar=*-*-* 02:30:00
# Persistent=true
# [Install]
# WantedBy=timers.target
sudo systemctl enable --now backup.timer
systemctl list-timers
```

##### System Maintenance {p2}
> Maintenance keeps a system healthy: monitoring resources, managing users and access, scheduling jobs, patching, rotating logs and taking backups. The aim is to find problems before users do and to be able to recover when something fails. Habits matter more than tools: check, automate and test.
- Monitor with `top`/`htop`, `free -h`, `vmstat`, `iostat` and `ss -tulpn` for sockets.
- Create users with `useradd`, grant admin rights through `sudo` groups, and prefer SSH keys over passwords.
- Schedule recurring jobs with `cron` (or systemd timers).
- Keep packages patched; rotate logs with `logrotate`.
- Test that backups can actually be restored.

###### Device I/O and Network Interface Management {p2}
> Linux represents hardware as device files under `/dev`: disks appear as `/dev/sda` or `/dev/nvme0n1`, partitions as `/dev/sda1`, and the kernel reports devices in `/sys` and `dmesg`. Block devices move data in blocks (disks), while character devices move it byte by byte (terminals, `/dev/null`). For networking, `ip` from iproute2 replaces the old `ifconfig`: `ip link` shows interfaces and their state, `ip addr` the addresses and `ip route` the routing table. Changes made with `ip` are temporary; persistent configuration belongs to netplan (Ubuntu), NetworkManager (`nmcli`) or systemd-networkd. A frequent mistake is fixing the network with `ip` commands and losing the fix at the next reboot.
- `lsblk` and `fdisk -l` list disks; `lsusb` and `lspci` list attached hardware.
- `iostat -x 1` shows per-device utilisation and wait times; `iotop` shows which process does the I/O.
- `ip -s link` shows packet, error and drop counters per interface.
- `sudo ip link set eth1 down` and `up` toggle an interface.
- `nmcli device status` and `nmcli connection show` manage NetworkManager setups.
- `ethtool eth0` shows link speed and duplex.
| Task | Command |
| --- | --- |
| List block devices | `lsblk` |
| Disk I/O statistics | `iostat -x 1` |
| Interfaces and state | `ip link` |
| Addresses | `ip addr` |
| Routes | `ip route` |
```bash
lsblk -o NAME,SIZE,TYPE,MOUNTPOINT
iostat -x 1 3                                  # three one-second samples
ip -br addr                                    # brief view of interfaces and IPs
sudo ip addr add 192.168.50.10/24 dev eth1     # temporary address
sudo ip link set eth1 up
ip route get 1.1.1.1                           # which interface and gateway are used
sudo netplan apply                             # persistent: after editing /etc/netplan/*.yaml
```

###### Monitoring Processes and Resources {p2}
> Start with the four resources: CPU, memory, disk and network. `top` and `htop` show processes sorted by CPU or memory, and the **load average** (1, 5, 15 minutes) counts processes running or waiting, so compare it with the number of cores. `free -h` shows memory, where "available" matters more than "free" because Linux uses spare RAM for cache. `iostat` and `vmstat` reveal disk waits and swapping, and `ss -tulpn` shows listening sockets and who owns them. Signals manage processes: `SIGTERM` asks politely and `SIGKILL` cannot be caught.
- Load average above the core count for a sustained time means saturation.
- High `%wa` (iowait) points to disk bottlenecks; swapping points to too little RAM.
- `ps aux --sort=-%mem | head` lists the biggest memory users.
- `kill PID` sends SIGTERM; use `kill -9` only as a last resort.
- The OOM killer terminates processes when memory runs out; check `dmesg` or the journal.
- `lsof -i :8080` finds which process uses a port.
| Tool | Shows |
| --- | --- |
| `top` / `htop` | Live CPU, memory and processes |
| `free -h` | Memory and swap |
| `vmstat 1` | CPU, swap and I/O per second |
| `iostat -x 1` | Disk utilisation and latency |
| `ss -tulpn` | Listening sockets and owners |
```bash
uptime                          # load average: 0.52, 0.48, 0.45
nproc                           # compare load to core count
free -h
ps aux --sort=-%mem | head -5
ss -tulpn | grep :8080
kill -TERM 4242                 # graceful stop
journalctl -k | grep -i "out of memory"
```

###### Users, Groups and sudo {p2}
> Each person or service gets its own account. `useradd -m -s /bin/bash deploy` creates a user with a home directory, `passwd` sets a password, and `usermod -aG` adds groups (forgetting `-a` replaces all groups). Administrative power should come through `sudo`, which logs every command and can be limited per user or group in `/etc/sudoers.d` edited with `visudo`. For remote login, disable passwords and use SSH keys with `PasswordAuthentication no` and `PermitRootLogin no` in `sshd_config`. Service accounts should have no login shell.
- Add public keys to `~/.ssh/authorized_keys` with mode 600 and the `.ssh` directory 700.
- `userdel -r` removes a user and the home directory; lock accounts with `usermod -L` when offboarding.
- Never edit `/etc/sudoers` directly; `visudo` checks syntax and prevents lockout.
- Use `useradd --system --shell /usr/sbin/nologin` for daemons.
- Review `/var/log/auth.log` or `journalctl -u ssh` for failed logins.
- `fail2ban` blocks repeated failed logins.
- Three kinds of accounts: **root** (UID 0, unlimited power), **system users** (low UIDs, usually below 1000, such as `www-data`, that run services) and **regular users** (UID 1000 and above) for people.
- `/etc/passwd` lists accounts, `/etc/shadow` holds password hashes and `/etc/group` holds groups; `getent passwd deploy` reads an entry safely.
```bash
sudo useradd -m -s /bin/bash deploy
sudo usermod -aG sudo deploy           # -a is essential: append, do not replace
sudo mkdir -p /home/deploy/.ssh
echo "ssh-ed25519 AAAA... alice@example.com" | sudo tee /home/deploy/.ssh/authorized_keys
sudo chown -R deploy:deploy /home/deploy/.ssh && sudo chmod 700 /home/deploy/.ssh
sudo useradd --system --shell /usr/sbin/nologin myapp
# /etc/ssh/sshd_config: PasswordAuthentication no ; PermitRootLogin no
sudo systemctl reload ssh
```

###### Scheduling with cron and Log Rotation {p2}
> `cron` runs commands on a schedule defined by five fields (minute, hour, day of month, month, day of week). Edit your own table with `crontab -e` and system jobs live in `/etc/cron.d`. Cron runs with a minimal environment, so use absolute paths, redirect output to a log and remember it does not know your shell profile. **logrotate** prevents logs from filling the disk by renaming, compressing and deleting old files on a schedule, configured in `/etc/logrotate.d/`. systemd timers are a stronger alternative when you want journal logging and missed-run catch-up.
- `*/5 * * * *` means every five minutes; `0 3 * * 1` means Mondays at 03:00.
- Set `MAILTO=""` or redirect output to avoid silent mail piling up.
- Use `flock -n /tmp/job.lock cmd` so overlapping runs are skipped.
- Cron uses the system time zone; servers are often set to UTC.
- `logrotate -d` does a dry run of a configuration.
- Applications must reopen log files after rotation (`copytruncate` or a postrotate signal).
- Classic text logs live in `/var/log`: `syslog` or `messages` for the system, `auth.log` for logins, and `nginx/access.log` and `nginx/error.log` for a web server; rsyslog writes them alongside the journal.
- Cron, timers and scripts are the first step of automation; across many servers, configuration management tools such as Ansible apply the same desired state everywhere.
```bash
crontab -e
# m h dom mon dow  command
30 2 * * * /usr/bin/flock -n /tmp/backup.lock /usr/local/bin/backup.sh /etc >> /var/log/backup.log 2>&1

# /etc/logrotate.d/myapp
# /var/log/myapp/*.log {
#     weekly
#     rotate 8
#     compress
#     missingok
#     notifempty
#     postrotate
#         systemctl kill -s HUP myapp.service
#     endscript
# }
sudo logrotate -d /etc/logrotate.d/myapp
```

###### Backups and Patching {p2}
> A backup that has never been restored is a hope, not a backup. Decide how much data you can lose (RPO) and how long recovery may take (RTO), then follow the 3-2-1 rule: three copies, on two kinds of media, with one off-site. `rsync` copies only changed files efficiently and `tar` creates archives; tools such as restic or borg add encryption, deduplication and snapshots. Patching is the other half: apply security updates promptly, reboot when the kernel changes and test in a staging machine for risky upgrades.
- Back up configuration (`/etc`), application data and database dumps, not whole running databases file by file.
- Encrypt off-site backups and keep keys separately.
- Automate the restore test and check the file counts or checksums.
- `rsync -a --delete` mirrors a directory; use `--dry-run` first.
- `needrestart` or `/var/run/reboot-required` signals a restart is needed.
- Snapshots (LVM, cloud disks) are fast but not a replacement for off-site copies.
```bash
# mirror a directory to a backup host over SSH (preview first)
rsync -a --delete --dry-run /srv/data/ backup@backup.example.com:/backups/data/
rsync -a --delete /srv/data/ backup@backup.example.com:/backups/data/

# database dump, compressed
pg_dump -U app mydb | gzip > "/var/backups/mydb-$(date +%F).sql.gz"

# restore test into a scratch directory
mkdir -p /tmp/restore && tar -xzf /var/backups/conf.2026-01-01.tar.gz -C /tmp/restore
sudo apt update && sudo apt -y upgrade
```
? What do RPO and RTO mean when planning backups?
= **RPO** (recovery point objective) is how much data loss is acceptable, measured in time since the last good backup, which sets backup frequency. **RTO** (recovery time objective) is how long the restore may take before service is back, which sets the restore method and tooling.

##### Virtual Machines and Linux Containers {p2}
> VMs virtualise hardware with their own kernel; containers share the host kernel and isolate processes with namespaces and cgroups. Both let you run isolated workloads on one machine, with different trade-offs in start time, density and isolation strength. Docker and Kubernetes are built on the primitives covered here.
- A hypervisor (KVM, VirtualBox) runs VMs; each has a full OS and stronger isolation.
- Namespaces isolate what a process sees (PID, network, mount, user); cgroups cap CPU and memory.
- Containers start fast and are light, but share the host kernel.
- You can create a minimal container by hand with `unshare`.
- Security comes from layers: user namespaces, capabilities, seccomp and read-only filesystems.

###### Virtual Machines and Hypervisors {p2}
> A **hypervisor** divides physical hardware into virtual machines, each with its own virtual CPUs, memory, disk and a complete guest operating system with its own kernel. Type 1 hypervisors (KVM, Xen, ESXi) run directly on hardware and power cloud providers; type 2 (VirtualBox, VMware Workstation) run as an application on a normal OS. Hardware virtualisation extensions (Intel VT-x, AMD-V) make guests run at near-native speed. VMs give strong isolation and can run different operating systems, at the cost of more memory and slower startup than containers.
- On Linux, KVM turns the kernel itself into a type 1 hypervisor; QEMU provides device emulation.
- `libvirt` and `virsh` manage VMs; cloud-init configures them at first boot.
- Snapshots capture VM state for quick rollback.
- Paravirtual drivers (virtio) greatly improve disk and network performance.
- A VM boots in seconds to minutes; a container starts in milliseconds.
- Live migration moves a running VM between hosts.
- Firecracker is a minimal KVM-based virtual machine monitor that boots microVMs in a fraction of a second with a tiny device model, giving VM isolation at close to container speed (it powers AWS Lambda and Fargate).
- `virt-install` creates a KVM guest from an ISO or cloud image; `virsh list --all`, `virsh start` and `virsh shutdown` manage it.
| Aspect | Virtual machine | Container |
| --- | --- | --- |
| Kernel | Own guest kernel | Shared host kernel |
| Isolation | Strong (hardware boundary) | Process-level |
| Startup | Seconds to minutes | Milliseconds |
| Size | Gigabytes | Megabytes |
| Different OS | Yes | Only same kernel type |
```bash
grep -Ec '(vmx|svm)' /proc/cpuinfo        # >0 means hardware virtualisation is present
lsmod | grep kvm
sudo apt install -y qemu-kvm libvirt-daemon-system
virsh list --all
sudo virt-install --name demo --memory 2048 --vcpus 2 \
  --disk size=10 --cdrom ubuntu.iso --os-variant ubuntu24.04
```

###### Namespaces: Isolating What a Process Sees {p2}
> A **namespace** gives a process its own view of a global resource. The PID namespace makes the first process inside see itself as PID 1 and hide all others; the network namespace gives a separate interface list, routes and ports; the mount namespace gives its own filesystem tree; the UTS namespace gives its own hostname; the user namespace maps root inside to an unprivileged user outside. A container is simply a process started in new namespaces. `unshare` and `nsenter` let you create and join namespaces by hand to see this directly.
- Types: pid, net, mnt, uts, ipc, user, cgroup (and time).
- Each process's namespaces appear as links in `/proc/<pid>/ns/`.
- Namespaces hide things but do not limit resource usage; that is the job of cgroups.
- Rootless containers use user namespaces so "root" in the container is not root on the host.
- `ip netns` manages named network namespaces for testing.
- Processes in the same namespace share the view, which is how containers in one pod share a network.
| Namespace | Isolates |
| --- | --- |
| pid | Process IDs |
| net | Interfaces, routes, ports |
| mnt | Mount points |
| uts | Hostname |
| user | User and group IDs |
```bash
# new PID + mount namespace, running a shell as "PID 1"
sudo unshare --pid --fork --mount-proc bash
ps aux          # only processes inside the namespace
echo $$         # 1
exit

sudo unshare --uts bash -c 'hostname sandbox; hostname'   # own hostname, host unchanged
sudo ip netns add test && sudo ip netns exec test ip link  # empty network world
ls -l /proc/self/ns
```
? What does the PID namespace change about what a process can see?
= A process in a new PID namespace sees only the processes in that namespace, and the first one gets PID 1. It cannot see or signal processes on the host, while the host still sees them under different PIDs.

###### cgroups: Limiting Resources {p2}
> **Control groups** limit and account for the CPU, memory, disk I/O and process count of a group of processes. Cgroup v2 provides one unified tree under `/sys/fs/cgroup` where controllers such as `memory.max`, `cpu.max` and `pids.max` are files you write to. If a group exceeds its memory limit the kernel's OOM killer terminates a process inside that group instead of harming the whole host. systemd places every service in its own cgroup, so `MemoryMax=` and `CPUQuota=` in a unit are the easiest way to use them. Docker's `--memory` and `--cpus` flags set the same files.
- `memory.max` is a hard limit; `memory.high` throttles before killing.
- `cpu.max` of `50000 100000` means 50 percent of one CPU.
- `pids.max` protects against fork bombs.
- `systemd-cgtop` shows resource use per cgroup.
- A container without limits can starve neighbours, so set them in production.
- Containers that hit the memory limit show exit code 137 (killed by SIGKILL).
| Controller file | Effect |
| --- | --- |
| `memory.max` | Hard memory cap |
| `cpu.max` | CPU quota per period |
| `pids.max` | Max number of processes |
| `io.max` | Disk bandwidth and IOPS limits |
```bash
# limit memory with cgroup v2 via systemd
sudo systemd-run --scope -p MemoryMax=200M -p CPUQuota=50% stress --vm 1 --vm-bytes 500M

cat /sys/fs/cgroup/system.slice/nginx.service/memory.max
systemd-cgtop

# docker uses the same mechanism
docker run --rm --memory 256m --cpus 0.5 --pids-limit 100 alpine sleep 5
```

###### Building a Container by Hand {p2}
> A container runtime does little more than combine primitives: create namespaces, change the root filesystem with `chroot` or `pivot_root`, put the process in a cgroup, drop capabilities and apply a seccomp filter. You can reproduce the core with a root filesystem and `unshare`. Seeing this makes clear why containers share the host kernel, why a kernel vulnerability affects all of them and why images are just tarballs of a root filesystem stacked in layers (overlayfs).
- Get a minimal root filesystem from an Alpine mini rootfs tarball or `docker export`.
- `chroot` changes the apparent root; combined with a mount namespace it becomes an isolated filesystem.
- Mount `/proc` inside so tools like `ps` work.
- Image layers are read-only directories merged with a writable layer by overlayfs.
- Drop capabilities and avoid `--privileged` to reduce what a compromised container can do.
- Container tools (Docker, Podman, containerd, runc) wrap exactly these steps.
```bash
mkdir -p /tmp/rootfs && cd /tmp/rootfs
curl -sO https://dl-cdn.alpinelinux.org/alpine/v3.20/releases/x86_64/alpine-minirootfs-3.20.0-x86_64.tar.gz
tar -xzf alpine-minirootfs-*.tar.gz

sudo unshare --pid --fork --mount --uts --net --mount-proc=/tmp/rootfs/proc \
  chroot /tmp/rootfs /bin/sh -c 'hostname box; ps; ls /'

# resource limits would be added by putting the process in a cgroup, as above
```

###### Running Containers with Docker {p2}
> Docker wraps the namespace and cgroup mechanics in a simple workflow: pull an image from a registry, run it as a container, publish its port and mount data into it. The `docker` CLI talks to the `dockerd` daemon, which pulls images, creates containers through containerd and runc, and sets up networking. Running Nginx is the classic first exercise: `docker run -d -p 8080:80 nginx` starts a web server on the host's port 8080, and a bind mount serves your own HTML files. Containers are disposable, so configuration and content come from mounts or new images, not from editing files inside a running container.
- Install from the distribution or Docker's repository; membership of the `docker` group is equivalent to root access.
- `docker ps`, `docker logs` and `docker exec -it <name> sh` inspect running containers.
- `-p host:container` publishes a port; `-v host_path:container_path:ro` mounts files read-only.
- `--restart unless-stopped` brings a container back after crashes and reboots.
- `docker stop` sends SIGTERM, then SIGKILL after a grace period.
- `docker system df` and `docker system prune` show and reclaim disk space.
? Why should you change the website by updating the mounted files or the image rather than editing inside the container?
= Containers are disposable: changes made inside one are lost when it is replaced or recreated and are not tracked or reproducible. Putting content in a mounted volume or building it into a new image keeps it versioned, repeatable and consistent across environments.
```bash
sudo apt install -y docker.io && sudo systemctl enable --now docker
docker run --rm hello-world                       # verify the installation
mkdir -p ~/site && echo '<h1>Hello from Docker</h1>' > ~/site/index.html
docker run -d --name web -p 8080:80 \
  -v ~/site:/usr/share/nginx/html:ro \
  --restart unless-stopped nginx:1.27-alpine
curl http://localhost:8080                        # <h1>Hello from Docker</h1>
docker logs -f web                                # nginx access log
docker exec -it web nginx -t                      # check the config inside
docker stop web && docker rm web
```

#### Implementing CI/CD {p2} {#course-implementing-ci-cd}
> Shows how to build automated pipelines that integrate, test, deploy, monitor and secure an application using CI/CD practices. (Intermediate level.)
- CI merges and verifies changes often; CD makes every passing build releasable or deployed.
- A pipeline is code: version-controlled, reviewable and repeatable.
- Fast feedback and small changes are the point; a slow or flaky pipeline defeats it.
- Build once, promote the same artifact through every environment, and keep a fast rollback.
- Security checks belong inside the pipeline (DevSecOps), not at the end.
- Operations close the loop: monitoring and alerts tell you whether a release is healthy.
- **Projects:** a first CI project and a final end-to-end CI/CD pipeline.
? What is the difference between continuous delivery and continuous deployment?
= With continuous delivery every change that passes the pipeline is ready to release, but deploying to production is a manual decision. With continuous deployment every passing change is deployed to production automatically without human approval.

##### CI/CD Concepts {p2}
> CI/CD automates the path from commit to production. It reduces integration pain and release risk by making releases small, frequent and boring. Before touching any tool you need the vocabulary: what continuous integration, delivery and deployment each promise, which stages a pipeline contains and which practices (trunk-based development, small changes, feature flags) make it work.
- Continuous Integration: merge to the main branch frequently, with automated build and tests on every change.
- Continuous Delivery: every green build is deployable, release needs a manual approval.
- Continuous Deployment: every green build goes to production automatically.
- Stages: source, build, test, package, deploy, verify.
- Measure delivery with the four DORA metrics: deployment frequency, lead time, change failure rate, time to restore.

###### Continuous Integration, Delivery and Deployment {p2}
> **Continuous Integration** means developers merge into a shared branch at least daily and every merge triggers an automated build and test run, so integration bugs show up within minutes instead of at the end of a release. **Continuous Delivery** extends this so that every green build is a release candidate that could go to production at any time; a human still presses the button. **Continuous Deployment** removes the button: every change that passes the pipeline goes live automatically. Which one you choose depends on risk, regulation and how much you trust your tests and monitoring.
- CI without automated tests is only automated compiling; the tests give the confidence.
- Delivery needs a deployable artifact and a repeatable deployment, not just green tests.
- Deployment needs strong monitoring and a fast rollback or feature flags.
- Small batches make failures easy to locate and cheap to revert.
- Trunk-based development with short-lived branches keeps merges small.
- A broken main branch is the team's top priority to fix.
- Without CI, integration happens late: branches drift apart for weeks and merging them becomes a painful, bug-prone event ("integration hell").
- Benefits of CI/CD: faster and more frequent releases, bugs caught minutes after they are written, less manual and error-prone release work, and a quick, low-risk path to production.
| Practice | Merge triggers build | Release to production |
| --- | --- | --- |
| Continuous Integration | Yes | Manual and infrequent |
| Continuous Delivery | Yes | Manual approval, any time |
| Continuous Deployment | Yes | Automatic after green pipeline |
? A regulated bank wants every build to be releasable but needs sign-off. Which practice fits?
= Continuous delivery: the pipeline keeps every build tested and releasable, and a manual approval gate before production provides the required sign-off. Continuous deployment would skip that human approval.
```text
developer -> push -> [ CI: build + unit tests + lint ]
                          |
                     artifact stored
                          |
        [ CD: deploy staging -> integration tests ]
                          |
        Delivery:   manual approval --> production
        Deployment: automatic       --> production
```

###### Pipeline Stages and Artifacts {p2}
> A pipeline is a sequence of stages with gates between them. The typical order is **source** (a commit triggers the run), **build** (compile or bundle), **test** (unit, then integration), **package** (create an immutable artifact such as a container image tagged with the commit SHA), **deploy** (to staging, then production) and **verify** (smoke tests and monitoring). The key principle is **build once, deploy many**: the artifact tested in staging must be byte-for-byte the one that reaches production, with only configuration changing between environments.
- Order stages from cheapest and fastest to most expensive so failures come early.
- Store artifacts in a registry (container registry, package repository) with immutable versions.
- Never rebuild for production; rebuilding can produce a different artifact.
- Configuration and secrets are injected at deploy time, not baked into the artifact.
- Record which commit produced each artifact for traceability.
- Gate promotion on test results, scan results and optional approvals.
| Stage | Input | Output |
| --- | --- | --- |
| Build | Source code | Compiled binary or bundle |
| Test | Build output | Pass or fail report |
| Package | Build output | Versioned image or package |
| Deploy | Artifact plus config | Running release |
| Verify | Running release | Health and smoke results |
```yaml
# one workflow showing stage ordering with needs
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
  test:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm test
  deploy-staging:
    needs: [build, test]          # runs only if both succeeded
    runs-on: ubuntu-latest
    steps:
      - run: echo "deploy artifact to staging"
```

###### Trunk-Based Development and Feature Flags {p2}
> CI only works if branches are short-lived. In **trunk-based development** everyone merges small changes into `main` at least daily, instead of keeping long feature branches that diverge and cause painful merges. Incomplete work is hidden behind **feature flags**: the code is deployed but switched off, then enabled for staff, a percentage of users or everyone without a new deployment. This separates deployment (a technical event) from release (a business decision) and gives an instant kill switch if a feature misbehaves.
- Keep branches under a day or two; large changes are split into steps that each keep `main` green.
- A flag has an owner and an expiry; remove it once the feature is fully released.
- Test both flag states, or the off path rots.
- Evaluate flags server-side for security-sensitive features.
- Flags can target users, regions or percentages; a flag service avoids redeploys.
- Too many long-lived flags create combinatorial complexity.
| Approach | Merge frequency | Incomplete work lives in | Risk |
| --- | --- | --- | --- |
| Long-lived branches | Rare, large merges | The branch | Painful integration |
| Trunk-based with flags | At least daily | Behind a flag in `main` | Small, reversible changes |
```js
// Node 20, ESM: a minimal percentage rollout flag
import { createHash } from "node:crypto";

const flags = { newCheckout: { enabled: true, percent: 10 } };

export function isEnabled(name, userId) {
  const flag = flags[name];
  if (!flag?.enabled) return false;
  // stable hash so one user always gets the same answer
  const bucket = createHash("sha256").update(`${name}:${userId}`).digest()[0] / 255 * 100;
  return bucket < flag.percent;
}

if (isEnabled("newCheckout", "alice")) {
  console.log("new checkout flow");
} else {
  console.log("old checkout flow");
}
```

##### Continuous Integration Pipelines {p2}
> CI runs automated checks on every push or pull request, giving feedback before code merges. A good CI pipeline is fast, deterministic and trusted: developers wait for it, so it must finish in minutes and fail only for real reasons. This module covers what to test, how to write workflows, how to speed them up and how to protect the main branch.
- Test pyramid: many fast unit tests, fewer integration tests, few end-to-end tests.
- Add linting and static analysis; fail fast by ordering cheap checks first.
- Cache dependencies and run jobs in parallel to keep the pipeline short.
- Build one artifact and promote it unchanged through environments.
- Protect the main branch with required status checks.

###### Automated Testing in CI {p2}
> The **test pyramid** says to write many fast, isolated unit tests, fewer integration tests that exercise real databases or services, and very few slow end-to-end tests through the UI. Unit tests give precise feedback in seconds; end-to-end tests catch wiring problems but are slower and flakier. CI should also run static checks: a linter, a formatter check, type checking and optionally code coverage thresholds. A **flaky** test that fails randomly destroys trust, so quarantine or fix it immediately instead of re-running until green.
- Run unit tests on every push and heavier suites on pull requests or merges.
- Use service containers or test containers for real databases in integration tests.
- Make tests independent and deterministic: no shared state, fixed clocks and seeds.
- Treat coverage as a signal, not a target; trend matters more than a number.
- Upload test reports and logs as artifacts for debugging failures.
- Parallelise or shard slow suites across jobs.
| Test type | Speed | Scope | Typical count |
| --- | --- | --- | --- |
| Unit | Milliseconds | One function or class | Thousands |
| Integration | Seconds | Several components, real database | Hundreds |
| End-to-end | Tens of seconds | Whole system through UI or API | Dozens |
```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: test
        ports: ["5432:5432"]
        options: >-
          --health-cmd "pg_isready -U postgres"
          --health-interval 5s --health-retries 10
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck
      - run: npm test -- --coverage
        env:
          DATABASE_URL: postgres://postgres:test@localhost:5432/postgres
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: coverage, path: coverage/ }
```

###### Writing GitHub Actions Workflows {p2}
> A GitHub Actions **workflow** is a YAML file in `.github/workflows/`. It declares **events** that trigger it (`push`, `pull_request`, `schedule`, `workflow_dispatch`), one or more **jobs** that run in parallel by default on **runners**, and ordered **steps** inside each job that either run a shell command (`run`) or use a reusable **action** (`uses`). Jobs do not share a filesystem; pass files with artifacts and values with job outputs. Pin actions to a version (or better, a commit SHA) and give the workflow the minimum `permissions` it needs.
- `needs:` creates dependencies between jobs; without it they run in parallel.
- A `matrix` runs one job across several versions or operating systems.
- `if:` conditions control steps and jobs, for example only on `main`.
- `concurrency` cancels outdated runs for the same branch.
- The default `GITHUB_TOKEN` should be restricted with `permissions:`.
- Reusable workflows (`workflow_call`) remove duplication between repositories.
| Concept | Meaning |
| --- | --- |
| Event | What triggers the workflow |
| Job | Group of steps on one runner |
| Step | A shell command or an action |
| Runner | Machine executing a job |
| Artifact | File saved from a run for later use |
```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
concurrency:
  group: ci-${{ github.ref }}
  cancel-in-progress: true        # drop superseded runs
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [20, 22]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node }}
          cache: npm            # caches ~/.npm between runs
      - run: npm ci
      - run: npm run lint
      - run: npm test
```

###### CI with Jenkins and GitHub {p2}
> Jenkins is a self-hosted, open-source automation server and one of the most widely used CI tools. A pipeline is defined in a `Jenkinsfile` stored in the repository, written in declarative syntax with `stages` and `steps`. GitHub notifies Jenkins through a webhook on every push or pull request; Jenkins checks out the code on an agent, runs the stages (install, test, build) and reports the result back to GitHub as a commit status. For a React app the stages are typically `npm ci`, `npm test` with watch mode off, and `npm run build`. Because you run Jenkins yourself, you also own its upgrades, plugins, security and backups.
- Install the Git, GitHub and Pipeline plugins and keep them updated, since plugins are the main attack surface.
- A multibranch pipeline discovers branches and pull requests and builds each one automatically.
- Run builds on agents (often Docker containers), not on the controller.
- Store tokens in Jenkins credentials and use them through `credentials()` or `withCredentials`.
- `post { always { junit ... } }` publishes test reports even when the build fails.
- When Jenkins cannot receive inbound webhooks, use SCM polling or a webhook relay.
| Concept | Jenkins | GitHub Actions |
| --- | --- | --- |
| Pipeline file | `Jenkinsfile` | `.github/workflows/*.yml` |
| Hosting | Self-hosted controller and agents | Hosted or self-hosted runners |
| Trigger | Webhook or polling | Repository events |
| Extensions | Plugins | Actions from the marketplace |
? What has to be configured on both GitHub and Jenkins for a push to start a build automatically?
= On GitHub, a webhook pointing at the Jenkins URL (for example `/github-webhook/`) for push events; on Jenkins, a job linked to the repository with the GitHub hook trigger enabled and credentials if the repo is private. Jenkins must also be reachable from GitHub.
```groovy
pipeline {
  agent { docker { image 'node:20-alpine' } }
  environment { CI = 'true' }
  stages {
    stage('Install') { steps { sh 'npm ci' } }
    stage('Test')    { steps { sh 'npm test -- --watchAll=false' } }
    stage('Build')   { steps { sh 'npm run build' } }
  }
  post {
    always  { junit allowEmptyResults: true, testResults: 'reports/**/*.xml' }
    failure { echo 'Build failed: check the test stage' }
  }
}
```

###### CI on AWS: Source and Build with CodeBuild {p2}
> AWS offers managed building blocks for CI. The **source** stage reads code from a Git repository, either AWS CodeCommit or an external host such as GitHub through a connection. **AWS CodeBuild** runs each build in a fresh, managed container billed by the minute, so there is no build server to maintain. Its instructions live in `buildspec.yml` at the repository root, split into phases (`install`, `pre_build`, `build`, `post_build`), with `artifacts` to keep outputs and `reports` to publish test results. CodeBuild runs with an IAM service role, so permissions such as reading from S3 or pushing to ECR must be granted explicitly; a missing permission on that role is the most common first failure.
- A build project combines a source, an environment image, a service role and a buildspec.
- Environment variables can come from Parameter Store or Secrets Manager instead of plain text.
- Test frameworks that write JUnit XML appear as test reports in the console.
- Cache dependencies in S3 or locally to speed up later builds.
- Run the same commands locally first, so a failing build is easy to reproduce.
- Every build's log goes to CloudWatch Logs.
```yaml
version: 0.2
env:
  variables:
    CI: "true"
phases:
  install:
    runtime-versions:
      nodejs: 20
    commands:
      - npm ci
  pre_build:
    commands:
      - npm run lint
  build:
    commands:
      - npm test -- --reporters=default --reporters=jest-junit
      - npm run build
reports:
  unit-tests:
    files: ["junit.xml"]
    file-format: JUNITXML
artifacts:
  base-directory: build
  files: ["**/*"]
cache:
  paths: ["node_modules/**/*"]
```

###### CI on AWS: Automated Tests and CodePipeline {p2}
> Tests turn a build into continuous integration. Run them by hand first to understand what they cover, then let the pipeline run them on every change. **AWS CodePipeline** connects the stages: a source action detects a new commit, a build action runs CodeBuild (which builds and tests), and later stages can deploy. Each stage passes artifacts to the next through an S3 bucket, and a failed action stops the pipeline so a broken change never reaches deployment. The pipeline itself can be defined as code with CloudFormation so it is reproducible.
- A pipeline is a sequence of stages; actions inside a stage can run in parallel or in order.
- Source changes start the pipeline automatically through EventBridge or the repository connection.
- Add a manual approval action before production when you practise continuous delivery.
- Separate build projects for unit and integration tests keep feedback fast.
- The execution history shows which commit passed or failed each stage.
- Notifications through SNS or chat tell the team when a stage fails.
| Stage | Action provider | Output |
| --- | --- | --- |
| Source | CodeCommit or a GitHub connection | Source artifact in S3 |
| Build and test | CodeBuild | Build artifact and test report |
| Approve (optional) | Manual approval | Human decision |
| Deploy | CodeDeploy, ECS, CloudFormation | Running release |
```bash
npm test -- --watchAll=false                          # run the tests by hand first
aws codebuild start-build --project-name trivia-ci    # run the same build in CodeBuild
aws codepipeline start-pipeline-execution --name trivia-pipeline
aws codepipeline get-pipeline-state --name trivia-pipeline \
  --query 'stageStates[].{stage:stageName,status:latestExecution.status}' --output table
```

###### Caching, Parallelism and Pipeline Speed {p2}
> A slow pipeline makes developers batch changes or ignore failures, which defeats CI. The biggest wins come from **caching** dependencies keyed on the lockfile hash (so the cache is rebuilt only when dependencies change), **parallelising** independent jobs, running **cheap checks first** so failures stop the run early, and building container images with layer caching. Measure first: look at the timing of each step and fix the slowest. Beware caches that hide problems, such as stale build output, and never cache secrets.
- Key caches on a hash of the lockfile, with a fallback restore key.
- `npm ci` is faster and more reproducible than `npm install` in CI.
- Split long test suites across several jobs (sharding).
- Skip work with path filters when only docs changed.
- Cache Docker layers with BuildKit cache exports.
- Self-hosted or larger runners trade cost for speed.
```yaml
steps:
  - uses: actions/checkout@v4
  - uses: actions/cache@v4
    with:
      path: ~/.cache/pip
      key: pip-${{ runner.os }}-${{ hashFiles('requirements.txt') }}
      restore-keys: pip-${{ runner.os }}-
  - uses: docker/setup-buildx-action@v3
  - uses: docker/build-push-action@v6
    with:
      context: .
      push: false
      cache-from: type=gha
      cache-to: type=gha,mode=max     # reuse image layers across runs
```

###### Branch Protection and Pull Request Checks {p2}
> CI only protects you if it is enforced. **Branch protection** rules on `main` require pull requests, a minimum number of reviews and passing **required status checks** before merging, and they block force pushes. Combined with `CODEOWNERS` for sensitive paths, this turns the pipeline into a gate rather than a suggestion. A merge queue serialises merges and re-runs checks on the combined result, preventing two individually green pull requests from breaking `main` together.
- Require the CI jobs by name as status checks.
- Require branches to be up to date before merge, or use a merge queue.
- Add a PR template and automatic labels to keep reviews consistent.
- Forbid direct pushes to `main`, including for administrators where possible.
- Run untrusted fork pull requests without access to secrets.
- Keep PRs small; large ones are reviewed poorly.
```yaml
# .github/CODEOWNERS
# /infra/        @example-org/platform-team
# /.github/      @example-org/platform-team

# pull request check that validates the title format
name: pr-checks
on:
  pull_request:
    types: [opened, edited, synchronize]
permissions:
  pull-requests: read
jobs:
  title:
    runs-on: ubuntu-latest
    steps:
      - uses: amannn/action-semantic-pull-request@v5
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

##### Continuous Deployment Pipelines {p2}
> Continuous deployment automates releasing a built artifact to environments, with strategies that limit risk. The core questions are how to package and version what you ship, how to move it between environments, how to expose it to users gradually and how to undo a bad release quickly.
- Deploy to staging first, run smoke tests, then promote to production.
- Strategies: rolling, blue-green (switch traffic between two environments), canary (small percentage first).
- Keep a fast rollback path, such as redeploying the previous image tag.
- Use environment-specific secrets and approvals (GitHub Environments).
- Tag images with the commit SHA, never only `latest`.

###### Building and Publishing Artifacts {p2}
> The deploy stage starts with a versioned, immutable artifact. For containerised apps that is an image pushed to a registry and tagged with the Git commit SHA (and a semantic version for releases). The SHA tag gives exact traceability and makes rollback a matter of deploying an older tag, whereas `latest` is a moving target that hides what is running. Use multi-stage Dockerfiles to keep images small, authenticate to the registry with short-lived credentials, and add provenance such as an SBOM or signature so deployments can verify what they run.
- One commit produces one artifact; promote it, do not rebuild it.
- Tag with `${{ github.sha }}`; add `v1.4.2` tags for releases.
- Pushing the same tag twice should be impossible or prevented by registry settings.
- Prefer OIDC federation to cloud providers instead of long-lived keys.
- Scan the image before pushing or before promoting.
- Clean up old images with a retention policy.
```yaml
build-image:
  runs-on: ubuntu-latest
  permissions:
    contents: read
    packages: write
  steps:
    - uses: actions/checkout@v4
    - uses: docker/login-action@v3
      with:
        registry: ghcr.io
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    - uses: docker/build-push-action@v6
      with:
        context: .
        push: true
        tags: |
          ghcr.io/example-org/app:${{ github.sha }}
          ghcr.io/example-org/app:latest
```

###### Environments, Secrets and Approvals {p2}
> Software moves through environments such as development, staging and production, each with its own configuration. GitHub **Environments** attach secrets, variables and **protection rules** to a named target: required reviewers, wait timers and branch restrictions. A job that declares `environment: production` pauses until an approver accepts. Secrets are masked in logs and scoped to the environment, so a pull request from a fork cannot read production credentials. Staging should mirror production as closely as is practical so that passing there means something.
- Keep configuration outside the artifact (environment variables, config maps, secret managers).
- Never echo secrets or put them in command lines that get logged.
- Use OIDC to obtain temporary cloud credentials instead of storing keys.
- Limit who can approve production deploys and require a different person from the author.
- Use `concurrency` to prevent two deployments to the same environment at once.
- Rotate secrets and audit their use.
```yaml
deploy-production:
  needs: deploy-staging
  runs-on: ubuntu-latest
  environment:
    name: production            # protection rules: required reviewers
    url: https://app.example.com
  concurrency: deploy-production
  permissions:
    id-token: write             # OIDC token for cloud login
    contents: read
  steps:
    - uses: aws-actions/configure-aws-credentials@v4
      with:
        role-to-assume: arn:aws:iam::123456789012:role/deploy
        aws-region: ap-southeast-1
    - run: echo "deploying ${{ github.sha }}"
```
? Why is an OIDC role safer than storing cloud access keys as repository secrets?
= With OIDC the pipeline exchanges a short-lived signed identity token for temporary credentials scoped to a specific repo, branch or environment, so there are no long-lived keys to leak or rotate. Stored access keys stay valid until rotated and work from anywhere if stolen.

###### Deployment Strategies: Rolling, Blue-Green and Canary {p2}
> How you replace the old version determines risk and downtime. A **rolling** update replaces instances a few at a time, which needs no extra capacity but mixes versions during the rollout. **Blue-green** keeps two full environments: you deploy to the idle one, test it and switch traffic over, so rollback is flipping back. A **canary** sends a small share of traffic (for example 5 percent) to the new version, watches error rate and latency, and increases the share only while metrics stay healthy. **Feature flags** separate deploying code from releasing a feature, so you can ship dark and enable it gradually.
- Rolling: default in Kubernetes Deployments; controlled by `maxUnavailable` and `maxSurge`.
- Blue-green: instant rollback but double the infrastructure cost, and databases need compatible schemas.
- Canary: best risk reduction, needs good metrics and traffic splitting.
- Database changes should be backward compatible (expand, then contract) so old and new code can both run.
- Readiness probes keep traffic away from pods that are not ready.
- Automate analysis; a canary that needs a human to watch graphs will be skipped.
| Strategy | Extra capacity | Rollback speed | Risk exposure |
| --- | --- | --- | --- |
| Rolling | Low | Minutes | Gradual, mixed versions |
| Blue-green | High (2x) | Seconds | All users at switch time |
| Canary | Low to medium | Seconds | Small share first |
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app
spec:
  replicas: 4
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0      # never drop below 4 ready pods
      maxSurge: 1            # add one new pod at a time
  selector:
    matchLabels: { app: app }
  template:
    metadata:
      labels: { app: app }
    spec:
      containers:
        - name: app
          image: registry.example.com/app:abc1234
          readinessProbe:
            httpGet: { path: /healthz, port: 8080 }
```

###### Rollbacks and Release Safety {p2}
> Assume some releases will fail and make undoing them cheap. The simplest rollback is redeploying the previous artifact tag, which is why tags must be immutable and old versions must still exist. Orchestrators help: `kubectl rollout undo` returns a Deployment to its previous ReplicaSet, and blue-green keeps the old environment running until you are confident. Add **smoke tests** right after deploy and automatic rollback when a health check or error-rate alert fails. Database migrations are the hardest part because data changes cannot simply be reversed, so make them backward compatible.
- Practise rollbacks so the procedure is known before it is needed.
- Keep the last few artifacts and their configuration available.
- Roll forward with a fix only when it is faster and safer than a rollback.
- Use `kubectl rollout status` in pipelines so a failed rollout fails the job.
- Deployment markers on dashboards show which release caused a change.
- Avoid destructive migrations in the same release as the code that stops needing the old column.
```bash
kubectl set image deployment/app app=registry.example.com/app:${GITHUB_SHA}
if ! kubectl rollout status deployment/app --timeout=120s; then
  echo "rollout failed, rolling back" >&2
  kubectl rollout undo deployment/app
  exit 1
fi

# smoke test against the new release
curl --fail --silent --retry 5 --retry-delay 3 https://app.example.com/healthz

kubectl rollout history deployment/app
```

###### Continuous Deployment with Jenkins {p2}
> A Jenkins pipeline becomes CI/CD when stages after the build ship the artifact. Typical additions are building and pushing a Docker image tagged with the commit, deploying to staging, running smoke tests and, for production, either an `input` step that waits for approval (continuous delivery) or no gate at all (continuous deployment). Deploy stages usually run only on the main branch through a `when { branch 'main' }` condition. The deployment itself is a script or tool call such as `kubectl set image`, `docker compose up -d` on a server over SSH, or an AWS CLI command. Keep that logic in versioned scripts so it can also be run by hand in an emergency.
- `when { branch 'main' }` keeps feature branches from deploying.
- `input message: 'Deploy to production?'` pauses for a human approval.
- `withCredentials` exposes registry or SSH credentials only inside one block.
- `disableConcurrentBuilds()` or a `lock` prevents two deployments overlapping.
- Tag images with `GIT_COMMIT` so every deployment is traceable.
- A failing smoke test should trigger a rollback to the previous image tag.
```groovy
pipeline {
  agent any
  options { disableConcurrentBuilds() }
  environment { IMAGE = "registry.example.com/blog:${env.GIT_COMMIT}" }
  stages {
    stage('Test') { steps { sh 'npm ci && npm test' } }
    stage('Image') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'registry', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'echo "$P" | docker login registry.example.com -u "$U" --password-stdin'
          sh 'docker build -t "$IMAGE" . && docker push "$IMAGE"'
        }
      }
    }
    stage('Deploy staging') {
      when { branch 'main' }
      steps { sh './scripts/deploy.sh staging "$IMAGE" && ./scripts/smoke.sh staging' }
    }
    stage('Deploy production') {
      when { branch 'main' }
      steps {
        input message: 'Deploy to production?'
        sh './scripts/deploy.sh production "$IMAGE"'
      }
    }
  }
}
```

###### Deploying with AWS CodeDeploy {p2}
> AWS CodeDeploy automates releasing an application to EC2 instances, on-premises servers, Lambda functions or ECS services. For EC2, a CodeDeploy agent on each instance downloads a revision (a bundle from S3 or GitHub) and follows the `appspec.yml` inside it: where to copy files and which scripts to run at lifecycle hooks such as `BeforeInstall`, `AfterInstall`, `ApplicationStart` and `ValidateService`. A deployment group selects the target instances by tag or Auto Scaling group, and a deployment configuration decides how many are updated at once. If validation fails, CodeDeploy can roll back automatically to the last good revision.
- In-place deployments update existing instances; blue/green deployments launch new ones and switch the load balancer.
- `CodeDeployDefault.OneAtATime`, `HalfAtATime` and `AllAtOnce` trade safety for speed.
- Instances need the agent and an instance profile that can read the revision bucket.
- Hook scripts must be idempotent and exit non-zero on failure to stop the rollout.
- Enable automatic rollback on deployment failure or on CloudWatch alarms.
- In CodePipeline, CodeDeploy is the deploy stage after CodeBuild.
```yaml
version: 0.0
os: linux
files:
  - source: /
    destination: /var/www/blog
hooks:
  BeforeInstall:
    - location: scripts/stop_server.sh
      timeout: 60
  AfterInstall:
    - location: scripts/install_dependencies.sh
      timeout: 300
  ApplicationStart:
    - location: scripts/start_server.sh
      timeout: 60
  ValidateService:
    - location: scripts/health_check.sh
      timeout: 60
```

###### Infrastructure as Code with CloudFormation {p2}
> Infrastructure as code (IaC) describes servers, networks, databases and permissions in versioned text files instead of console clicks, so an environment can be reviewed, reproduced and torn down on demand. Declarative tools such as AWS CloudFormation and Terraform take the desired state and work out the create, update and delete calls needed to reach it. In CloudFormation a **template** (YAML or JSON) declares resources, parameters and outputs, and deploying it creates a **stack**; a **change set** previews what an update will do before you apply it. Manual changes made outside the template cause drift, which makes the next deployment unpredictable.
- Keep templates in Git and deploy them through the pipeline like application code.
- Parameters make one template reusable for staging and production.
- `Outputs` expose values such as a URL or bucket name to other stacks.
- Drift detection reports resources that were changed by hand.
- A failed stack update rolls back automatically to the previous state.
- Never hardcode secrets; reference Secrets Manager or Parameter Store.
| Tool | Language | Scope |
| --- | --- | --- |
| CloudFormation | YAML or JSON | AWS only |
| Terraform | HCL | Many providers |
| AWS CDK | TypeScript, Python, Java and more | Generates CloudFormation |
| AWS SAM | YAML shorthand | Serverless apps, generates CloudFormation |
```yaml
AWSTemplateFormatVersion: "2010-09-09"
Parameters:
  Env:
    Type: String
    AllowedValues: [staging, production]
Resources:
  ArtifactBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketName: !Sub "blog-artifacts-${Env}-${AWS::AccountId}"
      VersioningConfiguration:
        Status: Enabled
Outputs:
  BucketName:
    Value: !Ref ArtifactBucket
```

###### Automating Serverless Deployments with AWS SAM {p2}
> Raw CloudFormation is verbose, so AWS offers higher-level abstractions that generate it. The AWS Serverless Application Model (SAM) adds a `Transform` line and short resource types such as `AWS::Serverless::Function`, so a function, its API route and its permissions fit in a few lines; the AWS CDK goes further and lets you write infrastructure in a programming language. The SAM CLI builds, tests locally and deploys: `sam build` prepares the code and `sam deploy` uploads it and creates or updates the CloudFormation stack. In a pipeline the same two commands run in CodeBuild, so every merge deploys automatically, and `AutoPublishAlias` with `DeploymentPreference` lets CodeDeploy shift traffic to the new version gradually.
- One `template.yaml` holds the code location, runtime, events and permissions of each function.
- `sam local invoke` and `sam local start-api` run functions in Docker on your machine.
- `sam deploy --guided` saves your answers to `samconfig.toml` for repeatable deploys.
- `--no-confirm-changeset` lets a pipeline deploy without prompting.
- `Canary10Percent5Minutes` shifts traffic in steps with automatic rollback on alarms.
- Under the hood it is still a CloudFormation stack, visible in the console.
```yaml
AWSTemplateFormatVersion: "2010-09-09"
Transform: AWS::Serverless-2016-10-31
Resources:
  PostsFunction:
    Type: AWS::Serverless::Function
    Properties:
      Runtime: python3.12
      Handler: app.handler
      CodeUri: src/
      AutoPublishAlias: live
      DeploymentPreference:
        Type: Canary10Percent5Minutes
      Events:
        GetPosts:
          Type: Api
          Properties:
            Path: /posts
            Method: get
# build and deploy: sam build && sam deploy --no-confirm-changeset
```

##### Operations and Monitoring {p2}
> After deploy, operations keep the service healthy: observe it, alert on problems and feed lessons back into development. CI/CD is not finished when the code is live; you only know a release is good when monitoring says so. This module covers the three kinds of telemetry, how to alert without causing alarm fatigue and how teams respond to and learn from incidents.
- The pillars of observability are logs, metrics and traces.
- Alert on symptoms users feel (error rate, latency) rather than only on causes (CPU).
- Health checks and readiness probes let the platform restart or stop routing to bad instances.
- Dashboards and runbooks shorten time to restore; hold blameless post-mortems.

###### Configuration Management and AWS Systems Manager {p2}
> Configuration management keeps many servers in a known, consistent state: which packages are installed, which configuration files exist and which services run. Instead of logging in and changing machines by hand, you declare the desired state in code and a tool such as Ansible, Chef or Puppet applies it idempotently to every host. On AWS, **Systems Manager** gives the same control without opening SSH: an agent on each instance lets you run commands across a fleet (Run Command), open audited shell sessions (Session Manager), patch on a schedule (Patch Manager), enforce a desired state (State Manager) and store configuration and secrets (Parameter Store). Hand-tuned "snowflake" servers are the problem these tools solve.
- Idempotent means applying the same configuration twice changes nothing the second time.
- Target instances by tag so new servers get the same configuration automatically.
- Session Manager replaces bastion hosts and open port 22, and logs every session.
- Parameter Store holds configuration values and encrypted `SecureString` secrets.
- Instances need the SSM agent and an instance profile with the `AmazonSSMManagedInstanceCore` policy.
- Prefer immutable images for applications and configuration management for the base OS.
| Capability | Systems Manager feature |
| --- | --- |
| Run a command on many hosts | Run Command |
| Shell access without SSH | Session Manager |
| Scheduled OS patching | Patch Manager |
| Enforce a desired state | State Manager |
| Configuration values and secrets | Parameter Store |
```bash
aws ssm send-command --document-name "AWS-RunShellScript" \
  --targets "Key=tag:App,Values=blog" \
  --parameters 'commands=["sudo systemctl restart nginx","systemctl is-active nginx"]'
aws ssm start-session --target i-0123456789abcdef0          # shell without SSH
aws ssm put-parameter --name /blog/prod/db_url --type SecureString --value "$DB_URL"
aws ssm get-parameter --name /blog/prod/db_url --with-decryption --query Parameter.Value
```

###### Logs, Metrics and Traces {p2}
> **Logs** are discrete event records (what happened); **metrics** are numeric time series (how much, how often); **traces** follow one request across services (where the time went). Metrics are cheap and good for alerting and trends, logs give detail for debugging, and traces explain latency in distributed systems. Emit structured logs (JSON) with a request ID so they can be searched and correlated. Instrument the **golden signals**: latency, traffic, errors and saturation. A single tool rarely covers all three, so use a stack such as Prometheus for metrics, a log store and OpenTelemetry for traces.
- Use metric labels carefully; high-cardinality labels (user IDs) blow up storage.
- Never log secrets or personal data.
- Propagate a correlation or trace ID through every service call.
- Use histograms for latency so you can compute percentiles such as p95 and p99.
- Retain detailed logs for a short time and aggregates for longer.
- OpenTelemetry provides vendor-neutral instrumentation for all three signals.
| Signal | Answers | Typical tool | Cost |
| --- | --- | --- | --- |
| Metrics | Is something wrong, how bad? | Prometheus, Grafana | Low |
| Logs | What exactly happened? | Loki, Elasticsearch | Medium to high |
| Traces | Where was time spent? | Jaeger, Tempo, OpenTelemetry | Medium |
```js
// Node 20, ESM: structured log line and a Prometheus histogram with prom-client
import client from "prom-client";
import { randomUUID } from "node:crypto";

const httpDuration = new client.Histogram({
  name: "http_request_duration_seconds",
  help: "Request latency",
  labelNames: ["method", "route", "status"],
  buckets: [0.05, 0.1, 0.3, 1, 3],
});

export function handle(req, res, next) {
  const end = httpDuration.startTimer();
  const requestId = randomUUID();
  res.on("finish", () => {
    end({ method: req.method, route: req.route?.path ?? "unknown", status: res.statusCode });
    console.log(JSON.stringify({ level: "info", requestId, path: req.url, status: res.statusCode }));
  });
  next();
}
```

###### Monitoring the Environment, Network and Application {p2}
> Monitoring has layers, and a healthy-looking layer can hide a failing one. **Environment monitoring** watches hosts and platforms: CPU, memory, disk and process health of servers, containers and the CI system itself. **Network monitoring** watches connectivity, latency, packet loss, bandwidth and traffic between components. **Application monitoring** watches what users experience: request rate, error rate, latency and business events. A common open-source stack is Prometheus scraping metrics endpoints (Jenkins with its Prometheus plugin, hosts with node_exporter) and Grafana for dashboards and alerts; on AWS, CloudWatch collects instance and service metrics, logs and alarms, and VPC Flow Logs record network traffic.
- Install the CloudWatch agent to collect memory and disk metrics, which EC2 does not report by default.
- VPC Flow Logs show accepted and rejected connections, which helps debug security groups.
- The Jenkins Prometheus plugin exposes build durations, queue length and executor use at `/prometheus`.
- Synthetic checks probe an endpoint from outside and catch DNS and network failures.
- Put the layers on one dashboard so a latency spike can be traced to a host or network cause.
- Alarms should notify through SNS, chat or paging, not only change a dashboard colour.
| Layer | Example signals | Example tools |
| --- | --- | --- |
| Environment | CPU, memory, disk, instance status | node_exporter, CloudWatch |
| Network | Latency, packet loss, rejected flows | Ping probes, VPC Flow Logs |
| Application | Requests, errors, latency | Prometheus client, APM, CloudWatch |
| CI/CD | Build time, queue length, failures | Jenkins Prometheus plugin, Grafana |
? A dashboard shows healthy CPU and memory but users report timeouts. Which layer do you check next?
= Check the application and network layers: application metrics such as latency, error rates and slow downstream calls or database queries, plus network issues like DNS, load balancer health or connection limits. Healthy host resources do not mean requests are being served quickly.
```yaml
# prometheus.yml: scrape Jenkins and a host, then chart both in Grafana
global:
  scrape_interval: 15s
scrape_configs:
  - job_name: jenkins
    metrics_path: /prometheus
    static_configs:
      - targets: ["jenkins:8080"]
  - job_name: node
    static_configs:
      - targets: ["web-1:9100"]
```

###### Alerting, SLOs and Health Checks {p2}
> An alert should mean "a human must act now". Alert on **symptoms** users feel, such as a high error ratio or slow responses, instead of every cause like high CPU. A **Service Level Objective** (SLO) states the target, for example 99.9 percent of requests succeed over 30 days, and the remaining **error budget** tells you how much unreliability you can spend on releases. Burn-rate alerts fire when the budget is being used too quickly. Health checks supply the platform with facts: a **liveness** probe restarts a stuck process and a **readiness** probe removes an instance from rotation until it can serve.
- Page only for urgent, actionable issues; send the rest to tickets or chat.
- Every alert needs a runbook link describing what to check.
- Use `for:` durations to avoid alerting on short spikes.
- Do not make liveness checks depend on downstream services, or an outage restarts everything.
- An exhausted error budget is a reason to slow feature releases and fix reliability.
- Test alerts so you know they work.
| Probe | Failing means | Platform action |
| --- | --- | --- |
| Liveness | Process is stuck | Restart the container |
| Readiness | Not ready for traffic | Stop routing to it |
| Startup | Still starting | Delay other probes |
```yaml
groups:
  - name: app
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
            / sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels: { severity: page }
        annotations:
          summary: "More than 5% of requests are failing"
          runbook: https://wiki.example.com/runbooks/high-error-rate
      - alert: SlowRequests
        expr: histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m]))) > 1
        for: 10m
        labels: { severity: ticket }
```

###### Incident Response and Blameless Post-mortems {p2}
> When production breaks, the goal is to restore service first and understand later. A clear process helps: detect (alert), triage and declare severity, assign an incident commander, communicate status, mitigate (often by rolling back) and then investigate the root cause. Afterwards the team holds a **blameless post-mortem** that builds a timeline, identifies contributing factors (not people to blame) and creates tracked action items. Blameless means asking how the system allowed the mistake, because people who fear punishment hide problems and the same failure returns.
- Track MTTR (mean time to restore) and aim to shorten it with better alerts and rollbacks.
- Keep runbooks and an on-call rotation so knowledge is not in one head.
- Use a status page and a single incident channel for communication.
- Rollback or disable a feature flag first; debug in a calm environment.
- Post-mortem actions need owners and due dates, or they will not happen.
- Share post-mortems widely so other teams learn.
```text
Post-mortem: checkout errors on 2026-03-12
Impact:      18 minutes, about 4% of checkout requests failed
Detection:   HighErrorRate alert after 5 minutes
Timeline:    14:02 deploy a1b2c3 | 14:07 alert | 14:11 rollback | 14:20 recovered
Root cause:  new release ran a migration that locked the orders table
Contributing: no load test on staging, migration not backward compatible
Actions:     add lock-timeout check in CI (owner: Alice, due 03-26)
             add canary stage for checkout service (owner: Bob, due 04-02)
```

##### DevSecOps {p2}
> DevSecOps moves security checks into every pipeline stage ("shift left") so vulnerabilities are caught when they are cheap to fix. Security becomes a shared responsibility and an automated gate rather than a final review. The module covers the kinds of scanning, how to handle secrets and how to secure the supply chain and the pipeline itself.
- SAST scans source code, DAST probes a running app, SCA checks dependencies for known CVEs.
- Scan container images and infrastructure-as-code before deploy.
- Detect leaked secrets in commits and keep secrets in a secret manager, not in the repo.
- Gate the pipeline on severity thresholds and track fixes like any other bug.

###### SAST, DAST and Dependency Scanning {p2}
> Different scanners find different problems. **SAST** (static analysis, for example CodeQL or Semgrep) reads source code for patterns such as SQL injection and runs early on every pull request. **SCA** (software composition analysis, for example Dependabot or `npm audit`) compares your dependencies with databases of known vulnerabilities, which matters because most of your code is other people's. **DAST** (for example OWASP ZAP) attacks a running staging instance from the outside and finds issues only visible at runtime, such as missing headers. Run them together, tune out false positives and fail the build only on severities the team agreed on.
- Run fast scans (SAST, SCA) on pull requests and slow ones (DAST) on staging.
- Triage findings: severity, reachability and whether a fix exists.
- Keep a lockfile so scans and builds see the same dependency versions.
- Automate dependency updates and review them like any other change.
- Suppress false positives with a documented reason and expiry date.
- A scanner that everyone ignores is worse than none; keep noise low.
- Benefits of DevSecOps: vulnerabilities are fixed early when they are cheap, releases stay fast and safe, audits get automatic evidence, and security becomes the whole team's job.
| Type | Analyses | When | Finds |
| --- | --- | --- | --- |
| SAST | Source code | Every PR | Injection, unsafe functions |
| SCA | Dependencies | Every PR, nightly | Known CVEs in libraries |
| DAST | Running app | On staging | Runtime misconfiguration, XSS |
| IaC scan | Terraform, Kubernetes YAML | Every PR | Open ports, public buckets |
```yaml
security-scan:
  runs-on: ubuntu-latest
  permissions:
    contents: read
    security-events: write
  steps:
    - uses: actions/checkout@v4
    - uses: github/codeql-action/init@v3
      with: { languages: javascript-typescript }
    - uses: github/codeql-action/analyze@v3
    - uses: actions/setup-node@v4
      with: { node-version: 20 }
    - run: npm ci && npm audit --audit-level=high   # fail on high or critical advisories
```

###### Secrets Management and Leak Detection {p2}
> Secrets (tokens, passwords, private keys) must never live in source control, because Git history keeps them forever and anyone who clones the repo gets them. Store them in the CI system's encrypted secrets or, better, a dedicated manager such as AWS Secrets Manager, Vault or a cloud KMS, and inject them at runtime. Scan commits for leaked credentials with tools such as gitleaks or GitHub secret scanning, ideally in a pre-commit hook and again in CI. If a secret leaks, **rotate it immediately**: removing it from the repo is not enough.
- Prefer short-lived credentials (OIDC, workload identity) to long-lived keys.
- Scope each secret to the least privilege and to one environment.
- Secrets in CI are masked in logs, but a script can still print a transformed value, so avoid echoing.
- Do not pass secrets to workflows triggered by untrusted fork pull requests.
- Use separate secrets per environment and rotate on a schedule.
- Keep `.env` files in `.gitignore` and commit only a `.env.example` with fake values.
```yaml
secret-scan:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
      with:
        fetch-depth: 0              # scan full history, not just the last commit
    - uses: gitleaks/gitleaks-action@v2
      env:
        GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```
? A key was committed and then deleted in the next commit. Is it safe? What must you do?
= No. The key remains in Git history and in any clone or fork, so assume it is compromised. Revoke and rotate it immediately, check logs for misuse, then optionally purge it from history and add secret scanning to prevent a repeat.

###### Container, IaC and Supply Chain Security {p2}
> Containers and infrastructure code need scanning too. A **container scanner** such as Trivy inspects an image's OS packages and libraries for CVEs, and good Dockerfiles reduce the attack surface: minimal base images, a non-root user and no build tools in the final stage. **Infrastructure-as-code scanners** (Trivy config, Checkov, tfsec) flag risky settings like public storage or open security groups before they are applied. **Supply chain** security covers trusting what you build from: pin dependency and action versions, generate an SBOM, sign images (for example with cosign) and verify signatures before deploy. Finally protect the pipeline itself with least-privilege tokens and review of workflow changes.
- Pin third-party actions to a commit SHA, since tags can be moved.
- Use minimal base images and rebuild regularly to pick up patches.
- Run containers as non-root with a read-only root filesystem where possible.
- Fail on `HIGH` and `CRITICAL` findings that have a fix available.
- Generate and store an SBOM to answer "are we affected by this new CVE?" quickly.
- Restrict who can modify workflows, since a pipeline has access to production.
```yaml
image-scan:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - run: docker build -t app:${{ github.sha }} .
    - name: Scan image
      uses: aquasecurity/trivy-action@0.28.0
      with:
        image-ref: app:${{ github.sha }}
        severity: HIGH,CRITICAL
        ignore-unfixed: true
        exit-code: "1"              # fail the build on findings
    - name: Scan IaC and config
      uses: aquasecurity/trivy-action@0.28.0
      with:
        scan-type: config
        scan-ref: infra/
        exit-code: "1"
```

#### Building a Microservices Architecture {p3} {#course-building-a-microservices-architecture}
> Builds a microservices architecture hands-on with containers, a container registry, Kubernetes, a service mesh and asynchronous communication. (Advanced level.)
- Microservices split a system into small, independently deployable services owned by teams, trading simplicity for scalability and autonomy.
- Containers package each service; Kubernetes schedules, heals and scales them.
- Synchronous calls couple services in time; asynchronous messaging decouples them and improves resilience.
- A service mesh moves cross-cutting concerns (mTLS, retries, traffic splitting) out of application code.
- Every network hop adds latency and a failure mode, so timeouts, retries, idempotency and observability are design inputs, not afterthoughts.
- **Projects:** containerising and registering services, deploying them to Kubernetes, and a final microservices system.
? What new failure modes appear when one monolith call becomes a network call?
= Calls can now fail partially, time out or be slow due to latency; the remote service may be down; retries can cause duplicate effects; and data across services can become inconsistent without a single transaction. You need timeouts, retries with idempotency, circuit breakers and tracing.

##### Microservices Fundamentals {p3}
> Microservices decompose an application by business capability, each service owning its data and deployable on its own. The gain is independent delivery and scaling; the price is a distributed system with all its failure modes. This module covers when to split, how to find service boundaries, how services talk and how to keep data consistent without a shared database.
- Benefits: independent deploys and scaling, fault isolation, technology freedom per team.
- Costs: network latency, distributed data consistency, operational complexity and harder debugging.
- Each service owns its database; share data through APIs or events, not a shared schema.
- Split along bounded contexts; do not start with microservices for a small team.
- Start with a modular monolith and extract services when a boundary proves stable and a scaling or team need appears.
- An API gateway gives clients a single entry point and handles auth, routing and rate limiting.
```text
client -> API gateway -> orders-service   -> orders-db
                      -> payments-service -> payments-db
                      -> catalog-service  -> catalog-db
orders-service --event: OrderPlaced--> message broker --> notification-service
```

###### Monolith vs Microservices Trade-offs {p3}
> A monolith is one deployable unit; microservices are many. A monolith is simpler to build, test, debug and run, and calls are in-process and transactional. Microservices pay for independent deployment and scaling with network calls, partial failure and operational overhead. The common mistake is adopting microservices to fix a messy codebase: you get a distributed mess instead of a modular one.
- Team size is the strongest signal: services mirror team ownership (Conway's law).
- A modular monolith with enforced module boundaries gives most design benefits at a fraction of the cost.
- Distributed systems add latency, partial failure, versioning and eventual consistency.
- You need CI/CD, monitoring, tracing and container orchestration before splitting.
- Premature splitting locks in wrong boundaries that are expensive to move later.
- Splitting is justified by independent scaling, release cadence, fault isolation or team autonomy.
| Aspect | Monolith | Microservices |
| --- | --- | --- |
| Deploy | One unit, all or nothing | Per service, independent |
| Calls | In-process, fast | Network, can fail or be slow |
| Transactions | ACID in one database | Sagas, eventual consistency |
| Debugging | One stack trace | Distributed tracing needed |
| Scaling | Scale everything together | Scale hot services only |
| Best for | Small teams, early products | Many teams, large, varied load |

? Which team or load signal would justify extracting the first service?
= Teams blocking each other on one codebase and release schedule, or one part of the system with very different load or scaling needs from the rest. Extract the service along a clear business boundary where independent deployment or scaling solves that real pain.

###### Service Boundaries and Bounded Contexts {p3}
> Good service boundaries follow business capabilities, not technical layers. Domain-driven design calls the region where a model has one consistent meaning a bounded context: "Customer" in billing differs from "Customer" in support. One service per bounded context keeps each model small and teams independent. Splitting by layer (a "database service", a "UI service") produces chatty, tightly coupled services that must change together.
- Identify capabilities (ordering, payment, catalog, shipping), then map each to a context.
- A good boundary has high cohesion inside and few, stable, coarse-grained calls across it.
- If two services always change and deploy together, they are one service.
- Avoid a shared domain library of entities; duplicate the small model each context needs.
- Use the strangler fig pattern to extract capabilities from a monolith one at a time.
- Context mapping documents how contexts relate (customer/supplier, anti-corruption layer).
```text
Bad (technical layers):       Good (business capabilities):
  ui-service                    orders-service    (order lifecycle)
  logic-service                 payments-service  (charges, refunds)
  data-service                  catalog-service   (products, pricing)
                                shipping-service  (labels, tracking)

"Product" in catalog: name, description, price, images
"Product" in shipping: weight, dimensions, hazmat flag
```

###### Database per Service and Data Consistency {p3}
> Each service owns its data and exposes it only through its API or events. Sharing a database couples services through the schema, so one change breaks many. The cost is that a business operation spanning services cannot use one ACID transaction. Instead you use a saga, a sequence of local transactions with compensating actions, and accept eventual consistency.
- Never let another service read or write your tables directly.
- Pick the datastore per service (SQL, document, key-value) based on its access pattern.
- A saga chains local transactions; on failure it runs compensations (refund, release stock).
- Orchestrated sagas have a coordinator; choreographed sagas react to each other's events.
- The transactional outbox writes the event and the state change in one local transaction, then publishes it.
- Queries across services use API composition or a read-optimised replica built from events (CQRS).
- Design every step to be idempotent because retries will happen.
```python
# Orchestrated saga for placing an order (simplified)
def place_order(order):
    order_id = orders.create(order, status="PENDING")
    try:
        payments.charge(order.customer_id, order.total, key=f"order-{order_id}")
        inventory.reserve(order.items, key=f"order-{order_id}")
        orders.set_status(order_id, "CONFIRMED")
    except PaymentFailed:
        orders.set_status(order_id, "REJECTED")           # nothing to undo
    except OutOfStock:
        payments.refund(order.customer_id, key=f"order-{order_id}")  # compensate
        orders.set_status(order_id, "REJECTED")
```

###### Synchronous Communication and Resilience {p3}
> Synchronous calls (REST over HTTP, gRPC) are simple and give an immediate answer, but they couple the caller to the callee's availability and speed. A chain of five services each 99.9% available is only about 99.5% available. Resilience patterns limit the damage: timeouts, bounded retries with backoff, circuit breakers and fallbacks. The common mistake is calling another service with no timeout, so one slow dependency exhausts all threads.
- Always set a timeout; the default in many clients is infinite or very long.
- Retry only idempotent calls, with exponential backoff and jitter, and a retry budget.
- A circuit breaker stops calling a failing service for a while and fails fast.
- Bulkheads isolate resources (separate pools) so one dependency cannot starve others.
- gRPC uses Protocol Buffers over HTTP/2: compact, typed, with streaming; REST is more universal.
- Version APIs and keep changes backward compatible so services deploy independently.
| Pattern | Protects against | Behaviour |
| --- | --- | --- |
| Timeout | Hung dependency | Give up after a deadline |
| Retry + backoff | Transient errors | Try again with growing delay |
| Circuit breaker | Persistent failure | Fail fast, probe to recover |
| Bulkhead | Resource exhaustion | Separate pools per dependency |
| Fallback | Dependency down | Return cached or default data |

```python
import httpx, time, random

def get_price(product_id: str, attempts: int = 3) -> dict:
    for i in range(attempts):
        try:
            r = httpx.get(f"http://catalog/products/{product_id}", timeout=2.0)  # hard timeout
            r.raise_for_status()
            return r.json()
        except (httpx.TimeoutException, httpx.HTTPStatusError):
            if i == attempts - 1:
                raise
            time.sleep((2 ** i) * 0.1 + random.random() * 0.1)  # backoff + jitter
```

##### Working with Containers {p3}
> Containers package an app with its dependencies into an image that runs the same everywhere. Docker builds images from a Dockerfile, and each instruction produces a cached layer. This module covers the image and container model, writing efficient and secure Dockerfiles, and running multi-container setups locally.
- Image layers are cached; order instructions from least to most frequently changing.
- Use small base images and multi-stage builds to keep images lean and reduce attack surface.
- Run as a non-root user; one process per container.
- Config comes from environment variables; data that must persist goes in volumes.
- Common commands: `build`, `run -p`, `ps`, `logs`, `exec`.
- Containers share the host kernel, so they start in milliseconds and use far less than VMs.
```dockerfile
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
USER node
EXPOSE 3000
CMD ["node", "dist/server.js"]
```

###### Images, Containers and Layers {p3}
> An image is an immutable, layered filesystem plus metadata; a container is a running instance of an image with a thin writable layer on top. Containers use Linux namespaces for isolation and cgroups for resource limits, sharing the host kernel. Because layers are content-addressed and cached, unchanged layers are reused across builds and pulls. The common mistake is treating a container like a VM: writing state inside it, which is lost when it is removed.
- Each Dockerfile instruction (`RUN`, `COPY`, `ADD`) creates a layer; layers are shared between images.
- The writable layer is discarded when the container is removed; use volumes for persistence.
- Namespaces isolate processes, network and filesystem; cgroups cap CPU and memory.
- `docker run` creates and starts a container; `docker ps` lists running ones, `-a` shows stopped.
- `docker exec -it <id> sh` opens a shell in a running container; `docker logs -f` follows output.
- Containers are ephemeral: treat them as disposable and replaceable.
- Key terms: an image is the template, a container is a running instance of it, a Dockerfile is the recipe that builds the image and a registry stores and shares images.
- Docker architecture: the `docker` CLI sends REST API calls to the `dockerd` daemon, which pulls images from a registry and runs containers through containerd and runc.
- After installing Docker, `docker version` shows both client and server, and `docker run hello-world` proves the daemon can pull and run an image.
```bash
docker build -t orders:dev .                  # build image from Dockerfile
docker run -d --name orders -p 8080:3000 \
  -e DATABASE_URL=postgres://db/orders \
  orders:dev                                  # host 8080 -> container 3000
docker ps                                     # running containers
docker logs -f orders                         # stream stdout/stderr
docker exec -it orders sh                     # shell inside
docker stop orders && docker rm orders        # stop and remove
docker history orders:dev                     # see layers and sizes
```

###### Writing Efficient Dockerfiles and Multi-Stage Builds {p3}
> Docker caches each layer and invalidates every layer after a changed one, so order matters: copy dependency manifests and install first, then copy source. Multi-stage builds use one stage with build tools and a final stage containing only the runtime artifacts, shrinking the image and attack surface. A `.dockerignore` keeps `node_modules`, `.git` and secrets out of the build context. The common mistake is `COPY . .` before installing dependencies, which reinstalls everything on every code change.
- Put rarely changing steps (OS packages, dependency install) before frequently changing ones (source).
- Use `npm ci` and pinned versions for reproducible builds.
- Multi-stage: `FROM ... AS build`, then `COPY --from=build` into a slim final stage.
- Add `.dockerignore` to shrink context and avoid leaking `.env` files.
- Prefer `CMD ["node", "server.js"]` exec form so signals reach the process.
- Combine related `RUN` commands and clean caches in the same layer to avoid bloat.
| Choice | Pro | Con |
| --- | --- | --- |
| `node:20` | Full tooling | About 1 GB, larger attack surface |
| `node:20-alpine` | Small, fast pulls | musl libc can break native modules |
| `distroless` | Minimal, no shell | Harder to debug |
| `scratch` | Smallest (static binaries) | Nothing but your binary |

```dockerfile
FROM python:3.12-slim AS build
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir --prefix=/install -r requirements.txt   # cached unless deps change
COPY . .

FROM python:3.12-slim
WORKDIR /app
COPY --from=build /install /usr/local
COPY --from=build /app .
RUN useradd --create-home app
USER app
EXPOSE 8000
CMD ["gunicorn", "-b", "0.0.0.0:8000", "app:app"]
```

###### Container Security and Configuration {p3}
> A container is isolated but not a security boundary by itself. Run as a non-root user, drop capabilities, use a read-only filesystem where possible and scan images for known vulnerabilities. Configuration follows the twelve-factor rule: the same image runs in every environment and receives settings through environment variables, never baked in. Secrets must not live in image layers because anyone with the image can extract them.
- `USER` a non-root account; root in a container is root-equivalent if it escapes.
- Never `COPY` secrets or `ENV` passwords into the image; inject at runtime.
- Use a read-only root filesystem and writable tmpfs or volumes only where needed.
- Scan images (Trivy, Grype, registry scanners) in CI and rebuild on base image updates.
- Pin base image tags or digests; avoid `latest`.
- Set `HEALTHCHECK` or orchestrator probes so a hung process is detected.
- One process per container; use logs to stdout/stderr for the platform to collect.
```bash
docker run -d --name orders \
  --user 10001:10001 \
  --read-only --tmpfs /tmp \
  --cap-drop ALL \
  --memory 256m --cpus 0.5 \
  --env-file ./orders.env \
  -p 8080:3000 orders:1.4.0

trivy image orders:1.4.0         # scan for known CVEs
```

###### Volumes, Networking and Docker Compose {p3}
> Containers lose their data on removal, so persistent data lives in volumes or bind mounts. Containers on the same user-defined network resolve each other by name through built-in DNS, which is how a service reaches its database. Docker Compose describes a multi-container application in one YAML file, which is ideal for local development of several services plus their dependencies.
- Named volumes are managed by Docker and survive container removal; bind mounts map a host path.
- `-p host:container` publishes a port; containers on one network reach each other by service name without publishing.
- Compose starts the whole stack with `docker compose up`; `depends_on` orders startup, with health conditions.
- Use Compose for local dev and tests, not as a production orchestrator.
- Override config with `.env` files and per-environment override files.
- Do not rely on startup order alone; services must retry connections to dependencies.
- Network drivers: `bridge` (the default private network on one host), `host` (shares the host's network stack), `none` (no networking) and `overlay` (spans several hosts).
- Storage choices: named volumes for database files such as a SQLite file or MySQL data directory, bind mounts for source code during development, and `tmpfs` for scratch data kept only in memory.
```yaml
services:
  orders:
    build: ./orders
    ports: ["8080:3000"]
    environment:
      DATABASE_URL: postgres://app:secret@db:5432/orders   # "db" resolves by name
    depends_on:
      db: {condition: service_healthy}
  db:
    image: postgres:16-alpine
    environment: {POSTGRES_USER: app, POSTGRES_PASSWORD: secret, POSTGRES_DB: orders}
    volumes: [dbdata:/var/lib/postgresql/data]            # persists across restarts
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d orders"]
      interval: 5s
volumes:
  dbdata:
```

##### Container Registries {p3}
> A registry stores and distributes container images by repository and tag. Orchestrators pull images from it at deploy time, so it sits between your CI pipeline and your cluster. This module covers image naming, tags versus digests, pushing and pulling with authentication, and securing the supply chain.
- Image name format: `registry/namespace/repo:tag`; a digest (`@sha256:...`) pins exact content.
- Options: Docker Hub, Google Artifact Registry, Amazon ECR, GitHub Container Registry.
- Authenticate with `docker login` (or a cloud credential helper) before pushing private images.
- Tag with version or commit SHA; avoid relying on mutable `latest`.
- Scan images and restrict who can push.
- CI builds, tags and pushes; the cluster only pulls.
```bash
docker build -t asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0 .
gcloud auth configure-docker asia-southeast2-docker.pkg.dev
docker push asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0
docker pull asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0
```

###### Image Names, Tags and Digests {p3}
> An image reference is `registry/namespace/repository:tag`. A tag is a mutable pointer: `orders:1.4.0` can be re-pushed to point at different content. A digest is the SHA-256 of the image manifest and is immutable, so `orders@sha256:...` always means exactly the same bytes. Use readable tags for humans and digests when you need guarantees. The common mistake is deploying `latest`, which makes rollbacks and audits impossible.
- With no registry in the name, Docker assumes Docker Hub; with no tag, it assumes `latest`.
- One image can carry several tags (`1.4.0`, `1.4`, `abc1234`); they all point to one digest.
- Tag with the git commit SHA for traceability and a semantic version for releases.
- Pin production manifests to a digest or an immutable tag policy.
- `docker tag src dst` adds a name without copying data.
- `docker inspect --format='{{index .RepoDigests 0}}'` shows the digest.
| Reference | Mutable? | Use |
| --- | --- | --- |
| `orders:latest` | Yes | Avoid in deployments |
| `orders:1.4.0` | Convention only | Releases, if tags are immutable |
| `orders:9f3c2ab` | Convention only | Per-commit builds |
| `orders@sha256:3b1c...` | No | Strict reproducibility |

```bash
SHA=$(git rev-parse --short HEAD)
IMG=asia-southeast2-docker.pkg.dev/my-proj/shop/orders

docker build -t $IMG:$SHA -t $IMG:1.4.0 .   # two tags, one image
docker push $IMG --all-tags
docker pull $IMG@sha256:3b1c0e5f8a...        # digest: exact content, never changes
```

###### Pushing, Pulling and Authentication {p3}
> Private registries require credentials. Locally, `docker login` stores a token; with cloud registries a credential helper exchanges your cloud identity for short-lived tokens. CI should use workload identity or a scoped service account, never a personal password. Clusters pull with an image pull secret or, on managed platforms, with node or workload identity. The common mistake is committing a long-lived registry password to a repository.
- `docker login registry.example.com` stores credentials in the credential store.
- `gcloud auth configure-docker` wires Docker to Artifact Registry using your gcloud identity.
- `aws ecr get-login-password` pipes a 12-hour token into `docker login`.
- In Kubernetes, `imagePullSecrets` reference a `docker-registry` Secret for private images.
- Give CI push permission only to the repositories it needs; give clusters pull-only.
- Use short-lived credentials and rotate them.
- To publish on Docker Hub, tag the image with your account as the namespace (`docker tag todo-app alice/todo-app:1.0`), run `docker login`, then `docker push alice/todo-app:1.0`.
- `docker run -d -p 5000:5000 --name registry registry:2` starts a private registry locally; images tagged `localhost:5000/todo-app:1.0` push to it.
```bash
# Amazon ECR: short-lived token
aws ecr get-login-password --region ap-southeast-1 \
 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.ap-southeast-1.amazonaws.com

# Kubernetes pull secret for a private registry
kubectl create secret docker-registry regcred \
  --docker-server=registry.example.com \
  --docker-username=ci-bot \
  --docker-password="$REGISTRY_TOKEN"
# then in the pod spec: imagePullSecrets: [{name: regcred}]
```

###### Registry Choices and Image Supply Chain Security {p3}
> Public registries are convenient but you do not control what is in third-party images. Production teams typically use a private registry close to the cluster, mirror trusted base images and scan every image. Image signing and a software bill of materials (SBOM) let the cluster verify an image came from your pipeline and show what it contains. The common mistake is pulling unpinned public images straight into production.
- Choose a registry near your cluster (same cloud and region) for speed and cost.
- Enable vulnerability scanning on push and fail CI on critical findings.
- Sign images (cosign) and enforce signature checks with an admission policy.
- Generate an SBOM (Syft) to answer "are we affected by this CVE?" quickly.
- Apply retention policies to delete untagged and stale images and control cost.
- Restrict push rights; treat the registry as part of your production trust boundary.
| Registry | Notes |
| --- | --- |
| Docker Hub | Default public; rate limits on anonymous pulls |
| Google Artifact Registry | Integrated IAM, scanning, regional |
| Amazon ECR | IAM auth, lifecycle policies, scanning |
| GitHub Container Registry | Tied to GitHub repos and Actions |

```bash
cosign sign --key cosign.key $IMG@sha256:3b1c0e5f8a...     # sign by digest
cosign verify --key cosign.pub $IMG@sha256:3b1c0e5f8a...   # verify before deploy
syft $IMG:1.4.0 -o spdx-json > sbom.json                   # list all packages inside
trivy image --severity CRITICAL --exit-code 1 $IMG:1.4.0   # fail the build on criticals
```

##### Container Orchestration Concepts {p3}
> Running many containers across many machines needs automation for scheduling, networking, scaling, and recovery. An orchestrator turns a fleet of nodes into one pool of capacity and keeps your declared workloads running on it. This module explains the declarative model and control loop, and the problems orchestration solves.
- An orchestrator places containers on nodes based on resources, restarts failed ones and rolls out updates.
- Declarative model: you describe desired state; a control loop reconciles actual state toward it.
- Provides service discovery, load balancing, config and secret management, and autoscaling.
- Alternatives: Kubernetes (dominant), Docker Swarm, Nomad.
- Pets versus cattle: nodes and containers are replaceable, never hand-tuned.
```text
desired state (YAML) --> API server --> controller loop
   "3 replicas of orders"                 observes: 2 running
                                          action: start 1 more pod
```

###### Why Orchestrate: Scheduling, Scaling and Self-Healing {p3}
> Once you have dozens of containers on several machines, you need something to decide where each runs, restart those that crash, replace those on a dead machine and add copies under load. Doing this by hand or with scripts does not scale. An orchestrator does it continuously: the scheduler matches each workload's resource requests to node capacity, and controllers react to failures within seconds.
- Scheduling: choose a node with enough free CPU and memory and satisfying constraints.
- Self-healing: restart crashed containers, reschedule from failed nodes, kill unhealthy ones.
- Scaling: change replica count manually or automatically from metrics.
- Rolling updates replace instances gradually so the service stays available.
- Bin packing raises utilisation by fitting workloads onto fewer nodes.
- Resource requests tell the scheduler what you need; limits cap what you can use.
| Problem | Without orchestrator | With orchestrator |
| --- | --- | --- |
| Container crashes | Manual restart or custom scripts | Automatic restart |
| Node dies | Outage until fixed | Workloads rescheduled elsewhere |
| Traffic spike | Manual provisioning | Autoscale replicas and nodes |
| Release | Downtime or hand-rolled scripts | Rolling update, rollback |

```text
Node A (4 CPU, 8Gi)      Node B (4 CPU, 8Gi)      Node C (4 CPU, 8Gi)
 orders-1  (0.5 CPU)      orders-2  (0.5 CPU)      orders-3  (0.5 CPU)
 payments-1               catalog-1                payments-2

Node B fails -> scheduler places orders-2 and catalog-1 on A and C
```

###### Declarative State and Control Loops {p3}
> In the declarative model you say what you want ("three replicas of orders:1.4.0"), not how to get there. The orchestrator stores that desired state and runs controllers: loops that compare observed state with desired state and act to close the gap. This is why the system recovers by itself and why applying the same manifest twice is safe (idempotent). The common mistake is mixing imperative commands (`kubectl scale`, edits in place) with stored manifests, so the cluster drifts from source control.
- Desired state is stored (in Kubernetes, in etcd via the API server) and is the single source of truth.
- A controller loops forever: observe, diff, act.
- Declarative apply is idempotent; running it again changes nothing if state matches.
- Keep manifests in git (GitOps) so the cluster state is reviewable and reproducible.
- Level-triggered reconciliation tolerates missed events because it re-checks the state.
- Imperative commands are fine for debugging but should not be the source of truth.
```text
loop forever:
    desired = read(spec)            # replicas: 3
    actual  = observe(cluster)      # 2 pods running
    if actual < desired:  start (desired - actual) pods
    if actual > desired:  stop  (actual - desired) pods
    sleep / wait for next event
```

###### Service Discovery, Load Balancing and Orchestrator Options {p3}
> Because containers are created and destroyed constantly, their IP addresses change. Orchestrators give a group of replicas a stable name and virtual IP, track which instances are healthy, and spread requests across them. Kubernetes is the dominant choice and has the largest ecosystem; Nomad is simpler and runs non-container workloads too; Docker Swarm is simple but largely in maintenance. Managed Kubernetes (GKE, EKS, AKS) removes control plane operations.
- A stable DNS name (such as `orders.default.svc`) fronts a changing set of instances.
- Only healthy, ready instances receive traffic.
- Client-side discovery has the caller choose an instance; server-side uses a load balancer.
- Managed Kubernetes handles the control plane, upgrades and node pools for you.
- Choose Kubernetes for ecosystem and portability, Nomad for simplicity, serverless containers (Cloud Run, Fargate) when you do not want to manage nodes.
- Start with managed services; running your own control plane is rarely worth it.
| Option | Strength | Trade-off |
| --- | --- | --- |
| Kubernetes | Ecosystem, portability, extensibility | Complexity, steep learning curve |
| Nomad | Simple, single binary, mixed workloads | Smaller ecosystem |
| Docker Swarm | Easy for small setups | Little active development |
| Cloud Run / Fargate | No cluster to run | Less control, platform lock-in |

? Why is a stable service name needed when pods get new IP addresses on every restart?
= Clients need a fixed address to reach a set of pods whose IPs change whenever they restart or scale. A Service gives a stable DNS name and virtual IP that tracks healthy pods through labels and load-balances across them.

###### Blue/Green Deployments on Amazon ECS {p3}
> Amazon ECS is AWS's own container orchestrator. A **task definition** describes the containers (image, CPU, memory, ports, environment), a **service** keeps the desired number of tasks running behind a load balancer, and a **cluster** supplies capacity from EC2 instances or serverless Fargate. A blue/green deployment runs the new version (green) beside the current one (blue) and switches traffic only when green is healthy. On ECS this is done by CodeDeploy with an Application Load Balancer that has two target groups: CodeDeploy starts green tasks in the second target group, optionally sends test traffic to them, then moves the production listener and keeps blue running for a fast rollback. In a full pipeline CodeBuild builds the image and pushes it to a private ECR repository, and CodeDeploy rolls it out using an `appspec.yaml`.
- Create the private ECR repository first; CodeBuild needs an IAM role allowed to push to it.
- Pipeline input files such as `appspec.yaml` and `taskdef.json` are often kept in S3 or the repository.
- Fargate removes the need to manage EC2 capacity for the cluster.
- The ALB needs two target groups (blue and green) of target type `ip` for Fargate tasks.
- A test listener on another port lets you check green before production traffic moves.
- Keep the original tasks for a waiting period, so rollback is just switching the listener back.
| ECS object | Closest Kubernetes idea |
| --- | --- |
| Task definition | Pod spec |
| Task | Pod |
| Service | Deployment plus Service |
| Cluster | Cluster |
? During an ECS blue/green deployment, what does rollback actually change?
= It only switches the load balancer listener back to the blue target group, so traffic returns to the original tasks, which were kept running during the waiting period. Nothing is rebuilt or redeployed, which makes rollback fast.
```yaml
# appspec.yaml used by CodeDeploy for an ECS blue/green deployment
version: 0.0
Resources:
  - TargetService:
      Type: AWS::ECS::Service
      Properties:
        TaskDefinition: "<TASK_DEFINITION>"
        LoadBalancerInfo:
          ContainerName: "web"
          ContainerPort: 80
Hooks:
  - AfterAllowTestTraffic: "arn:aws:lambda:ap-southeast-1:123456789012:function:smoke-test"
```

##### Deploying on Kubernetes {p3}
> Kubernetes models workloads as objects: Pods run containers, Deployments manage replicas and rollouts, Services give stable network endpoints. You describe them in YAML and `kubectl apply` them; controllers do the rest. This module covers the core objects, exposing services, configuration, resource management, health probes and the day-to-day operational commands.
- A Pod is the smallest unit; a Deployment keeps N replicas and does rolling updates.
- Services (ClusterIP, NodePort, LoadBalancer) route to Pods selected by labels.
- ConfigMaps and Secrets inject configuration; set resource `requests` and `limits`.
- Liveness and readiness probes control restarts and traffic.
- Inspect with `kubectl get`, `describe`, `logs`; roll back with `kubectl rollout undo`.
- Namespaces partition a cluster; labels and selectors tie objects together.
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: orders
spec:
  replicas: 3
  selector:
    matchLabels: {app: orders}
  template:
    metadata:
      labels: {app: orders}
    spec:
      containers:
        - name: orders
          image: registry.example.com/orders:1.4.0
          ports: [{containerPort: 3000}]
          readinessProbe:
            httpGet: {path: /healthz, port: 3000}
          resources:
            requests: {cpu: 100m, memory: 128Mi}
            limits: {memory: 256Mi}
---
apiVersion: v1
kind: Service
metadata:
  name: orders
spec:
  selector: {app: orders}
  ports: [{port: 80, targetPort: 3000}]
```

###### Kubernetes Architecture: Control Plane and Nodes {p3}
> A Kubernetes cluster has a **control plane** that makes decisions and **worker nodes** that run containers. The API server is the front door: `kubectl`, controllers and nodes all talk only to it, and it stores every object in **etcd**, a consistent key-value store. The **scheduler** assigns new Pods to nodes based on resources and constraints, and the **controller manager** runs the control loops that bring actual state in line with desired state. On each node the **kubelet** starts the Pod's containers through a container runtime such as containerd and reports their status, while **kube-proxy** programs the network rules that make Services work. Managed offerings (EKS, GKE, AKS) run the control plane for you.
- Every change goes through the API server, which authenticates, authorises and validates it.
- Losing etcd means losing the cluster state, so it is replicated and backed up.
- Every object has `apiVersion`, `kind`, `metadata` and `spec`; the cluster fills in `status`.
- `kubectl apply -f` submits desired state; controllers do the actual work asynchronously.
- CoreDNS gives Services DNS names; a CNI plugin gives Pods their IP addresses.
- For learning, run a local cluster with minikube, kind or k3d.
| Component | Runs on | Job |
| --- | --- | --- |
| kube-apiserver | Control plane | Front door, validation, access to state |
| etcd | Control plane | Stores all cluster state |
| kube-scheduler | Control plane | Picks a node for each new Pod |
| kube-controller-manager | Control plane | Reconciliation loops |
| kubelet | Every node | Runs Pods and reports their status |
| kube-proxy | Every node | Service networking rules |
? Which component decides where a new Pod runs, and which one actually starts it?
= The **kube-scheduler** in the control plane picks the node for a new Pod. The **kubelet** on that node then starts its containers through the container runtime.
```bash
minikube start                                  # single-node local cluster
kubectl cluster-info                            # API server address
kubectl get nodes -o wide
kubectl get pods -n kube-system                 # control plane and node add-ons
kubectl api-resources | head                    # object kinds the API serves
kubectl explain deployment.spec.replicas        # built-in field documentation
```

###### Pods, ReplicaSets and Deployments {p3}
> A Pod wraps one or more tightly coupled containers sharing a network namespace and volumes; it is ephemeral and never recreated in place. A ReplicaSet keeps a fixed number of identical Pods alive. A Deployment manages ReplicaSets to give declarative updates: change the image and it creates a new ReplicaSet, scaling it up while scaling the old one down. You almost never create bare Pods or ReplicaSets directly.
- A Pod gets one IP; its containers talk over `localhost`; sidecar containers share its lifecycle.
- Deployment `strategy.rollingUpdate` controls `maxSurge` and `maxUnavailable`.
- Each rollout keeps the old ReplicaSet so `kubectl rollout undo` is instant.
- The `selector` must match the pod template labels and is immutable after creation.
- Use StatefulSet for stable identity and storage, DaemonSet for one pod per node, Job and CronJob for batch.
- Pods are not rescheduled when their node dies unless a controller owns them.
| Object | Purpose |
| --- | --- |
| Pod | Run one or more containers together |
| ReplicaSet | Maintain N identical pods |
| Deployment | Rolling updates and rollback over ReplicaSets |
| StatefulSet | Stable names and volumes (databases) |
| Job / CronJob | Run-to-completion and scheduled tasks |

```bash
kubectl apply -f deployment.yaml
kubectl get deploy,rs,pods -l app=orders        # the hierarchy
kubectl set image deploy/orders orders=registry.example.com/orders:1.5.0
kubectl rollout status deploy/orders            # watch the rolling update
kubectl rollout history deploy/orders
kubectl rollout undo deploy/orders              # back to previous revision
kubectl scale deploy/orders --replicas=5        # quick scale (prefer editing the manifest)
```

###### Services, Labels and Ingress {p3}
> Pods are short-lived with changing IPs, so a Service provides a stable virtual IP and DNS name that load balances across the Pods matching its label selector. ClusterIP is internal only, NodePort opens a port on every node, and LoadBalancer provisions a cloud load balancer. For HTTP traffic from outside, an Ingress (or Gateway API) routes by host and path to Services using one entry point. The common mistake is a selector that does not match the pod labels, leaving the Service with no endpoints.
- Inside the cluster call `http://orders` (same namespace) or `orders.shop.svc.cluster.local`.
- `kubectl get endpoints orders` shows which pods back a Service; empty means a selector or readiness problem.
- Only Pods that pass their readiness probe are in the endpoints.
- Ingress needs an ingress controller (NGINX, Traefik, cloud-managed) to take effect.
- Terminate TLS at the Ingress using a certificate Secret (often issued by cert-manager).
- A headless Service (`clusterIP: None`) returns pod IPs directly, used with StatefulSets.
- Namespaces scope names, RBAC and ResourceQuotas: `kubectl create namespace shop`, then pass `-n shop` or set it as the context default; nodes and PersistentVolumes are cluster-wide and not namespaced.
| Service type | Reachable from | Typical use |
| --- | --- | --- |
| ClusterIP | Inside the cluster | Service-to-service calls |
| NodePort | Node IP and port | Dev, or behind your own LB |
| LoadBalancer | Internet via cloud LB | Exposing one service |
| Ingress | Internet via HTTP routing | Many services, one entry point |

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: shop
spec:
  ingressClassName: nginx
  tls:
    - hosts: [shop.example.com]
      secretName: shop-tls
  rules:
    - host: shop.example.com
      http:
        paths:
          - path: /orders
            pathType: Prefix
            backend: {service: {name: orders, port: {number: 80}}}
          - path: /catalog
            pathType: Prefix
            backend: {service: {name: catalog, port: {number: 80}}}
```

###### ConfigMaps, Secrets and Environment Config {p3}
> Configuration should live outside the image so one image runs in every environment. A ConfigMap stores non-sensitive key-value data or files; a Secret stores sensitive values. Both can be injected as environment variables or mounted as files. Secrets are only base64-encoded by default, not encrypted, so enable encryption at rest, restrict access with RBAC and consider an external secret manager. The common mistake is committing Secret manifests with real values to git.
- Environment variables are read at container start; mounted files update eventually without restart.
- Changing a ConfigMap does not restart pods automatically; roll the Deployment or use a hash annotation.
- `envFrom` loads all keys at once; `valueFrom.secretKeyRef` loads one.
- Use External Secrets or Sealed Secrets to keep secrets out of git.
- Keep one namespace per environment or team and apply RBAC per namespace.
- Never log environment variables that hold secrets.
```yaml
apiVersion: v1
kind: ConfigMap
metadata: {name: orders-config}
data:
  LOG_LEVEL: info
  PAYMENTS_URL: http://payments
---
apiVersion: v1
kind: Secret
metadata: {name: orders-secret}
type: Opaque
stringData:
  DATABASE_PASSWORD: change-me      # use a secret manager in real setups
---
# in the container spec:
#   envFrom:
#     - configMapRef: {name: orders-config}
#   env:
#     - name: DATABASE_PASSWORD
#       valueFrom: {secretKeyRef: {name: orders-secret, key: DATABASE_PASSWORD}}
```

###### Resources, Probes and Autoscaling {p3}
> The scheduler places Pods using resource requests, while limits cap usage at runtime: exceeding a memory limit kills the container (OOMKilled), while exceeding a CPU limit only throttles it. Probes tell Kubernetes about health: a readiness probe gates traffic, a liveness probe restarts a stuck container and a startup probe protects slow starters. The HorizontalPodAutoscaler changes replica count from metrics such as CPU. The common mistake is a liveness probe that checks dependencies, so a database blip restarts every pod.
- Requests drive scheduling and QoS class; set them from measured usage.
- A memory limit that is too low causes OOMKilled restarts; CPU limits can cause throttling and latency.
- Readiness failing removes the pod from Service endpoints but does not restart it.
- Liveness should check only that the process itself is alive, not downstream services.
- HPA needs metrics-server and CPU requests set to compute utilisation.
- Use PodDisruptionBudgets to keep a minimum available during node maintenance.
| Probe | Failure means | Action |
| --- | --- | --- |
| Startup | App still booting | Delay other probes, restart if it never starts |
| Readiness | Not ready for traffic | Remove from Service endpoints |
| Liveness | Process stuck | Restart the container |

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: {name: orders}
spec:
  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: orders}
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: {type: Utilization, averageUtilization: 70}   # scale out above 70% of requests
# container spec excerpt:
#   livenessProbe:  {httpGet: {path: /livez,   port: 3000}, periodSeconds: 10}
#   readinessProbe: {httpGet: {path: /healthz, port: 3000}, periodSeconds: 5}
```

###### Volumes, PersistentVolumes and StatefulSets {p3}
> A container's filesystem is lost when it restarts, so Kubernetes attaches **volumes** to Pods. Simple volumes such as `emptyDir` live as long as the Pod and are shared by its containers. Data that must outlive Pods uses a **PersistentVolumeClaim** (PVC), a request for storage of a given size and access mode; a **StorageClass** then provisions a matching **PersistentVolume** (PV), such as a cloud disk, on demand. Stateful workloads such as databases use a **StatefulSet**, which gives each replica a stable name (`db-0`, `db-1`), starts them in order and creates one PVC per replica from `volumeClaimTemplates`, so each replica keeps its own data when it is rescheduled. Running a database as a Deployment that shares one PVC is a common mistake.
- Access modes: `ReadWriteOnce` (one node), `ReadOnlyMany` and `ReadWriteMany` (needs shared storage such as NFS or EFS).
- The reclaim policy decides whether a PV is deleted or retained when its claim is removed.
- A Pod stays Pending while its PVC is unbound.
- A StatefulSet needs a headless Service for stable DNS names such as `db-0.db`.
- Scaling a StatefulSet down keeps its PVCs; delete them deliberately when the data is no longer needed.
- For production databases a managed database service is often simpler than running one in the cluster.
| Object | Role |
| --- | --- |
| Volume | Storage attached to one Pod |
| PersistentVolumeClaim | A request for storage |
| PersistentVolume | The actual piece of storage |
| StorageClass | How storage is provisioned on demand |
| StatefulSet | Ordered replicas with stable names and their own PVCs |
```yaml
apiVersion: apps/v1
kind: StatefulSet
metadata: {name: db}
spec:
  serviceName: db
  replicas: 2                      # each replica gets its own PVC: data-db-0, data-db-1
  selector:
    matchLabels: {app: db}
  template:
    metadata:
      labels: {app: db}
    spec:
      containers:
        - name: mysql
          image: mysql:8.4
          env:
            - name: MYSQL_ROOT_PASSWORD
              valueFrom: {secretKeyRef: {name: db-secret, key: root-password}}
          volumeMounts:
            - {name: data, mountPath: /var/lib/mysql}
  volumeClaimTemplates:
    - metadata: {name: data}
      spec:
        accessModes: [ReadWriteOnce]
        resources:
          requests: {storage: 5Gi}
```

###### Operating with kubectl and Debugging {p3}
> Most daily work is inspecting state and finding out why something is not running. `kubectl get` lists objects, `describe` shows detail and recent events, `logs` reads container output and `exec` opens a shell. A systematic order finds most problems: is the pod scheduled, did the image pull, did the container start, is it ready, does the Service have endpoints. Common statuses each point to a specific cause.
- `kubectl describe pod` and its Events section explain scheduling and image errors first.
- `kubectl logs <pod> --previous` shows the log of the crashed prior container.
- `ImagePullBackOff` means wrong image name, tag or missing credentials.
- `CrashLoopBackOff` means the container starts and exits; read the logs.
- `Pending` usually means insufficient resources or an unsatisfiable constraint.
- `kubectl port-forward` lets you test a Pod or Service from your laptop.
- `kubectl diff -f` previews what an apply would change.
| Status | Likely cause | First command |
| --- | --- | --- |
| Pending | No node fits requests, or PVC unbound | `kubectl describe pod` |
| ImagePullBackOff | Bad tag or no pull secret | `kubectl describe pod` |
| CrashLoopBackOff | App exits on start | `kubectl logs --previous` |
| OOMKilled | Memory limit too low or leak | `kubectl describe pod` |
| Running but no traffic | Failing readiness or selector mismatch | `kubectl get endpoints` |

```bash
kubectl get pods -n shop -o wide
kubectl describe pod orders-6d9f7c-abcde -n shop       # events at the bottom
kubectl logs orders-6d9f7c-abcde -n shop --previous    # previous crashed container
kubectl exec -it orders-6d9f7c-abcde -n shop -- sh
kubectl get endpoints orders -n shop                   # empty? check selector/readiness
kubectl port-forward svc/orders 8080:80 -n shop        # curl localhost:8080
kubectl top pods -n shop                               # needs metrics-server
```

##### Service Mesh with Sidecars {p3}
> A service mesh handles service-to-service traffic in the infrastructure layer, usually through a proxy next to each service. Instead of every team re-implementing TLS, retries and metrics in every language, the mesh provides them uniformly and is configured by policy. This module covers the architecture, traffic management and canary releases, and security and observability, plus when a mesh is not worth it.
- A data plane (proxies such as Envoy) carries traffic; a control plane (Istio, Linkerd) configures it.
- Features: mutual TLS, retries and timeouts, circuit breaking, traffic splitting, metrics and tracing.
- Removes boilerplate from each service, at the cost of extra latency and operational complexity.
- Canary releases are done by weighting traffic between versions.
- Sidecar injection is usually automatic through a namespace label.
```yaml
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata:
  name: orders
spec:
  hosts: [orders]
  http:
    - route:
        - destination: {host: orders, subset: v1}
          weight: 90
        - destination: {host: orders, subset: v2}
          weight: 10          # canary gets 10% of traffic
```

###### Data Plane, Control Plane and Sidecar Injection {p3}
> A mesh has two parts. The data plane is a set of proxies, typically Envoy, deployed as a sidecar container in every Pod so all inbound and outbound traffic passes through it. The control plane (such as Istio's istiod) watches the cluster, computes configuration and pushes it to the proxies. Application code is unchanged: it calls `http://payments` and the sidecar applies policy. The trade-off is extra memory, CPU and a small latency per hop, and more moving parts to upgrade and debug.
- Injection is done by a mutating webhook when the namespace has the injection label.
- Each sidecar adds roughly tens of MB of memory and about a millisecond of latency per hop.
- The control plane distributes certificates, routes and policies over the xDS API.
- Ambient mode (Istio) and eBPF-based meshes reduce or remove per-pod sidecars.
- Linkerd is lighter and simpler; Istio is richer and more complex.
- Pods must be restarted after enabling injection to get the proxy.
| Plane | Component | Job |
| --- | --- | --- |
| Data | Envoy sidecar per pod | Forwards traffic, enforces policy, emits telemetry |
| Control | istiod or Linkerd control plane | Config, certificate issuing, service discovery |

```bash
kubectl label namespace shop istio-injection=enabled     # enable auto-injection
kubectl rollout restart deploy -n shop                   # restart pods to add the sidecar
kubectl get pods -n shop                                 # READY now shows 2/2 (app + proxy)
istioctl proxy-status                                    # is each sidecar in sync with the control plane?
```

###### Istio in Practice: Install, Ingress Gateway and Dashboards {p3}
> Getting started with Istio takes a few steps. `istioctl install` deploys the control plane (`istiod`) and, with the demo profile, an ingress gateway. Labelling a namespace for injection and deploying an application, such as the multi-service Bookinfo sample, gives every Pod an Envoy sidecar. External traffic enters through the **Istio ingress gateway**: a `Gateway` resource opens a port and host on it, and a `VirtualService` bound to that gateway routes paths to services. Add-ons then make the mesh visible: Kiali draws the live service graph, Grafana shows proxy metrics collected by Prometheus, and Jaeger shows traces. With traffic flowing, request routing (by header or user) and traffic shifting (by weight) are just further VirtualService rules.
- Profiles: `minimal` installs only the control plane, `demo` adds extras for learning, `default` is the production starting point.
- `istioctl analyze` reports configuration mistakes before they break traffic.
- A `DestinationRule` defines subsets (v1, v2) by Pod label, which VirtualServices then target.
- Find the gateway address from the `istio-ingressgateway` Service (LoadBalancer or NodePort).
- `istioctl dashboard kiali` port-forwards the dashboard to your laptop.
- Pros: uniform security, traffic control and telemetry; challenges: resource cost, complexity and a learning curve.
```yaml
# install first: istioctl install --set profile=demo -y
apiVersion: networking.istio.io/v1
kind: Gateway
metadata: {name: bookinfo-gateway}
spec:
  selector: {istio: ingressgateway}
  servers:
    - port: {number: 80, name: http, protocol: HTTP}
      hosts: ["*"]
---
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata: {name: bookinfo}
spec:
  hosts: ["*"]
  gateways: [bookinfo-gateway]
  http:
    - match: [{uri: {prefix: /productpage}}]
      route:
        - destination: {host: productpage, port: {number: 9080}}
```

###### Traffic Management: Retries, Timeouts and Canary Releases {p3}
> Because the mesh sees every request, it can shape traffic by configuration. Timeouts and retries are set per route, circuit breaking ejects failing instances, and weighted routing sends a percentage of traffic to a new version. A canary release deploys the new version alongside the old, sends 5-10% of traffic, watches error rates and latency, then ramps up or rolls back, all without redeploying the application. Subsets are defined in a DestinationRule by pod labels.
- Weighted routing makes canary and blue/green releases a config change.
- Retries should be limited and only on safe conditions (connect failure, 503), or they amplify load.
- Outlier detection ejects instances that keep returning errors.
- Header-based routing sends testers to the new version only.
- Fault injection (delays, aborts) tests resilience before real failures.
- Mirroring copies live traffic to a new version without affecting users.
| Technique | How it works | Risk it limits |
| --- | --- | --- |
| Canary | Small weighted share to new version | Bad release hitting everyone |
| Blue/green | Switch all traffic between two versions | Slow or risky cut-over |
| Mirroring | Duplicate requests to new version | Unknown behaviour under real load |
| Fault injection | Inject delay or errors | Untested failure handling |

```yaml
apiVersion: networking.istio.io/v1
kind: DestinationRule
metadata: {name: orders}
spec:
  host: orders
  subsets:
    - {name: v1, labels: {version: v1}}
    - {name: v2, labels: {version: v2}}
  trafficPolicy:
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 10s
      baseEjectionTime: 30s
---
apiVersion: networking.istio.io/v1
kind: VirtualService
metadata: {name: orders-timeouts}
spec:
  hosts: [orders]
  http:
    - timeout: 3s
      retries: {attempts: 2, perTryTimeout: 1s, retryOn: "connect-failure,503"}
      route: [{destination: {host: orders, subset: v1}}]
```

###### Mesh Security and Observability {p3}
> The mesh can encrypt and authenticate all service-to-service traffic with mutual TLS: each workload gets a short-lived certificate tied to its identity, so both sides verify each other without app changes. Authorization policies then say which service may call which. The proxies also emit uniform metrics (request rate, errors, latency), access logs and trace spans for every call, giving a service map for free. Applications must still forward trace headers for traces to connect.
- Set `PeerAuthentication` to STRICT to require mTLS in a namespace.
- Identity is based on the service account, not on IP addresses.
- `AuthorizationPolicy` can allow only `orders` to call `payments` on `POST /charge`.
- Golden signals (latency, traffic, errors, saturation) come from the proxies without code.
- Propagate `traceparent` headers so spans stitch into one trace.
- A mesh is overkill for a handful of services; start with libraries or the gateway.
```yaml
apiVersion: security.istio.io/v1
kind: PeerAuthentication
metadata: {name: default, namespace: shop}
spec:
  mtls: {mode: STRICT}                 # reject plaintext traffic
---
apiVersion: security.istio.io/v1
kind: AuthorizationPolicy
metadata: {name: payments-allow-orders, namespace: shop}
spec:
  selector: {matchLabels: {app: payments}}
  action: ALLOW
  rules:
    - from:
        - source: {principals: ["cluster.local/ns/shop/sa/orders"]}
      to:
        - operation: {methods: ["POST"], paths: ["/charge"]}
```

##### Asynchronous Communication Between Services {p3}
> Services can communicate through a message broker instead of direct calls, which decouples them in time and availability. The producer publishes and moves on; consumers process when they can. This module covers queues versus publish/subscribe, delivery guarantees and idempotency, event-driven designs, and handling failures with retries and dead-letter queues.
- Patterns: queues (point-to-point work distribution) and publish/subscribe topics (events to many consumers).
- Producers do not wait for consumers; a slow or down consumer does not break the producer.
- Delivery is usually at-least-once, so consumers must be idempotent.
- Use dead-letter queues for messages that keep failing.
- Brokers: RabbitMQ, Kafka, Google Pub/Sub, Amazon SQS.
- Messages are a contract: version the schema and keep changes backward compatible.
```python
import json
import pika

conn = pika.BlockingConnection(pika.ConnectionParameters("rabbitmq"))
ch = conn.channel()
ch.queue_declare(queue="order.placed", durable=True)

event = {"order_id": 42, "total": 99.5}
ch.basic_publish(
    exchange="",
    routing_key="order.placed",
    body=json.dumps(event),
    properties=pika.BasicProperties(delivery_mode=2),  # persist message
)
conn.close()
```

###### Queues vs Publish/Subscribe {p3}
> A queue delivers each message to exactly one of several competing consumers, which spreads work (for example, resizing images) across workers. A publish/subscribe topic delivers each event to every subscriber, so new consumers can be added without changing the producer. Commands ("charge this card") usually go through queues; events ("OrderPlaced") go through topics. The common mistake is sending commands as broadcast events, then having several consumers all perform the action.
- Queue: one message, one consumer; add consumers to scale throughput.
- Topic: one message, many subscribers, each with its own queue or subscription.
- A command asks a specific service to do something; an event states a fact that already happened.
- Name events in past tense (`OrderPlaced`) and commands in imperative (`ChargeCard`).
- Kafka-style logs retain messages so consumers can replay from an offset.
- RabbitMQ exchanges (direct, topic, fanout) route messages to queues by key.
- Broker choice: RabbitMQ for flexible routing and task queues, Kafka for high-throughput, replayable event streams, and managed SQS/SNS or Pub/Sub when you do not want to operate a broker.
- Locally, run the broker in Docker Compose next to the services (`rabbitmq:3-management` exposes AMQP on 5672 and a management UI on 15672).
| Aspect | Queue | Pub/Sub topic |
| --- | --- | --- |
| Receivers per message | One | All subscribers |
| Adding consumers | Share the load | Each gets its own copy |
| Typical content | Commands, jobs | Events |
| Coupling | Producer knows the target job | Producer unaware of consumers |

```python
# RabbitMQ fanout: every subscriber queue receives every OrderPlaced event
import pika, json

ch = pika.BlockingConnection(pika.ConnectionParameters("rabbitmq")).channel()
ch.exchange_declare(exchange="orders.events", exchange_type="fanout", durable=True)

# publisher side
ch.basic_publish(exchange="orders.events", routing_key="",
                 body=json.dumps({"type": "OrderPlaced", "order_id": 42}))

# a consumer (notification service) binds its own queue
q = ch.queue_declare(queue="notification.orders", durable=True).method.queue
ch.queue_bind(exchange="orders.events", queue=q)
```

###### Delivery Guarantees and Idempotent Consumers {p3}
> A broker cannot give exactly-once delivery across a network: if a consumer crashes after doing the work but before acknowledging, the message is redelivered. So practical systems are at-least-once, and consumers must be idempotent, producing the same result when they see a message twice. The standard technique is recording processed message IDs (or using a natural key) and skipping duplicates. Acknowledge only after the work is durably done.
- At-most-once may lose messages; at-least-once may duplicate; "exactly-once" is built from at-least-once plus idempotency.
- Ack after processing, not before; unacked messages are redelivered.
- Store a unique `message_id` with the effect in one database transaction.
- Prefer naturally idempotent operations (set status to PAID) over increments.
- Ordering is guaranteed only within a queue partition or key; do not assume global order.
- Use prefetch limits so one consumer does not hoard messages.
```python
import json, pika

def handle(ch, method, props, body):
    event = json.loads(body)
    with db.transaction():
        # unique constraint on processed_messages.message_id makes this idempotent
        inserted = db.execute(
            "INSERT INTO processed_messages(message_id) VALUES (%s) ON CONFLICT DO NOTHING",
            (event["message_id"],),
        ).rowcount
        if inserted:
            db.execute("UPDATE orders SET status='PAID' WHERE id=%s", (event["order_id"],))
    ch.basic_ack(delivery_tag=method.delivery_tag)     # ack only after commit

ch.basic_qos(prefetch_count=10)
ch.basic_consume(queue="order.paid", on_message_callback=handle)
ch.start_consuming()
```

###### Event-Driven Architecture and the Outbox Pattern {p3}
> In an event-driven design, services publish events about things that happened, and others react. This keeps services decoupled and lets you add features by adding subscribers. A hard problem is publishing reliably: if you update the database and then publish, a crash between them loses the event. The transactional outbox pattern writes the event into an outbox table in the same transaction as the state change, and a separate relay publishes it to the broker.
- Events describe facts and carry enough data (or an ID) for consumers to act.
- Event notification sends a small signal; event-carried state transfer includes the data so consumers need not call back.
- Event sourcing stores state as the sequence of events; it is a separate, heavier choice.
- The outbox plus a relay (polling or change data capture) avoids the dual-write problem.
- Version events and tolerate unknown fields so producers and consumers evolve independently.
- Trace a business flow across services with a correlation ID carried in every message.
- Eventual consistency means a UI may need to show pending states.
```python
def place_order(cmd):
    with db.transaction():                          # one local ACID transaction
        order_id = db.insert("orders", {"customer": cmd.customer, "status": "PLACED"})
        db.insert("outbox", {
            "id": uuid4().hex,
            "type": "OrderPlaced",
            "payload": json.dumps({"order_id": order_id, "total": cmd.total}),
        })
    return order_id

def relay():                                        # separate process
    for row in db.query("SELECT * FROM outbox WHERE sent_at IS NULL ORDER BY created_at"):
        broker.publish("orders.events", row["payload"], message_id=row["id"])
        db.execute("UPDATE outbox SET sent_at = now() WHERE id = %s", (row["id"],))
```

###### Failure Handling: Retries and Dead-Letter Queues {p3}
> Consumers fail for transient reasons (a database blip) and permanent ones (a malformed message). Retrying a poison message forever blocks the queue, so brokers support limits: after N attempts the message is moved to a dead-letter queue (DLQ) for inspection. Use delayed retries with backoff for transient errors, and alert on DLQ depth. The common mistake is an unbounded immediate retry loop that hammers a failing dependency.
- Distinguish transient errors (retry) from permanent ones (send straight to the DLQ).
- Use retry queues with increasing delay rather than immediate requeue.
- A DLQ keeps the failing message and error context for debugging and replay.
- Alert on DLQ growth and queue depth or consumer lag; they are early warnings.
- Make replaying from the DLQ safe, which again needs idempotent consumers.
- Validate messages against a schema at the boundary to catch poison messages early.
| Mechanism | Purpose |
| --- | --- |
| Ack / nack | Confirm or reject a message |
| Retry with backoff | Recover from transient failures |
| Max attempts | Stop infinite loops |
| Dead-letter queue | Park messages that cannot be processed |
| Monitoring | Alert on depth, age and DLQ growth |

```python
import pika

ch.queue_declare(queue="order.placed.dlq", durable=True)
ch.queue_declare(
    queue="order.placed",
    durable=True,
    arguments={
        "x-dead-letter-exchange": "",                     # default exchange
        "x-dead-letter-routing-key": "order.placed.dlq",  # rejected messages go here
        "x-message-ttl": 60000,
    },
)

def handle(ch, method, props, body):
    try:
        process(body)
        ch.basic_ack(method.delivery_tag)
    except PermanentError:
        ch.basic_nack(method.delivery_tag, requeue=False)  # to the DLQ
    except TransientError:
        ch.basic_nack(method.delivery_tag, requeue=True)   # retry (add backoff in practice)
```

### Google Cloud Professional {p1}
> Cloud fundamentals, JavaScript and a Node.js back end on Compute Engine, then the Google Cloud Engineer and Cloud Architect skill sets. 5 courses.
| Step | Course | Level |
| --- | --- | --- |
| 1 | Google Cloud Fundamentals | Foundation |
| 2 | JavaScript Programming Fundamentals | Foundation |
| 3 | Back-End for Beginners with Google Cloud | Beginner |
| 4 | Becoming a Google Cloud Engineer | Intermediate |
| 5 | Becoming a Google Cloud Architect | Advanced |

#### Google Cloud Fundamentals {p1} {#course-google-cloud-fundamentals}
> Explains cloud concepts and the core Google Cloud services for compute, networking, storage, databases, security and billing. Afterwards you can describe how Google Cloud creates business value and set up a project safely. (Foundation level.)
- Resources live in a hierarchy: organization, folders, projects, resources.
- Know the service families: Compute Engine, GKE, Cloud Run, Cloud Storage, Cloud SQL, BigQuery.
- Security follows shared responsibility with IAM at the center; grant roles to the narrowest scope.
- Billing accounts and budgets keep spending under control; budgets alert but do not cap spend.
- Everything is reachable through the console, the `gcloud` CLI, client libraries and the same REST APIs.
- The business case rests on agility, data and AI, open standards and sustainability.
? What is a Google Cloud project and why is it the main unit of isolation?
= A project is the container that owns resources, enabled APIs, IAM policies, quotas and billing linkage, and every resource belongs to exactly one. Permissions, billing and limits are scoped per project, so separating workloads into projects keeps their access, costs and blast radius apart.

##### Cloud Computing Concepts {p1}
> Cloud computing provides shared, elastic resources on demand. Google Cloud delivers it through a global network. This module defines the essential traits of cloud, the service models that decide how much you manage, how Google Cloud is physically organized into regions and zones, and the deployment models. It also introduces the resource hierarchy and the `gcloud` tool you will use throughout.
- NIST traits: on-demand self-service, broad access, pooling, rapid elasticity, measured service.
- IaaS, PaaS, SaaS and serverless differ in what you manage.
- Regions contain zones; multi-zone deployments survive a zone failure.
- Public, private and hybrid or multi-cloud models.
- Resources are organized as organization, folders, projects, resources, and policies inherit downward.
- The `gcloud` CLI and Cloud Shell give scriptable access to every service.
| Topic | Question it answers |
| --- | --- |
| Essential traits | What makes it cloud? |
| Service models | How much do I manage? |
| Regions and zones | Where does it run, and how does it survive failure? |
| Hierarchy and tools | How do I organize and operate resources? |
```bash
gcloud config set project my-project-id
gcloud compute regions list --format="value(name)" | head
```

###### Essential Cloud Characteristics {p1}
> The US standards body NIST defines five traits that make a service cloud computing. On-demand self-service means you provision resources yourself without talking to a person. Broad network access means you reach them over standard networks. Resource pooling shares physical hardware across many customers (multi-tenancy). Rapid elasticity lets capacity grow and shrink quickly with demand. Measured service means usage is metered and billed accordingly. Together they turn infrastructure from an up-front purchase into a utility, and a service missing these traits is probably just hosting.
- On-demand: create a VM or bucket with one API call or click.
- Pooling: tenants are isolated logically even though hardware is shared.
- Elasticity: autoscaling adds and removes capacity automatically.
- Measured service enables pay-as-you-go pricing and per-project cost visibility.
- Cloud shifts cost from capital expenditure (CapEx) to operating expenditure (OpEx).
- Scalability is the ability to handle growth; elasticity adds the speed of scaling both up and down.
| Trait | What you notice |
| --- | --- |
| On-demand self-service | No ticket to get a server |
| Broad network access | Reach it from laptop or phone |
| Resource pooling | Shared, isolated hardware |
| Rapid elasticity | Capacity follows load |
| Measured service | Bill matches usage |
? Which trait lets a shop handle a flash sale without buying servers months earlier?
= **Rapid elasticity**, together with on-demand self-service: capacity can be added within minutes when demand spikes and released afterwards, paying only for what was used.
```bash
# Self-service: a VM in one command, billed only while it exists
gcloud compute instances create demo-vm --zone=asia-southeast2-a
# Measured service: delete it to stop the meter
gcloud compute instances delete demo-vm --zone=asia-southeast2-a --quiet
```

###### IaaS, PaaS, SaaS and Serverless {p1}
> Service models describe how much of the stack the provider runs for you. With IaaS (Compute Engine) you get virtual machines and manage the OS, runtime and application. With PaaS (App Engine) you provide code and the platform handles OS and scaling. With SaaS (Google Workspace) you simply use the application. Serverless (Cloud Run, Cloud Functions, BigQuery) goes further: no servers to size or patch, automatic scaling including to zero, and billing by actual use. Moving up the stack reduces operations work and flexibility together, so choose the highest level that still meets your requirements.
- IaaS: most control, most responsibility (patching, scaling, capacity).
- PaaS: focus on code and data; limits on runtime and configuration.
- SaaS: no development; configure and use.
- Serverless can scale to zero, so idle cost is near nothing.
- Containers sit between IaaS and PaaS: you package the app, the platform runs it.
- The right model can differ per workload inside the same company.
| Model | You manage | Google Cloud example |
| --- | --- | --- |
| IaaS | OS, runtime, app, data | Compute Engine |
| Containers | Image and app | GKE |
| PaaS | App, data | App Engine |
| Serverless | Code or container | Cloud Run, Cloud Functions |
| SaaS | Usage | Google Workspace |
? Which model lets you run a web app that scales to zero when nobody uses it?
= Serverless, such as Cloud Run (or Cloud Functions): it scales instances automatically with requests and down to zero when idle, so you pay nearly nothing when no one uses it.
```text
More control  <-----------------------------> Less operations
Compute Engine | GKE | App Engine | Cloud Run | Cloud Functions
(IaaS)         (containers) (PaaS)  (serverless containers) (FaaS)
```

###### CapEx vs OpEx and Cost Estimation {p1}
> Picture a growing pizza business that wants online ordering. On premises it must buy servers up front, sized for the Friday night peak: that is capital expenditure (CapEx), a large purchase depreciated over years, paid before a single order arrives. In the cloud it rents capacity and pays monthly for what it uses: operating expenditure (OpEx), which grows and shrinks with the business. OpEx lowers the entry cost and the risk of guessing capacity wrong, but it needs ongoing cost management. Before building, you estimate the monthly bill with the Google Cloud Pricing Calculator by adding each service with its region, size and expected usage.
- CapEx: buy hardware, data center space and licences up front; capacity is fixed until the next purchase.
- OpEx: pay as you go from the operating budget; capacity follows demand.
- Overprovisioning wastes CapEx; underprovisioning loses customers at peak times.
- The Pricing Calculator lists every product with region, machine type, hours, storage and egress inputs.
- Estimates depend on assumptions, so record them and compare with real billing after launch.
- Region choice, committed use discounts and egress all change the estimate.
| Aspect | CapEx (on premises) | OpEx (cloud) |
| --- | --- | --- |
| Payment | Large, up front | Monthly, by usage |
| Capacity | Fixed, planned for peak | Elastic |
| Risk | Wrong forecast is costly | Spend must be monitored |
| Accounting | Depreciated asset | Operating cost |
? Why does OpEx suit a new business with uncertain demand?
= OpEx means paying for what you use as you go instead of a large upfront purchase, so a new business does not tie up capital in servers sized for a guess. Costs grow with demand, and capacity can be reduced if the business changes direction.
```text
Pricing Calculator estimate: pizza ordering site (asia-southeast2, per month)

Compute Engine  2 x e2-medium, 730 h each      -> compute cost
Cloud SQL       PostgreSQL db-custom-1-3840, 20 GB SSD, HA off
Cloud Storage   50 GB Standard, 10 GB egress
Load balancer   1 forwarding rule, 100 GB processed

Assumptions recorded: 5,000 orders/day, peak 3x on Friday nights
Compare the estimate with the first real invoice and adjust
```

###### Regions, Zones and Global Infrastructure {p1}
> Google Cloud runs on Google's private global fiber network. A region is an independent geographic area such as asia-southeast2 (Jakarta); each region has three or more zones, which are isolated deployment areas such as asia-southeast2-a. Running copies of a workload in several zones protects against a zone failure, and several regions protect against a regional outage and bring services close to users. Some resources are zonal (VM instances, persistent disks), some regional (subnets, regional disks), and some global (VPC networks, images). Choose the region by latency, data location rules, price and service availability.
- Zonal failure: use multiple zones in the same region (managed instance groups, regional GKE).
- Regional failure: use multiple regions for disaster recovery.
- Cross-region traffic and data movement cost more than traffic within a zone.
- Multi-region storage locations such as `US` or `EU` keep data geo-redundant.
- Edge locations and Cloud CDN cache content near users.
- Check the resource scope when troubleshooting "not found" errors; a VM in one zone is invisible in another.
| Scope | Example resources |
| --- | --- |
| Zonal | VM instance, persistent disk |
| Regional | Subnet, static IP, regional disk |
| Global | VPC network, firewall rules, images |
? A VM lives in asia-southeast2-a. If that zone fails, which design keeps the app running?
= Run instances in at least two zones of the region, for example a regional managed instance group behind a load balancer, with data in regional storage or a regional database. A zonal outage then only removes part of the capacity.
```bash
# List zones in a region
gcloud compute zones list --filter="region:asia-southeast2" \
  --format="value(name)"
# Set defaults so later commands need no flags
gcloud config set compute/region asia-southeast2
gcloud config set compute/zone asia-southeast2-a
```

###### Resource Hierarchy, Projects and the gcloud CLI {p1}
> Google Cloud organizes resources in a hierarchy: an organization at the top (tied to a Workspace or Cloud Identity domain), optional folders for departments or environments, projects, and finally resources like VMs and buckets. A project is the basic unit: it owns resources, enables APIs, links to a billing account and acts as the main isolation boundary, with an ID that is globally unique and cannot be changed. IAM policies and organization policies inherit down the tree and are additive, so a role granted on a folder applies to every project beneath it. The `gcloud` CLI and Cloud Shell let you work with any of these from a terminal.
- Project has three identifiers: name (editable), ID (immutable, unique) and number (assigned by Google).
- Enable only the APIs you need per project (`gcloud services enable`).
- Folders model teams or environments and carry shared policies.
- Organization policies set guardrails, such as blocking external IP addresses.
- Separate projects for prod, staging and dev limit blast radius and simplify billing.
- Cloud Shell is a free browser terminal with gcloud and tools preinstalled.
- Signing up needs a Google account and a payment method for identity checks; new accounts get trial credit and a first project, and nothing is charged until you upgrade to a paid account.
- Use `gcloud config configurations` to switch between accounts and projects safely.
| Level | Purpose |
| --- | --- |
| Organization | Root of company policy |
| Folder | Group by team or environment |
| Project | Resources, APIs, billing, isolation |
| Resource | VM, bucket, database |
? Why is it safer to run production and development in separate projects?
= Separate projects give separate IAM policies, quotas, billing and networks, so a developer or a test script with dev permissions cannot accidentally change or delete production resources. Mistakes and security incidents stay contained to one environment.
```bash
gcloud projects create story-app-dev --folder=123456789012
gcloud config set project story-app-dev
gcloud services enable compute.googleapis.com run.googleapis.com
# Switch contexts without mixing up environments
gcloud config configurations create prod
gcloud config configurations activate prod
```

##### Servers and Networking on Google Cloud {p1}
> Compute Engine, GKE, App Engine and Cloud Run cover the range from VMs to serverless, all attached to a global VPC. This module compares the compute options, shows how to create and size virtual machines, and then covers the network that connects them: VPCs, subnets, firewall rules, load balancing and hybrid connectivity. Picking compute is a control versus convenience decision, and the network decides who can reach what.
- Compute Engine: VMs with machine types and custom sizes.
- GKE runs Kubernetes; Cloud Run runs stateless containers that scale to zero.
- A VPC network is global; subnets are regional.
- Firewall rules control traffic by tag or service account.
- Cloud Load Balancing offers a single global anycast IP.
- Managed instance groups autoscale and auto-heal VMs.
| Service | Unit | Best for |
| --- | --- | --- |
| Compute Engine | VM | Full control, lift and shift |
| GKE | Pod | Kubernetes microservices |
| App Engine | App | Simple web apps on a managed platform |
| Cloud Run | Container | Stateless HTTP services, scale to zero |
| Cloud Functions | Function | Event-driven snippets |
```bash
gcloud compute instances create web-1 --zone=asia-southeast2-a \
  --machine-type=e2-medium \
  --image-family=debian-12 --image-project=debian-cloud
gcloud compute firewall-rules create allow-http \
  --allow=tcp:80 --target-tags=http-server
```

###### Compute Engine Virtual Machines {p1}
> Compute Engine provides virtual machines on Google's infrastructure. You pick a zone, a machine type (vCPUs and memory), a boot image and disks. Machine families match workloads: general purpose (E2, N2, C3 variants), compute optimized, memory optimized, and accelerator-optimized for GPUs; you can also define custom machine types with exact vCPU and memory. VMs can be preemptible or Spot for large discounts, live-migrate during host maintenance, and are grouped into managed instance groups for autoscaling and auto-healing. A common mistake is leaving idle VMs running, because compute charges continue until you stop or delete them.
- Boot disk is a persistent disk created from an image (Debian, Ubuntu, Windows, custom).
- A startup script runs on boot and automates configuration.
- External IPs are optional; use Cloud NAT and IAP for private VMs.
- Stopping a VM stops compute billing, but disks and reserved IPs still cost.
- Instance templates plus managed instance groups give autoscaling and rolling updates.
- OS Login ties SSH access to IAM instead of manually managed keys.
- A VM is a software computer that shares a physical host with others; in a client-server setup it plays the server, answering requests from browsers and apps over the network.
- Spot VMs cost much less but can be preempted at any time.
| Family | Examples | Typical workload |
| --- | --- | --- |
| General purpose | E2, N2 | Web apps, small databases |
| Compute optimized | C2, C3 | HPC, gaming |
| Memory optimized | M3 | In-memory databases |
| Accelerator optimized | A3, G2 | ML, graphics |
? What do you still pay for after stopping a VM?
= Attached persistent disks, static external IP addresses reserved for it, and snapshots or images keep costing money. You stop paying for vCPU and memory, though Local SSD and some other attachments have their own rules.
```bash
gcloud compute instances create web-1 --zone=asia-southeast2-a \
  --machine-type=e2-medium \
  --image-family=debian-12 --image-project=debian-cloud \
  --metadata=startup-script='#!/bin/bash
apt-get update && apt-get install -y nginx'
# Connect via IAP without a public IP or manual key
gcloud compute ssh web-1 --zone=asia-southeast2-a --tunnel-through-iap
```

###### Containers and Serverless: GKE, Cloud Run, App Engine {p1}
> Google Kubernetes Engine runs Kubernetes clusters for you: Autopilot mode manages nodes entirely and bills per pod, Standard mode lets you manage node pools. Cloud Run runs any stateless container that listens for HTTP requests, scales automatically (including to zero) and bills per request time, making it the simplest route for web services and APIs. App Engine is the older PaaS for apps in supported runtimes, and Cloud Functions runs small event-triggered functions. Choose Cloud Run for most new stateless services, and GKE when you need Kubernetes features such as complex scheduling, stateful sets or portability.
- Cloud Run deploys from a container image or directly from source.
- Concurrency per instance, min and max instances tune cost and latency.
- GKE Autopilot reduces operations at a small premium per pod.
- Artifact Registry stores container images and packages.
- Cloud Run services get HTTPS and a URL automatically.
- Stateless is key: keep state in Cloud SQL, Firestore or Cloud Storage.
- Cold starts add latency when scaling from zero; set min instances to avoid.
| Need | Choice |
| --- | --- |
| Simple HTTP container, scale to zero | Cloud Run |
| Full Kubernetes control | GKE Standard |
| Kubernetes without node management | GKE Autopilot |
| Code reacting to events | Cloud Functions |
? Why might a team pick Cloud Run over GKE for a small REST API?
= Cloud Run needs no cluster to create, upgrade or size: you deploy a container and get HTTPS, autoscaling (including to zero) and per-request billing. GKE adds Kubernetes control and flexibility a small API rarely needs, at the cost of more operations and idle spend.
```bash
gcloud artifacts repositories create apps --repository-format=docker \
  --location=asia-southeast2
# Deploy straight from the current source folder
gcloud run deploy story-api --source=. --region=asia-southeast2 \
  --allow-unauthenticated --min-instances=0 --max-instances=10
# GKE Autopilot cluster
gcloud container clusters create-auto demo --region=asia-southeast2
```

###### VPC Networks, Subnets and Firewall Rules {p1}
> A Virtual Private Cloud network is a global, software-defined network: one VPC can span all regions, while subnets with IP ranges are regional. Auto-mode VPCs create a subnet per region automatically; custom-mode VPCs let you choose ranges, which is preferred for production. Firewall rules are stateful, applied at the VPC level, and target instances by network tag or service account. Ingress is denied and egress allowed by default (implied rules), and rules have priorities where lower numbers win. VMs without external IPs reach the internet through Cloud NAT and Google APIs through Private Google Access.
- Subnets are regional; VMs in different zones of one region share a subnet.
- Instances in the same VPC communicate using internal IPs without extra routing.
- Firewall rule fields: direction, priority, action, targets, source or destination, protocol and port.
- Service-account targeting is stronger than tags, which anyone with edit rights can change.
- Shared VPC lets a host project share a network with service projects.
- VPC peering connects separate VPCs privately; ranges must not overlap.
- Firewall rules logging helps debug blocked traffic.
- Other VPC objects: routes (the default route sends traffic to the internet gateway, subnet routes connect subnets), internal and external IP addresses (ephemeral or reserved static), and Cloud Router for dynamic routes.
| Feature | Detail |
| --- | --- |
| VPC | Global |
| Subnet | Regional, has CIDR range |
| Firewall rule | VPC-wide, stateful, tag or service account targets |
| Default ingress | Deny |
| Default egress | Allow |
? Why are service accounts a safer firewall target than network tags?
= Network tags can be added to or removed from a VM by anyone with permission to edit the instance, so someone could make a VM match a permissive rule. Service-account targets require permission to attach that service account, which IAM controls more tightly.
```bash
gcloud compute networks create story-vpc --subnet-mode=custom
gcloud compute networks subnets create web-subnet \
  --network=story-vpc --region=asia-southeast2 --range=10.10.0.0/24
gcloud compute firewall-rules create allow-https \
  --network=story-vpc --allow=tcp:443 --target-tags=https-server \
  --source-ranges=0.0.0.0/0
```

###### Load Balancing, DNS and Hybrid Connectivity {p1}
> Cloud Load Balancing distributes traffic across backends. The global external Application Load Balancer gives one anycast IP that routes users to the nearest healthy backend in any region, with TLS termination, URL maps and optional Cloud CDN and Cloud Armor. Network load balancers handle TCP and UDP at layer 4, and internal load balancers serve traffic inside a VPC. Cloud DNS hosts DNS zones. To connect on-premises networks, Cloud VPN creates encrypted tunnels over the internet, while Cloud Interconnect provides dedicated or partner links with higher bandwidth and steadier latency.
- Health checks decide which backends receive traffic.
- A single global IP simplifies DNS and enables cross-region failover.
- Cloud CDN caches content at Google edge locations.
- Cloud Armor adds WAF and DDoS protection in front of the load balancer.
- Cloud Router with BGP exchanges routes dynamically with on-premises.
- Choose VPN for quick or low-cost links, Interconnect for large steady traffic.
| Balancer | Layer | Scope |
| --- | --- | --- |
| Global external Application | 7 | Global HTTP(S) |
| Regional internal Application | 7 | Inside a VPC |
| External network | 4 | Regional TCP/UDP |
| Internal network | 4 | Inside a VPC |
? Which feature gives one IP address that serves users worldwide?
= The global external Application Load Balancer, which offers a single anycast IP that routes each user to the nearest healthy backend in any region.
```bash
gcloud compute health-checks create http web-hc --port=80
gcloud compute backend-services create web-backend \
  --protocol=HTTP --health-checks=web-hc --global
gcloud compute url-maps create web-map --default-service=web-backend
```

###### Monitoring with Cloud Monitoring {p1}
> Once servers run, you need to know whether they are healthy. Cloud Monitoring collects metrics such as CPU utilization, disk I/O and network traffic from Compute Engine and other services automatically, and shows them on dashboards. Installing the Ops Agent on a VM adds memory, disk usage and application logs, which the hypervisor cannot see. Alerting policies notify you by email, SMS or chat when a metric crosses a threshold for a set time, and uptime checks probe your site from several locations. Discovering an outage from customer complaints is the failure this prevents.
- The VM details page in the console has an Observability tab with ready-made charts.
- Metrics are numbers over time; logs (Cloud Logging) are individual events; both feed troubleshooting.
- The Ops Agent collects guest metrics and logs; install it on every production VM.
- Alerting policy = condition (metric, threshold, duration) plus notification channels.
- Uptime checks test HTTP, HTTPS or TCP endpoints from around the world.
- Dashboards can be shared so the whole team watches the same view.
? Why does a VM need the Ops Agent to report memory usage?
= Memory usage is visible only inside the guest operating system; the hypervisor sees memory allocated to the VM, not how the OS uses it. The Ops Agent runs in the guest and sends memory, disk and process metrics and logs to Cloud Monitoring and Logging.
```bash
# install the Ops Agent on a VM
gcloud compute ssh web-1 --zone=asia-southeast2-a --command \
  "curl -sSO https://dl.google.com/cloudagents/add-google-cloud-ops-agent-repo.sh && sudo bash add-google-cloud-ops-agent-repo.sh --also-install"

# create an uptime check for the public site
gcloud monitoring uptime create pizza-home --resource-type=uptime-url \
  --resource-labels=host=pizza.example.com,project_id=my-project-id --path=/
```

##### Storage and Databases on Google Cloud {p1}
> Pick storage by data shape: objects, blocks, files, relational, NoSQL or analytics. This module walks through Cloud Storage and its classes, the block and file options attached to VMs, and the database family from Cloud SQL and Spanner to Firestore, Bigtable and BigQuery. The skill is matching access pattern, scale and consistency needs to the right service.
- Cloud Storage classes: Standard, Nearline, Coldline, Archive.
- Persistent Disk is block storage for VMs; Filestore is managed NFS.
- Cloud SQL (MySQL, PostgreSQL, SQL Server), Spanner (global relational), Firestore and Bigtable (NoSQL).
- BigQuery is a serverless data warehouse queried with SQL.
- Lifecycle rules, backups and replication protect data and control cost.
- Choose a data location (region, dual-region or multi-region) deliberately.
| Data shape | Service |
| --- | --- |
| Files and media | Cloud Storage |
| VM disk | Persistent Disk, Hyperdisk |
| Shared files | Filestore |
| Relational | Cloud SQL, AlloyDB, Spanner |
| Document | Firestore |
| Wide-column, huge scale | Bigtable |
| Analytics | BigQuery |
```bash
gcloud storage buckets create gs://my-demo-bucket-12345 \
  --location=asia-southeast2 --default-storage-class=STANDARD
gcloud storage cp report.pdf gs://my-demo-bucket-12345/
```

###### Structured, Semi-Structured and Unstructured Data {p1}
> Choosing storage starts with the shape of the data. Structured data fits fixed rows and columns with a schema, such as orders and customers, and lives in relational databases. Semi-structured data has a flexible, self-describing shape, such as JSON documents, logs and sensor events, and fits document or wide-column NoSQL stores. Unstructured data has no internal model the database understands, such as images, videos, PDFs and backups, and lives in object storage. Data also differs by access pattern: transactional (many small reads and writes) or analytical (large scans for reports). Forcing images into a relational database or reports onto the transactional database are the usual mismatches.
- Structured: strict schema, joins, transactions; example services Cloud SQL and Spanner.
- Semi-structured: schema can change per record; example services Firestore and Bigtable.
- Unstructured: files and media stored as objects; example service Cloud Storage.
- Transactional workloads (OLTP) need low latency per record; analytical workloads (OLAP) need fast scans; BigQuery serves OLAP.
- Storage types follow the same logic: block for VM disks, file for shared folders, object for everything served over HTTP.
- One application often uses several stores, each for the data shape it handles best.
| Data type | Example | Google Cloud home |
| --- | --- | --- |
| Structured | Orders, customers | Cloud SQL, Spanner |
| Semi-structured | JSON profiles, IoT events | Firestore, Bigtable |
| Unstructured | Photos, videos, backups | Cloud Storage |
| Analytical | Sales history for reports | BigQuery |
? Where would you store pizza photos, and where the orders that reference them?
= Store the photos in Cloud Storage as objects, and the orders in a database such as Cloud SQL (or Firestore), with each order holding the photo's object path or URL rather than the image itself.
```json
{
  "structured":      {"order_id": 1042, "customer_id": 77, "total": 125000, "status": "paid"},
  "semi_structured": {"device": "oven-3", "readings": [{"t": "19:00", "temp": 410}], "tags": ["kitchen"]},
  "unstructured":    "gs://pizza-media/menu/margherita.jpg"
}
```

###### Cloud Storage Buckets and Storage Classes {p1}
> Cloud Storage holds objects in buckets with globally unique names, with unlimited scale and very high durability. A bucket has a location type (region, dual-region, multi-region) and a default storage class, which sets price versus access cost: Standard for hot data, Nearline for once-a-month access (30 day minimum), Coldline for once a quarter (90 days), and Archive for once a year (365 days). All classes give millisecond access; colder classes charge lower storage but higher retrieval fees and minimum durations. Object Lifecycle Management moves or deletes objects automatically by age.
- Uniform bucket-level access uses IAM only and is recommended over per-object ACLs.
- Object Versioning keeps old copies; retention policies and holds prevent deletion.
- Signed URLs grant time-limited access to private objects.
- Autoclass moves objects between classes based on access patterns.
- Data is encrypted at rest by default; customer-managed keys are optional.
- Multi-region and dual-region add geo-redundancy at higher storage price.
- Use `gcloud storage` (replaces the older gsutil) for copies and syncs.
- Static website hosting: upload HTML, CSS and images to a bucket, grant `allUsers` the Storage Object Viewer role, set the main and 404 pages with `gcloud storage buckets update --web-main-page-suffix=index.html --web-error-page=404.html`, and put a load balancer with a domain and HTTPS in front for production.
| Class | Minimum duration | Access pattern |
| --- | --- | --- |
| Standard | None | Frequent |
| Nearline | 30 days | About monthly |
| Coldline | 90 days | About quarterly |
| Archive | 365 days | Yearly or less |
? Why is it wasteful to put short-lived temporary files in Archive class?
= Archive class has the cheapest storage price but high retrieval costs and a 365-day minimum storage duration, so deleting a file early still bills the full minimum. Short-lived files belong in Standard class.
```bash
gcloud storage buckets create gs://my-demo-bucket-12345 \
  --location=asia-southeast2 --uniform-bucket-level-access
cat > lifecycle.json <<'EOF'
{"rule":[
  {"action":{"type":"SetStorageClass","storageClass":"NEARLINE"},"condition":{"age":30}},
  {"action":{"type":"Delete"},"condition":{"age":365}}
]}
EOF
gcloud storage buckets update gs://my-demo-bucket-12345 --lifecycle-file=lifecycle.json
```

###### Block and File Storage: Persistent Disk, Local SSD, Filestore {p1}
> VMs use Persistent Disk, network-attached block storage that survives VM deletion if you keep the disk, can be resized online and snapshotted. Types trade cost and speed: pd-standard (HDD), pd-balanced, pd-ssd and extreme options; the newer Hyperdisk offers configurable performance. Local SSD is physically attached, very fast and ephemeral, so it only suits scratch data. Filestore provides managed NFS shares that many VMs can mount at once. Snapshots are incremental and can be scheduled for backups.
- Zonal disks live in one zone; regional persistent disks replicate across two zones.
- Disks are encrypted at rest by default.
- A disk can be attached read-only to many VMs, or read-write to one.
- Snapshot schedules automate backups and retention.
- Local SSD data is lost when the VM stops or is preempted.
- Filestore tiers range from basic to enterprise with higher availability.
| Storage | Type | Shared | Persists |
| --- | --- | --- | --- |
| Persistent Disk | Block | One writer | Yes |
| Local SSD | Block | No | No |
| Filestore | File (NFS) | Many VMs | Yes |
| Cloud Storage | Object | Via API | Yes |
? Which option shares one directory between several VMs?
= **Filestore**, a managed NFS file share that many VMs can mount read-write at the same time. Persistent Disk can only be shared read-write by one VM (read-only by many).
```bash
gcloud compute disks create data-disk --size=200GB \
  --type=pd-balanced --zone=asia-southeast2-a
gcloud compute instances attach-disk web-1 --disk=data-disk \
  --zone=asia-southeast2-a
gcloud compute disks snapshot data-disk --snapshot-names=data-snap-1 \
  --zone=asia-southeast2-a
```

###### Relational Databases: Cloud SQL, AlloyDB and Spanner {p1}
> Cloud SQL is a managed MySQL, PostgreSQL or SQL Server service: Google handles patching, backups, replication and failover while you manage schema and queries. High availability places a standby in another zone, and read replicas scale reads. AlloyDB is a PostgreSQL-compatible database tuned for demanding transactional and analytical work. Cloud Spanner is a globally distributed relational database with strong consistency and horizontal scale, for workloads that outgrow a single instance. Use private IP and the Cloud SQL Auth Proxy rather than opening the database to the internet.
- Automated backups and point-in-time recovery are configurable.
- HA configuration fails over automatically to a standby in another zone.
- Read replicas improve read throughput; they are not the same as HA.
- Spanner scales writes and offers up to 99.999% availability multi-region, at higher cost.
- Connect through the Auth Proxy or private IP, with IAM database authentication where possible.
- Pick Cloud SQL by default, Spanner only when scale or global consistency demands it.
| Service | Scale | Strength |
| --- | --- | --- |
| Cloud SQL | Single primary, vertical | Familiar engines, low effort |
| AlloyDB | Larger PostgreSQL | Performance, analytics |
| Spanner | Horizontal, global | Strong consistency at scale |
? Why choose Spanner over Cloud SQL for a worldwide ledger?
= Spanner scales horizontally and replicates across regions while keeping strong external consistency and high availability (up to 99.999 percent), so every region sees one correct ledger. Cloud SQL is a regional single-primary database limited by one machine's size.
```bash
gcloud sql instances create story-db --database-version=POSTGRES_16 \
  --tier=db-custom-2-7680 --region=asia-southeast2 \
  --availability-type=REGIONAL --no-assign-ip \
  --network=projects/my-project-id/global/networks/story-vpc
gcloud sql databases create stories --instance=story-db
```

###### NoSQL and Analytics: Firestore, Bigtable and BigQuery {p1}
> Firestore is a serverless document database with real-time sync and offline support for mobile and web apps. Bigtable is a wide-column NoSQL database for very high-throughput, low-latency workloads such as time series and IoT, accessed by row key. BigQuery is a serverless data warehouse that runs SQL over terabytes to petabytes, separating storage from compute and charging per bytes scanned (on-demand) or for reserved slots. Related services include Memorystore (Redis and Valkey caching), Pub/Sub for messaging and Dataflow for stream and batch pipelines. Designing the row key in Bigtable and partitioning in BigQuery strongly affect cost and speed.
- BigQuery: partition and cluster tables to scan less data; avoid `SELECT *`.
- Dry runs estimate bytes processed before you pay.
- Bigtable scales by adding nodes and needs a good row key to avoid hot spots.
- Firestore offers strong consistency and security rules for client access.
- Memorystore caches hot data to reduce database load.
- BigQuery ML trains models with SQL.
| Service | Model | Best for |
| --- | --- | --- |
| Firestore | Document | Mobile and web app data |
| Bigtable | Wide column | IoT, time series, high throughput |
| BigQuery | Columnar warehouse | Analytics with SQL |
| Memorystore | In-memory | Caching |
? Why does partitioning a BigQuery table by date reduce cost?
= BigQuery on-demand pricing charges by bytes scanned. With date partitioning a query filtered on the partition column reads only the matching partitions instead of the whole table.
```sql
-- BigQuery: filter on the partition column so only needed data is scanned
SELECT status, COUNT(*) AS hits
FROM `my-project-id.logs.requests`
WHERE DATE(timestamp) BETWEEN '2025-01-01' AND '2025-01-07'
GROUP BY status
ORDER BY hits DESC;
```

###### Choosing a Database: The Decision Tree {p1}
> Google Cloud's database options can be picked with a few questions asked in order. Is the data unstructured files? Use Cloud Storage. Is it for analytics over large history? Use BigQuery. Does it need relational structure and SQL transactions? Use Cloud SQL, or Spanner if it must scale horizontally or span regions with strong consistency. If it is non-relational, use Firestore for app documents with real-time sync, Bigtable for huge low-latency key lookups such as time series, and Memorystore when you need an in-memory cache. Answering these questions explicitly avoids picking a database only because the team already knows it.
- Ask first about data shape, then scale, then consistency and latency needs.
- Relational and regional with moderate scale points to Cloud SQL; global scale or 99.999 percent availability points to Spanner.
- Mobile or web app data that clients sync directly points to Firestore.
- Terabytes of time series or IoT writes per second point to Bigtable.
- Sub-millisecond reads of hot data point to Memorystore in front of another database.
- Reports and dashboards over all history point to BigQuery, fed from the operational stores.
| Question | If yes |
| --- | --- |
| Files, images or backups? | Cloud Storage |
| Analytics and reporting with SQL? | BigQuery |
| Relational with transactions, one region? | Cloud SQL |
| Relational at global or massive scale? | Spanner |
| Documents for mobile and web apps? | Firestore |
| Very high throughput key lookups? | Bigtable |
| In-memory cache? | Memorystore |
? A game needs a global leaderboard with strong consistency and SQL. Which service fits?
= **Cloud Spanner**: it is relational with SQL, strongly consistent and horizontally scalable across regions, which a global leaderboard needs. Cloud SQL is regional, and Firestore or Bigtable lack full SQL.
```text
Is the data files or media? ------------------------- yes -> Cloud Storage
  no
Is the workload analytics over large history? ------- yes -> BigQuery
  no
Is the data relational (tables, SQL, transactions)? -- yes -> needs global/horizontal scale? yes -> Spanner
  no                                                                                       no  -> Cloud SQL
Is it app documents with real-time sync? ------------ yes -> Firestore
  no
Is it massive, low-latency key lookups? ------------- yes -> Bigtable
  no
Is it a cache of hot data? -------------------------- yes -> Memorystore
```

##### Security and Compliance on Google Cloud {p1}
> Google secures the infrastructure; you configure identity, data and network access. Compliance programs certify the platform. This module covers the responsibility split, IAM roles and service accounts, encryption and key management, and how certifications and tooling help you meet regulatory requirements. The principle running through it is least privilege.
- IAM binds a member to a role on a resource, inherited down the hierarchy.
- Use predefined or custom roles over primitive Owner, Editor, Viewer.
- Data is encrypted at rest and in transit by default; Cloud KMS gives customer-managed keys.
- Service accounts identify workloads, not people.
- Certifications such as ISO 27001 and SOC 2 help with compliance, but your configuration still matters.
- Audit logs record who did what on which resource.
| Area | Tool |
| --- | --- |
| Identity and access | IAM, groups, service accounts |
| Data protection | Encryption, Cloud KMS, Secret Manager |
| Network protection | Firewall, Cloud Armor, VPC Service Controls |
| Visibility | Cloud Audit Logs, Security Command Center |
? Why avoid granting the Owner role broadly?
= Owner grants full control of everything in the project, including changing IAM and deleting resources and billing settings. Granting it broadly violates least privilege: any compromised or careless account could do maximum damage, so give narrow predefined roles instead.
```bash
gcloud projects add-iam-policy-binding my-project-id \
  --member="user:dev@example.com" \
  --role="roles/storage.objectViewer"
```

###### Shared Responsibility and Compliance {p1}
> Security on Google Cloud is a shared responsibility. Google secures the physical data centers, hardware, global network and the underlying platform; you secure your identities, data, configurations, applications and network rules. The split shifts with the service: on Compute Engine you patch the guest OS, while on serverless offerings Google runs more of the stack. Google maintains certifications and attestations such as ISO 27001, SOC 2 and PCI DSS, and offers data residency controls. Those reports help your compliance efforts, but a misconfigured public bucket is still your responsibility.
- Customer always owns data classification, IAM and application security.
- Compliance reports are available through the Compliance Reports Manager.
- Data residency can be enforced with organization policy on resource locations.
- Security Command Center surfaces misconfigurations and threats.
- Assured Workloads helps with regulated environments.
- Shared fate: Google also provides secure blueprints and defaults to help customers succeed.
| Layer | Compute Engine | Cloud Run | BigQuery |
| --- | --- | --- | --- |
| Data and IAM | You | You | You |
| Guest OS | You | Google | Google |
| Runtime | You | You (container) | Google |
| Hardware and network | Google | Google | Google |
? A bucket holding customer files was made public by mistake. Whose responsibility is that?
= The customer's. Under shared responsibility the provider secures the underlying infrastructure, but you configure access to your own data, including bucket IAM; prevent this with public access prevention and organisation policies.
```bash
# Restrict where resources may be created (data residency)
gcloud resource-manager org-policies set-policy policy.yaml \
  --organization=123456789012
# policy.yaml: constraints/gcp.resourceLocations with allowedValues in:asia-southeast2-locations
```

###### IAM: Roles, Members and Service Accounts {p1}
> Identity and Access Management decides who can do what on which resource. A policy attached to a resource contains bindings that connect principals (users, groups, service accounts, domains) to roles, and each role is a set of permissions such as `storage.objects.get`. Policies inherit down the hierarchy and are additive. Role types are basic (Owner, Editor, Viewer, very broad), predefined (fine-grained and maintained by Google) and custom. A service account is an identity for a workload; attach it to a VM or Cloud Run service so code gets short-lived credentials instead of key files. Grant roles to groups rather than individuals and at the lowest suitable level.
- Principle of least privilege: start with the narrowest predefined role.
- Avoid downloading service account keys; use attached accounts and Workload Identity.
- Policy Troubleshooter explains why access was granted or denied.
- IAM Recommender suggests removing unused permissions.
- Deny policies and conditions (time, resource name) add finer control.
- Impersonating a service account lets humans act with its permissions without keys.
- Owner on a project allows deleting everything, including billing links.
| Role type | Example | Use |
| --- | --- | --- |
| Basic | roles/editor | Avoid in production |
| Predefined | roles/storage.objectViewer | Default choice |
| Custom | Your own permission set | When predefined is too broad |
? Why is attaching a service account to a Cloud Run service better than embedding a key file?
= An attached service account receives short-lived, automatically rotated credentials from the metadata server, so there is no secret file to leak, copy into images or rotate. A key file is long-lived and grants access to anyone who obtains it.
```bash
gcloud iam service-accounts create story-api-sa \
  --display-name="Story API runtime"
gcloud projects add-iam-policy-binding my-project-id \
  --member="serviceAccount:story-api-sa@my-project-id.iam.gserviceaccount.com" \
  --role="roles/cloudsql.client"
gcloud run deploy story-api --image=asia-southeast2-docker.pkg.dev/my-project-id/apps/story-api:1 \
  --service-account=story-api-sa@my-project-id.iam.gserviceaccount.com
```

###### Encryption, Secrets and Network Protection {p1}
> Google Cloud encrypts data at rest with AES-256 by default and in transit between its services and to users with TLS, with no setup needed. For more control you can use Cloud KMS keys you manage (CMEK), or supply your own keys, and Cloud HSM for hardware-backed protection. Secret Manager stores API keys and passwords with versions and IAM access, replacing hard-coded credentials and environment files in repositories. Network protection includes firewall rules, Cloud Armor (WAF and DDoS) at the load balancer, Identity-Aware Proxy for identity-based access to apps and VMs, and VPC Service Controls that draw a perimeter around sensitive APIs to reduce data exfiltration.
- Default encryption uses Google-managed keys; CMEK adds rotation and revocation control.
- Rotating a KMS key does not re-encrypt existing data automatically in all services; check service behavior.
- Secret Manager versions allow rotation without redeploying code.
- IAP removes the need for VPNs or public SSH to reach internal tools.
- Cloud Armor rules can block IP ranges, countries and common web attacks.
- VPC Service Controls protect against stolen credentials being used from outside the perimeter.
| Control | Protects |
| --- | --- |
| Default encryption | Data at rest and in transit |
| Cloud KMS (CMEK) | Key control and audit |
| Secret Manager | Credentials and API keys |
| Cloud Armor | Web apps from attacks |
| VPC Service Controls | API-level data exfiltration |
? Why store a database password in Secret Manager instead of the container image?
= Anything in an image is visible to everyone who can pull it and stays in its layers and registry history, and changing the password means rebuilding. Secret Manager keeps it encrypted, controls access with IAM, audits reads and supports versioning and rotation without rebuilding.
```bash
gcloud secrets create db-password --replication-policy=automatic
printf 'change-me' | gcloud secrets versions add db-password --data-file=-
gcloud secrets add-iam-policy-binding db-password \
  --member="serviceAccount:story-api-sa@my-project-id.iam.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
gcloud secrets versions access latest --secret=db-password
```

##### Cost and Billing on Google Cloud {p1}
> Billing accounts pay for projects. Budgets, alerts and discounts manage spending. This module explains how billing is structured, the tools that show and limit cost, and the pricing levers such as discounts and Spot VMs. Cost control combines visibility, accountability through labels and good defaults like deleting idle resources.
- Billing accounts link to projects; one account can pay for many projects.
- Budgets send alerts but do not stop spending by themselves.
- Sustained use, committed use and Spot VMs lower compute cost.
- Labels allow cost breakdown by team or environment.
- Billing export to BigQuery enables detailed analysis.
- Costs have three parts: compute, storage and network egress.
| Goal | Tool |
| --- | --- |
| See spend | Billing reports, BigQuery export |
| Get notified | Budgets and alerts |
| Reduce rate | Discounts, Spot VMs, rightsizing |
| Attribute | Labels, projects |
```bash
gcloud billing budgets create --billing-account=0123AB-4567CD-89EF01 \
  --display-name="monthly" --budget-amount=100USD \
  --threshold-rule=percent=0.8
```

###### Billing Accounts, Budgets and Alerts {p1}
> A billing account holds the payment method and is linked to one or more projects; a project without a linked billing account cannot use paid services. Roles such as Billing Account Administrator and Billing Account User control who can link projects and see costs. Budgets watch spend against an amount and send email or Pub/Sub notifications at thresholds such as 50, 90 and 100 percent, based on actual or forecast cost. Importantly, a budget alerts but does not stop spending; to cap cost you must build automation that reacts to the notification, for example by disabling billing on the project.
- Link or unlink a project with `gcloud billing projects link`.
- Budget scope can be a project, service, label or the whole account.
- Pub/Sub budget notifications can trigger a Cloud Function to take action.
- Quotas limit resource counts per project and protect against runaway usage.
- Quotas come in two kinds: rate quotas (API requests per minute) and allocation quotas (such as vCPUs or IP addresses per region); view them on the IAM and Admin Quotas page and request an increase before a launch.
- Cost tables and reports show spend by project, service, SKU and label.
- Set budgets on every project, especially experiments and sandboxes.
? Does a $100 budget stop all spending once $100 is reached?
= No. A budget only sends alerts at the thresholds you set and spending continues; to actually stop costs you must act yourself or automate it, for example with a Pub/Sub notification triggering a function that disables billing.
```bash
gcloud billing projects link my-project-id \
  --billing-account=0123AB-4567CD-89EF01
gcloud billing budgets create --billing-account=0123AB-4567CD-89EF01 \
  --display-name="story-app-monthly" --budget-amount=100USD \
  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9 \
  --threshold-rule=percent=1.0
```

###### Pricing Levers: Discounts, Spot VMs and Free Tier {p1}
> Compute pricing offers several levers. Sustained use discounts apply automatically on some VM families that run much of the month. Committed use discounts trade a one or three year commitment for large savings on steady workloads. Spot VMs offer deep discounts for fault-tolerant jobs but can be reclaimed at any time. Rightsizing recommendations flag over-provisioned VMs. Serverless products charge only for use and scale to zero, and a Free Tier plus trial credits let you experiment safely. Network egress, especially to the internet or between regions, is a frequent hidden cost.
- Committed use discounts need forecasting; over-committing wastes money.
- New accounts get a free trial credit (USD 300 for 90 days) for any service, while the Free Tier gives ongoing monthly allowances, such as one small e2-micro VM in some US regions and 5 GB of Cloud Storage, that continue after the trial.
- Spot VMs suit batch, CI and stateless workers, not databases.
- Recommender suggests idle VMs, oversized machines and unused disks to remove.
- Storage class choice and lifecycle rules reduce storage cost.
- Keep traffic in the same region and use Cloud CDN to reduce egress.
- Delete unattached disks, unused static IPs and old snapshots.
| Option | Commitment | Risk | Best for |
| --- | --- | --- | --- |
| On-demand | None | None | Unpredictable |
| Committed use | 1 or 3 years | Over-commit | Steady load |
| Spot | None | Preemption | Batch, fault tolerant |
| Serverless | None | Cold starts | Spiky traffic |
? Which pricing option fits a batch job that can restart if interrupted?
= **Spot VMs**: they are deeply discounted because they can be reclaimed at any time, which a restartable, fault-tolerant batch job can tolerate.
```bash
gcloud compute instances create batch-1 --zone=asia-southeast2-a \
  --machine-type=e2-standard-4 --provisioning-model=SPOT \
  --instance-termination-action=STOP
# List idle VM recommendations
gcloud recommender recommendations list \
  --recommender=google.compute.instance.IdleResourceRecommender \
  --project=my-project-id --location=asia-southeast2-a
```

###### Labels, Billing Export and Cost Attribution {p1}
> To know who spends what, tag resources with labels such as `team=growth` and `env=prod`, and separate workloads into projects. Labels flow into billing data, so reports can be filtered and grouped by them. Exporting billing data to BigQuery produces line-item detail that you can query with SQL, join with business data and chart in Looker Studio. Unlabeled resources show up as unallocated cost, so enforce labels through organization policy or infrastructure code. Consistent attribution turns the bill into accountability and informs decisions like which team should rightsize first.
- Labels are key-value pairs on resources; tags (resource tags) can drive policy and firewall rules.
- Enable detailed billing export to BigQuery early; data is not backfilled.
- Cost by label needs labels applied before the spend occurs.
- Looker Studio dashboards make cost visible to non-engineers.
- FinOps practice: inform, optimize and operate continuously.
- Use anomaly detection alerts to catch sudden spend spikes.
| Level | Attribution method |
| --- | --- |
| Project | Strongest boundary per team or env |
| Label | Flexible grouping within or across projects |
| BigQuery export | Line-item analysis |
? Why enable billing export before you need the data?
= Billing export to BigQuery only includes data from the time it is enabled, so earlier costs cannot be analysed in detail. Turning it on early builds the history you need to investigate spikes, attribute costs by label and track trends.
```sql
-- Cost per team label for the last 30 days
SELECT
  (SELECT value FROM UNNEST(labels) WHERE key = 'team') AS team,
  ROUND(SUM(cost), 2) AS total_cost
FROM `my-project-id.billing.gcp_billing_export_v1_0123AB_4567CD_89EF01`
WHERE usage_start_time >= TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL 30 DAY)
GROUP BY team
ORDER BY total_cost DESC;
```

##### Increasing Business Value with Google Cloud {p1}
> Cloud adoption pays off through agility, data insight and innovation. Google Cloud emphasizes data, AI and open source. This is a non-technical module about why organizations adopt cloud and how to justify it: the stages of digital transformation, how data and AI create value, and how to build a business case with measurable results, including cost and sustainability.
- Digital transformation: modernize infrastructure, then applications, then operations.
- Data analytics and AI (BigQuery, Vertex AI) turn data into decisions.
- Open standards like Kubernetes lower lock-in risk.
- Sustainability and TCO are part of the business case.
- Start with a measurable problem, not with a technology.
- Success is tracked with metrics agreed before the project starts.
| Business case | Example |
| --- | --- |
| Problem | Batch reports take 8 h |
| Cloud lever | BigQuery serverless analytics |
| Success metric | Report time under 10 min; cost per query |

###### Digital Transformation and Modernization Paths {p1}
> Digital transformation uses technology to change how a business operates and serves customers. A common path moves from infrastructure to applications to operations: first rehost workloads on Compute Engine (lift and shift), then replatform to managed services such as Cloud SQL and containers, then refactor into cloud-native services and adopt DevOps and SRE practices. Hybrid and multi-cloud options with GKE Enterprise and Kubernetes allow gradual moves. Technology changes fail without people change, so skills, culture and executive sponsorship are part of the plan.
- Rehost is fast and low risk but captures limited benefit.
- Replatform swaps components for managed services with small code changes.
- Refactor to microservices or serverless gives the most agility and scalability.
- Pilot with a low-risk workload to build skills and confidence.
- Measure results and iterate rather than planning one big migration.
- Change management and training are as important as architecture.
| Approach | Effort | Benefit |
| --- | --- | --- |
| Rehost | Low | Faster exit from data center |
| Replatform | Medium | Lower operations cost |
| Refactor | High | Agility, scale, innovation |
? Why is a small pilot workload a good first migration step?
= A pilot is low-risk, so the team learns the platform, tooling and processes and proves value quickly without endangering critical systems. Lessons from it shape the landing zone and plan for larger migrations.
```text
Stage 1  Lift and shift VMs to Compute Engine
Stage 2  Move database to Cloud SQL, containers to GKE or Cloud Run
Stage 3  Event-driven services with Pub/Sub, data in BigQuery
Stage 4  SRE practices, SLOs, automated deployment
```

###### Application Modernization Patterns and Migration Phases {p1}
> Modernizing applications is a journey with distinct phases and several patterns for each workload. Google Cloud describes migration in four phases: assess (inventory workloads and dependencies), plan (build the landing zone of projects, network and IAM, and pick a migration approach per workload), deploy (move the workloads and data) and optimize (rightsize, automate and modernize further). For each application you choose a pattern: retain or retire it, rehost it on VMs, replatform it onto managed services such as Cloud SQL or GKE, refactor or rearchitect it into microservices or serverless, or replace it with SaaS. Applying one pattern to everything, or skipping the assessment, are the common causes of failed migrations.
- Platform modernization moves the business onto managed platforms (containers, managed databases, APIs) to reduce operations work.
- Application modernization changes the code: microservices, containers, CI/CD and event-driven design.
- APIs (for example with Apigee) let old and new systems work together during the transition.
- The strangler pattern replaces a monolith piece by piece behind the same entry point.
- The landing zone (hierarchy, network, identity, billing) is set up in the plan phase, before any workload moves.
- Migration tools include Migrate to Virtual Machines and Database Migration Service.
| Phase | Key activity |
| --- | --- |
| Assess | Inventory apps, dependencies, costs |
| Plan | Landing zone, choose pattern per app |
| Deploy | Move workloads and data, cut over |
| Optimize | Rightsize, automate, modernize further |
? Why is the assessment phase needed before choosing rehost or refactor for each application?
= Each application differs in dependencies, business value, technical debt and constraints, so the right path cannot be chosen blindly. Assessment inventories apps and their dependencies, estimates cost and effort, and groups them so each gets the right strategy and order.
```text
Workload inventory after assessment (pizza company)

Ordering website     -> Refactor   : containers on Cloud Run, Cloud SQL
Kitchen display app  -> Replatform : move database to Cloud SQL, keep code
Payroll system       -> Replace    : SaaS HR product
Legacy fax service   -> Retire     : no longer used
Inventory server     -> Rehost     : Migrate to Virtual Machines, modernize later
```

###### Data, AI and Open Source as Value Drivers {p1}
> Google Cloud positions itself on data, AI and openness. BigQuery lets analysts query huge datasets with SQL without managing servers, and connects to streaming ingestion with Pub/Sub and Dataflow. Vertex AI provides tools for building, tuning and deploying machine learning and generative AI models, and pre-trained APIs handle vision, speech and language. Open source foundations such as Kubernetes, TensorFlow and Apache Beam reduce lock-in because skills and workloads are portable. Value appears when insight leads to action: better recommendations, forecasting demand, detecting fraud or automating support.
- Serverless analytics shortens time from question to answer.
- Real-time data enables decisions while events still matter.
- Vertex AI covers model training, tuning, evaluation and serving.
- Open standards and multi-cloud tools lower switching cost.
- Data governance (access, quality, lineage) is required before AI delivers value.
- Responsible AI: fairness, privacy and human oversight apply to business use cases.
| Capability | Product | Business outcome |
| --- | --- | --- |
| Analytics | BigQuery | Faster insight |
| ML and generative AI | Vertex AI | Smarter products and automation |
| Streaming | Pub/Sub, Dataflow | Real-time reactions |
| Portability | Kubernetes, open source | Lower lock-in |
? How does using Kubernetes reduce vendor lock-in risk?
= Kubernetes is open source and runs on any major cloud or on-premises with the same APIs and manifests. Workloads packaged as containers and deployed to Kubernetes can move between providers with less rewriting.
```sql
-- A BigQuery question that once needed a batch job
SELECT product_id, SUM(quantity) AS units
FROM `my-project-id.shop.orders`
WHERE order_date >= DATE_SUB(CURRENT_DATE(), INTERVAL 7 DAY)
GROUP BY product_id
ORDER BY units DESC
LIMIT 10;
```

###### Security as Business Value and Cybersecurity Challenges {p1}
> Security is part of the business case, not only a technical task: a breach costs money, customers and reputation. Organizations face rising cybersecurity challenges such as phishing and stolen credentials, ransomware, misconfigured cloud resources, insider threats, supply-chain attacks and a shortage of security staff. Moving to Google Cloud shifts part of that burden to Google, which secures the infrastructure with defense in depth, encryption by default and dedicated security teams, and it gives customers managed tools to detect and respond. A zero-trust approach, where every request is verified regardless of network location, replaces the old idea of a trusted internal network.
- Most cloud incidents come from customer misconfiguration and weak identity controls, not from the provider.
- Defense in depth layers hardware, network, identity, data and application controls.
- Zero trust (BeyondCorp) grants access by user identity and device state rather than by network.
- Security Command Center surfaces vulnerabilities, misconfigurations and threats across projects.
- Phishing-resistant MFA, such as security keys, blocks most credential theft.
- Faster patching and automated detection reduce the time attackers stay unnoticed.
| Challenge | Google Cloud response |
| --- | --- |
| Stolen credentials | IAM, MFA, security keys |
| Misconfiguration | Organization policies, Security Command Center |
| Ransomware and data loss | Backups, object versioning, retention locks |
| Web attacks and DDoS | Cloud Armor |
| Too few security experts | Managed services, automated detection |
? Why does zero trust matter more once employees work from anywhere?
= Once users work from home and on personal networks, there is no trusted corporate perimeter anymore. Zero trust verifies every request based on user identity, device state and context, rather than trusting anything just because it is on the internal network.
```bash
# Enforce two guardrails across the organization
gcloud resource-manager org-policies enable-enforcement \
  constraints/iam.disableServiceAccountKeyCreation --organization=123456789012
gcloud resource-manager org-policies enable-enforcement \
  constraints/storage.publicAccessPrevention --organization=123456789012
```

###### Building the Business Case: TCO, ROI and Sustainability {p1}
> A business case compares the total cost of ownership (TCO) of staying on premises with running in the cloud, including hardware refreshes, data center space, power, staff time and the cost of downtime, not only the monthly cloud bill. It pairs cost with benefits such as faster releases, higher availability, new revenue and lower risk, and expresses them as return on investment (ROI) with agreed success metrics. Sustainability also counts: Google Cloud publishes carbon footprint data and matches data center energy use with carbon-free energy goals, helping organizations report emissions. A strong case names a baseline, a target and how it will be measured.
- Include hidden on-premises costs: refresh cycles, power, cooling, facilities and idle capacity.
- Cloud costs vary with use, so model low, expected and high scenarios.
- Benefits can be hard savings (cost) and soft gains (speed, satisfaction).
- Define metrics up front: cost per transaction, time to market, availability.
- Carbon Footprint reporting attributes emissions to projects and services.
- Choose lower-carbon regions when latency and compliance allow.
- Revisit the case after launch to verify the benefits were achieved.
| Element | Question |
| --- | --- |
| Baseline | What does it cost and take today? |
| Target | What outcome do we want? |
| Metric | How will we measure it? |
| Risk | What could change the numbers? |
? Why should a cloud business case include the cost of downtime, not only infrastructure?
= Outages cost lost revenue, productivity and reputation, which on-premises systems with weaker redundancy may incur regularly. Including them shows the real total cost of ownership, where higher availability and faster recovery in the cloud can outweigh infrastructure price differences.
```text
Baseline : report generation 8 h, 2 on-prem servers, refresh every 4 years
Target   : under 10 min with BigQuery, no hardware refresh
Metrics  : time to report, cost per query, analyst hours saved per week
Review   : compare actual vs target 90 days after launch
```

#### JavaScript Programming Fundamentals {p1}
> Shared course (Foundation level). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-javascript-programming-fundamentals

#### Back-End for Beginners with Google Cloud {p1} {#course-back-end-for-beginners-with-google-cloud}
> Builds a RESTful API with Node.js, from the HTTP server and routing through to deployment on Google Cloud Compute Engine and testing with Postman. Afterwards you can ship a simple back-end API to the cloud. (Beginner level.)
- A back-end serves data over HTTP; REST maps resources to URLs and actions to methods.
- Node.js runs JavaScript outside the browser; hapi provides routing and request handling.
- Good APIs validate input, return correct status codes and use one consistent JSON shape.
- Deploying means a VM, a process manager and open firewall ports.
- Postman lets you test and regression-test an API before any client exists.
- **Final project:** a RESTful API for a bookshelf app deployed on Google Cloud.
? What status code should a successful resource creation return?
= `201 Created`, usually with the new resource in the body or its URL in a `Location` header.

##### Introduction to Back-End Development {p1}
> The back-end handles data, logic and security behind client apps. Clients and servers talk over HTTP, a request and response protocol. This module explains the client-server model, how REST organises an API around resources and methods, what status codes mean, and how JSON and headers carry data.
- Client-server model: request in, response out; the server never starts a conversation.
- HTTP methods GET, POST, PUT, DELETE map to read, create, update, delete.
- Status codes group: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
- Data is exchanged as JSON, described by the `Content-Type` header.
- REST URLs name things (nouns such as `/books`), and methods say what to do.
- HTTP is stateless: every request carries everything the server needs.
```http
POST /books HTTP/1.1
Host: api.example.com
Content-Type: application/json

{"title": "Dune", "year": 1965}
```

###### The Client-Server Model and HTTP {p1}
> A client such as a mobile app or browser sends an HTTP request to a server, and the server answers with a response. A request has a method, a URL, headers and an optional body; a response has a status code, headers and an optional body. The back-end sits behind the client: it stores data, applies business rules and protects secrets that should never reach the client. HTTP is stateless, so the server treats each request on its own.
- A request line looks like `GET /books/42 HTTP/1.1` followed by headers, a blank line and a body.
- A URL has a scheme, host, optional port, path and query string: `https://api.example.com:9000/books?finished=true`.
- The server listens on a port; the client connects to host and port.
- Never trust the client: validate everything on the server.
- Secrets (database passwords, API keys) live only on the server.
- Browsers add a CORS check when a page calls another origin; the server must allow it explicitly.
- A web server serves files such as HTML pages to browsers; a web service (an API) returns data such as JSON for other programs, so front-end and back-end can evolve separately.
- Send a request from the terminal with curl: `curl -X POST -H "Content-Type: application/json" -d '{"title":"Dune"}' http://localhost:9000/books`; add `-i` to see status and headers.
| Part | Request | Response |
| --- | --- | --- |
| First line | method, path, version | version, status code, reason |
| Headers | `Host`, `Content-Type`, `Authorization` | `Content-Type`, `Content-Length` |
| Body | JSON payload (POST, PUT) | JSON data or error |

```http
GET /books?finished=true HTTP/1.1
Host: api.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 58

{"status":"success","data":{"books":[{"id":"1","title":"Dune"}]}}
```

###### HTTP Methods and RESTful Design {p1}
> REST is a convention for designing web APIs around resources. A resource is a thing such as a book, identified by a URL, and the HTTP method tells the server what to do with it. Using the methods consistently means a client developer can guess how your API works. Put nouns in URLs, not verbs, so `POST /books` rather than `/createBook`.
- `GET /books` lists, `GET /books/{id}` reads one; neither changes data.
- `POST /books` creates a new resource.
- `PUT /books/{id}` replaces or updates an existing resource.
- `DELETE /books/{id}` removes it.
- GET, PUT and DELETE are idempotent: repeating them gives the same final state; POST is not.
- Use plural nouns and nest only when it adds meaning, e.g. `/shelves/3/books`.
| Operation | Method and path | Success status |
| --- | --- | --- |
| List | `GET /books` | 200 |
| Read one | `GET /books/{id}` | 200 |
| Create | `POST /books` | 201 |
| Update | `PUT /books/{id}` | 200 |
| Delete | `DELETE /books/{id}` | 200 |

```http
GET    /books           # list all books
GET    /books/9d1f      # read one
POST   /books           # create (body has the data)
PUT    /books/9d1f      # update (body has the new data)
DELETE /books/9d1f      # delete
```

###### Status Codes and Error Responses {p1}
> The status code is the first thing a client checks. The first digit tells the story: 2xx means it worked, 3xx means look elsewhere, 4xx means the client made a mistake and 5xx means the server failed. Choosing the right code lets clients react without parsing messages, and the body should still explain what went wrong. The most common beginner mistake is returning 200 for every response, even failures.
- `200 OK` for reads and updates; `201 Created` after a successful POST.
- `400 Bad Request` for missing or invalid input; `404 Not Found` for an unknown resource.
- `401 Unauthorized` means not authenticated; `403 Forbidden` means authenticated but not allowed.
- `409 Conflict` for duplicates; `500 Internal Server Error` for unexpected bugs.
- 4xx means fix the request, 5xx means the server needs fixing.
- Never leak stack traces or secrets in error bodies.
| Code | Meaning | Typical use |
| --- | --- | --- |
| 200 | OK | successful read or update |
| 201 | Created | successful POST |
| 400 | Bad Request | missing field, wrong type |
| 404 | Not Found | id does not exist |
| 500 | Server Error | unexpected exception |

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{"status":"fail","message":"Failed to add the book. Please provide the book title."}
```

###### JSON and Headers {p1}
> JSON is the standard text format for API data: objects in braces, arrays in brackets, strings in double quotes. Headers are key-value metadata on a request or response; the important one is `Content-Type`, which tells the receiver how to read the body. JavaScript converts with `JSON.stringify` and `JSON.parse`. Invalid JSON (single quotes, trailing commas, comments) is rejected by parsers.
- JSON types: string, number, boolean, `null`, object, array; no `undefined`, functions or dates (dates become strings).
- Keys must be in double quotes: `{"title": "Dune"}`.
- `Content-Type: application/json` on requests with a body; `Accept: application/json` to request JSON.
- `JSON.stringify(obj)` produces text; `JSON.parse(text)` throws on invalid input.
- Use consistent key naming (camelCase) across the API.
- Dates are best sent as ISO 8601 strings, e.g. `2024-05-01T10:00:00.000Z`.
```js
const book = { id: "1", title: "Dune", year: 1965, finished: false, tags: ["scifi"] };

const text = JSON.stringify(book);
console.log(text); // {"id":"1","title":"Dune","year":1965,"finished":false,"tags":["scifi"]}

const back = JSON.parse(text);
console.log(back.title); // Dune

try {
  JSON.parse("{'title': 'Dune'}"); // single quotes are not valid JSON
} catch (err) {
  console.log(err.name); // SyntaxError
}
```

##### Node.js Fundamentals for Back-End {p1}
> Node.js runs JavaScript on a server using an event loop with non-blocking I/O. This module introduces how that model lets one process serve many requests, how modules and npm organise code, which built-in modules a back-end uses, how configuration is read from the environment and how asynchronous code is written with promises and async/await.
- Use ES modules (`import`/`export`) and `package.json` scripts.
- `process.env` carries configuration; never hard-code secrets.
- Core modules: `fs`, `http`, `events`, `path`.
- Async work via Promises and async/await.
- Non-blocking I/O lets one thread serve many clients; long synchronous work blocks all of them.
- npm installs packages listed in `package.json` into `node_modules`.
```js
import { readFile } from "node:fs/promises";

// non-blocking read; the event loop keeps serving other work
const text = await readFile("./notes.txt", "utf8");
console.log(text.length);
console.log(process.env.PORT ?? 3000);
```

###### Event Loop and Non-Blocking I/O {p1}
> Node runs your JavaScript on a single thread. When code starts slow work such as reading a file or calling a database, Node hands it to the operating system and continues; when the result is ready, the event loop runs your callback. This is why one Node process can serve thousands of connections at once. The catch is that CPU-heavy or synchronous code blocks the only thread, so no other request is served meanwhile.
- Asynchronous I/O does not block: other requests are handled while waiting.
- `readFileSync` and big loops block everything; avoid them in request handlers.
- Callbacks, promises and `async/await` are three ways to write the same asynchronous flow.
- `setTimeout` schedules a callback after a delay without blocking.
- Output order follows the event loop, not the order of lines in the file.
- Errors in async code need `try/catch` around `await` or a `.catch()`.
```js
import { readFile } from "node:fs/promises";

console.log("1 start");

setTimeout(() => console.log("3 timer fired"), 0);

readFile("./notes.txt", "utf8").then(() => console.log("4 file read"));

console.log("2 end of script"); // runs before the timer and the file result
// printed order: 1, 2, 3, 4
```

###### The Global and process Objects {p1}
> You run a JavaScript file with `node index.js`, or type `node` alone for an interactive REPL. Node has no `window` or `document`; its global object is `globalThis` (also called `global`), which holds things available everywhere without importing, such as `console`, `setTimeout`, `setInterval`, `URL`, `fetch` and `structuredClone`. The `process` object describes the running program: `process.env` for configuration, `process.argv` for command-line arguments, `process.memoryUsage()` and `process.cpuUsage()` for resources, `process.exit(code)` to stop, and events such as `exit`. A common mistake is writing browser code that touches `window` or `document`, which throws `ReferenceError` in Node.
- `node file.js` runs a script; `npm init -y` then `npm run start` is the usual project flow
- `globalThis` is the standard name for the global object in both Node and browsers
- Avoid adding your own globals; import what you need instead
- `process.argv` is an array: `[nodePath, scriptPath, ...args]`
- `process.env.NODE_ENV` commonly switches development and production behaviour
- `process.exit(1)` signals failure to the shell; prefer letting the process end naturally when possible
? Why does `document.querySelector` fail in a Node script?
= `document` belongs to the browser's DOM, which Node does not have. Node's global object is `global` (or `globalThis`), and it provides `process` and modules instead of a page to query.
```js
// run: NODE_ENV=development node app.js Alice
const [, , name = "guest"] = process.argv;

console.log(`Hello, ${name}`);
console.log("Mode:", process.env.NODE_ENV ?? "production");
console.log("Node version:", process.version);
console.log("Heap used (MB):", (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(1));
console.log(typeof globalThis.setTimeout, typeof globalThis.window); // function undefined

process.on("exit", (code) => console.log(`Exiting with code ${code}`));
```

###### Modules and npm {p1}
> A module is a file that exports values so other files can import them, and npm is the package manager that downloads third-party modules. `package.json` records the project name, scripts and dependencies, while `package-lock.json` pins exact versions. Setting `"type": "module"` lets you use `import` and `export`. Never commit `node_modules`; anyone can rebuild it with `npm install`.
- `npm init -y` creates `package.json`; `npm install @hapi/hapi` adds a dependency.
- `"type": "module"` enables `import`/`export` syntax in `.js` files.
- ESM relative imports need the extension: `import { x } from "./util.js"`.
- `scripts` such as `"start": "node src/server.js"` run with `npm run start`.
- Add `node_modules` to `.gitignore`; commit `package-lock.json`.
- `devDependencies` (e.g. `nodemon`, `eslint`) are not needed in production.
- CommonJS is Node's older module system: `const x = require("./x")` and `module.exports = x`; it is the default when `"type"` is not set, and `.cjs`/`.mjs` force one system per file.
- Set up a linter with `npm init @eslint/config@latest` and add a `"lint": "eslint ./src"` script so the whole project follows one style guide.
```json
{
  "name": "bookshelf-api",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
  "dependencies": {
    "@hapi/hapi": "^21.3.0"
  }
}
```

###### Core Modules: fs, path, http and events {p1}
> Node ships useful modules that need no installation, loaded with the `node:` prefix. `fs` reads and writes files, `path` builds file paths that work on every operating system, `http` creates servers and clients and `events` provides the `EventEmitter` that many other objects build on. A back-end rarely needs more than these to get started, and frameworks such as hapi are built on `http`.
- `import { readFile, writeFile } from "node:fs/promises"` for promise-based file access.
- `path.join(import.meta.dirname, "data.json")` builds a path relative to the current file.
- `http.createServer((req, res) => ...)` creates a server; `res.end()` finishes the response.
- `EventEmitter` objects call listeners registered with `on` when they `emit` an event.
- `crypto.randomUUID()` creates unique ids for resources.
- Prefer promise-based APIs (`fs/promises`) over callbacks and `*Sync` functions.
| Module | Use |
| --- | --- |
| `node:fs/promises` | read and write files |
| `node:path` | join and resolve paths |
| `node:http` | HTTP server and client |
| `node:events` | event emitter |
| `node:crypto` | UUIDs, hashing |

```js
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const file = path.join(import.meta.dirname, "data.json");

await writeFile(file, JSON.stringify([{ id: randomUUID(), title: "Dune" }]));
const books = JSON.parse(await readFile(file, "utf8"));
console.log(books.length); // 1
```

###### Readable and Writable Streams {p1}
> A stream processes data piece by piece (in chunks) instead of loading it all into memory first. A readable stream, such as `fs.createReadStream` or an incoming HTTP request, emits `data` events with chunks and an `end` event when finished; a writable stream, such as `fs.createWriteStream` or an HTTP response, accepts chunks with `write()` and is closed with `end()`. Connecting them with `pipeline` moves data from source to destination while respecting backpressure, so a fast reader does not overflow a slow writer. The common mistake is reading a large file with `readFile` in a server, which holds the whole file in memory for every request.
- Streams emit events: `data`, `end`, `error` (readable) and `finish` (writable)
- `highWaterMark` sets the chunk size, e.g. `{ highWaterMark: 15 }` for 15 bytes
- Set `encoding: "utf8"` to receive strings instead of `Buffer` chunks
- `writable.write(chunk)` returns `false` when the buffer is full; wait for `drain` or use `pipeline`
- `pipeline(source, ...transforms, destination)` from `node:stream/promises` handles errors and cleanup
- `req` in `http.createServer` is readable and `res` is writable, so files can be piped straight to clients
? Why is streaming better than `readFile` for sending a 1 GB file to many clients?
= `readFile` loads the entire 1 GB into memory before sending, so many clients would multiply memory use and could crash the server. Streaming reads and sends the file in small chunks with backpressure, keeping memory low and starting the response immediately.
```js
import { createReadStream, createWriteStream } from "node:fs";
import { writeFile } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { Transform } from "node:stream";

await writeFile("input.txt", "streams move data in small chunks\n".repeat(3));

// Readable: log each chunk as it arrives
const reader = createReadStream("input.txt", { encoding: "utf8", highWaterMark: 32 });
reader.on("data", (chunk) => console.log("chunk:", JSON.stringify(chunk)));
reader.on("end", () => console.log("done reading"));

// Readable -> transform -> writable, with backpressure and error handling
const upper = new Transform({
  transform(chunk, _enc, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});
await pipeline(createReadStream("input.txt"), upper, createWriteStream("output.txt"));
console.log("output.txt written");
```

###### Environment Variables and Configuration {p1}
> Settings that change between your laptop and the server, such as the port, host or database password, should not be written in code. They are passed as environment variables and read through `process.env`, where every value is a string. This keeps secrets out of version control and lets the same code run anywhere. A `.env` file is convenient locally but must be listed in `.gitignore`.
- `process.env.PORT` is a string; convert with `Number(...)` and give a default.
- Run with `PORT=8080 node src/server.js` or `node --env-file=.env src/server.js` (Node 20.6+).
- Never commit `.env`; commit a template such as `.env.example`.
- Use different values for development and production.
- Fail at start-up if a required variable is missing.
- A server inside a VM must listen on `0.0.0.0`, which can also come from `HOST`.
```js
const port = Number(process.env.PORT ?? 9000);
const host = process.env.HOST ?? "localhost"; // use 0.0.0.0 on the VM

if (Number.isNaN(port)) {
  console.error("PORT must be a number");
  process.exit(1);
}
console.log(`Starting on ${host}:${port}`);
// run: HOST=0.0.0.0 PORT=8080 node src/server.js
```

###### Promises and async/await {p1}
> A promise stands for a result that will arrive later. `async` functions return promises, and `await` pauses the function until a promise finishes, so asynchronous code reads top to bottom. Errors become exceptions that you catch with `try/catch`. Independent tasks can run at the same time with `Promise.all`. A common mistake is forgetting `await`, which leaves you holding a promise instead of the value.
- `await` works inside `async` functions and at the top level of ES modules.
- `try/catch` around `await` handles rejected promises.
- `Promise.all([a(), b()])` runs tasks together and waits for all.
- Forgetting `await` gives a `Promise { <pending> }` instead of data.
- Never leave a promise without error handling; unhandled rejections crash the process.
- Use `async` handlers in web frameworks; they can return the response directly.
```js
import { readFile } from "node:fs/promises";

async function loadBooks() {
  try {
    const raw = await readFile("./books.json", "utf8");
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === "ENOENT") return []; // no file yet: start empty
    throw err;                            // anything else is a real problem
  }
}

const [books, notes] = await Promise.all([loadBooks(), readFile("./notes.txt", "utf8").catch(() => "")]);
console.log(books.length, notes.length);
```

##### Building a Web Service with Node.js {p1}
> This module builds the bookshelf RESTful API. You start with a plain `http` server to see what a framework hides, then use hapi for routing, read path parameters, query strings and JSON payloads, validate input, and return responses with consistent shapes and the right status codes. Each step ends with a runnable server you can call from Postman or curl.
- Core `http.createServer` handles every request in one callback; frameworks add routing.
- Route = method + path; read path params, query and JSON payload.
- Validate input and return 400 for bad requests, 404 for unknown resources.
- Return consistent JSON shapes with proper status codes.
- Keep data access, routes and handlers in separate files as the app grows.
- Start with an in-memory array; a database comes later.
```js
import Hapi from "@hapi/hapi";

const books = [];
const server = Hapi.server({ port: 9000, host: "0.0.0.0" });

server.route({
  method: "POST",
  path: "/books",
  handler: (request, h) => {
    const { title } = request.payload ?? {};
    if (!title) return h.response({ status: "fail", message: "title required" }).code(400);
    const book = { id: String(books.length + 1), title };
    books.push(book);
    return h.response({ status: "success", data: book }).code(201);
  },
});

await server.start();
```

###### A Plain Node HTTP Server {p1}
> `http.createServer` takes a handler that Node calls for every request with a request object and a response object. You inspect `req.method` and `req.url` to decide what to do, set the status and headers with `res.writeHead` and finish with `res.end`. It works, but you must parse URLs, read the body stream and write routing logic yourself, which is why frameworks exist. Always end the response, or the client waits forever.
- `req.method` and `req.url` identify the request; `res.writeHead(status, headers)` starts the response.
- `res.end(text)` sends the body and finishes; forgetting it hangs the client.
- The request body arrives as a stream of chunks that you collect and `JSON.parse`.
- Set `Content-Type: application/json` when sending JSON.
- `server.listen(port, host)` starts accepting connections.
- Routing with long `if` chains gets messy quickly.
```js
import http from "node:http";

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/hello") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ message: "Hello" }));
  }
  if (req.method === "POST" && req.url === "/echo") {
    let body = "";
    for await (const chunk of req) body += chunk; // read the body stream
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(body);
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Not found" }));
});

server.listen(9000, "localhost", () => console.log("http://localhost:9000"));
```

###### Routing with hapi {p1}
> hapi is a framework that maps a method and a path to a handler function. You create a server with a port and host, add routes with `server.route`, and start it. A handler receives the `request` and a response toolkit `h`; returning a value sends it as the response, and objects are converted to JSON automatically. Keeping routes in an array in their own file keeps `server.js` small.
- `Hapi.server({ port, host })` configures the server; `await server.start()` listens.
- `server.route({ method, path, handler })` registers one route; an array registers many.
- Returning an object from a handler sends JSON with status 200.
- `h.response(data).code(201)` sets the status; `.header(name, value)` sets a header.
- Unmatched URLs get a built-in 404 automatically.
- Split code: `routes.js` (paths), `handler.js` (logic) and `server.js` (start-up).
- A web framework handles routing, body parsing, errors and plugins so you write only handlers; popular Node choices are Express, hapi, Fastify and Koa, and hapi favours configuration and built-in features over middleware chains.
```js
// src/routes.js
import { getBooks, addBook } from "./handler.js";

export const routes = [
  { method: "GET", path: "/books", handler: getBooks },
  { method: "POST", path: "/books", handler: addBook },
];

// src/server.js
import Hapi from "@hapi/hapi";
import { routes } from "./routes.js";

const server = Hapi.server({ port: 9000, host: "localhost" });
server.route(routes);
await server.start();
console.log(`Server running at ${server.info.uri}`);
```

###### Path Parameters, Query and Payload {p1}
> A request carries data in three places. Path parameters identify a resource (`/books/{id}`), the query string filters or pages a list (`/books?name=dune`), and the payload (body) carries the data for creating or updating. hapi exposes them as `request.params`, `request.query` and `request.payload`. Everything in a path or query is a string, and a payload can be missing, so handle absent values defensively.
- Declare a parameter with braces: `path: "/books/{id}"`; read `request.params.id`.
- `{id?}` makes a parameter optional.
- Query strings are available as `request.query`, e.g. `?finished=true` gives `{ finished: "true" }`.
- `request.payload` is the parsed JSON body; it can be `null` when no body is sent.
- Convert types explicitly: `finished === "true"`, `Number(page)`.
- Look data up by id and return 404 when it does not exist.
```js
const books = [{ id: "1", title: "Dune", finished: true }];

server.route([
  {
    method: "GET",
    path: "/books",
    handler: (request) => {
      const { name, finished } = request.query;        // /books?name=dun&finished=true
      let result = books;
      if (name) result = result.filter((b) => b.title.toLowerCase().includes(name.toLowerCase()));
      if (finished !== undefined) result = result.filter((b) => b.finished === (finished === "true"));
      return { status: "success", data: { books: result } };
    },
  },
  {
    method: "GET",
    path: "/books/{id}",
    handler: (request, h) => {
      const book = books.find((b) => b.id === request.params.id);
      if (!book) return h.response({ status: "fail", message: "Book not found" }).code(404);
      return { status: "success", data: { book } };
    },
  },
]);
```

###### Validating Input and Returning Errors {p1}
> Never trust data from clients. Before saving anything, check that required fields exist, that values have the right types and that business rules hold, for example that `readPage` is not larger than `pageCount`. When validation fails, return a 4xx status with a clear message so the client developer can fix the request. Returning a 500 for a bad request is wrong, because the server did nothing wrong.
- Check required fields first: a missing `title` gives `400`.
- Check types and ranges: numbers must be numbers, not strings.
- Business rules produce 400 too, with a specific message.
- Unknown id on read, update or delete gives `404`.
- Use the same fail shape for every error: `{ status: "fail", message }`.
- Libraries such as Joi can declare validation rules, but plain checks work for small APIs.
```js
function validateBook(payload) {
  const { title, pageCount, readPage } = payload ?? {};
  if (!title) return "Please provide the book title";
  if (!Number.isInteger(pageCount) || pageCount < 1) return "pageCount must be a positive integer";
  if (!Number.isInteger(readPage) || readPage < 0) return "readPage must be zero or more";
  if (readPage > pageCount) return "readPage cannot be larger than pageCount";
  return null; // valid
}

const addBook = (request, h) => {
  const error = validateBook(request.payload);
  if (error) return h.response({ status: "fail", message: error }).code(400);
  // ...save the book
  return h.response({ status: "success" }).code(201);
};
```
? Why should a request with a missing required field return 400 rather than 500?
= A missing field is the client's mistake, so a 4xx code tells the client to fix the request, and 400 Bad Request with a clear message says exactly what is wrong. A 500 claims the server failed, which misleads clients and monitoring.

###### Same-Origin Policy and CORS in hapi {p1}
> Browsers enforce the same-origin policy: a page may only read responses from the same origin, meaning the same scheme, host and port. A front-end on `http://localhost:5173` calling an API on `http://localhost:9000` is therefore cross-origin, and the browser blocks the response unless the server sends CORS headers such as `Access-Control-Allow-Origin`. In hapi you enable this per route with `options: { cors: true }` or for every route with `routes: { cors: { origin: [...] } }` when creating the server. The common mistake is assuming CORS protects the API: it only restricts browsers, while curl, Postman and other servers ignore it, so it does not replace authentication.
- Origin = scheme + host + port; any difference makes a request cross-origin
- The browser sends the request but hides the response if the CORS header is missing
- Non-simple requests (JSON bodies, `PUT`, `DELETE`, custom headers) trigger an `OPTIONS` preflight, which hapi answers automatically when CORS is on
- `origin: ["*"]` allows any site; list exact origins for a private front-end
- Postman and curl are not browsers, so CORS errors appear only in the front-end
| Page origin | API origin | Same origin? |
| --- | --- | --- |
| `http://localhost:5173` | `http://localhost:9000` | No, different port |
| `https://app.example.com` | `https://app.example.com` | Yes |
| `http://example.com` | `https://example.com` | No, different scheme |

? Why does a request that works in Postman fail with a CORS error in the browser?
= Same-origin policy is enforced by browsers only. Postman sends the request directly, but the browser blocks the page from reading a cross-origin response unless the server returns CORS headers like `Access-Control-Allow-Origin`, so enable CORS on the server.
```js
import Hapi from "@hapi/hapi";

const server = Hapi.server({
  port: 9000,
  host: "localhost",
  routes: {
    cors: { origin: ["http://localhost:5173"] }, // allow the front-end for every route
  },
});

server.route({
  method: "GET",
  path: "/notes",
  handler: () => ({ status: "success", data: { notes: [] } }),
});

await server.start();
console.log(`Server running at ${server.info.uri}`);
// Response now includes: access-control-allow-origin: http://localhost:5173
```

###### Consistent Responses and CRUD for the Bookshelf API {p1}
> A predictable response shape makes an API easy to consume. A common choice is `{ status, message?, data? }`, where `status` is `success` or `fail` and the payload sits under `data`. Combine this with the right status codes and implement full CRUD: create with 201, read with 200, update and delete with 200, and 404 when the id does not exist. Generate unique ids on the server, and set timestamps such as `insertedAt` and `updatedAt` yourself.
- Success: `{ "status": "success", "data": { ... } }`; failure: `{ "status": "fail", "message": "..." }`.
- Create returns 201 and the new `bookId`; update and delete return 200.
- Generate ids with `crypto.randomUUID()` or a library like `nanoid`.
- Compute derived fields, e.g. `finished = pageCount === readPage`, on the server.
- Update via `PUT /books/{id}` replaces fields and refreshes `updatedAt`.
- Keep handlers small and put storage in its own module so a database can replace the array later.
| Action | Success | Failure |
| --- | --- | --- |
| Create | 201 `bookId` | 400 invalid input |
| Read one | 200 `book` | 404 not found |
| Update | 200 message | 400 invalid, 404 not found |
| Delete | 200 message | 404 not found |

```js
import { randomUUID } from "node:crypto";

const books = [];

export const addBook = (request, h) => {
  const { title, pageCount, readPage } = request.payload ?? {};
  if (!title) return h.response({ status: "fail", message: "Please provide the book title" }).code(400);
  const now = new Date().toISOString();
  const book = { id: randomUUID(), title, pageCount, readPage, finished: pageCount === readPage, insertedAt: now, updatedAt: now };
  books.push(book);
  return h.response({ status: "success", data: { bookId: book.id } }).code(201);
};

export const deleteBook = (request, h) => {
  const index = books.findIndex((b) => b.id === request.params.id);
  if (index === -1) return h.response({ status: "fail", message: "Book not found" }).code(404);
  books.splice(index, 1);
  return { status: "success", message: "Book deleted" };
};
```

##### Deploying Web Services on Google Cloud {p1}
> Deploying means running your API on a computer that is always on and reachable from the internet. On Google Cloud that computer is a Compute Engine virtual machine. This module walks through creating the VM, opening the port with a firewall rule, installing and starting the app, keeping it alive with a process manager and giving it a stable address.
- Create a VM, open the port via a firewall rule, SSH in.
- Install Node.js, copy the code, run `npm ci --omit=dev`.
- Listen on `0.0.0.0`, not `localhost`, or the world cannot reach it.
- Use a process manager such as pm2 or systemd to restart the app.
- Reserve a static external IP so the address does not change.
- Stop or delete the VM when finished, because running VMs are billed.
```bash
gcloud compute instances create api-vm --zone=asia-southeast2-a \
  --machine-type=e2-small --tags=api
gcloud compute firewall-rules create allow-api --allow=tcp:9000 --target-tags=api
gcloud compute ssh api-vm --zone=asia-southeast2-a
# on the VM
npm ci --omit=dev && npx pm2 start src/server.js --name api
```

###### Creating a Compute Engine VM {p1}
> A Compute Engine instance is a virtual machine with its own operating system, CPU, memory and disk. You choose a region and zone, a machine type (`e2-small` is enough for a small API) and a boot image such as Debian or Ubuntu. You can create it in the Cloud Console or with the `gcloud` command-line tool, which is repeatable and scriptable. Billing starts when the VM runs, so remember to stop it when you do not need it.
- Install and authenticate the CLI with `gcloud init`; choose a project.
- `gcloud compute instances create NAME --zone=ZONE --machine-type=TYPE` creates the VM.
- Pick a zone near your users; `asia-southeast2-a` is Jakarta.
- Network tags such as `--tags=api` let firewall rules target specific VMs.
- `gcloud compute instances list` shows state and external IP.
- `gcloud compute instances stop NAME` pauses billing for CPU; delete the VM to remove all cost.
- First create a Google Cloud account with a billing account (new accounts get free trial credit), create a project and enable the Compute Engine API.
```bash
gcloud auth login
gcloud config set project my-project-id

gcloud compute instances create api-vm \
  --zone=asia-southeast2-a \
  --machine-type=e2-small \
  --image-family=debian-12 --image-project=debian-cloud \
  --tags=api

gcloud compute instances list
# NAME    ZONE               MACHINE_TYPE  EXTERNAL_IP    STATUS
# api-vm  asia-southeast2-a  e2-small      34.101.0.10    RUNNING
```

###### Publishing the Project to GitHub {p1}
> The simplest way to move code from your computer to a VM is through a Git repository on GitHub: you push from your machine and `git clone` (later `git pull`) on the VM. This needs Git installed locally, a local repository with the project committed, a GitHub account, and a remote repository linked with `git remote add origin`. A `.gitignore` must exclude `node_modules` and `.env` before the first commit, since dependencies are reinstalled on the VM and secrets must never be published. The common mistake is pushing to a private repository and then failing to clone it on the VM without credentials; use a public repository for practice or set up a deploy key.
- Install Git and set `user.name` and `user.email` once with `git config --global`
- `git init`, `git add .`, `git commit -m "..."` creates the local history
- Create an empty repository on GitHub (no README, so histories do not conflict)
- `git remote add origin <url>` links local and remote; `git push -u origin main` uploads
- GitHub no longer accepts account passwords over HTTPS; use a personal access token, SSH key or `gh auth login`
- On the VM: `git clone <url>` the first time and `git pull` for updates
? Why must `node_modules` and `.env` be excluded before the first commit?
= `node_modules` is large and reproducible from `package.json` and the lockfile, so it should not be committed. `.env` contains secrets like keys and passwords, and once committed they live in Git history forever, so add both to `.gitignore` before the first commit.
```bash
# on your computer, inside the project folder
git config --global user.name "Alice Doe"
git config --global user.email "alice@example.com"

printf "node_modules/\n.env\n" > .gitignore
git init -b main
git add .
git commit -m "Notes API with hapi"

git remote add origin https://github.com/alice/notes-app-back-end.git
git push -u origin main

# later, on the VM
git clone https://github.com/alice/notes-app-back-end.git
```

###### Firewall Rules, SSH and a Static IP {p1}
> By default a VPC network blocks incoming traffic except SSH, so a new API on port 9000 is unreachable until you add a firewall rule that allows TCP on that port to VMs with your network tag. You connect to the VM with `gcloud compute ssh`, which manages keys for you. The external IP of a VM changes when it restarts unless you reserve a static address, which matters because clients and DNS depend on a stable address. Opening only the ports you need limits exposure.
- `gcloud compute firewall-rules create allow-api --allow=tcp:9000 --target-tags=api` opens the port.
- A rule applies only to VMs carrying the matching `--target-tags`.
- Avoid `--source-ranges=0.0.0.0/0` for ports that do not need to be public, such as databases or SSH where you can restrict.
- `gcloud compute ssh api-vm --zone=ZONE` opens a shell on the VM.
- Reserve an address: `gcloud compute addresses create api-ip --region=REGION` and attach it to the VM.
- Reserved addresses not attached to a running VM are billed; release unused ones.
```bash
gcloud compute firewall-rules create allow-api \
  --allow=tcp:9000 --target-tags=api --direction=INGRESS

gcloud compute addresses create api-ip --region=asia-southeast2
gcloud compute addresses describe api-ip --region=asia-southeast2 --format="value(address)"

# attach the reserved address to the VM's network interface
gcloud compute instances delete-access-config api-vm --zone=asia-southeast2-a \
  --access-config-name="external-nat"
gcloud compute instances add-access-config api-vm --zone=asia-southeast2-a \
  --access-config-name="external-nat" --address=34.101.0.99
```

###### Installing Node.js and Running the App on the VM {p1}
> Inside the VM you install Node.js, bring your code over and start it. The code can come from `git clone`, and `npm ci --omit=dev` installs exactly the locked production dependencies. The app must read its port from the environment and listen on `0.0.0.0`; listening on `localhost` accepts only connections from the VM itself, so the internet cannot reach it even with the firewall open. Test from your computer with `curl http://EXTERNAL_IP:9000/books`.
- Install Node with the NodeSource script or `nvm`; check with `node -v`.
- Get the code with `git clone` and run `npm ci --omit=dev`.
- Set `HOST=0.0.0.0` and `PORT=9000` for the server.
- `localhost` or `127.0.0.1` means "only this machine".
- Verify from outside with `curl` or Postman using the VM's external IP.
- If the request times out, check firewall rule, tag, port and bind address in that order.
- Other common failures: `EADDRINUSE` means the port is taken (stop the old process), `Cannot find module` means `npm ci` was skipped, and a crash on start usually shows its cause in the terminal or `pm2 logs`.
```bash
# on the VM, after: gcloud compute ssh api-vm --zone=asia-southeast2-a
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs git
node -v    # v20.x

git clone https://github.com/example/bookshelf-api.git
cd bookshelf-api
npm ci --omit=dev

HOST=0.0.0.0 PORT=9000 node src/server.js
# from your own computer:
# curl http://34.101.0.99:9000/books
```
? Why does a server listening on `localhost` stay unreachable from the internet even with an open firewall?
= `localhost` (127.0.0.1) is the loopback interface, which accepts only connections from the same machine. The server must listen on `0.0.0.0` (or the VM's internal IP) to accept connections arriving through the network interface.

###### Keeping the Service Alive with pm2 or systemd {p1}
> A process started in an SSH session dies when you log out or when the app crashes. A process manager keeps it running in the background, restarts it after a crash and, if configured, starts it again after a reboot. pm2 is easy for Node apps; systemd is built into most Linux distributions and needs no extra install. Either way, send logs somewhere you can read them.
- `pm2 start src/server.js --name api` runs the app in the background and restarts it on crash.
- `pm2 startup` and `pm2 save` bring the app back after a VM reboot.
- `pm2 logs api` and `pm2 status` show output and health.
- A systemd unit with `Restart=always` achieves the same without pm2.
- Pass environment variables through pm2 or the unit's `Environment=` lines.
- To deploy a new version: `git pull`, `npm ci --omit=dev`, then `pm2 restart api`.
```bash
sudo npm install -g pm2

HOST=0.0.0.0 PORT=9000 pm2 start src/server.js --name api
pm2 status
pm2 logs api --lines 20

pm2 startup        # prints a command to run with sudo
pm2 save           # remember the process list for reboots

# deploy an update
git pull && npm ci --omit=dev && pm2 restart api
```

##### Consuming and Testing RESTful APIs with Postman {p1}
> Postman is a desktop and web tool that sends HTTP requests and shows responses, so you can test an API without writing a client app. This module covers composing requests and organising them into collections, using environment variables for different servers, writing JavaScript tests that check responses and running a whole collection as a regression test of the API.
- Collections group requests; environments hold variables like `{{baseUrl}}`.
- Tests run JavaScript after the response using the `pm` object.
- Test status code, body shape and headers.
- Run a collection to regression-test the whole API.
- Keep the same collection for local and deployed servers by switching environments.
- Export collections to share them with a team or commit them to git.
```js
// Postman "Tests" tab
pm.test("created", () => pm.response.to.have.status(201));
pm.test("returns the new book", () => {
  const body = pm.response.json();
  pm.expect(body.status).to.eql("success");
  pm.expect(body.data).to.have.property("id");
  pm.environment.set("bookId", body.data.id);
});
```

###### Sending Requests and Organising Collections {p1}
> A Postman request has a method, a URL, optional query parameters, headers and a body. For a JSON API choose the `raw` body type with JSON, and Postman sets `Content-Type: application/json`. Saving requests into a collection, with folders per resource, gives you a living description of the API that anyone can run. Inspect the status code, response time, headers and pretty-printed body to learn how the server behaves.
- Choose the method, enter the URL and press Send.
- Install the Postman desktop app (or use the web version with its agent); the UI has a sidebar for collections and environments, a request builder (method, URL, Params, Headers, Body, Tests tabs) and a response pane.
- Body tab, `raw`, type `JSON` for POST and PUT payloads.
- Query params in the Params tab are appended to the URL as `?key=value`.
- Save requests into a collection with folders such as `Books`.
- Name requests by intent: "Add book", "Get book by id", "Delete unknown id".
- Add example responses to document both success and error cases.
```http
POST {{baseUrl}}/books
Content-Type: application/json

{
  "title": "Dune",
  "pageCount": 412,
  "readPage": 100
}
```

###### Environments and Variables {p1}
> Hard-coding `http://localhost:9000` in every request makes switching to the cloud server painful. Postman variables written as `{{name}}` are replaced at send time with values from the active environment, so one collection serves the Local and Production environments. Variables can also be set by scripts, which lets one request pass data, such as a new id, to the next. Keep secrets in environment variables, not in saved request URLs.
- Create environments such as Local (`baseUrl = http://localhost:9000`) and Cloud (`baseUrl = http://34.101.0.99:9000`).
- Use `{{baseUrl}}` in URLs and `{{bookId}}` in paths.
- `pm.environment.set("bookId", value)` stores a value from a script.
- `pm.environment.get("bookId")` reads it in later requests.
- Variable scopes narrow from global to collection to environment to local; the narrowest wins.
- Select the environment in the top right before running requests.
| Variable | Local | Cloud |
| --- | --- | --- |
| `baseUrl` | `http://localhost:9000` | `http://34.101.0.99:9000` |
| `bookId` | set by the create test | set by the create test |

```http
GET {{baseUrl}}/books/{{bookId}}
Accept: application/json
```

###### Writing Tests with the pm Object {p1}
> The Tests tab runs JavaScript after the response arrives. `pm.test` defines a named test with assertions written with `pm.expect` or `pm.response.to`, and Postman shows pass or fail for each. Good tests check the status code first, then the shape of the body and finally important values or headers. Test the failure cases too, such as a 400 for a missing title and a 404 for an unknown id.
- `pm.response.to.have.status(201)` checks the code; `pm.response.code` gives the number.
- `pm.response.json()` parses the body for assertions.
- `pm.expect(body.data).to.have.property("bookId")` and `.to.eql(...)` compare values.
- `pm.response.headers.get("Content-Type")` reads headers.
- `pm.response.responseTime` can enforce a speed limit, e.g. `below(500)`.
- Each `pm.test` should check one clear thing so failures are easy to read.
```js
pm.test("status is 201", () => pm.response.to.have.status(201));

pm.test("content type is JSON", () => {
  pm.expect(pm.response.headers.get("Content-Type")).to.include("application/json");
});

pm.test("body has success status and bookId", () => {
  const body = pm.response.json();
  pm.expect(body.status).to.eql("success");
  pm.expect(body.data.bookId).to.be.a("string");
  pm.environment.set("bookId", body.data.bookId);
});

pm.test("responds quickly", () => pm.expect(pm.response.responseTime).to.be.below(500));
```

###### Running a Collection for Regression Testing {p1}
> The Collection Runner sends every request in a collection in order and reports which tests passed. Because earlier requests can set variables for later ones, you can script a full flow: create a book, read it, update it, delete it and check that reading it again returns 404. Run the collection after each change to catch regressions, and run it against the deployed server to confirm the deployment works. The Postman CLI or Newman can run the same collection in CI.
- Order requests to follow a realistic flow: create, read, update, delete, read again.
- Pass ids between requests with environment variables set in test scripts.
- Include negative cases: invalid body gives 400, unknown id gives 404.
- Run against Local first, then Cloud, by switching environment.
- Reset or clean data so the run can be repeated.
- `newman run collection.json -e cloud.json` runs it from the terminal or CI.
```bash
npm install -g newman

newman run bookshelf.postman_collection.json \
  -e cloud.postman_environment.json

# output summary (example)
# iterations  1  | requests 6 | test-scripts 6 | assertions 14 | failed 0
```

#### Becoming a Google Cloud Engineer {p2} {#course-becoming-a-google-cloud-engineer}
> Hands-on use of Google Cloud: compute, data, networking, monitoring, IAM and deployment. Afterwards you can deploy and operate applications on Google Cloud with gcloud. (Intermediate level.)
- The course covers Compute Engine, Cloud Storage, Cloud SQL, VPC, Cloud Logging and Monitoring, IAM.
- Learn by doing with gcloud and the console, then move every repeated step into scripts or Terraform.
- **Projects:** a first project deploying on Google Cloud and a final project implementing a complete cloud solution.
- Operate with least privilege, monitoring and automation.
- Pick the most managed service that fits the workload: Cloud Run before GKE, GKE before raw VMs.
- Costs follow usage, so label resources, set budgets and delete what you no longer need.
? When would you pick Cloud Run over Compute Engine?
= Choose Cloud Run for stateless HTTP containers where you want no servers to manage, automatic scaling including to zero and per-request billing. Choose Compute Engine when you need full OS control, custom software or licensing, stateful long-running processes or special hardware.

##### Introduction to Google Cloud Engineering {p2}
> This module covers the scaffolding every other service sits on: the resource hierarchy, projects, enabled APIs, and the tools used to talk to them. You will rarely build anything useful before you understand where resources live and who pays for them. The sub-topics move from structure (hierarchy, projects) to tooling (gcloud, Cloud Shell) to governance (organization policies).
- Resources live in a hierarchy: organization, folders, projects, resources.
- A project is the unit of billing, API enablement, quotas and IAM boundaries.
- Every service API must be enabled in a project before it can be called.
- gcloud, Cloud Shell, the console and client libraries are four front ends to the same REST APIs.
- Regions and zones decide latency, price, availability and data residency.
- Organization policies and folders enforce guardrails across many projects at once.
| Concept | Scope | Typical use |
| --- | --- | --- |
| Organization | Whole company | Root IAM, organization policies |
| Folder | Team or environment | Group projects, inherit policy |
| Project | One workload and environment | Billing, APIs, resources |
| Region and zone | Physical location | Latency, resilience, residency |
```bash
gcloud organizations list
gcloud projects create demo-app-dev-001 --folder=123456789012
gcloud billing projects link demo-app-dev-001 --billing-account=AAAAAA-BBBBBB-CCCCCC
gcloud projects list --filter="parent.id=123456789012"
```

###### Cloud Computing, Its History and How Google Cloud Works {p2}
> Cloud computing delivers computing resources (servers, storage, databases, networking, software) over the internet on demand, with pay-as-you-go pricing. It grew out of decades of ideas: mainframe time-sharing in the 1960s, virtualization that let one physical server run many virtual machines, then public clouds from the mid-2000s (Amazon Web Services in 2006, Google App Engine in 2008, followed by Compute Engine and the wider Google Cloud). Google Cloud runs on the same global infrastructure as Google Search and YouTube: data centers grouped into regions and zones, joined by Google's private fiber network, with edge locations close to users. You interact with it through the console, Cloud Shell, the `gcloud` CLI, client libraries and REST APIs.
- Essential traits: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- Service models: IaaS (Compute Engine), PaaS (App Engine), SaaS (Workspace), serverless (Cloud Run, Cloud Functions).
- Virtualization is the technology that made pooling and fast provisioning possible.
- Every action, whether from the console or the CLI, ends up as a call to a Google Cloud API.
- Google's private backbone carries traffic between regions instead of the public internet.
- The Google Cloud console is the web UI; Cloud Shell is a browser terminal with `gcloud` preinstalled; the mobile app shows status and alerts.
| Year | Milestone |
| --- | --- |
| 1960s | Time-sharing on mainframes |
| 2000s | Server virtualization becomes mainstream |
| 2006 | First large public IaaS services |
| 2008 | Google App Engine (PaaS) launches |
| 2012 onwards | Compute Engine and the full Google Cloud platform |
? Which essential cloud trait lets you add servers for a sale and remove them afterwards?
= **Rapid elasticity**: resources scale out on demand during the sale and scale back in afterwards, so you pay only for what you used.
```bash
# The same API, three front ends: console, Cloud Shell, and the gcloud CLI on your laptop
gcloud info --format="value(config.account,config.project)"
gcloud compute regions list --format="table(name,status)" --limit=5
# The underlying REST call that gcloud makes for you
curl -s -H "Authorization: Bearer $(gcloud auth print-access-token)" \
  "https://compute.googleapis.com/compute/v1/projects/$(gcloud config get-value project)/regions" | head -20
```

###### Resource Hierarchy and Projects {p2}
> The resource hierarchy is a tree: an organization contains folders, folders contain projects, and projects contain the actual resources such as VMs and buckets. IAM policies and organization policies set on a node are inherited by everything beneath it. A project has three identifiers: a human name, a globally unique project ID that cannot change, and a numeric project number. A common mistake is putting all environments in one project, which makes quotas, billing and permissions impossible to separate cleanly.
- Use one project per environment per workload, for example `shop-prod` and `shop-dev`.
- The project ID is permanent and globally unique, so choose it carefully.
- Deleted projects enter a 30 day pending-deletion state before they are gone for good.
- Billing is linked per project to a billing account; unlinking stops paid services.
- Labels are key-value tags used for cost reports and filtering.
- Quotas are enforced per project, which is another reason to split environments.
- Inheritance only adds access downward; you cannot remove an inherited allow from below.
| Level | Can hold | Inherits from |
| --- | --- | --- |
| Organization | Folders, projects | Nothing |
| Folder | Folders, projects | Organization, parent folders |
| Project | Resources | Folder chain |
? Why is one project per environment safer than one shared project?
= Separate projects isolate IAM, quotas, billing and networking, so dev permissions or a test mistake cannot touch production resources and costs are clearly attributed per environment.
```bash
# create a project, tag it, and see its identifiers
gcloud projects create shop-dev-4821 --name="Shop Dev" \
  --labels=env=dev,team=checkout
gcloud projects describe shop-dev-4821 \
  --format="value(projectId,projectNumber,lifecycleState)"
# deleting is reversible for 30 days
gcloud projects delete shop-dev-4821
gcloud projects undelete shop-dev-4821
```

###### gcloud CLI, Cloud Shell and Configurations {p2}
> gcloud is the command-line client for Google Cloud and Cloud Shell is a free browser terminal that already has it installed and authenticated. Commands follow a consistent pattern of group, subgroup, verb and flags, such as `gcloud compute instances list`. Named configurations store an account, project and default region so you can switch contexts with one command. The classic mistake is running a command against the wrong project because the active configuration was never checked.
- `gcloud auth login` authenticates you; `gcloud auth application-default login` creates credentials for local code using client libraries.
- `gcloud config configurations create` and `activate` switch between account and project bundles.
- Set defaults with `gcloud config set compute/region` to avoid repeating flags.
- `--format` (json, yaml, value, table) and `--filter` shape output for scripting.
- `--project` overrides the active project for a single command.
- `gcloud help` and `--help` show flags; add `--impersonate-service-account` to test as another identity.
- Cloud Shell gives a persistent 5 GB home directory but the VM itself is ephemeral.
```bash
gcloud auth login
gcloud config configurations create prod
gcloud config set account alice@example.com
gcloud config set project shop-prod-9921
gcloud config set compute/region asia-southeast2
gcloud config configurations activate dev     # switch back
gcloud config list                            # always check before destructive commands
gcloud compute instances list --format="table(name,zone,status)"
```

###### Free Trial, Billing Accounts, Budgets and the Pricing Calculator {p2}
> New users start with the Free Trial, a credit (USD 300 for 90 days) usable on most services, and the Free Tier, a set of monthly allowances that stay free after the trial, such as an e2-micro VM in some US regions, 5 GB of Cloud Storage and Cloud Run and Cloud Functions request quotas. Paid services need a Cloud Billing account linked to the project; one billing account can pay for many projects. A budget compares actual or forecast spend with an amount and sends alerts at thresholds, but it does not stop spending. Before building, estimate cost with the Google Cloud Pricing Calculator. The common surprise is a forgotten resource that keeps billing after the trial ends.
- Signing up needs a Google account and a payment method for identity verification; no charge happens until you upgrade.
- After the trial, resources stop unless you upgrade to a paid billing account.
- Link projects with `gcloud billing projects link`; Billing Account User lets someone attach projects.
- Budgets can cover a whole billing account, chosen projects, services or labels.
- Alert thresholds such as 50, 90 and 100 percent go to billing admins by email or to Pub/Sub for automation.
- The Pricing Calculator needs region, machine type, hours, storage and egress; save and share the estimate.
| Offer | Duration | What it covers |
| --- | --- | --- |
| Free Trial | 90 days | USD 300 credit on most services |
| Free Tier | Ongoing | Monthly free usage limits per product |
| Pricing Calculator | Before you build | Estimate of monthly cost |
? Does a budget alert at 100 percent stop resources from running?
= No. Budget alerts only notify you (by email or Pub/Sub) at the thresholds; resources keep running and charges continue unless you stop them or automate a response.
```bash
gcloud billing accounts list
gcloud billing projects link shop-dev-4821 --billing-account=AAAAAA-BBBBBB-CCCCCC
gcloud billing projects describe shop-dev-4821 --format="value(billingEnabled)"
gcloud billing budgets create --billing-account=AAAAAA-BBBBBB-CCCCCC \
  --display-name="shop-dev-monthly" --budget-amount=50USD \
  --filter-projects=projects/shop-dev-4821 \
  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9 --threshold-rule=percent=1.0
```

###### Enabling APIs and Service Usage {p2}
> Almost every Google Cloud product is exposed as an API such as `compute.googleapis.com`, and it is disabled by default in a new project. Enabling it lets the project call the service and start being billed for use. The Service Usage API lists what is on, and organization policy can restrict which APIs may be enabled. A common first error is "API has not been used in project before or it is disabled", which is fixed by enabling the API and waiting a minute.
- Enable with `gcloud services enable <api>`; list with `gcloud services list --enabled`.
- Enabling an API does not by itself cost money; using billable resources does.
- Some APIs enable dependencies automatically.
- Disable unused APIs to reduce attack surface.
- API errors mentioning `PERMISSION_DENIED` can mean disabled API or missing IAM role; check both.
- Terraform and deployment scripts should enable APIs explicitly as their first step.
```bash
gcloud services list --available --filter="name:run OR name:sql" --limit=5
gcloud services enable run.googleapis.com sqladmin.googleapis.com \
  artifactregistry.googleapis.com cloudbuild.googleapis.com
gcloud services list --enabled --format="value(config.name)"
```

###### Regions, Zones and Organization Policies {p2}
> A region is a geographic area such as asia-southeast2 (Jakarta) and each region has multiple zones, which are independent failure domains. Putting replicas in different zones survives a data center failure, and using multiple regions survives a regional outage. Organization policies are constraints applied from the hierarchy, such as restricting resource locations or forbidding service account key creation. Choose the region near your users and check that required services and prices exist there.
- Zonal resources (VMs, disks) live in one zone; regional ones (subnets, regional MIGs) span zones; global ones (VPC, HTTP load balancer) span the world.
- Cross-region traffic costs money and adds latency.
- `constraints/gcp.resourceLocations` limits where data may be stored.
- `constraints/iam.disableServiceAccountKeyCreation` blocks long-lived keys.
- Organization policies are inherited and can be overridden only where allowed.
- Dry-run mode shows what a policy would block before enforcing it.
| Scope | Example resources | Survives zone outage |
| --- | --- | --- |
| Zonal | VM, persistent disk | No |
| Regional | Subnet, regional MIG, Cloud SQL HA | Yes |
| Global | VPC network, global load balancer | Yes |
```bash
gcloud compute zones list --filter="region:asia-southeast2"
gcloud resource-manager org-policies enable-enforcement \
  constraints/iam.disableServiceAccountKeyCreation --project=shop-prod-9921
```

##### Compute Services on Google Cloud {p2}
> Google Cloud offers a ladder of compute options that trade control for convenience: Compute Engine VMs, managed instance groups, GKE for Kubernetes, Cloud Run for containers and Cloud Functions for event code. Choosing the right rung decides how much you patch, scale and pay for. The sub-topics start at VMs and climb toward fully managed serverless, ending with a decision guide.
- The more managed the service, the less you operate and the less you control.
- VMs suit lift-and-shift, special OS needs and long-running stateful software.
- Instance templates plus managed instance groups give autoscaling and auto-healing.
- Cloud Run scales containers to zero and bills per request time.
- Cloud Functions runs single-purpose event code.
- Spot VMs and committed use discounts reduce cost when the workload allows.
| Service | You manage | Scales to zero | Best for |
| --- | --- | --- | --- |
| Compute Engine | OS, runtime, app | No | Custom or legacy workloads |
| GKE | Cluster workloads | Partly (Autopilot) | Complex microservices |
| Cloud Run | Container image | Yes | Stateless HTTP services |
| Cloud Functions | Function code | Yes | Event handlers |
```bash
gcloud compute instances create web-1 --zone=asia-southeast2-a \
  --machine-type=e2-small --image-family=debian-12 --image-project=debian-cloud
gcloud run deploy hello --image=us-docker.pkg.dev/cloudrun/container/hello \
  --region=asia-southeast2 --allow-unauthenticated
```

###### Compute Engine VMs: Machine Types, Disks and Startup Scripts {p2}
> A Compute Engine VM is a virtual machine with a chosen machine family, boot disk image and network interface. Machine types such as e2-standard-2 fix vCPU and memory, while custom types let you pick exact values. Persistent disks survive VM deletion only if you disable auto-delete, and startup scripts run on every boot through instance metadata. The usual mistake is installing software by hand over SSH, which cannot be reproduced when the VM is replaced.
- Families: E2 for cost-effective general use, N2 and C3 for performance, M for memory, A and G for GPUs.
- Boot disk images come from families such as `debian-12`; pin a specific image for reproducibility.
- Disk types: pd-standard, pd-balanced, pd-ssd; snapshots back them up incrementally.
- Startup scripts via `--metadata-from-file=startup-script=` run as root on each boot.
- Service accounts attached to the VM grant API access without key files.
- Network tags attach firewall rules to VMs.
- Stopping a VM stops compute billing but disks still cost money.
```bash
cat > startup.sh <<'EOF'
#!/bin/bash
apt-get update && apt-get install -y nginx
echo "Hello from $(hostname)" > /var/www/html/index.html
EOF
gcloud compute instances create web-1 --zone=asia-southeast2-a \
  --machine-type=e2-small --tags=http-server \
  --image-family=debian-12 --image-project=debian-cloud \
  --boot-disk-size=20GB --boot-disk-type=pd-balanced \
  --metadata-from-file=startup-script=startup.sh \
  --service-account=app-sa@shop-prod-9921.iam.gserviceaccount.com --scopes=cloud-platform
```

###### Instance Templates and Managed Instance Groups {p2}
> An instance template is an immutable description of a VM, and a managed instance group (MIG) keeps N identical VMs running from it. A MIG provides autoscaling on CPU or load balancer utilization, autohealing through health checks, and rolling updates when you change the template. Because VMs are interchangeable and replaceable, they must not hold unique state. The common mistake is forgetting a health check, so a hung VM is never replaced.
- Templates cannot be edited; create a new one and roll it out.
- Autoscaler policies: target CPU utilization, load balancing capacity, custom metrics, schedules.
- Autohealing recreates instances that fail a health check.
- Regional MIGs spread VMs across zones for resilience.
- Rolling update settings `--max-surge` and `--max-unavailable` control rollout speed.
- Set a cool-down period so new VMs can start before metrics are read.
? Why can instance templates not be edited in place?
= Templates are immutable so that every instance created from one is identical and MIG updates are predictable and reversible. To change configuration you create a new template and roll it out to the group with a rolling update.
```bash
gcloud compute instance-templates create web-tpl \
  --machine-type=e2-small --metadata-from-file=startup-script=startup.sh
gcloud compute instance-groups managed create web-mig \
  --template=web-tpl --size=2 --zone=asia-southeast2-a
gcloud compute instance-groups managed set-autoscaling web-mig \
  --zone=asia-southeast2-a --max-num-replicas=5 --target-cpu-utilization=0.6
gcloud compute health-checks create http web-hc --port=80 --request-path=/
gcloud compute instance-groups managed update web-mig --zone=asia-southeast2-a \
  --health-check=web-hc --initial-delay=120
gcloud compute instance-groups managed rolling-action start-update web-mig \
  --zone=asia-southeast2-a --version=template=web-tpl-v2
```

###### Spot VMs and Pricing Models {p2}
> Google Cloud sells the same compute under different pricing models: on-demand, sustained use discounts that apply automatically, committed use discounts for one or three years, and Spot VMs. Spot VMs are up to around 60 to 91 percent cheaper but can be preempted at any time with a 30 second warning and have no maximum runtime. They suit fault-tolerant batch work such as rendering or data processing. A frequent mistake is running a database or a single-instance web server on Spot.
- Spot VMs replace the older preemptible VMs and drop the 24 hour limit.
- Handle the shutdown signal and checkpoint work to storage.
- Mix Spot and on-demand nodes in a MIG or GKE node pool for resilience.
- Committed use discounts trade flexibility for a lower price on steady load.
- Rightsizing recommendations flag oversized VMs.
- Billing export to BigQuery reveals where money goes.
| Model | Discount | Risk |
| --- | --- | --- |
| On-demand | None | None |
| Committed use | Large for 1 or 3 years | Pay even if unused |
| Spot | Deepest | Preempted any time |
```bash
gcloud compute instances create batch-1 --zone=asia-southeast2-a \
  --machine-type=e2-standard-4 \
  --provisioning-model=SPOT --instance-termination-action=STOP \
  --metadata=shutdown-script='#!/bin/bash
echo "preempted" | gsutil cp - gs://my-demo-bucket-12345/preempt.txt'
```

###### Containers: GKE and Cloud Run {p2}
> Containers package an app with its dependencies, and Google Cloud offers two main places to run them. Cloud Run runs a stateless container behind an HTTPS URL, scales from zero to many instances on request load and bills per use. GKE runs full Kubernetes, with Autopilot managing nodes for you and Standard giving node control. Choose Cloud Run for simple HTTP services and GKE when you need many cooperating services, custom networking or stateful workloads.
- Cloud Run needs the container to listen on the `PORT` environment variable.
- Concurrency sets how many requests one instance handles at once (default 80).
- Min instances avoid cold starts; max instances cap cost.
- Revisions are immutable and traffic can be split between them.
- GKE Autopilot bills per pod resource request; Standard bills per node.
- Cloud Run jobs run containers to completion for batch tasks.
- Cloud Run instances are stateless; use Cloud Storage or a database for state.
| Question | Cloud Run | GKE |
| --- | --- | --- |
| Operational effort | Very low | Medium to high |
| Long-lived connections and daemons | Limited | Fully supported |
| Cost when idle | Zero | Cluster fee or nodes |
```bash
gcloud run deploy api --image=asia-southeast2-docker.pkg.dev/shop-prod-9921/app/api:1.0 \
  --region=asia-southeast2 --min-instances=1 --max-instances=20 \
  --concurrency=80 --memory=512Mi
gcloud container clusters create-auto shop-cluster --region=asia-southeast2
gcloud container clusters get-credentials shop-cluster --region=asia-southeast2
kubectl get pods
```

###### App Engine: A Fully Managed App Platform {p2}
> App Engine is Google Cloud's platform as a service: you upload source code with an `app.yaml` file and Google builds, runs, scales and load-balances it, with no servers or containers to manage. The standard environment runs supported runtimes (Node.js, Python, Java, Go, PHP, Ruby) in sandboxes that start fast and scale to zero; the flexible environment runs your app in containers on VMs for custom needs but always keeps at least one instance. Every deploy creates a version, and traffic can be split between versions. Each project has one App Engine application whose region cannot be changed later, so choose it carefully.
- Deploy a Node.js app with `gcloud app deploy`; it runs `npm start` unless `entrypoint` says otherwise.
- The app must listen on the `PORT` environment variable.
- `app.yaml` sets runtime, instance class, scaling limits and environment variables.
- Standard scales to zero; flexible bills for running VMs even when idle.
- Versions allow instant rollback and traffic splitting by percentage.
- Services split a large app into parts, each with its own `app.yaml`.
- For new container-based work, Cloud Run is usually preferred; App Engine stays simple for code-only deploys.
| Environment | Runs as | Scales to zero | Startup |
| --- | --- | --- | --- |
| Standard | Sandboxed runtime | Yes | Seconds |
| Flexible | Container on VM | No | Minutes |
? Why must you pick the App Engine region carefully?
= An App Engine application's region is chosen once and cannot be changed later for that project. It affects latency for users and where data lives, and must match the location of other resources like the database.
```yaml
# app.yaml for a Node.js app in the standard environment
runtime: nodejs22
instance_class: F1
env_variables:
  NODE_ENV: production
automatic_scaling:
  min_instances: 0
  max_instances: 5
  target_cpu_utilization: 0.65
# deploy:  gcloud app create --region=asia-southeast2   (once per project)
#          gcloud app deploy && gcloud app browse
```

###### Cloud Functions and Choosing a Compute Option {p2}
> Cloud Functions runs a single function in response to an event such as an HTTP request, a Pub/Sub message or a Cloud Storage upload. Second generation functions are built on Cloud Run, so they share its scaling and timeout model. You pick a compute service by asking how much control you need, whether the work is request driven, and how spiky the load is. The common mistake is choosing the most powerful option, such as Kubernetes, for a task that a function would solve in twenty lines.
- A function has one entry point and one trigger.
- Event-driven triggers include Pub/Sub, Cloud Storage and Eventarc.
- Keep functions small and stateless, and reuse clients outside the handler for warm starts.
- Cold starts add latency on the first request after idle.
- Use secrets from Secret Manager instead of environment variables for credentials.
- Decision order: Cloud Run or Functions first, GKE if orchestration is needed, VMs only if required.
- OCR example: a function triggered by an image upload calls the Cloud Vision API `text_detection` and writes the recognised text to another bucket or a database.
```python
# main.py - a Cloud Storage triggered function (2nd gen)
import functions_framework

@functions_framework.cloud_event
def on_upload(cloud_event):
    data = cloud_event.data
    print(f"New file {data['name']} in bucket {data['bucket']}")

# deploy with:
# gcloud functions deploy on-upload --gen2 --runtime=python312 \
#   --region=asia-southeast2 --trigger-bucket=my-demo-bucket-12345 --entry-point=on_upload
```

##### Data Services on Google Cloud {p2}
> Google Cloud has managed stores for objects, relational rows, documents and analytics, and each is optimized for a different access pattern. Picking correctly matters more than tuning, because migrating data later is expensive. This module walks through Cloud Storage, Cloud SQL, Firestore and BigQuery, then how to protect and secure data.
- Match the store to the access pattern: objects, transactions, documents or analytics.
- Managed services handle backups, patching and replication for you.
- Prefer private IP connections and IAM over public endpoints and passwords.
- BigQuery is a serverless warehouse; Cloud SQL is for OLTP applications.
- Always plan backups, retention and a tested restore.
- Location choices are permanent for many services, so decide early.
| Service | Model | Typical use |
| --- | --- | --- |
| Cloud Storage | Objects | Files, images, backups, data lake |
| Cloud SQL | Relational (MySQL, PostgreSQL, SQL Server) | App databases |
| Firestore | Documents | Mobile and web app data with realtime sync |
| BigQuery | Columnar warehouse | Analytics, reporting |
```bash
gcloud storage buckets create gs://my-demo-bucket-12345 --location=asia-southeast2
gcloud sql instances list
bq query --use_legacy_sql=false 'SELECT 1 AS ok'
```

###### Cloud Storage: Buckets, Classes and Signed URLs {p2}
> Cloud Storage keeps objects in buckets that have a globally unique name, a location and a default storage class. Classes (Standard, Nearline, Coldline, Archive) trade lower storage price for higher access cost and minimum storage duration. Lifecycle rules move or delete objects automatically. For temporary access without making a bucket public, you issue a signed URL that carries an expiring signature.
- Location types: region, dual-region, multi-region.
- Use uniform bucket-level access so IAM alone controls permissions.
- Lifecycle rules transition objects to colder classes after N days or delete them.
- Object versioning keeps older generations to recover from overwrites.
- Public access prevention blocks accidental exposure.
- Signed URLs expire; keep durations short.
- Bucket names cannot contain secrets because they are visible in URLs.
| Class | Min duration | Use |
| --- | --- | --- |
| Standard | None | Hot data |
| Nearline | 30 days | Monthly access |
| Coldline | 90 days | Quarterly access |
| Archive | 365 days | Long-term retention |
```bash
gcloud storage buckets create gs://my-demo-bucket-12345 \
  --location=asia-southeast2 --uniform-bucket-level-access \
  --public-access-prevention
cat > lifecycle.json <<'EOF'
{"rule": [{"action": {"type": "SetStorageClass", "storageClass": "NEARLINE"},
           "condition": {"age": 30}}]}
EOF
gcloud storage buckets update gs://my-demo-bucket-12345 --lifecycle-file=lifecycle.json
gcloud storage sign-url gs://my-demo-bucket-12345/report.pdf \
  --duration=1h --impersonate-service-account=app-sa@shop-prod-9921.iam.gserviceaccount.com
```

###### Persistent Disk: Block Storage for VMs {p2}
> Persistent Disk is the durable block storage behind Compute Engine VMs: it is network-attached, so the data lives independently of the VM and can outlive it, be resized while in use, and be backed up with snapshots. Zonal disks live in one zone; regional disks replicate synchronously across two zones for higher availability. Types trade price for performance, from standard HDD to balanced and SSD, and Hyperdisk lets you set throughput and IOPS separately. Local SSD is faster but physically attached and erased when the VM stops, so it only suits scratch data. Formatting and mounting a new disk inside the VM is a step people often forget.
- Types: pd-standard (HDD, cheap), pd-balanced (default), pd-ssd (low latency), pd-extreme and Hyperdisk for demanding databases.
- Performance scales with disk size and the VM's vCPU count.
- Resize online with `gcloud compute disks resize`, then grow the filesystem inside the VM.
- Snapshots are incremental and global; snapshot schedules automate backups.
- A disk can attach read-write to one VM or read-only to many.
- Disks are encrypted at rest by default; customer-managed keys are optional.
| Disk | Location | Survives VM deletion | Best for |
| --- | --- | --- | --- |
| Zonal persistent disk | One zone | Yes, if not auto-deleted | General VM storage |
| Regional persistent disk | Two zones | Yes | HA databases |
| Local SSD | On the host | No | Caches, scratch |
? What happens to Local SSD data when the VM is stopped?
= It is lost. Local SSD is physically attached and ephemeral, so the data does not survive stopping, preemption or deletion of the VM; use it only for scratch or cache data.
```bash
gcloud compute disks create data-1 --size=100GB --type=pd-balanced --zone=asia-southeast2-a
gcloud compute instances attach-disk web-1 --disk=data-1 --zone=asia-southeast2-a
# inside the VM: format once, then mount
gcloud compute ssh web-1 --zone=asia-southeast2-a --command \
  "sudo mkfs.ext4 -F /dev/sdb && sudo mkdir -p /mnt/data && sudo mount /dev/sdb /mnt/data"
gcloud compute resource-policies create snapshot-schedule daily-snap \
  --region=asia-southeast2 --daily-schedule --start-time=18:00 --max-retention-days=14
gcloud compute disks add-resource-policies data-1 --resource-policies=daily-snap \
  --zone=asia-southeast2-a
```

###### Cloud SQL: High Availability, Backups and Private IP {p2}
> Cloud SQL runs MySQL, PostgreSQL or SQL Server and handles patching, backups and failover. High availability adds a standby in another zone that takes over automatically, while read replicas scale reads. Automated backups and point-in-time recovery protect from mistakes. Prefer a private IP in your VPC and connect with the Cloud SQL Auth Proxy so you never open the database to the internet.
- HA is a regional configuration (`--availability-type=REGIONAL`); ZONAL has no standby.
- Enable automated backups and point-in-time recovery for production.
- Maintenance windows control when patching happens.
- Read replicas offload reporting queries but replicate asynchronously.
- The Cloud SQL Auth Proxy uses IAM and TLS instead of IP allow lists.
- Size connections carefully; many serverless instances can exhaust the connection limit, so use pooling.
- Deletion protection prevents accidental removal.
```bash
gcloud sql instances create app-db --database-version=POSTGRES_16 \
  --tier=db-custom-2-7680 --region=asia-southeast2 \
  --availability-type=REGIONAL --backup-start-time=18:00 \
  --enable-point-in-time-recovery --network=app-vpc --no-assign-ip \
  --deletion-protection
gcloud sql databases create shop --instance=app-db
cloud-sql-proxy shop-prod-9921:asia-southeast2:app-db --port=5432
```

###### Cloud Spanner: Globally Distributed Relational Database {p2}
> Cloud Spanner is a fully managed relational database that scales horizontally: it keeps the SQL, schemas and ACID transactions of a traditional database while spreading data across many servers and, optionally, many regions. It provides strong (external) consistency worldwide using Google's TrueTime clocks, and up to 99.999 percent availability in multi-region configurations. Capacity is set in nodes or processing units and can be changed without downtime. Spanner costs more than Cloud SQL, so it is the right choice only when a single database instance cannot keep up or when you need consistent writes across regions.
- Regional instances replicate across three zones; multi-region instances span several regions.
- Primary keys should avoid monotonically increasing values (such as timestamps) to prevent hotspots.
- Interleaved tables store child rows next to their parent for fast joins.
- Supports GoogleSQL and a PostgreSQL interface.
- Scale by adding processing units; no sharding logic in the application.
- Typical users: global financial ledgers, inventory, gaming and large SaaS back ends.
| Need | Cloud SQL | Spanner |
| --- | --- | --- |
| Scale | Vertical, one primary | Horizontal |
| Regions | One region (plus replicas) | One or many |
| Availability SLA | 99.95% (HA) | Up to 99.999% |
| Cost | Lower | Higher |
? Why is an auto-incrementing primary key a problem in Spanner?
= Spanner splits data into ranges by primary key, and monotonically increasing keys send every new row to the end of the key space, so all writes hit one split (a hotspot). Use UUIDs, bit-reversed sequences or a hashed prefix to spread writes.
```bash
gcloud spanner instances create shop-spanner --config=regional-asia-southeast2 \
  --description="Shop" --processing-units=100
gcloud spanner databases create orders --instance=shop-spanner \
  --ddl='CREATE TABLE Orders (OrderId STRING(36) NOT NULL, UserId STRING(36), Total NUMERIC) PRIMARY KEY (OrderId)'
gcloud spanner databases execute-sql orders --instance=shop-spanner \
  --sql="SELECT COUNT(*) FROM Orders"
```

###### Firestore: Document Database with Realtime Listeners {p2}
> Firestore stores JSON-like documents in collections and scales automatically without servers to manage. Queries are indexed, so only queries backed by an index are allowed, and results always come from an index rather than a scan. Realtime listeners push changes to clients, which is why it is popular for mobile and web apps. Security rules or IAM control access, and a bad data model, such as deeply nested arrays, is the typical mistake.
- Data model: collection, document, subcollection.
- Single-field indexes are automatic; composite indexes must be declared.
- Documents have a 1 MiB size limit.
- Native mode supports realtime listeners and offline caches.
- Transactions and batched writes give atomic multi-document updates.
- Billing is per read, write and delete, so avoid listening to huge collections.
- Design for reads: denormalize data you query together.
```python
from google.cloud import firestore

db = firestore.Client()
ref = db.collection("events").document("evt1")
ref.set({"title": "Cloud Meetup", "seats": 50, "city": "Jakarta"})

# query using the automatic single-field index
for doc in db.collection("events").where("city", "==", "Jakarta").stream():
    print(doc.id, doc.to_dict())

# realtime listener
def on_change(snapshots, changes, read_time):
    for s in snapshots:
        print("updated:", s.to_dict())
ref.on_snapshot(on_change)
```

###### Cloud Bigtable: Wide-Column NoSQL at Scale {p2}
> Cloud Bigtable is a fully managed wide-column NoSQL database built for very large tables (terabytes to petabytes) with single-digit millisecond reads and writes at high throughput. Data is stored in rows sorted by a single row key, grouped into column families, and every cell can keep several timestamped versions. There are no joins or secondary indexes, so the row key design decides performance: related rows should sit together, and writes should spread across the key space to avoid hotspots. It suits time series, IoT, financial ticks and personalization data, and it is compatible with the HBase API.
- Throughput scales roughly linearly with the number of nodes; autoscaling can adjust them.
- Row key example: `sensor#42#2026-01-15T10:00` keeps one sensor's readings together in time order.
- Avoid keys that start with a timestamp, which send all writes to one node.
- Replication across clusters in different zones or regions adds availability.
- Query with the `cbt` CLI, client libraries or GoogleSQL for Bigtable.
- Use BigQuery for ad hoc analytics; Bigtable is for fast key-based access.
? Why does a row key that starts with the current timestamp create a hotspot?
= Bigtable stores rows sorted by row key, so keys starting with the current time make all new writes land on the same node at the end of the range, overloading it. Lead with a well-distributed field, such as a device id, before the timestamp.
```bash
gcloud bigtable instances create iot-bt --display-name="IoT" \
  --cluster-config=id=iot-c1,zone=asia-southeast2-a,nodes=1
cbt -instance=iot-bt createtable readings
cbt -instance=iot-bt createfamily readings m
cbt -instance=iot-bt set readings "sensor#42#2026-01-15T10:00" m:temp=27.5
cbt -instance=iot-bt read readings prefix="sensor#42#"
```

###### BigQuery: Partitioning, Clustering and Cost {p2}
> BigQuery is a serverless columnar data warehouse where you write SQL and Google provisions the compute. On-demand pricing charges for the bytes your query scans, so reading fewer columns and rows directly cuts the bill. Partitioning splits a table by date or integer range and clustering sorts data within partitions, letting queries skip unneeded blocks. The classic mistake is `SELECT *` on a huge table without a partition filter.
- Columnar storage means selecting fewer columns scans less data.
- Partition by an ingestion or event date and require a partition filter.
- Cluster by columns often used in filters, such as user_id.
- A dry run (`--dry_run`) shows the bytes a query would process without running it.
- Use `LIMIT` carefully; it does not reduce bytes scanned on non-clustered tables.
- Slot reservations offer flat-rate pricing for heavy users.
- Load data free from Cloud Storage; streaming inserts cost extra.
```sql
CREATE TABLE shop.orders (
  order_id STRING,
  user_id STRING,
  total NUMERIC,
  created_at TIMESTAMP
)
PARTITION BY DATE(created_at)
CLUSTER BY user_id
OPTIONS (require_partition_filter = TRUE);

-- scans only one day and one column group
SELECT user_id, SUM(total) AS spend
FROM shop.orders
WHERE DATE(created_at) = "2026-01-15"
GROUP BY user_id;
```

###### Pub/Sub: Asynchronous Messaging {p2}
> Pub/Sub is a fully managed, global messaging service that decouples the systems that produce events from the systems that process them. Publishers send messages to a topic; each subscription attached to the topic receives a copy and delivers it to its subscribers, either by pull (the consumer asks) or push (Pub/Sub calls an HTTPS endpoint). A message is redelivered until it is acknowledged, so consumers must be idempotent. Pub/Sub absorbs traffic spikes, fans out one event to many services, and feeds streaming pipelines into Dataflow and BigQuery.
- Topic: where messages are published; subscription: a named stream of those messages for one consumer group.
- Delivery is at least once by default; exactly-once delivery can be enabled on pull subscriptions.
- The acknowledgement deadline is how long a subscriber has before the message is redelivered.
- Dead-letter topics catch messages that keep failing.
- Ordering keys keep related messages in order when needed.
- Messages are retained up to 7 days by default for unacknowledged delivery.
? Why must a Pub/Sub subscriber be safe to run twice on the same message?
= Pub/Sub guarantees at-least-once delivery, so a message can be delivered more than once, for example after a missed acknowledgement deadline or a retry. An idempotent subscriber produces the same result on repeats, avoiding duplicate charges or records.
```bash
gcloud pubsub topics create orders
gcloud pubsub subscriptions create orders-email --topic=orders --ack-deadline=30
gcloud pubsub topics publish orders --message='{"order_id": "A-1042", "total": 125000}'
gcloud pubsub subscriptions pull orders-email --auto-ack --limit=5
```

###### Dataproc and Dataflow: Processing Big Data {p2}
> Large datasets need distributed processing, and Google Cloud offers two managed engines. Dataproc runs Apache Spark and Hadoop clusters that start in about 90 seconds, so existing Spark jobs move to the cloud with little change and clusters can be deleted after each job to save money. Dataflow runs Apache Beam pipelines serverlessly: you write one pipeline for batch or streaming data and Dataflow provisions and autoscales the workers. A typical streaming design reads events from Pub/Sub, transforms them in Dataflow and writes results to BigQuery. Choose Dataproc for existing Spark or Hadoop code, Dataflow for new pipelines and streaming.
- Dataproc: ephemeral clusters per job, Spot workers for cost, data kept in Cloud Storage rather than HDFS.
- Dataproc Serverless runs Spark batches without managing a cluster.
- Dataflow: Apache Beam SDK (Java, Python, Go), autoscaling, exactly-once processing for streams.
- Windowing groups streaming events by time, for example per minute.
- Dataflow templates launch common pipelines, such as Pub/Sub to BigQuery, without code.
- Both write to BigQuery, Cloud Storage and Bigtable.
| Need | Choose |
| --- | --- |
| Existing Spark or Hadoop jobs | Dataproc |
| New batch or streaming pipelines | Dataflow |
| SQL analytics on the results | BigQuery |
? A team has hundreds of existing Spark jobs. Which service lets them move fastest?
= **Dataproc**, the managed Spark and Hadoop service, which runs existing Spark jobs with few or no changes. Dataflow would require rewriting them in Apache Beam.
```python
# Dataflow (Apache Beam): count orders per minute from Pub/Sub into BigQuery
import apache_beam as beam
from apache_beam.options.pipeline_options import PipelineOptions
from apache_beam.transforms import window
import json

opts = PipelineOptions(streaming=True, project="my-project-id", region="asia-southeast2",
                       runner="DataflowRunner", temp_location="gs://my-demo-bucket-12345/tmp")
with beam.Pipeline(options=opts) as p:
    (p
     | beam.io.ReadFromPubSub(topic="projects/my-project-id/topics/orders")
     | beam.Map(lambda b: json.loads(b))
     | beam.WindowInto(window.FixedWindows(60))
     | beam.Map(lambda o: ("orders", 1))
     | beam.CombinePerKey(sum)
     | beam.Map(lambda kv: {"metric": kv[0], "count": kv[1]})
     | beam.io.WriteToBigQuery("my-project-id:shop.orders_per_minute",
                               schema="metric:STRING,count:INTEGER"))
```

##### Networking Services on Google Cloud {p2}
> Networking decides which workloads can talk to each other and to the internet. Google Cloud VPC networks are global and subnets are regional, which differs from many other clouds. This module builds the picture from the VPC and firewall to NAT, load balancing, DNS and hybrid connectivity.
- Custom-mode VPC with explicit subnets beats the default network for production.
- Firewall rules are stateful and priority-ordered; implied deny ingress.
- Cloud NAT lets private VMs reach the internet.
- Cloud VPN or Interconnect link to on-premises.
- HTTP(S) load balancer is global with a single anycast IP.
- Private connectivity to Google APIs keeps traffic off the public internet.
| Component | Purpose |
| --- | --- |
| VPC and subnets | Private address space |
| Firewall rules | Allow or deny traffic by tags or service accounts |
| Cloud NAT | Outbound internet for private VMs |
| Load balancer | Distribute inbound traffic |
| Cloud DNS | Managed name resolution |
| VPN and Interconnect | Link to on-premises |
```bash
gcloud compute networks list
gcloud compute firewall-rules list --format="table(name,network,direction,priority)"
```

###### VPC Networks, Subnets and Routes {p2}
> A VPC network is a global virtual network, and each subnet inside it is bound to one region with an IP range in CIDR notation. VMs in different regions of the same VPC can reach each other over internal IPs without extra setup. Auto-mode networks create a subnet in every region with fixed ranges, which collide easily with your on-premises ranges. Custom mode lets you plan non-overlapping ranges.
- Plan CIDR ranges that do not overlap with other VPCs or on-premises networks.
- Subnet primary ranges can be expanded but not shrunk.
- Routes decide next hops; the default route points to the internet gateway.
- Private Google Access lets VMs without external IPs reach Google APIs.
- VPC peering and Shared VPC connect networks and projects.
- Delete the default network in new production projects.
- Alias IP ranges support GKE pods and services.
| Mode | Subnets | Recommendation |
| --- | --- | --- |
| Auto | One per region, automatic | Experiments only |
| Custom | You define | Production |
```bash
gcloud compute networks create app-vpc --subnet-mode=custom
gcloud compute networks subnets create app-sub --network=app-vpc \
  --range=10.10.0.0/24 --region=asia-southeast2 \
  --enable-private-ip-google-access
gcloud compute networks subnets expand-ip-range app-sub \
  --region=asia-southeast2 --prefix-length=23
gcloud compute routes list --filter="network:app-vpc"
```

###### Firewall Rules and Network Tags {p2}
> VPC firewall rules allow or deny traffic to and from VM interfaces, and they are stateful, so a reply to an allowed connection is permitted automatically. Every network has implied rules: deny all ingress and allow all egress at the lowest priority. A rule is defined by direction, priority (lower number wins), source or destination, protocol and port, and a target defined by network tag or service account. Prefer service account targets since tags can be changed by anyone with edit rights on a VM.
- Priority runs 0 to 65535 with the lowest number evaluated first.
- Use source ranges narrowly; avoid `0.0.0.0/0` except for public web ports.
- SSH through Identity-Aware Proxy uses range `35.235.240.0/20` instead of public SSH.
- Target by service account for stronger identity-based control.
- Enable firewall rules logging when auditing.
- Hierarchical firewall policies apply across folders and organizations.
? What is allowed by default if you create no firewall rules at all?
= The VPC has implied rules: all egress is allowed and all ingress is denied. Without your own rules nothing from outside, including other VMs in the VPC, can reach instances, while they can still connect outward. (The default network adds some extra pre-populated ingress rules.)
```bash
gcloud compute firewall-rules create allow-http \
  --network=app-vpc --direction=INGRESS --priority=1000 \
  --action=ALLOW --rules=tcp:80,tcp:443 \
  --source-ranges=0.0.0.0/0 --target-tags=http-server
gcloud compute firewall-rules create allow-iap-ssh \
  --network=app-vpc --allow=tcp:22 --source-ranges=35.235.240.0/20
gcloud compute ssh web-1 --zone=asia-southeast2-a --tunnel-through-iap
```

###### Cloud NAT and Private Access {p2}
> VMs without external IP addresses cannot reach the internet by themselves, which is good for security but breaks package downloads. Cloud NAT is a managed regional service attached to a Cloud Router that gives those VMs outbound access with shared external IPs. It does not allow unsolicited inbound connections. For Google APIs specifically, Private Google Access is cheaper and keeps traffic internal.
- Cloud NAT needs a Cloud Router in the same region and VPC.
- It is software defined, with no appliance to manage.
- Auto-allocated IPs are simplest; reserve static IPs when partners require allow-listing.
- Enable NAT logging to debug dropped connections.
- Port exhaustion appears as intermittent outbound failures under heavy load.
- Private Service Connect exposes managed services on internal IPs.
```bash
gcloud compute routers create r1 --network=app-vpc --region=asia-southeast2
gcloud compute routers nats create nat1 --router=r1 \
  --region=asia-southeast2 --auto-allocate-nat-external-ips \
  --nat-all-subnet-ip-ranges --enable-logging
```

###### Load Balancing {p2}
> Google Cloud load balancers distribute traffic across backends such as instance groups, serverless NEGs and buckets. The global external Application Load Balancer exposes one anycast IP, terminates TLS at Google's edge and routes by URL, so users enter Google's network near them. Network load balancers handle raw TCP and UDP. A load balancer is built from parts: forwarding rule, target proxy, URL map, backend service and health check, and a misconfigured health check or firewall rule is the usual reason backends are marked unhealthy.
- Application (layer 7) balancers route by host and path; network (layer 4) balancers pass TCP and UDP.
- Health checks need a firewall rule allowing Google probe ranges `130.211.0.0/22` and `35.191.0.0/16`.
- Managed certificates provide automatic HTTPS.
- Cloud CDN caches content at the edge when enabled on a backend.
- Cloud Armor adds WAF and DDoS rules.
- Serverless NEGs let Cloud Run sit behind the load balancer.
| Type | Layer | Scope |
| --- | --- | --- |
| External Application | 7 | Global or regional |
| Internal Application | 7 | Regional, private |
| External Network | 4 | Regional |
| Internal Network | 4 | Regional, private |
```bash
gcloud compute health-checks create http hc --port=80
gcloud compute backend-services create web-be --protocol=HTTP \
  --health-checks=hc --global
gcloud compute backend-services add-backend web-be --global \
  --instance-group=web-mig --instance-group-zone=asia-southeast2-a
gcloud compute url-maps create web-map --default-service=web-be
gcloud compute target-http-proxies create web-proxy --url-map=web-map
gcloud compute forwarding-rules create web-fr --global \
  --target-http-proxy=web-proxy --ports=80
```

###### Cloud DNS, VPN and Interconnect {p2}
> Cloud DNS hosts public and private DNS zones on Google's infrastructure, with private zones resolving only inside chosen VPCs. To connect to an on-premises data center you use Cloud VPN, which sends encrypted traffic over the public internet, or Interconnect, a dedicated or partner physical link with higher bandwidth and lower latency. HA VPN gives a 99.99 percent SLA when configured with two tunnels. Use Cloud Router with BGP to exchange routes dynamically rather than maintaining static routes.
- Public zones serve internet names; private zones resolve internal names such as `db.internal.example.com`.
- HA VPN requires two tunnels and BGP sessions for the SLA.
- Interconnect is dedicated (10 or 100 Gbps) or partner (flexible smaller sizes).
- Interconnect traffic is not encrypted by default; add MACsec or VPN over it if required.
- Cloud Router advertises subnet routes to the on-premises router.
- Overlapping CIDR ranges break routing.
| Option | Bandwidth | Path | Encrypted |
| --- | --- | --- | --- |
| Cloud VPN | Up to 3 Gbps per tunnel | Public internet | Yes |
| Partner Interconnect | 50 Mbps to 50 Gbps | Provider network | No |
| Dedicated Interconnect | 10 or 100 Gbps | Direct fiber | No |
```bash
gcloud dns managed-zones create internal-zone --dns-name=internal.example.com. \
  --visibility=private --networks=app-vpc --description="Private zone"
gcloud dns record-sets create db.internal.example.com. --zone=internal-zone \
  --type=A --ttl=300 --rrdatas=10.10.0.5
gcloud compute vpn-gateways create ha-vpn --network=app-vpc --region=asia-southeast2
```

###### Cloud CDN: Caching at the Edge {p2}
> Cloud CDN caches content at Google's edge locations around the world so users download it from a nearby point instead of from your backend. It is enabled on a backend service or backend bucket of the global external Application Load Balancer, so it needs no separate setup beyond that load balancer. Responses are cached according to `Cache-Control` headers and the cache mode, and the cache key decides which requests share an entry. Serving cached content lowers latency, backend load and egress cost. Caching personalized responses by mistake, or forgetting to invalidate after a deploy, are the common problems.
- Works with instance groups, Cloud Run (serverless NEGs) and Cloud Storage backend buckets.
- Cache modes: `CACHE_ALL_STATIC` (default), `USE_ORIGIN_HEADERS` and `FORCE_CACHE_ALL`.
- `Cache-Control: public, max-age=3600` makes a response cacheable for an hour.
- Never cache responses containing user data; send `Cache-Control: private` for them.
- Invalidate a path with `gcloud compute url-maps invalidate-cdn-cache` after updating content.
- Signed URLs or signed cookies protect cached private content.
- Monitor the cache hit ratio; a low ratio means headers or cache keys need tuning.
? Why must personalized API responses send Cache-Control private?
= Otherwise the CDN or a shared proxy may cache one user's personal response and serve it to other users, leaking private data. `Cache-Control: private` (or `no-store`) means only the user's own browser may cache it.
```bash
gcloud compute backend-buckets create static-be --gcs-bucket-name=my-demo-bucket-12345 --enable-cdn
gcloud compute backend-services update web-be --global --enable-cdn \
  --cache-mode=CACHE_ALL_STATIC --default-ttl=3600
gcloud compute url-maps invalidate-cdn-cache web-map --path="/static/*" --async
```

##### Cloud Monitoring and Logging {p2}
> Operating on Google Cloud means seeing what your system is doing. Cloud Logging stores logs, Cloud Monitoring stores metrics and drives dashboards and alerts, and together with Trace and Error Reporting they form the observability suite. The sub-topics cover gathering signals, querying them, turning them into alerts and recording who did what.
- Logs describe events; metrics describe numbers over time; traces follow a request across services.
- The Ops Agent ships VM logs and metrics; managed services send them automatically.
- Log Router sinks export logs to Cloud Storage, BigQuery or Pub/Sub.
- Log-based metrics turn log patterns into charts and alerts.
- Uptime checks verify external availability.
- Audit logs record admin and data access.
| Signal | Tool | Question answered |
| --- | --- | --- |
| Logs | Cloud Logging | What happened? |
| Metrics | Cloud Monitoring | How much, how fast? |
| Traces | Cloud Trace | Where is the latency? |
| Errors | Error Reporting | Which exceptions are new? |
```bash
gcloud logging read 'severity>=ERROR' --limit=5 --format="value(timestamp,textPayload)"
gcloud monitoring dashboards list
```

###### Cloud Logging: Queries, Router and Sinks {p2}
> Cloud Logging collects logs from Google services, VMs through the Ops Agent, and applications writing to stdout on Cloud Run and GKE. You query with the Logging query language, filtering on resource type, severity and payload fields. The Log Router receives every entry and applies sinks that route copies to destinations such as BigQuery for analysis or Cloud Storage for retention. Logs not stored in a bucket you retain are deleted after the bucket's retention, 30 days for the default bucket.
- Entries have a resource, severity, timestamp and payload (text or JSON).
- Write JSON to stdout so fields become searchable.
- Sinks match with a filter and send to a bucket, BigQuery dataset, Pub/Sub or Cloud Storage.
- Exclusion filters drop noisy logs to save cost.
- Log buckets have configurable retention, and `_Required` audit logs are kept 400 days.
- Sink writer identities need permission on the destination.
- Log volume is billed per GiB ingested.
```bash
gcloud logging read \
  'resource.type="gce_instance" AND severity>=ERROR' \
  --limit=10 --format=json
gcloud logging sinks create err-sink \
  storage.googleapis.com/my-log-bucket --log-filter='severity>=ERROR'
# grant the sink's writer identity access to the destination bucket
gcloud logging sinks describe err-sink --format="value(writerIdentity)"
```

###### Cloud Monitoring: Metrics, Ops Agent and Dashboards {p2}
> Cloud Monitoring collects metrics such as CPU utilization from every Google service automatically. VMs need the Ops Agent to report memory, disk and application metrics, since the hypervisor cannot see inside the guest. Metrics are time series identified by a type, a resource and labels, and you build dashboards on top with MQL or PromQL. Custom metrics let your code report business numbers such as orders per minute.
- The Ops Agent replaces the older Stackdriver agents and collects logs and metrics.
- Metric types look like `compute.googleapis.com/instance/cpu/utilization`.
- Labels split a metric into series, so avoid high-cardinality labels.
- Metrics scopes let one project view metrics from several others.
- Log-based metrics count matching log lines or extract values from them.
- Managed Service for Prometheus collects Prometheus metrics on GKE.
? Why can the hypervisor not report a VM's memory usage?
= The hypervisor allocates memory to the VM but cannot see how the guest operating system uses it for processes, cache and buffers. Only an agent inside the guest, such as the Ops Agent, can read and report real memory usage.
```bash
curl -sSO https://dl.google.com/cloudagents/add-google-cloud-ops-agent-repo.sh
sudo bash add-google-cloud-ops-agent-repo.sh --also-install
gcloud logging metrics create checkout_errors \
  --description="Checkout errors" \
  --log-filter='resource.type="cloud_run_revision" AND jsonPayload.event="checkout_failed"'
```

###### Alerting, Uptime Checks and SLOs {p2}
> An alerting policy watches a metric condition and notifies channels such as email, Slack or PagerDuty when it is true for a set duration. Uptime checks probe a public endpoint from several regions and feed an alert when it fails. Good alerts are symptom based, such as error rate or latency, not cause based, such as CPU at 80 percent. Service Level Objectives (SLOs) express a reliability target, and the error budget tells you how much failure you can still spend.
- Always include a duration, so a single spike does not page someone.
- Alert on user-visible symptoms; use dashboards for causes.
- Notification channels and documentation text help the on-call engineer.
- Uptime checks verify DNS, TLS and HTTP from multiple locations.
- Burn-rate alerts on an SLO page you before the budget is gone.
- Too many alerts cause fatigue; every page should need action.
| Concept | Meaning | Example |
| --- | --- | --- |
| SLI | Measured indicator | Fraction of requests under 300 ms |
| SLO | Target for the SLI | 99.5 percent over 30 days |
| Error budget | Allowed failure | 0.5 percent of requests |
```yaml
# policy.yaml - alert when the uptime check fails for 5 minutes
displayName: Website down
combiner: OR
conditions:
  - displayName: Uptime check failing
    conditionThreshold:
      filter: >-
        metric.type="monitoring.googleapis.com/uptime_check/check_passed"
        AND resource.type="uptime_url"
      comparison: COMPARISON_GT
      thresholdValue: 1
      duration: 300s
      aggregations:
        - alignmentPeriod: 60s
          perSeriesAligner: ALIGN_NEXT_OLDER
          crossSeriesReducer: REDUCE_COUNT_FALSE
          groupByFields: ["resource.label.*"]
notificationChannels: []
```

###### Audit Logs and Troubleshooting {p2}
> Cloud Audit Logs record who did what, where and when. Admin Activity logs are always on and free, System Event logs record Google-initiated changes, and Data Access logs, which record reads of data, must be enabled and can be large. They are essential for security investigations and compliance. When troubleshooting, start with the audit log to see recent changes, then correlate with metrics and application logs.
- Admin Activity logs cover configuration changes such as creating a VM.
- Data Access logs are disabled by default for most services (BigQuery's are on).
- Each entry has `protoPayload.authenticationInfo.principalEmail` and `methodName`.
- Route audit logs to a separate project's bucket to protect them from tampering.
- Use Error Reporting and Cloud Trace to follow application errors and latency.
- Correlate by `trace` field to link logs of one request.
```bash
gcloud logging read \
  'logName:"cloudaudit.googleapis.com%2Factivity" AND protoPayload.methodName:"setIamPolicy"' \
  --limit=5 --format="table(timestamp,protoPayload.authenticationInfo.principalEmail)"
```

###### Error Reporting, Cloud Trace and Cloud Profiler {p2}
> Three more tools in Google Cloud's operations suite help with application problems. Error Reporting scans logs and reported exceptions, groups identical stack traces into one error, counts occurrences and notifies you when a new error appears. Cloud Trace records how long each request spends in every service and call, shown as a waterfall of spans, so you can see which step is slow. Cloud Profiler continuously samples CPU time and memory allocation in production with very low overhead and shows which functions consume the most. Together with logs and metrics they let you go from "users see errors" to the exact line and slow call.
- Error Reporting works automatically for Cloud Run, App Engine and Cloud Functions when stack traces are written to logs.
- Errors can be marked acknowledged or resolved; a resolved error that comes back reopens.
- Trace data comes from OpenTelemetry or built-in instrumentation; Cloud Run and App Engine add some traces automatically.
- Trace latency reports compare distributions before and after a release.
- Profiler supports Go, Java, Node.js and Python with an agent started in code.
- Flame graphs in Profiler show which call stacks use the most CPU or memory.
| Tool | Answers | Data source |
| --- | --- | --- |
| Error Reporting | Which exceptions are new or frequent? | Logs and the API |
| Cloud Trace | Where is a request slow? | Spans from instrumentation |
| Cloud Profiler | Which code uses CPU and memory? | Continuous sampling |
? A request takes 3 seconds but CPU is low. Which tool shows where the time goes?
= **Cloud Trace**, which shows the latency of each span in a request, revealing time spent waiting on downstream calls, databases or other services. Low CPU suggests the request is waiting rather than computing.
```python
# Python service: report a handled error and start the profiler
import googlecloudprofiler
from google.cloud import error_reporting

googlecloudprofiler.start(service="checkout", service_version="1.4.0")   # continuous profiling
errors = error_reporting.Client(service="checkout")

def charge(order):
    try:
        return payment_gateway.charge(order)
    except Exception:
        errors.report_exception()      # grouped and counted in Error Reporting
        raise
```

##### Identity and Access Management on Google Cloud {p2}
> IAM answers one question: who can do what on which resource. A principal (user, group, service account) is bound to a role, which is a set of permissions, on a resource, and the binding is stored in an allow policy. Policies inherit down the hierarchy, so a role on a folder applies to every project inside it. The sub-topics cover roles, service accounts, keyless authentication and ongoing review.
- Policies inherit from organization to folder to project to resource.
- Prefer predefined roles; create custom roles for exact needs.
- Attach service accounts to VMs rather than distributing key files.
- Impersonation and Workload Identity avoid long-lived keys.
- Audit policies with IAM Recommender.
- Grant roles to groups rather than individuals.
| Role type | Granularity | Guidance |
| --- | --- | --- |
| Basic (Owner, Editor, Viewer) | Very broad | Avoid in production |
| Predefined | Per service | Default choice |
| Custom | Exact permissions | When predefined is too wide |
```bash
gcloud projects get-iam-policy shop-prod-9921 \
  --flatten="bindings[].members" \
  --format="table(bindings.role,bindings.members)"
```

###### Principals, Roles and Policies {p2}
> A principal is an identity: a Google account, a Google group, a service account, or a whole domain. A role is a named bundle of permissions such as `roles/storage.objectViewer`, and permissions have the form `service.resource.verb`. A policy binds principals to roles at a node of the hierarchy and applies to all resources below. The effective access of an identity is the union of all allow bindings it inherits, which is why a broad role at the top is dangerous.
- Basic roles grant thousands of permissions; avoid Owner and Editor outside sandboxes.
- Read the role's permission list before granting it.
- Conditions limit a binding by time, resource name or request attributes.
- Deny policies explicitly block permissions and override allows.
- Policy changes can take a few minutes to propagate.
- The Policy Troubleshooter explains why an access was allowed or denied.
- Grant at the lowest level that works, such as a single bucket.
```bash
# give a group read access to one bucket only
gcloud storage buckets add-iam-policy-binding gs://my-demo-bucket-12345 \
  --member="group:data-readers@example.com" \
  --role="roles/storage.objectViewer"
# time-limited access using a condition
gcloud projects add-iam-policy-binding shop-prod-9921 \
  --member="user:alice@example.com" --role="roles/compute.viewer" \
  --condition='expression=request.time < timestamp("2026-12-31T00:00:00Z"),title=temp-access'
```

###### Service Accounts and Least Privilege {p2}
> A service account is an identity for software rather than a person. Attach one to a VM, Cloud Run service or function and the platform issues short-lived tokens automatically through the metadata server, so no secret is stored in your code. Create a dedicated service account per workload and grant only the roles that workload needs. The classic mistake is using the default Compute Engine service account, which often has the broad Editor role.
- Service accounts are both identities and resources; you can grant others access to act as them.
- `roles/iam.serviceAccountUser` lets a user attach the account to a resource.
- One service account per application limits blast radius.
- Disable or delete unused accounts.
- Use `--service-account` on Cloud Run and VMs to override the default.
- Remove the Editor role from the default compute service account where possible.
? Why is a dedicated service account safer than the default one?
= The default Compute Engine service account often has the broad Editor role and is shared by many resources, so a compromise of one workload exposes everything. A dedicated account per workload gets only the roles it needs and its actions are clearly attributable.
```bash
gcloud iam service-accounts create app-sa --display-name="App SA"
gcloud projects add-iam-policy-binding my-project-id \
  --member="serviceAccount:app-sa@my-project-id.iam.gserviceaccount.com" \
  --role="roles/cloudsql.client"
gcloud run deploy api --image=IMAGE --region=asia-southeast2 \
  --service-account=app-sa@my-project-id.iam.gserviceaccount.com
```

###### Keyless Authentication: Impersonation and Workload Identity {p2}
> A downloaded service account key is a long-lived password stored in a file that can leak through repositories, laptops and logs. Google Cloud offers keyless alternatives. Impersonation lets an authenticated user or service temporarily act as a service account, and Workload Identity Federation lets external workloads, such as GitHub Actions or AWS, exchange their own tokens for short-lived Google credentials. GKE Workload Identity does the same for pods. Create keys only as a last resort, and block them with an organization policy.
- Keys do not expire by default and are hard to track.
- `gcloud auth application-default login` supplies local developer credentials without keys.
- Impersonation requires `roles/iam.serviceAccountTokenCreator`.
- Workload Identity Federation trusts tokens from an external identity provider through a pool and a provider.
- GKE Workload Identity maps a Kubernetes service account to a Google service account.
- Enable the constraint that disables key creation.
```bash
# act as a service account temporarily
gcloud storage ls gs://my-demo-bucket-12345 \
  --impersonate-service-account=app-sa@my-project-id.iam.gserviceaccount.com
# GitHub Actions without keys
gcloud iam workload-identity-pools create gh-pool --location=global
gcloud iam workload-identity-pools providers create-oidc gh-provider \
  --location=global --workload-identity-pool=gh-pool \
  --issuer-uri="https://token.actions.githubusercontent.com" \
  --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository"
```

###### Auditing and Reducing Permissions {p2}
> Permissions tend to accumulate, so access should be reviewed regularly. The IAM Recommender analyzes which permissions an identity actually used in the last 90 days and suggests removing unused roles. Policy Analyzer answers questions such as who can access a given bucket. Combine these with audit logs and a short list of break-glass admin accounts, and you can prove and tighten your security posture.
- IAM Recommender proposes narrower roles based on usage.
- Policy Analyzer lists every principal with access to a resource.
- Review service account keys and unused accounts regularly.
- Use groups and a joiner, mover, leaver process.
- Privileged Access Manager grants temporary elevated access with approval.
- Alert on `SetIamPolicy` changes through log-based metrics.
```bash
gcloud recommender recommendations list \
  --project=my-project-id --location=global \
  --recommender=google.iam.policy.Recommender \
  --format="table(content.overview.member,content.overview.removedRole)"
gcloud asset analyze-iam-policy --organization=123456789012 \
  --full-resource-name="//storage.googleapis.com/projects/_/buckets/my-demo-bucket-12345"
```

##### Deploying Cloud Solutions on Google Cloud {p2}
> This module assembles everything into a delivery pipeline: build a container image, store it, deploy it to Cloud Run, connect it to data, protect secrets, and release safely. Doing this through code and CI means every deployment is repeatable. The sub-topics follow the path of a change from source to production.
- Cloud Build builds images; Artifact Registry stores them.
- Cloud Run deploys from an image with environment variables and secrets from Secret Manager.
- Terraform codifies infrastructure so environments are reproducible.
- Use revisions and traffic splitting for safe rollouts.
- Automate the path from commit to production with a build trigger.
- Roll back by sending traffic to the previous revision, not by rebuilding.
```text
commit -> Cloud Build -> Artifact Registry -> Cloud Run revision -> traffic shift
                                                   |
                          Cloud SQL (private) + Secret Manager + Cloud Logging
```

###### Deploying Solutions from Google Cloud Marketplace {p2}
> Google Cloud Marketplace is a catalogue of ready-made solutions from Google and partners: software stacks on VMs (such as WordPress or a LAMP stack), Kubernetes apps, SaaS products and datasets. Choosing one and clicking Launch deploys all its resources (VMs, disks, firewall rules, sometimes load balancers) into your project with a preconfigured setup, which saves hours compared to installing by hand. Billing appears on your Google Cloud bill, combining the infrastructure cost with any licence fee. You still own the deployed resources, so updates, backups and security hardening remain your job.
- Solutions are tagged by type: VM, Kubernetes app, SaaS, API or dataset.
- Check the pricing tab: infrastructure plus licence, billed hourly or by subscription.
- Deployments are managed as a group, so you can review or delete everything the solution created.
- Change default passwords and restrict firewall rules after launch.
- Private Marketplace lets an organization curate approved solutions.
- Prefer solutions from verified publishers and review their update policy.
? After a Marketplace WordPress launch, which tasks are still yours?
= Day-to-day operation remains yours: updating and patching WordPress, plugins and the OS, backups, security hardening (passwords, firewall rules, HTTPS), monitoring, scaling and paying for the underlying resources. Marketplace only automates the initial deployment.
```bash
# Resources created by a Marketplace VM solution are ordinary resources in your project
gcloud compute instances list --filter="labels.goog-dm:*" --format="table(name,zone,status)"
gcloud compute firewall-rules list --filter="name~wordpress"
# tighten the admin port the solution opened
gcloud compute firewall-rules update wordpress-1-tcp-443 --source-ranges=203.0.113.0/24
```

###### Building and Storing Container Images {p2}
> A Dockerfile describes how to build an image, and Cloud Build runs that build on Google's servers so you do not need Docker locally. The resulting image is pushed to Artifact Registry, a regional repository with IAM, vulnerability scanning and cleanup policies. Tag images with an immutable identifier such as a git commit SHA so every deployment can be traced back to source. A mistake is deploying the `latest` tag, which hides which code is actually running.
- Use small base images and multi-stage builds to shrink images and attack surface.
- Artifact Registry replaces the older Container Registry.
- `gcloud builds submit` uploads the source directory and builds remotely.
- Enable vulnerability scanning on pushed images.
- Grant the runtime service account `roles/artifactregistry.reader`.
- Cleanup policies delete old images to save storage.
- Tag by commit SHA and keep `latest` only as a convenience.
```bash
gcloud artifacts repositories create app --repository-format=docker \
  --location=asia-southeast2
gcloud builds submit \
  --tag asia-southeast2-docker.pkg.dev/my-project-id/app/api:1.0
gcloud artifacts docker images list \
  asia-southeast2-docker.pkg.dev/my-project-id/app
```

###### Deploying to Cloud Run with Secrets and Cloud SQL {p2}
> `gcloud run deploy` creates a revision from an image and routes traffic to it. Configuration comes through environment variables, while sensitive values come from Secret Manager mounted as environment variables or files at runtime. Cloud SQL attaches through a built-in proxy connection, so the app connects to a Unix socket path with no public database IP. The service account decides what the running container may access.
- Secrets are referenced as `NAME=secret:version`; pin a version for production.
- The runtime service account needs `roles/secretmanager.secretAccessor`.
- `--add-cloudsql-instances` mounts the socket at `/cloudsql/PROJECT:REGION:INSTANCE`.
- Do not use `--allow-unauthenticated` for private APIs; require IAM invokers instead.
- Set memory, CPU and request timeout to match the workload.
- Environment variables are visible in the console, which is why secrets belong in Secret Manager.
? Why prefer Secret Manager over environment variables for passwords?
= Environment variables are visible to anyone who can view the service configuration and may leak into logs or crash dumps. Secret Manager stores the value encrypted with IAM access control, audit logging, versions and rotation, and can be mounted or referenced at runtime.
```bash
printf 's3cr3t' | gcloud secrets create db-pass --data-file=-
gcloud run deploy api \
  --image=asia-southeast2-docker.pkg.dev/my-project-id/app/api:1.0 \
  --region=asia-southeast2 --allow-unauthenticated \
  --service-account=app-sa@my-project-id.iam.gserviceaccount.com \
  --set-secrets=DB_PASS=db-pass:latest \
  --set-env-vars=DB_NAME=shop,DB_USER=app \
  --add-cloudsql-instances=my-project-id:asia-southeast2:app-db
```

###### Infrastructure as Code with Terraform {p2}
> Infrastructure as code describes cloud resources in files kept in version control, so environments can be reviewed, repeated and rolled back. Terraform is the most common tool; it compares your configuration with a state file and applies the difference. Remote state in a Cloud Storage bucket with locking lets teams collaborate safely. Google's older Deployment Manager is being retired, so new work should use Terraform.
- Write resources declaratively; `terraform plan` previews, `terraform apply` changes.
- Store state remotely in a bucket; never commit state or secrets.
- Use variables and modules to reuse patterns across dev and prod.
- Pin provider versions to avoid surprises.
- Import existing resources instead of recreating them.
- Drift occurs when someone edits resources manually; plan reveals it.
```hcl
terraform {
  required_providers {
    google = { source = "hashicorp/google", version = "~> 6.0" }
  }
  backend "gcs" { bucket = "tf-state-demo-12345" }
}

provider "google" {
  project = "my-project-id"
  region  = "asia-southeast2"
}

resource "google_cloud_run_v2_service" "api" {
  name     = "api"
  location = "asia-southeast2"
  template {
    containers { image = "asia-southeast2-docker.pkg.dev/my-project-id/app/api:1.0" }
  }
}
```

###### Safe Rollouts: Revisions, Traffic Splitting and CI/CD {p2}
> Every Cloud Run deployment creates an immutable revision, and traffic can be divided among revisions by percentage. This enables canary releases: send 5 percent to the new revision, watch error rates, and promote or roll back in seconds. A Cloud Build trigger can run on every push to your repository to build, test and deploy automatically. Gate production with tests and monitoring, never rely on manual deploys.
- Deploy with `--no-traffic` and a tag to test the new revision at its own URL first.
- Split traffic with `update-traffic --to-revisions=A=95,B=5`.
- Roll back by moving 100 percent of traffic to the previous revision.
- Cloud Build config lives in `cloudbuild.yaml` next to the code.
- Cloud Deploy adds managed promotion between environments.
- Watch error rate and latency after each change.
```bash
gcloud run deploy api --image=IMAGE:2.0 --region=asia-southeast2 \
  --no-traffic --tag=candidate
gcloud run services update-traffic api --region=asia-southeast2 \
  --to-revisions=api-00002-abc=5,api-00001-xyz=95
# looks good: promote
gcloud run services update-traffic api --region=asia-southeast2 --to-latest
# bad: roll back
gcloud run services update-traffic api --region=asia-southeast2 \
  --to-revisions=api-00001-xyz=100
```

###### Best Practices for Implementing Cloud Solutions {p2}
> Google's Architecture Framework groups the lessons of many deployments into pillars: operational excellence, security, reliability, cost optimization and performance. In practice that means automating everything (infrastructure as code, CI/CD), granting least privilege with dedicated service accounts, designing for failure across zones with health checks and backups, monitoring what users experience, and treating cost as a metric you review. Start with managed services so Google carries the operational load, and document decisions so the next engineer knows why. Skipping these for a quick launch usually costs more later in outages and rework.
- Operational excellence: IaC, CI/CD, runbooks, observability from day one.
- Security: least privilege, no service account keys, secrets in Secret Manager, private networking.
- Reliability: multiple zones, health checks, autoscaling, tested backups and restores, SLOs.
- Cost: right-size, autoscale to zero where possible, labels, budgets, committed use for steady load.
- Performance: pick regions close to users, cache with Cloud CDN and Memorystore, load test before launch.
- Separate projects per environment and promote the same artifact from dev to prod.
| Pillar | Example practice |
| --- | --- |
| Operational excellence | Terraform plus Cloud Build trigger |
| Security | Dedicated service account per service |
| Reliability | Regional MIG or Cloud Run across zones |
| Cost optimization | Budgets and labels on every project |
| Performance | Cloud CDN for static content |
? Why promote the same container image from staging to production instead of rebuilding it?
= Rebuilding can produce a different artifact due to changed dependencies or base images, so production would run something that was never tested. Promoting the same immutable image, by digest, guarantees that what passed staging is exactly what runs in production.
```text
Pre-launch checklist
[ ] Infrastructure in Terraform, state in a GCS bucket
[ ] CI/CD builds once, deploys the same image to staging then prod
[ ] Dedicated service accounts, no keys, secrets in Secret Manager
[ ] Resources spread over zones; backups enabled and a restore tested
[ ] Uptime check, alert policies and an SLO dashboard
[ ] Labels, budget and alerts on the project
```

#### Becoming a Google Cloud Architect {p3} {#course-becoming-a-google-cloud-architect}
> Designing Google Cloud architectures from VMs to highly available, scalable and automated solutions, with preparation for the Professional Cloud Architect exam. Afterwards you can choose services against requirements and justify trade-offs. (Advanced level.)
- Start from requirements: availability, latency, compliance, cost, then pick services.
- High availability means multiple zones, load balancing and managed services; global designs add multiple regions.
- Automate with managed instance groups, infrastructure as code and CI/CD so environments are reproducible.
- Operate what you design: SLOs, monitoring, logging and error budgets.
- Architecture is explicit compromise; document every trade-off and the requirement that drove it.
- **Projects:** a first project building on Compute Engine and a final project designing a highly available architecture.
? How do you decide between regional and multi-regional designs?
= Start from requirements: target availability and SLOs, RPO and RTO, where users are, data residency, and budget. Regional designs across zones survive zone failures at lower cost and latency; multi-regional adds protection against a region outage and serves global users, at higher cost and complexity.

##### Google Cloud Fundamentals for Architects {p3}
> These are the concepts an architect uses daily: the resource hierarchy, IAM, organization policies, billing and the global network. Almost every design decision touches them, because the hierarchy decides where permissions and policies are inherited. The sub-topics move from structure, to access, to guardrails and quotas.
- Hierarchy: organization, folders, projects, resources; policies are inherited downward.
- A project is the unit of billing, quota, API enablement and IAM boundary.
- IAM grants roles to principals at any level; grant at the lowest level that works.
- Organization policies are guardrails that restrict what can be configured.
- Quotas protect you and Google; request increases before launches.
- Shared responsibility: Google secures the infrastructure; you secure configuration, identity and data.

###### Cloud Computing, Google's Network, Regions and Zones {p3}
> Cloud computing means renting computing, storage and networking on demand, provisioned by API and billed by use, instead of buying and running hardware. Google Cloud runs it on Google's own global infrastructure: data centers grouped into regions (independent geographic areas such as asia-southeast2 in Jakarta), each with three or more zones (isolated failure domains), connected by Google's private fiber backbone with many edge points of presence near users. For an architect, these physical facts drive design: zones define what can fail together, regions define latency and data residency, and the backbone makes global services such as the external Application Load Balancer and multi-region storage possible.
- Essential traits: on-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.
- A zone failure is survived by spreading across zones; a regional outage needs a second region.
- Resources are zonal (VMs, zonal disks), regional (subnets, regional MIGs, Cloud SQL HA) or global (VPC, global load balancer, images).
- Pick regions by user latency, data residency rules, service availability and price.
- Edge points of presence and Cloud CDN bring traffic onto Google's network close to the user.
- Not every product or machine type exists in every region; check before committing.
| Scope | Example | Fails with |
| --- | --- | --- |
| Zonal | VM, zonal persistent disk | One zone |
| Regional | Subnet, regional MIG | One region |
| Global | VPC, global load balancer | Rarely, by design |
? A design runs two VMs in the same zone behind a load balancer. What failure does it not survive?
= A zone outage: both VMs are in the same zone, so if the zone fails the whole service goes down. Spread instances across zones with a regional managed instance group.
```bash
gcloud compute regions list --format="table(name,status)" --limit=10
gcloud compute zones list --filter="region:asia-southeast2" --format="value(name)"
gcloud compute machine-types list --zones=asia-southeast2-a --filter="name:c3-*" --limit=3
```

###### Resource Hierarchy, Projects and Folders {p3}
> Google Cloud resources live in projects, projects live in folders, and folders live under one organization node tied to your Cloud Identity or Workspace domain. The hierarchy is a tree for inheritance: an IAM binding or policy applied to a folder flows to every project below it. A common layout separates environments (prod, staging, dev) and teams into folders and gives each workload its own project, so blast radius, billing and quotas stay isolated. Moving a project changes which policies apply.
- Project has a name, a globally unique project ID that cannot change, and a project number.
- Folders model teams or environments; they nest up to ten levels.
- Separate projects per environment limit blast radius and make cost tracking simple.
- Shared VPC host projects centralize networking; service projects run workloads.
- Labels organize resources for billing and filtering; tags drive policy and firewall rules.
- Billing accounts link to projects; budgets and alerts watch spend.
- Deleting a project schedules it for deletion with a 30 day recovery window.
- Getting started: sign up with a Google account, activate the Free Trial credit, create a project, then grant teammates access on the IAM page or with `gcloud projects add-iam-policy-binding`.
```bash
gcloud resource-manager folders create --display-name="prod" --organization=123456789
gcloud projects create shop-prod-001 --folder=987654321
gcloud billing projects link shop-prod-001 \
  --billing-account=0X0X0X-0X0X0X-0X0X0X
gcloud services enable compute.googleapis.com run.googleapis.com \
  --project=shop-prod-001
```

###### Interacting with Google Cloud: Console, Cloud Shell, gcloud and APIs {p3}
> Every Google Cloud action is an API call, and there are several ways to make it. The Google Cloud console is the web interface for exploring and one-off tasks. Cloud Shell is a free browser terminal with `gcloud`, `kubectl`, `terraform` and 5 GB of persistent home storage. The Google Cloud CLI (`gcloud`, plus `gcloud storage` and `bq`) scripts everything from a laptop or pipeline. Client libraries call the APIs from application code, and infrastructure as code tools call them declaratively. An architect should treat the console as a viewer and keep repeatable changes in scripts or code, so environments can be reproduced and reviewed.
- `gcloud init` and named configurations store account, project and default region.
- `--format` and `--filter` turn gcloud output into script-friendly values.
- Client libraries use Application Default Credentials: an attached service account in the cloud, `gcloud auth application-default login` locally.
- The console's "Equivalent command line" link shows the gcloud command for a form.
- The Cloud mobile app shows incidents, billing and basic resource status.
- Billing export to BigQuery is configured in the console under Billing, then queried with SQL for cost analysis.
| Tool | Best for |
| --- | --- |
| Console | Exploring, visual checks |
| Cloud Shell | Quick CLI work without local setup |
| gcloud CLI | Scripts and automation |
| Client libraries | Application code |
| Terraform | Reproducible infrastructure |
? Why should production changes go through scripts or IaC rather than console clicks?
= Scripts and infrastructure as code are versioned, reviewed and repeatable, so changes are auditable, can be tested in staging and rolled back, and environments stay consistent. Console clicks are manual, error-prone and leave no reliable record.
```bash
gcloud config configurations create shop-prod
gcloud config set project shop-prod-001
gcloud config set compute/region asia-southeast2
gcloud compute instances list --filter="status=RUNNING" --format="value(name,zone.basename())"
bq query --use_legacy_sql=false \
  'SELECT service.description, ROUND(SUM(cost), 2) AS cost
   FROM `shop-prod-001.billing.gcp_billing_export_v1_0X0X0X_0X0X0X_0X0X0X`
   GROUP BY 1 ORDER BY 2 DESC LIMIT 5'
```

###### IAM: Principals, Roles and Service Accounts {p3}
> IAM answers who can do what on which resource. A principal (user, group, service account, workload identity) is granted a role, a bundle of permissions, on a resource through an allow policy. Basic roles (Owner, Editor, Viewer) are too broad for production; use predefined roles or custom roles that match the job. Service accounts are identities for workloads, and the safest way to use them is to attach them to the resource, not to create downloadable keys.
- Roles contain permissions such as `storage.objects.get`; bindings connect principal, role and resource.
- Grant to groups instead of individuals for easier management.
- Policies are inherited, and permissions are additive, so you cannot remove an inherited grant lower down; use deny policies or IAM conditions.
- Attach a service account to a VM, Cloud Run service or GKE node pool instead of using key files.
- Service account keys are long-lived secrets; avoid them, or use Workload Identity Federation for external workloads.
- Use impersonation (`--impersonate-service-account`) for short-lived access.
- IAM Recommender highlights unused permissions to enforce least privilege.
- Admin Activity audit logs are always on; enable Data Access logs where needed.
? Why prefer an attached service account over a downloaded JSON key?
= An attached service account gets short-lived, auto-rotated tokens from the metadata server, so there is no long-lived secret to leak or rotate. A downloaded JSON key works from anywhere until deleted and is often accidentally committed or copied.
```bash
# Create a dedicated service account for one workload
gcloud iam service-accounts create orders-api \
  --display-name="Orders API" --project=shop-prod-001

# Grant it only what it needs, at the narrowest scope
gcloud projects add-iam-policy-binding shop-prod-001 \
  --member="serviceAccount:orders-api@shop-prod-001.iam.gserviceaccount.com" \
  --role="roles/cloudsql.client"

# Run a Cloud Run service as that identity (no key file)
gcloud run deploy orders-api --image=asia-southeast2-docker.pkg.dev/shop-prod-001/app/orders:1.0 \
  --service-account=orders-api@shop-prod-001.iam.gserviceaccount.com \
  --region=asia-southeast2
```

###### Organization Policies and Guardrails {p3}
> Organization policies set constraints on what can be created or configured, no matter who has IAM permission. They are applied at the organization, folder or project and inherited downward. Typical constraints block external IPs on VMs, restrict resource locations to approved regions, disable service account key creation and require shielded VMs. Guardrails let teams move fast inside safe bounds, and they are how compliance requirements such as data residency become enforced rules.
- Constraints are either boolean (on or off) or list-based (allowed or denied values).
- `constraints/gcp.resourceLocations` restricts regions to meet data residency.
- `constraints/iam.disableServiceAccountKeyCreation` removes a common secret leak source.
- `constraints/compute.vmExternalIpAccess` stops VMs from getting public IPs.
- Policies inherit and can be overridden lower down unless the parent enforces them strictly.
- Dry-run mode shows what would be denied before you enforce.
- IAM controls who can act; organization policy controls what may be done.
```yaml
# policy.yaml: only allow resources in two Indonesian and Singapore regions
name: projects/shop-prod-001/policies/gcp.resourceLocations
spec:
  rules:
  - values:
      allowedValues:
      - in:asia-southeast2-locations
      - in:asia-southeast1-locations
```

###### Quotas, Billing and the Global Network {p3}
> Quotas cap how much of a resource a project can use per region or globally, protecting you from runaway spend and Google from abuse. Hitting a quota during a launch is an avoidable outage, so check and request increases early. For cost control, link billing accounts, set budgets with alert thresholds and export billing data to BigQuery. Google's network is a global private backbone: a VPC is global, subnets are regional, and traffic between regions stays on Google's network.
- Quotas are per project and per region; check them in the console or with `gcloud compute regions describe`.
- Rate quotas limit API calls; allocation quotas limit resources such as CPUs.
- Budgets send alerts but do not stop spend; wire a Pub/Sub action if you need automation.
- Export billing to BigQuery for detailed cost analysis.
- Premium network tier uses Google's backbone; Standard tier uses the public internet for lower cost.
- Egress to the internet and between regions is charged; same-zone traffic is free.
- Sustained use, committed use discounts and Spot VMs lower compute cost.
```bash
gcloud compute regions describe asia-southeast2 \
  --format="table(quotas.metric,quotas.limit,quotas.usage)"

gcloud billing budgets create --billing-account=0X0X0X-0X0X0X-0X0X0X \
  --display-name="monthly-prod" --budget-amount=2000USD \
  --threshold-rule=percent=0.5 --threshold-rule=percent=0.9
```

##### Google Cloud Infrastructure Design {p3}
> This module chooses compute, storage, database and network building blocks to match workload requirements. The skill is mapping needs such as latency, consistency, scale, ops effort and cost to the right service. The sub-topics cover compute options, storage and database selection, and network design with private connectivity.
- Compute spectrum from most control to least: Compute Engine, GKE, Cloud Run, Cloud Functions.
- Pick the most managed option that still meets requirements.
- Databases differ in consistency, scale and data model; match them to access patterns.
- Storage class follows access frequency; location follows availability and latency.
- Shared VPC centralizes network control across projects.
- Private connectivity keeps traffic off the public internet.

###### Choosing Compute: Compute Engine, GKE, Cloud Run and Functions {p3}
> Compute Engine gives virtual machines with full control, suited to lift-and-shift, custom OS needs and special hardware. GKE runs containers on managed Kubernetes for complex microservice platforms, and its Autopilot mode removes node management. Cloud Run runs stateless containers that scale automatically, including to zero, and is often the best default for HTTP services. Cloud Functions handles single-purpose event handlers. Move up the managed ladder unless a requirement forces you down.
- Compute Engine: machine families, custom machine types, GPUs, Spot VMs, live migration.
- GKE Standard gives node control; Autopilot bills per pod and manages nodes.
- Cloud Run: concurrency per instance, min instances to avoid cold starts, request timeout up to 60 minutes.
- Cloud Functions (2nd gen) runs on Cloud Run and responds to events from Pub/Sub, Storage and HTTP.
- App Engine is a fully managed platform, now less common than Cloud Run for new work.
- Use stateless designs so instances are disposable and scalable.
- Requirement keywords: "lowest ops" points to Cloud Run or Functions; "existing Kubernetes" points to GKE.
- Add storage to a VM with `gcloud compute disks create` and `gcloud compute instances attach-disk`, then format and mount it inside the guest; persistent disks outlive the VM and can be resized online.
| Service | Unit | Scales to zero | Pick when |
| --- | --- | --- | --- |
| Compute Engine | VM | No | Full OS control, lift-and-shift |
| GKE | Pod and node | Autopilot per pod | Many services, Kubernetes ecosystem |
| Cloud Run | Container | Yes | Stateless HTTP services, low ops |
| Cloud Functions | Function | Yes | Small event-driven handlers |
? Which service would you pick for a stateless API with spiky traffic and a small team?
= **Cloud Run**: it runs stateless containers, autoscales quickly with spiky traffic, scales to zero when idle and needs almost no operations, which suits a small team.
```bash
gcloud run deploy shop-api \
  --image=asia-southeast2-docker.pkg.dev/shop-prod-001/app/api:2.3.1 \
  --region=asia-southeast2 \
  --concurrency=80 --min-instances=1 --max-instances=50 \
  --cpu=1 --memory=512Mi \
  --no-allow-unauthenticated
```

###### Choosing Databases and Storage {p3}
> The database follows the data model and the consistency and scale needs. Cloud SQL is managed MySQL, PostgreSQL or SQL Server in one region with a failover replica. Spanner is globally distributed relational with strong consistency and horizontal scale. Bigtable is a wide-column store for huge, low-latency key lookups such as time series. Firestore is a serverless document database, and BigQuery is the analytic warehouse. For objects, Cloud Storage classes (Standard, Nearline, Coldline, Archive) follow access frequency.
- Cloud SQL: regional, vertical scaling, read replicas; high availability uses a standby in another zone.
- Spanner: global scale, external consistency, multi-region configurations, more expensive.
- Bigtable: single-key lookups and scans, no SQL joins, designed around the row key.
- Firestore: documents, real-time listeners, good for mobile and web back ends.
- BigQuery: columnar analytics, pay per bytes scanned or slots; not for transactional workloads.
- Memorystore (Redis) caches hot data.
- Cloud Storage location: region, dual-region or multi-region; pick by availability and latency.
- Object lifecycle rules move data to colder classes automatically.
| Need | Choose | Reject |
| --- | --- | --- |
| Relational, one region, standard SQL | Cloud SQL | Spanner (overkill) |
| Global relational, strong consistency | Spanner | Cloud SQL |
| Massive time series, millisecond reads | Bigtable | BigQuery |
| Analytics over terabytes | BigQuery | Cloud SQL |
```bash
gcloud sql instances create shop-db \
  --database-version=POSTGRES_16 --tier=db-custom-2-7680 \
  --region=asia-southeast2 --availability-type=REGIONAL \
  --backup-start-time=18:00 --enable-point-in-time-recovery \
  --no-assign-ip --network=projects/host-project-id/global/networks/host-vpc

gcloud storage buckets create gs://shop-prod-assets \
  --location=asia-southeast2 --uniform-bucket-level-access
```

###### VPC Design, Shared VPC and Private Connectivity {p3}
> A Google Cloud VPC is a global resource with regional subnets, so VMs in different regions share one private network without peering. Use custom subnet mode to control address ranges. Shared VPC lets a host project own the network while service projects attach workloads, so a central team controls firewall rules and routes while application teams control their own resources. Private Google Access, Private Service Connect and Cloud NAT keep traffic off the public internet.
- Prefer custom mode VPCs and plan non-overlapping ranges for peering and hybrid links.
- Firewall rules are stateful and target tags or service accounts; implied rules deny ingress and allow egress.
- Shared VPC: host project plus service projects; grant `compute.networkUser` on subnets.
- Private Google Access lets VMs without external IPs reach Google APIs.
- Private Service Connect publishes or consumes a service through a private endpoint.
- Cloud NAT gives outbound internet access without external IPs.
- Cloud VPN, Dedicated Interconnect and Partner Interconnect connect on-premises.
- VPC peering is non-transitive; use Network Connectivity Center for hub designs.
```bash
gcloud compute networks create host-vpc --subnet-mode=custom
gcloud compute networks subnets create app-subnet --network=host-vpc \
  --region=asia-southeast2 --range=10.10.0.0/20 \
  --enable-private-ip-google-access
gcloud compute shared-vpc enable host-project-id
gcloud compute shared-vpc associated-projects add service-project-id \
  --host-project=host-project-id
gcloud compute routers create nat-router --network=host-vpc \
  --region=asia-southeast2
gcloud compute routers nats create nat-config --router=nat-router \
  --region=asia-southeast2 --auto-allocate-nat-external-ips \
  --nat-all-subnet-ip-ranges
```

###### Containers and Kubernetes: Deploying to GKE {p3}
> A container packages an application and its dependencies into an image that runs the same everywhere. Kubernetes orchestrates containers across a cluster of nodes: you declare a Deployment (how many replicas of which image) and a Service (a stable address and load balancer for them), and Kubernetes keeps reality matching that declaration, restarting failed pods and rolling out new versions. GKE is Google's managed Kubernetes: Autopilot mode also manages the nodes and bills per pod, while Standard mode leaves node pools to you. Choose GKE when you run many cooperating services or need the Kubernetes ecosystem; a single stateless API is usually simpler on Cloud Run.
- Images are built with Cloud Build or Docker and stored in Artifact Registry.
- Pod: one or more containers scheduled together; Deployment: manages replica pods; Service: exposes them.
- A Service of type `LoadBalancer` creates a Google Cloud network load balancer; an Ingress or Gateway creates an Application Load Balancer.
- Regional clusters spread the control plane and nodes across zones.
- Workload Identity lets pods act as Google service accounts without keys.
- Rolling updates replace pods gradually; `kubectl rollout undo` rolls back.
? What does a Kubernetes Service add on top of a Deployment?
= A Deployment keeps the desired number of Pod replicas running, but Pods have changing IPs. A Service gives them a stable name and IP, load-balances traffic across healthy Pods by label selector, and can expose them inside or outside the cluster.
```bash
gcloud container clusters create-auto shop-gke --region=asia-southeast2
gcloud container clusters get-credentials shop-gke --region=asia-southeast2

kubectl create deployment web --image=us-docker.pkg.dev/google-samples/containers/gke/hello-app:1.0
kubectl scale deployment web --replicas=3
kubectl expose deployment web --type=LoadBalancer --port=80 --target-port=8080
kubectl get service web --watch            # wait for the EXTERNAL-IP
kubectl set image deployment/web hello-app=us-docker.pkg.dev/google-samples/containers/gke/hello-app:2.0
kubectl rollout status deployment/web
```

###### Big Data and Machine Learning: BigQuery, Looker Studio, Pub/Sub and Vertex AI {p3}
> Google Cloud's data platform follows a pipeline: ingest, process, store, analyze and act. Pub/Sub ingests streams of events from apps and devices, decoupling producers from consumers. Dataflow (Apache Beam) and Dataproc (Spark and Hadoop) process data in batch or streaming. BigQuery stores and analyzes it with SQL at petabyte scale without servers, and Looker Studio turns query results into shareable dashboards. Vertex AI trains, tunes and serves machine learning and generative AI models, while BigQuery ML trains models directly with SQL and pre-trained APIs handle vision, speech and language. An architect picks the managed, serverless pieces first and connects them with Pub/Sub.
- Pub/Sub: topics and subscriptions, at-least-once delivery, push or pull, global and autoscaling.
- BigQuery: separate storage and compute, partition and cluster tables, pay per bytes scanned or reserved slots.
- Looker Studio connects to BigQuery and refreshes charts from live queries.
- Streaming design: Pub/Sub to Dataflow to BigQuery for near real-time dashboards.
- Vertex AI covers datasets, training, model registry, endpoints and pipelines.
- Choose pre-trained APIs or foundation models before building a custom model.
| Stage | Service |
| --- | --- |
| Ingest | Pub/Sub |
| Process | Dataflow, Dataproc |
| Store and analyze | BigQuery |
| Visualize | Looker Studio |
| Machine learning | Vertex AI, BigQuery ML |
? Why place Pub/Sub between event producers and the processing pipeline?
= Pub/Sub decouples producers from consumers: it absorbs traffic spikes as a buffer, lets the pipeline scale or be down briefly without losing events, and allows several subscribers to consume the same stream independently.
```bash
gcloud pubsub topics create clicks
gcloud pubsub subscriptions create clicks-bq --topic=clicks \
  --bigquery-table=shop-prod-001:analytics.clicks --use-topic-schema
gcloud pubsub topics publish clicks --message='{"page": "/cart", "user": "u-7"}'

bq query --use_legacy_sql=false \
  'SELECT page, COUNT(*) AS views FROM `shop-prod-001.analytics.clicks`
   GROUP BY page ORDER BY views DESC LIMIT 10'
# Looker Studio: add BigQuery as a data source and chart views per page
```

##### Management and Monitoring for Architects {p3}
> You operate what you design. This module turns reliability into numbers with SLIs and SLOs, then covers monitoring, logging and the tools that find problems in running systems. The thread is to alert on user impact rather than raw machine metrics, and to centralize signals so teams can diagnose quickly.
- SLI measures behavior, SLO sets the target, error budget is the allowed failure.
- Alert on error-budget burn rate rather than on every CPU spike.
- Cloud Monitoring handles metrics, dashboards and alert policies.
- Cloud Logging centralizes logs; aggregated sinks route them organization-wide.
- Trace, Profiler and Error Reporting help diagnose latency and exceptions.

###### SLIs, SLOs and Error Budgets {p3}
> A service level indicator (SLI) is a measurement of user-visible quality, such as the ratio of successful requests or requests faster than 300 ms. A service level objective (SLO) is the target for that SLI over a window, for example 99.9 percent over 30 days. The error budget is the gap to 100 percent: 0.1 percent of requests may fail. When budget remains you can ship features; when it is spent you prioritize reliability. A service level agreement (SLA) is the contractual promise and is looser than the internal SLO.
- Pick SLIs from the user's perspective: availability, latency, correctness, freshness.
- 99.9 percent over 30 days allows about 43 minutes of downtime.
- Burn rate is how fast you consume budget; alert on fast and slow burn windows.
- Fewer, meaningful alerts beat many noisy ones.
- Cloud Monitoring supports SLO monitoring for Cloud Run, GKE and custom services.
- Higher SLOs cost disproportionately more; choose the target the business needs.
| SLO | Allowed downtime per 30 days |
| --- | --- |
| 99% | About 7.2 hours |
| 99.9% | About 43 minutes |
| 99.99% | About 4.3 minutes |
? If your SLO is 99.95 percent, roughly how many minutes of error budget do you have in 30 days?
= About 21.6 minutes: 30 days is 43,200 minutes, and 0.05 percent of that is 21.6 minutes of allowed unavailability.
```text
SLI  = good requests / total requests
SLO  = 99.9 percent of requests succeed over a rolling 30 days
Budget = 0.1 percent of requests may fail
Burn rate 14.4 for 1 hour  -> page now (would spend the budget in about 2 days)
Burn rate 1 for 3 days     -> ticket (budget lasts exactly the window)
```

###### Cloud Monitoring: Dashboards and Alert Policies {p3}
> Cloud Monitoring collects metrics from Google services automatically and from your apps through OpenTelemetry or custom metrics. Dashboards display them, and alert policies evaluate conditions over a duration and send notifications to channels such as email, Slack or PagerDuty. A good alert has a clear owner and a documented next action. Uptime checks probe public endpoints from multiple locations to catch outages users see.
- Metrics are time series described by a metric type, resource and labels.
- Conditions use a filter, an aggregation, a threshold and a duration to avoid flapping.
- Ratio and MQL or PromQL conditions compute error rates rather than counts.
- Notification channels route alerts; add documentation text to alerts with runbook steps.
- Uptime checks and synthetic monitors test from outside.
- Managed Service for Prometheus collects Prometheus metrics for GKE.
- Metrics scopes let one project view metrics from many projects.
```yaml
displayName: High error rate
combiner: OR
conditions:
- displayName: 5xx ratio
  conditionThreshold:
    filter: 'resource.type="cloud_run_revision" AND metric.type="run.googleapis.com/request_count" AND metric.labels.response_code_class="5xx"'
    comparison: COMPARISON_GT
    thresholdValue: 5
    duration: 300s
    aggregations:
    - alignmentPeriod: 60s
      perSeriesAligner: ALIGN_RATE
documentation:
  content: "Check the latest deploy and rollback with the runbook."
```

###### Cloud Logging and Aggregated Sinks {p3}
> Cloud Logging stores logs from Google services and applications. Admin Activity audit logs are always on and free; Data Access logs are optional and can be large. A log sink routes matching entries to a destination: Cloud Storage for archive, BigQuery for analysis, Pub/Sub for streaming to other systems, or another log bucket. An aggregated sink created at the organization or folder level collects logs from every project beneath it, giving security teams one central place.
- Logs have a retention period per log bucket; the default bucket keeps 30 days.
- Exclusion filters drop noisy logs before storage to save cost.
- Sinks use a filter and a writer identity, which needs permission on the destination.
- Aggregated sinks with `--include-children` capture all projects under a folder or organization.
- Log-based metrics count matching entries and feed alerts.
- Structured JSON logs make fields searchable; use severity levels.
- Audit logs support compliance: who did what, where and when.
```bash
# Send all audit logs from every project in the organization to one BigQuery dataset
gcloud logging sinks create org-audit-sink \
  bigquery.googleapis.com/projects/sec-logs-001/datasets/audit \
  --organization=123456789 --include-children \
  --log-filter='logName:"cloudaudit.googleapis.com"'

# Allow the sink's writer identity to write to the dataset (grant printed by the command above)
gcloud logging read 'severity>=ERROR AND resource.type="cloud_run_revision"' \
  --limit=20 --project=shop-prod-001
```

###### Diagnosing with Trace, Profiler and Error Reporting {p3}
> When an alert fires you need to find the cause. Cloud Trace shows the path and latency of a request across services, revealing which call is slow. Cloud Profiler samples CPU and memory in production with low overhead, pointing at hot functions. Error Reporting groups exceptions from logs into distinct errors with counts and first and last seen times, so a flood becomes a short list. Together with logs and metrics they form the three pillars of observability.
- Traces consist of spans; propagate the trace context header between services.
- OpenTelemetry is the recommended instrumentation standard.
- Profiler uses statistical sampling, so it is safe to leave on in production.
- Error Reporting needs errors written to logs with a stack trace or reported through the API.
- Correlate logs with traces by including the trace ID in each log entry.
- Start diagnosis from the symptom: metric, then trace, then logs, then profile.
```python
# Python service instrumented with OpenTelemetry exporting to Cloud Trace
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from opentelemetry.sdk.trace.export import BatchSpanProcessor
from opentelemetry.exporter.cloud_trace import CloudTraceSpanExporter

provider = TracerProvider()
provider.add_span_processor(BatchSpanProcessor(CloudTraceSpanExporter()))
trace.set_tracer_provider(provider)
tracer = trace.get_tracer("shop-api")

def get_order(order_id: str):
    with tracer.start_as_current_span("get_order") as span:
        span.set_attribute("order.id", order_id)
        return load_order_from_db(order_id)  # child spans show the slow call
```

##### Scaling and Automation on Google Cloud {p3}
> Scaling matches capacity to demand, and automation keeps environments reproducible and free of manual drift. This module covers managed instance groups on Compute Engine, autoscaling on GKE and Cloud Run, and infrastructure as code with delivery pipelines. The goal is that capacity, deployments and recovery happen without people clicking in a console.
- Managed instance groups create identical VMs from an instance template and heal them automatically.
- Regional MIGs spread instances across zones for availability.
- Autoscaling uses CPU, load balancer utilization or custom metrics.
- GKE has horizontal pod, vertical pod and cluster autoscaling.
- Terraform and Cloud Build make infrastructure and deployments repeatable.

###### Network Interconnection: VPN, Interconnect and Peering {p3}
> Hybrid and multi-network designs need private links between networks. Cloud VPN creates IPsec tunnels over the internet to an on-premises or other-cloud gateway; HA VPN with two tunnels and BGP gives a 99.99 percent SLA and up to 3 Gbps per tunnel. Cloud Interconnect provides private physical connectivity: Dedicated Interconnect (10 or 100 Gbps circuits in a colocation facility) or Partner Interconnect (50 Mbps to 50 Gbps through a provider). Cloud Router exchanges routes dynamically with BGP. Between Google Cloud VPCs, VPC Network Peering connects networks privately, and Shared VPC shares one network across projects. Peering also offers direct and carrier peering to reach Google's public services.
- Choose VPN for fast, low-cost setup and encryption; Interconnect for high bandwidth, steady latency and lower egress price.
- Interconnect is not encrypted by default; add MACsec or HA VPN over Interconnect when required.
- Redundant Interconnect (two connections in different edge availability domains) is needed for the 99.99 percent SLA.
- VPC peering is non-transitive and requires non-overlapping ranges.
- Network Connectivity Center builds hub-and-spoke designs across VPN, Interconnect and VPCs.
- Plan IP ranges for all connected networks before building anything.
| Option | Bandwidth | Path | Encrypted by default |
| --- | --- | --- | --- |
| HA VPN | Up to 3 Gbps per tunnel | Internet | Yes |
| Partner Interconnect | 50 Mbps to 50 Gbps | Provider | No |
| Dedicated Interconnect | 10 or 100 Gbps per link | Direct | No |
| VPC peering | Full VPC speed | Google network | Inside Google |
? A company needs 20 Gbps of steady traffic to on-premises. Which option fits?
= **Dedicated Interconnect** (for example two 10 Gbps circuits or one 100 Gbps), or Partner Interconnect if you cannot reach a colocation facility. VPN is limited to about 3 Gbps per tunnel over the internet, so it does not suit high steady bandwidth.
```bash
gcloud compute vpn-gateways create ha-vpn --network=host-vpc --region=asia-southeast2
gcloud compute routers create vpn-router --network=host-vpc --region=asia-southeast2 --asn=65001
gcloud compute networks peerings create host-to-data --network=host-vpc \
  --peer-project=data-project-id --peer-network=data-vpc
```

###### Managed Instance Groups and Autoscaling {p3}
> A managed instance group (MIG) creates and manages identical VMs from an instance template. It autoheals by recreating instances that fail a health check, autoscales by policy and supports rolling updates. Regional MIGs distribute instances over several zones, so a zone outage removes only a share of capacity. Autoscaling policies target a metric: average CPU, HTTP load balancing utilization or a custom Monitoring metric. A cool-down period tells the autoscaler how long a new VM takes to initialize.
- Instance template is immutable; create a new template and roll it out to update.
- Use a regional MIG (at least two or three zones) for high availability.
- Autohealing needs a health check; set an initial delay longer than boot time.
- Autoscaler needs a min and max; it scales out quickly and in cautiously.
- Rolling update settings: max surge and max unavailable control the pace.
- Stateful MIGs preserve disks and names for databases, but stateless is simpler.
- Scale-in controls limit how many instances can be removed at once.
? Why choose a regional MIG over a zonal one for a production web tier?
= A regional MIG spreads instances across multiple zones, so the web tier keeps serving if one zone fails, and autoscaling and autohealing work across zones. A zonal MIG fails with its zone.
```bash
gcloud compute instance-templates create web-tpl \
  --machine-type=e2-standard-2 --image-family=debian-12 \
  --image-project=debian-cloud --tags=web \
  --metadata=startup-script='apt-get update && apt-get install -y nginx'

gcloud compute instance-groups managed create web-rmig \
  --template=web-tpl --size=3 --region=asia-southeast2
gcloud compute instance-groups managed set-autoscaling web-rmig \
  --region=asia-southeast2 --max-num-replicas=10 --min-num-replicas=3 \
  --target-cpu-utilization=0.6 --cool-down-period=90
```

###### Autoscaling on GKE and Cloud Run {p3}
> GKE scales at several levels. The Horizontal Pod Autoscaler changes the number of pod replicas from CPU, memory or custom metrics. The Vertical Pod Autoscaler adjusts pod resource requests. The cluster autoscaler adds and removes nodes when pods cannot be scheduled, and Autopilot does that node management for you. Cloud Run autoscaling is request-driven: it adds instances to keep concurrency per instance below the limit and scales to zero when idle. Resource requests must be set correctly, since autoscaling decisions depend on them.
- HPA needs CPU or memory requests defined on containers to compute utilization.
- HPA and VPA should not both control CPU on the same workload.
- Cluster autoscaler reacts to pending pods and removes underused nodes.
- Pod disruption budgets protect availability during scale-in and upgrades.
- Cloud Run: `min-instances` removes cold starts at a cost; `max-instances` protects downstream systems.
- Use Spot nodes or Spot pods for fault-tolerant batch work.
- Scale on queue depth for workers, not CPU.
```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: web
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: web
  minReplicas: 3
  maxReplicas: 20
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 60
```

###### Infrastructure as Code with Terraform and Deployment Manager {p3}
> Infrastructure as code describes cloud resources in files stored in Git, so changes are reviewed, repeatable and reversible. Terraform is the most widely used tool on Google Cloud: you write resources in HCL, `terraform plan` previews the change and `apply` performs it, and the state file records what exists. Store state remotely in a Cloud Storage bucket with locking so a team can share it. Google also provides Infrastructure Manager, which runs Terraform as a managed service.
- Declarative: describe the desired end state, not the steps.
- Remote state in a versioned Cloud Storage bucket; never commit state to Git.
- Use modules for reusable patterns and workspaces or folders for environments.
- Run plan in pull requests and apply from a pipeline with a deploy service account.
- Import existing resources and detect drift by running plan regularly.
- Avoid putting secrets in code or state; use Secret Manager references.
- Cloud Deployment Manager is Google's older IaC service: a YAML config (optionally with Jinja or Python templates) lists resources, `gcloud deployment-manager deployments create web --config=web.yaml` creates them and `update` applies changes.
- Deployment Manager is being retired in favor of Infrastructure Manager and Terraform, so learn it to read existing setups but write new infrastructure in Terraform.
```hcl
terraform {
  backend "gcs" {
    bucket = "shop-tf-state"
    prefix = "prod/network"
  }
}

resource "google_compute_network" "host_vpc" {
  name                    = "host-vpc"
  auto_create_subnetworks = false
}

resource "google_compute_subnetwork" "app" {
  name                     = "app-subnet"
  network                  = google_compute_network.host_vpc.id
  region                   = "asia-southeast2"
  ip_cidr_range            = "10.10.0.0/20"
  private_ip_google_access = true
}
```

###### CI/CD with Cloud Build and Artifact Registry {p3}
> Cloud Build runs build steps as containers in response to a Git push or pull request. A pipeline typically runs tests, builds a container image, pushes it to Artifact Registry, and deploys to Cloud Run or GKE. Cloud Deploy adds managed promotion across environments with approvals and rollback. Run builds with a dedicated service account that has only the roles it needs, and deploy by immutable image digest or tag so every release is traceable.
- A `cloudbuild.yaml` lists steps; each step is a container with a builder image.
- Triggers start builds from GitHub, GitLab or Cloud Source Repositories events.
- Artifact Registry stores images and packages with vulnerability scanning.
- Tag images with the commit SHA rather than only `latest`.
- Use substitutions such as `$COMMIT_SHA` and `$PROJECT_ID`.
- Deploy strategies: rolling, blue-green, canary through traffic splitting on Cloud Run.
- Binary Authorization can require signed images before deployment.
```yaml
steps:
- name: gcr.io/cloud-builders/docker
  args: ['build', '-t', 'asia-southeast2-docker.pkg.dev/$PROJECT_ID/app/api:$COMMIT_SHA', '.']
- name: gcr.io/cloud-builders/docker
  args: ['push', 'asia-southeast2-docker.pkg.dev/$PROJECT_ID/app/api:$COMMIT_SHA']
- name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: gcloud
  args: ['run', 'deploy', 'shop-api',
         '--image=asia-southeast2-docker.pkg.dev/$PROJECT_ID/app/api:$COMMIT_SHA',
         '--region=asia-southeast2']
images:
- 'asia-southeast2-docker.pkg.dev/$PROJECT_ID/app/api:$COMMIT_SHA'
```

###### Choosing a Load Balancer {p3}
> Google Cloud has several load balancers, and the choice follows four questions: is the traffic HTTP(S) or plain TCP and UDP, does it come from the internet or from inside the VPC, must it be global or can it be regional, and do you need the client IP preserved (passthrough) or terminated at a proxy. HTTP(S) from users worldwide points to the global external Application Load Balancer, with one anycast IP, URL routing, managed certificates, Cloud CDN and Cloud Armor. Internal HTTP between services uses the internal Application Load Balancer, and TCP or UDP traffic uses a proxy or passthrough Network Load Balancer. The usual exam trap is choosing a regional balancer when users are global, or a proxy when the client IP must reach the backend unchanged.
- Application Load Balancers work at layer 7 and route by host, path and headers.
- Proxy Network Load Balancers terminate TCP or SSL; passthrough Network Load Balancers forward packets and keep the client IP.
- Only external Application and proxy Network Load Balancers can be global.
- Backends: managed instance groups, network endpoint groups (including serverless NEGs for Cloud Run) and buckets.
- Health checks need firewall rules for `130.211.0.0/22` and `35.191.0.0/16`.
- Premium network tier is required for global load balancing.
| Traffic | Source | Choose |
| --- | --- | --- |
| HTTP(S), worldwide users | Internet | Global external Application LB |
| HTTP(S), one region | Internet | Regional external Application LB |
| HTTP(S) between services | Inside VPC | Internal Application LB |
| TCP/SSL, global | Internet | Global external proxy Network LB |
| TCP/UDP, keep client IP | Internet | External passthrough Network LB |
| TCP/UDP internal | Inside VPC | Internal passthrough Network LB |
? A UDP game server must see each client's real IP address. Which load balancer fits?
= An external **passthrough Network Load Balancer**: it works at layer 4, supports UDP and forwards packets without proxying, so backends see the original client IP.
```bash
# Global external Application Load Balancer in front of a regional MIG
gcloud compute firewall-rules create allow-hc --network=host-vpc \
  --allow=tcp:8080 --source-ranges=130.211.0.0/22,35.191.0.0/16 --target-tags=web
gcloud compute url-maps create web-map --default-service=web-bes
gcloud compute target-http-proxies create web-proxy --url-map=web-map
gcloud compute forwarding-rules create web-fr --global \
  --load-balancing-scheme=EXTERNAL_MANAGED --target-http-proxy=web-proxy --ports=80
```

##### Designing and Deploying Cloud Solutions {p3}
> This module turns requirements into a deployable design that is highly available, secure, cost-efficient and operable. You start by classifying requirements, then eliminate single points of failure, plan disaster recovery by RTO and RPO, and balance cost. The final skill is to document trade-offs, because architecture is explicit compromise.
- Translate business requirements into technical ones: availability, latency, compliance, cost.
- Eliminate single points of failure in every tier.
- Regional versus multi-regional is a trade between cost and resilience.
- Plan disaster recovery by RTO and RPO.
- Balance cost with commitments, Spot and autoscaling.

###### Choosing an Application Architecture: Monolith to Microservices {p3}
> Designing a solution starts by turning requirements into services, then picking an application architecture. A monolith keeps all features in one deployable unit: simple to build, test and deploy at first, but it scales as one piece and every change redeploys everything. Microservices split the system into small services owned by separate teams, each with its own data and deploy cycle, communicating through APIs and events: they scale and evolve independently but add network calls, distributed data and operational complexity. Event-driven designs with Pub/Sub decouple services further. The network architecture follows: which services are public, which stay private, and how they reach databases. Starting with microservices for a small team is a frequent over-design.
- Define services from business capabilities (orders, payments, catalog), not from technical layers.
- Each microservice owns its data; no shared database tables between services.
- Synchronous calls (REST, gRPC) are simple but couple availability; asynchronous messaging (Pub/Sub) absorbs failures and spikes.
- Use an API gateway (API Gateway, Apigee) as the single entry point with authentication and quotas.
- Design for failure: timeouts, retries with backoff, circuit breakers and idempotent handlers.
- Deploy each service independently on Cloud Run, GKE or Cloud Functions, with its own service account.
- Trace requests across services with Cloud Trace and correlate logs by trace ID.
| Aspect | Monolith | Microservices |
| --- | --- | --- |
| Deploy | One unit | Per service |
| Scaling | Whole app | Per service |
| Team fit | Small team | Several autonomous teams |
| Main risk | Slow, risky releases | Distributed complexity |
? Why should each microservice own its database?
= A private database lets each service change its schema, choose its storage and deploy independently, and keeps services loosely coupled. A shared database couples them tightly, so one schema change can break others; services should share data only through APIs or events.
```text
Requirement: online shop, 3 teams, traffic spikes on sales days

Public entry     Global external Application LB -> API Gateway
Services         orders (Cloud Run), catalog (Cloud Run), payments (Cloud Run, private)
Async events     orders publishes "order.created" to Pub/Sub -> email and stock services subscribe
Data             orders: Cloud SQL; catalog: Firestore; analytics: BigQuery
Network          Cloud Run egress through Serverless VPC Access to private Cloud SQL IPs
Identity         one service account per service, least privilege
```

###### Eliminating Single Points of Failure: Zones, Health Checks and Load Balancers {p3}
> A zone is a failure domain, a region is a group of zones, and a global load balancer fronts backends in several regions. High availability means no single zone or component whose failure takes the service down. Put instances in a regional managed instance group, put a load balancer in front, and attach health checks so unhealthy backends are removed from rotation automatically. Make sure the surviving capacity can carry the load when a zone is lost.
- Global external Application Load Balancer uses one anycast IP and routes users to the nearest healthy region.
- Backend services reference instance groups, with health checks, balancing mode and capacity.
- Health check firewall rules must allow Google's probe ranges.
- Cloud SQL high availability places a standby in a second zone with automatic failover.
- Design for N+1: after losing one zone, remaining capacity must still meet demand.
- Cloud CDN caches static content at the edge in front of the load balancer.
- Use connection draining so in-flight requests finish during scale-in.
```bash
gcloud compute health-checks create http web-hc \
  --port=8080 --request-path=/healthz --check-interval=10s --unhealthy-threshold=3

gcloud compute backend-services create web-bes --global \
  --protocol=HTTP --health-checks=web-hc --load-balancing-scheme=EXTERNAL_MANAGED
gcloud compute backend-services add-backend web-bes --global \
  --instance-group=web-rmig --instance-group-region=asia-southeast2
```

###### Regional vs Multi-Regional Design and Disaster Recovery {p3}
> A single region with multiple zones already survives zone failures and meets most availability goals at lower cost. A multi-regional design survives a regional outage and puts data closer to distant users, but it adds cost, latency for synchronous replication and operational complexity. Choose by the recovery time objective (RTO) and recovery point objective (RPO). Disaster recovery patterns range from backup and restore, to warm standby, to active-active.
- RTO is the acceptable downtime; RPO is the acceptable data loss measured in time.
- Regional with multi-zone redundancy: typical for 99.9 to 99.99 percent targets.
- Multi-region needs data replication: Spanner multi-region, Cloud Storage dual or multi-region, cross-region replicas.
- RPO near zero across regions requires synchronous replication such as Spanner, at higher cost and latency.
- Asynchronous replicas (Cloud SQL cross-region replica) give a nonzero RPO.
- Global load balancing fails over traffic between regions automatically.
- Test the failover regularly; keep infrastructure as code for the secondary region.
| Pattern | RTO | RPO | Cost |
| --- | --- | --- | --- |
| Backup and restore | Hours | Hours | Low |
| Warm standby | Minutes | Minutes | Medium |
| Active-active multi-region | Near zero | Near zero | High |
? What changes when you need RPO near zero across regions?
= You need synchronous replication across regions, so a write is committed in multiple regions before it is acknowledged, for example with Spanner multi-region configurations. That raises write latency and cost and needs active-active or automated failover design.
```text
Requirement: RPO <= 5 minutes, RTO <= 30 minutes, region outage must be survivable.
Design choice:
  Database    Cloud SQL primary (asia-southeast2) + cross-region replica (asia-southeast1)
              async lag is monitored; alert when lag > 2 minutes
  Compute     regional MIG in both regions, secondary scaled to minimum
  Traffic     global load balancer with health checks, automatic failover
  Data store  Cloud Storage dual-region bucket
Trade-off: cost of idle standby accepted to meet the 30 minute RTO.
```

###### Designing Secure Systems {p3}
> A secure design applies defense in depth: identity, network, data and application controls, each assuming the others may fail. Identity comes first, with least-privilege IAM, a dedicated service account per workload and no long-lived keys. The network keeps backends private (no external IPs, Cloud NAT for egress, Private Google Access), exposes only the load balancer, and protects it with Cloud Armor. Data is encrypted by default, with Cloud KMS customer-managed keys when compliance demands key control, secrets in Secret Manager, and VPC Service Controls around sensitive APIs to block exfiltration. Audit logs, Security Command Center and organization policies make the posture visible and enforced.
- Shared responsibility: Google secures the infrastructure; you secure identities, configuration and data.
- Organization policies enforce guardrails such as no external IPs and no service account keys.
- Identity-Aware Proxy gives identity-based access to internal apps and SSH without a VPN.
- Cloud Armor adds WAF rules, rate limiting and DDoS protection at the edge.
- CMEK with Cloud KMS lets you control, rotate and revoke encryption keys.
- Binary Authorization ensures only signed, scanned images are deployed.
- Data Access audit logs and log sinks to a separate security project support investigations.
| Layer | Control |
| --- | --- |
| Identity | IAM least privilege, service accounts, Workload Identity Federation |
| Network | Private backends, firewall rules, Cloud Armor, IAP |
| Data | Default encryption, Cloud KMS, Secret Manager, VPC Service Controls |
| Operations | Audit logs, Security Command Center, organization policies |
? Which control stops data from a BigQuery dataset being copied to a project outside the company with stolen credentials?
= **VPC Service Controls**: a service perimeter around the project blocks data from being copied to resources outside the perimeter, even by someone holding valid stolen credentials.
```bash
gcloud kms keyrings create app-ring --location=asia-southeast2
gcloud kms keys create data-key --keyring=app-ring --location=asia-southeast2 \
  --purpose=encryption --rotation-period=90d --next-rotation-time=2027-01-01T00:00:00Z
gcloud compute security-policies create web-armor
gcloud compute security-policies rules create 1000 --security-policy=web-armor \
  --expression="evaluatePreconfiguredWaf('sqli-v33-stable')" --action=deny-403
gcloud compute backend-services update web-bes --global --security-policy=web-armor
```

###### Cost Optimization and Documenting Trade-offs {p3}
> Cost is a design input, not an afterthought. Commitments lower the price of steady load: committed use discounts for predictable usage, sustained use discounts automatically for long-running VMs. Spot VMs offer large discounts for interruptible batch work. Autoscaling and scale-to-zero remove idle cost, and right-sizing recommendations catch oversized VMs. Finally, write down each major decision with the requirement, the options considered and what you gave up, so the design can be defended and revisited.
- Committed use discounts need a 1 or 3 year term; flexible commitments cover multiple machine types.
- Spot VMs can be preempted at any time, so use them for stateless or checkpointed jobs.
- Right-sizing recommendations come from the Recommender based on usage.
- Choose storage class by access frequency and watch retrieval and early-deletion fees.
- Egress and cross-region traffic can dominate bills; place chatty services together.
- Labels and budgets attribute cost to teams.
- An architecture decision record captures context, decision, alternatives and consequences.
```text
Decision: use Cloud Run instead of GKE for the orders API
Context:  small team, spiky traffic, stateless HTTP, no custom networking needs
Options:  GKE Autopilot (more control, more ops), Compute Engine MIG (most ops)
Decision: Cloud Run with min-instances=1 for latency
Cost:     pay per request; idle cost is one warm instance
Risks:    request timeout and no daemon workloads; revisit if we need sidecars or gRPC streaming at scale
```

##### Professional Cloud Architect Exam Preparation {p3}
> The Professional Cloud Architect exam is scenario driven: you read a case study and requirements, then choose the design that satisfies all of them. Success comes from reading precisely, spotting keywords and eliminating answers that violate a constraint. The sub-topics cover the exam structure, a method for case study questions and a quick reference of service choices.
- Exam areas: design and plan, manage provisioning, security and compliance, analyze and optimize, manage implementations, ensure reliability and operations.
- Prefer managed and serverless options when requirements allow.
- Look for keywords: global, lowest operations, compliance, minimal change, cost.
- Know IAM least privilege, networking options and storage and database choices cold.
- Eliminate answers that violate any stated requirement before comparing the rest.
| Requirement | Choose | Reject |
| --- | --- | --- |
| Global users, strongly consistent relational data | Cloud Spanner | Cloud SQL (regional), Bigtable (not relational) |

###### Exam Structure and Study Method {p3}
> The exam is about two hours of multiple-choice and multiple-select questions, many built around company case studies. It tests judgment, not memorization of commands. Study by domain, build small labs for each core service, and practice reading the question stem for the real constraint. Time management matters: answer the clear questions first and flag the long scenario ones for review.
- Sections cover design, security, networking, data, operations and optimization.
- Case studies describe business goals, technical constraints and existing environment; reread them for each question.
- Hands-on practice with Compute Engine, GKE, Cloud Run, Cloud SQL, Spanner and networking builds intuition.
- Read the official exam guide and sample case studies to see the style.
- Use elimination: discard options that break one requirement.
- Review IAM, VPC, load balancing and DR topics repeatedly; they appear everywhere.

###### Answering Case Study Questions: Keywords and Elimination {p3}
> Each question has a hidden priority in a few words. "Minimal operational overhead" favors managed or serverless. "Minimal changes to the existing application" favors lift-and-shift to Compute Engine. "Global", "strongly consistent" points toward Spanner or a global load balancer. "Least privilege" means narrow roles, service accounts and no keys. "Lowest cost for infrequently accessed data" points to Nearline or Coldline. Apply them in order: find the constraint, eliminate violators, and pick the simplest remaining option.
- Underline the constraint words: cost, latency, region, compliance, downtime, migration effort.
- Check every answer against every requirement; one violation removes it.
- When two answers remain, prefer the more managed, more secure or simpler one.
- Watch for answers that are technically valid but solve a different problem.
- Data residency requirements point to specific regions and organization policy restrictions.
- Hybrid connectivity: VPN for quick and cheap, Interconnect for high bandwidth and consistency.
- Migration speed versus modernization is a recurring trade-off.
? A company wants to move a legacy app with minimal changes and no re-architecture. Which compute option fits?
= **Compute Engine**, as a lift-and-shift: the app runs on VMs much as it did on-premises, with no re-architecture.
```text
Question pattern: "Users worldwide, relational data, must stay consistent, minimal ops"
  Keep:   Cloud Spanner (global, strongly consistent, managed)
  Reject: Cloud SQL (regional), Bigtable (not relational), self-managed DB on Compute Engine (high ops)

Question pattern: "Run a stateless container API, scale to zero, small team"
  Keep:   Cloud Run
  Reject: Compute Engine MIG (more ops), GKE Standard (cluster management)
```

###### Quick Reference: Service Selection Cheat Sheet {p3}
> Before the exam, be able to map a need to a service in seconds. This reference lists the common decisions across compute, data, messaging, networking and security. Memorize the defining feature of each service, because wrong options usually fail on exactly that feature, such as region scope, consistency, or operations burden.
- Messaging: Pub/Sub for asynchronous event streaming; Cloud Tasks for targeted task queues.
- Data processing: Dataflow for stream and batch pipelines, Dataproc for managed Spark and Hadoop, BigQuery for analytics.
- Security: Cloud KMS for keys, Secret Manager for secrets, VPC Service Controls for data exfiltration perimeters, Cloud Armor for WAF and DDoS.
- Networking: global load balancer for worldwide HTTP, Cloud VPN versus Interconnect for hybrid, Cloud DNS for DNS.
- Identity: Workload Identity Federation instead of service account keys for external workloads.
- Operations: Cloud Monitoring, Logging, Trace, Profiler, Error Reporting.
| Need | Service |
| --- | --- |
| Asynchronous messaging and event ingestion | Pub/Sub |
| Serverless stream or batch pipelines | Dataflow |
| Petabyte-scale analytics with SQL | BigQuery |
| Managed Spark or Hadoop | Dataproc |
| Block data exfiltration from managed services | VPC Service Controls |
| Web application firewall and DDoS protection | Cloud Armor |
| Customer-managed encryption keys | Cloud KMS |
| Store API keys and passwords | Secret Manager |
