## Cloud & DevOps
> Paths for running software: DevOps culture, Linux, networking, CI/CD, containers and Kubernetes, and designing and operating systems on Google Cloud.
- **DevOps Engineer**: the delivery pipeline and the platform it deploys to
- **Google Cloud Professional**: cloud services, IAM, networking and architecture on Google Cloud
- **Shared mindset**: automate everything, measure everything, design for failure
| Path | Courses | Study time |
| --- | --- | --- |
| DevOps Engineer | 5 | about 155 h |
| Google Cloud Professional | 5 | about 180 h |

### DevOps Engineer {p1}
> DevOps culture and practice, networking, Linux administration and CI/CD pipelines, then containers, Kubernetes, service meshes and asynchronous microservices. 5 courses, about 155 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | DevOps Fundamentals | Foundation | 15 h |
| 2 | Computer Networking for Beginners | Beginner | 25 h |
| 3 | Becoming a Linux System Administrator | Intermediate | 25 h |
| 4 | Implementing CI/CD | Intermediate | 30 h |
| 5 | Building a Microservices Architecture | Advanced | 60 h |

#### DevOps Fundamentals {p1} {#course-devops-fundamentals}
> Introduces DevOps culture, principles, the CALMS framework and everyday practices and tools that let teams ship software faster, safer and more reliably. (Foundation level · 15 h.)
- DevOps is a culture first (shared ownership between dev and ops) and tooling second.
- The goal is fast, frequent, low-risk delivery with quick feedback.
- Automation, measurement and sharing are recurring themes across all practices.
? Why is buying a CI tool not the same as adopting DevOps?

##### DevOps Overview {p1}
> DevOps joins development and operations so the same team builds, ships and runs the software. It emerged to remove the wall between teams who want change and teams who want stability.
- Traditional silos cause slow handoffs, blame and large risky releases.
- DevOps shortens the loop from idea to production and back with feedback.
- It covers the full lifecycle: plan, code, build, test, release, deploy, operate, monitor.
- Related terms: SRE, DevSecOps, platform engineering.
```text
Plan -> Code -> Build -> Test -> Release -> Deploy -> Operate -> Monitor
  ^                                                              |
  +-------------------------- feedback --------------------------+
```

##### DevOps Principles {p1}
> A few principles guide DevOps decisions: flow, feedback and continual learning, often framed as The Three Ways.
- Flow: make work visible, limit work in progress and use small batch sizes.
- Feedback: detect problems early with tests, monitoring and short loops.
- Continual learning: blameless post-mortems and experimentation.
- Small, frequent releases are less risky than big infrequent ones.
- Automate repetitive work to remove human error.

##### CALMS Framework {p1}
> CALMS is a checklist to assess DevOps adoption: Culture, Automation, Lean, Measurement and Sharing.
- **Culture:** shared responsibility, trust and collaboration across roles.
- **Automation:** build, test, deploy and infrastructure steps run without manual work.
- **Lean:** eliminate waste, deliver value in small increments.
- **Measurement:** track deployment frequency, lead time, change failure rate and time to restore (DORA metrics).
- **Sharing:** open knowledge, documentation and tools across teams.
? Which DORA metric measures stability and which measure speed?

##### DevOps Practices {p1}
> Practical DevOps combines version control, continuous integration and delivery, infrastructure as code, monitoring and feedback.
- Version control (Git) is the single source of truth for code and configuration.
- CI builds and tests every change; CD ships passing builds automatically or with one approval.
- Infrastructure as code makes environments reproducible and reviewable.
- Monitoring and logging close the loop by feeding production data back to developers.
- Common tools: Git, Jenkins/GitHub Actions, Docker, Kubernetes, Terraform, Prometheus.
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

##### DevOps Adoption Stories {p1}
> Case studies show how real organisations adopted DevOps, which obstacles they hit and the results they measured.
- Adoption is mostly cultural change, so start small with one team and one pipeline.
- Typical outcomes: higher deployment frequency, lower lead time and fewer failed releases.
- Common obstacles: resistance to change, legacy systems and unclear ownership.
- Measure before and after so the benefits are visible.


#### Computer Networking for Beginners {p1} {#course-computer-networking-for-beginners}
> Covers computer networking from the ground up: network types, the OSI and TCP/IP models, IP addressing, DNS, network security and networking services on AWS. (Beginner level · 25 h.)
- Networks move data in layers; each layer adds its own header (encapsulation).
- IP addresses locate hosts, ports locate applications, DNS maps names to addresses.
- Security is layered: firewalls, segmentation, encryption and least privilege.
- **Final project:** designing and configuring a network on AWS.
? What is the difference between an IP address and a MAC address?

##### Computer Network Fundamentals {p1}
> A computer network connects devices to share data and resources, classified by scope and topology.
- Scope: PAN, LAN, MAN, WAN; the Internet is a network of networks.
- Devices: switch (connects hosts in a LAN by MAC), router (connects networks by IP), access point, modem.
- Topologies: star (most common), bus, ring, mesh.
- Transmission can be wired (Ethernet, fibre) or wireless (Wi-Fi).
- Bandwidth is capacity, latency is delay, throughput is what you actually get.
```bash
ping -c 4 example.com        # reachability and round-trip latency
traceroute example.com       # hops between you and the host
ip addr                      # local interfaces and addresses
```

##### OSI and TCP/IP Models {p1}
> Layered models split networking into responsibilities so each layer can evolve independently.
- OSI has 7 layers: physical, data link, network, transport, session, presentation, application.
- TCP/IP collapses these into 4: link, internet, transport, application.
- Encapsulation: data becomes segment, then packet, then frame going down the stack.
- Transport: TCP is reliable and ordered; UDP is connectionless and lightweight.
- Know typical protocols: HTTP(S), SSH, FTP, SMTP, TCP, UDP, IP, ICMP, ARP, Ethernet.
| TCP/IP layer | Protocols | Unit of data |
| --- | --- | --- |
| Application | HTTP, DNS, SSH | Data |
| Transport | TCP, UDP | Segment (ports) |
| Internet | IP | Packet (IP addresses) |
| Link | Ethernet, Wi-Fi | Frame (MAC addresses) |

##### IP Addressing and Subnetting {p1}
> An IP address identifies a host on a network; a subnet mask splits it into network and host portions.
- IPv4 is 32 bits (for example `192.168.1.10`); IPv6 is 128 bits.
- CIDR notation `/24` means the first 24 bits are the network; it leaves 8 host bits, so 254 usable hosts.
- Private ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`; NAT lets them reach the Internet.
- Usable hosts = 2^(host bits) - 2 (network and broadcast addresses).
- DHCP assigns addresses automatically; the default gateway is the router to other networks.
```python
import ipaddress

net = ipaddress.ip_network("192.168.10.0/26")
print(net.netmask)            # 255.255.255.192
print(net.num_addresses - 2)  # 62 usable hosts
print(ipaddress.ip_address("192.168.10.5") in net)  # True
print(list(net.subnets(new_prefix=27)))             # split into two /27
```

##### Domain Name System Resolution {p1}
> DNS translates human-readable names to IP addresses through a hierarchy of servers and cached answers.
- Resolution path: stub resolver, recursive resolver, root, TLD, authoritative server.
- Record types: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), TXT, NS.
- TTL controls how long a record is cached; lower it before a planned change.
- Use `dig` or `nslookup` to inspect records.
```bash
dig example.com A +short
dig example.com MX
dig +trace example.com   # follow root -> TLD -> authoritative
```

##### Network Security Basics {p1}
> Network security protects confidentiality, integrity and availability using layered controls.
- Firewalls filter traffic by IP, port and protocol; default deny is safest.
- Segmentation (VLANs, subnets) limits how far an attacker can move.
- TLS encrypts traffic in transit; VPNs create encrypted tunnels between networks.
- Common attacks: sniffing, spoofing, man-in-the-middle, DoS/DDoS, port scanning.
- Apply least privilege and keep exposed services minimal and patched.
```bash
# Allow only SSH and HTTPS inbound (ufw)
sudo ufw default deny incoming
sudo ufw allow 22/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

##### Networking Services on AWS {p1}
> AWS provides virtual networking: a VPC with subnets, route tables, gateways and security groups that mirror a physical network.
- A VPC is your isolated network with a CIDR block; subnets live in one Availability Zone.
- Public subnets route to an Internet Gateway; private subnets reach out through a NAT Gateway.
- Security groups are stateful instance-level firewalls; network ACLs are stateless subnet-level.
- Route 53 provides DNS; Elastic Load Balancing distributes traffic.
```bash
aws ec2 create-vpc --cidr-block 10.0.0.0/16
aws ec2 create-subnet --vpc-id vpc-0abc --cidr-block 10.0.1.0/24 \
  --availability-zone ap-southeast-1a
aws ec2 create-internet-gateway
aws ec2 create-security-group --group-name web --description "web" --vpc-id vpc-0abc
aws ec2 authorize-security-group-ingress --group-id sg-0abc \
  --protocol tcp --port 443 --cidr 0.0.0.0/0
```


#### Becoming a Linux System Administrator {p2} {#course-becoming-a-linux-system-administrator}
> Covers Linux in depth: the shell, filesystem, shell scripting, services with systemd, system maintenance and containers built from Linux primitives. (Intermediate level · 25 h.)
- Everything in Linux is a file, and the shell composes small tools with pipes.
- Permissions, users and processes are the core of administration and security.
- systemd manages services; logs live in the journal.
- Containers are processes isolated with namespaces and limited with cgroups.
- **Projects:** a shell-script project and a final project administering a Linux system.
? What do namespaces and cgroups each provide for a container?

##### Introduction to Linux {p2}
> Linux is a Unix-like kernel; distributions (Ubuntu, Debian, Fedora, Alpine) bundle it with tools and package managers.
- The kernel manages hardware, memory and processes; user space programs talk to it via system calls.
- Distributions differ mainly in package manager (`apt`, `dnf`, `apk`) and release policy.
- Open-source licensing (GPL) is why Linux runs most servers and cloud workloads.
- Install software through the package manager so updates and dependencies are tracked.
```bash
uname -r                    # kernel version
cat /etc/os-release         # distribution info
sudo apt update && sudo apt install -y htop
```

##### Working with the Linux Shell {p2}
> The shell is the text interface to the system. Its power comes from small commands connected by pipes and redirection.
- Navigate with `pwd`, `ls`, `cd`; inspect with `cat`, `less`, `head`, `tail`.
- `|` pipes stdout to the next command; `>` overwrites, `>>` appends, `2>` redirects stderr.
- Search with `grep` and `find`; process text with `sed`, `awk`, `cut`, `sort`, `uniq`.
- Environment variables (`export`, `$PATH`) configure programs.
- `man <cmd>` and `--help` are the first stop for documentation.
```bash
# top 5 client IPs in an access log
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -5

# find large files modified in the last week
find /var/log -type f -size +100M -mtime -7
```

##### Linux Filesystem and Permissions {p2}
> Linux uses a single directory tree starting at `/`, with a permission model of owner, group and others.
- Key directories: `/etc` (config), `/var` (logs, variable data), `/home`, `/usr`, `/tmp`, `/dev`.
- Permissions `rwx` map to 4, 2, 1; `chmod 750` gives owner rwx, group r-x, others none.
- `chown user:group` changes ownership; the execute bit on a directory allows entering it.
- Hard links share an inode; symbolic links point to a path.
- `df -h` shows disk usage per filesystem; `du -sh` shows per directory; `mount` attaches filesystems.
```bash
ls -l deploy.sh              # -rw-r--r-- 1 alice dev 120 ...
chmod 750 deploy.sh          # rwx for owner, r-x for group, none for others
sudo chown alice:dev deploy.sh
ln -s /opt/app/current /srv/app   # symlink
df -h /                      # free space
```

##### Shell Scripting {p2}
> A shell script automates command sequences with variables, conditions, loops and functions. Writing it defensively avoids silent failures.
- Start with a shebang `#!/usr/bin/env bash` and make the file executable.
- `set -euo pipefail` aborts on errors, unset variables and failed pipe stages.
- Always quote expansions (`"$var"`) to survive spaces and globbing.
- Exit status `0` is success; check it with `$?` or `if command; then`.
- Use `$1`, `$@` for arguments and `trap` for cleanup.
```bash
#!/usr/bin/env bash
set -euo pipefail

backup_dir="${1:?usage: backup.sh <dir>}"
stamp=$(date +%F)

trap 'echo "backup failed" >&2' ERR

for f in "$backup_dir"/*.conf; do
  [[ -e "$f" ]] || continue
  cp -- "$f" "/var/backups/$(basename "$f").$stamp"
done
echo "done"
```

##### Linux Services with systemd {p2}
> A service is a long-running background process. systemd starts, supervises and orders services using unit files.
- `systemctl start|stop|restart|enable|status <unit>`; `enable` starts on boot.
- Unit files live in `/etc/systemd/system/`; run `systemctl daemon-reload` after editing them.
- `Restart=on-failure` brings crashed services back automatically.
- Logs go to the journal: `journalctl -u <unit> -f`.
- Run services as a dedicated unprivileged user.
```text
# /etc/systemd/system/myapp.service
[Unit]
Description=My app
After=network.target

[Service]
User=myapp
ExecStart=/opt/myapp/bin/server --port 8080
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

##### System Maintenance {p2}
> Maintenance keeps a system healthy: monitoring resources, managing users and packages, scheduling jobs and taking backups.
- Monitor with `top`/`htop`, `free -h`, `vmstat`, `iostat` and `ss -tulpn` for sockets.
- Create users with `useradd`, grant admin rights through `sudo` groups, and prefer SSH keys over passwords.
- Schedule recurring jobs with `cron` (or systemd timers).
- Keep packages patched; rotate logs with `logrotate`.
- Test that backups can actually be restored.
```bash
crontab -e
# m h dom mon dow  command
30 2 * * * /usr/local/bin/backup.sh /etc >> /var/log/backup.log 2>&1

sudo useradd -m -s /bin/bash deploy
sudo usermod -aG sudo deploy
```

##### Virtual Machines and Linux Containers {p2}
> VMs virtualise hardware with their own kernel; containers share the host kernel and isolate processes with namespaces and cgroups.
- A hypervisor (KVM, VirtualBox) runs VMs; each has a full OS and stronger isolation.
- Namespaces isolate what a process sees (PID, network, mount, user); cgroups cap CPU and memory.
- Containers start fast and are light, but share the host kernel.
- You can create a minimal container by hand with `unshare`.
```bash
# new PID + mount namespace, running a shell as "PID 1"
sudo unshare --pid --fork --mount-proc bash
ps aux          # only processes inside the namespace

# limit memory with cgroup v2
sudo systemd-run --scope -p MemoryMax=200M stress --vm 1 --vm-bytes 500M
```


#### Implementing CI/CD {p2} {#course-implementing-ci-cd}
> Shows how to build automated pipelines that integrate, test, deploy, monitor and secure an application using CI/CD practices. (Intermediate level · 30 h.)
- CI merges and verifies changes often; CD makes every passing build releasable or deployed.
- A pipeline is code: version-controlled, reviewable and repeatable.
- Fast feedback and small changes are the point; a slow or flaky pipeline defeats it.
- Security checks belong inside the pipeline (DevSecOps), not at the end.
- **Projects:** a first CI project and a final end-to-end CI/CD pipeline.
? What is the difference between continuous delivery and continuous deployment?

##### CI/CD Concepts {p2}
> CI/CD automates the path from commit to production. It reduces integration pain and release risk.
- Continuous Integration: merge to the main branch frequently, with automated build and tests on every change.
- Continuous Delivery: every green build is deployable, release needs a manual approval.
- Continuous Deployment: every green build goes to production automatically.
- Stages: source, build, test, package, deploy, verify.
```text
commit -> build -> unit tests -> package (artifact) -> deploy staging
       -> integration tests -> [approval] -> deploy production -> monitor
```

##### Continuous Integration Pipelines {p2}
> CI runs automated checks on every push or pull request, giving feedback before code merges.
- Test pyramid: many fast unit tests, fewer integration tests, few end-to-end tests.
- Add linting and static analysis; fail fast by ordering cheap checks first.
- Cache dependencies and run jobs in parallel to keep the pipeline short.
- Build one artifact and promote it unchanged through environments.
- Protect the main branch with required status checks.
```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm            # caches ~/.npm between runs
      - run: npm ci
      - run: npm run lint
      - run: npm test
```

##### Continuous Deployment Pipelines {p2}
> Continuous deployment automates releasing a built artifact to environments, with strategies that limit risk.
- Deploy to staging first, run smoke tests, then promote to production.
- Strategies: rolling, blue-green (switch traffic between two environments), canary (small percentage first).
- Keep a fast rollback path, such as redeploying the previous image tag.
- Use environment-specific secrets and approvals (GitHub Environments).
- Tag images with the commit SHA, never only `latest`.
```yaml
deploy:
  needs: test
  runs-on: ubuntu-latest
  environment: production      # can require manual approval
  steps:
    - uses: actions/checkout@v4
    - run: |
        docker build -t registry.example.com/app:${{ github.sha }} .
        docker push registry.example.com/app:${{ github.sha }}
    - run: kubectl set image deployment/app app=registry.example.com/app:${{ github.sha }}
```

##### Operations and Monitoring {p2}
> After deploy, operations keep the service healthy: observe it, alert on problems and feed lessons back into development.
- The pillars of observability are logs, metrics and traces.
- Alert on symptoms users feel (error rate, latency) rather than only on causes (CPU).
- Health checks and readiness probes let the platform restart or stop routing to bad instances.
- Dashboards and runbooks shorten time to restore; hold blameless post-mortems.
```yaml
# Prometheus alert: error ratio above 5% for 5 minutes
groups:
  - name: app
    rules:
      - alert: HighErrorRate
        expr: sum(rate(http_requests_total{status=~"5.."}[5m]))
              / sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels: {severity: page}
```

##### DevSecOps {p2}
> DevSecOps moves security checks into every pipeline stage ("shift left") so vulnerabilities are caught when they are cheap to fix.
- SAST scans source code, DAST probes a running app, SCA checks dependencies for known CVEs.
- Scan container images and infrastructure-as-code before deploy.
- Detect leaked secrets in commits and keep secrets in a secret manager, not in the repo.
- Gate the pipeline on severity thresholds and track fixes like any other bug.
```yaml
security:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
    - name: Dependency and filesystem scan
      uses: aquasecurity/trivy-action@0.28.0
      with:
        scan-type: fs
        severity: HIGH,CRITICAL
        exit-code: "1"          # fail the build on findings
```


#### Building a Microservices Architecture {p3} {#course-building-a-microservices-architecture}
> Builds a microservices architecture hands-on with containers, a container registry, Kubernetes, a service mesh and asynchronous communication. (Advanced level · 60 h.)
- Microservices split a system into small, independently deployable services owned by teams, trading simplicity for scalability and autonomy.
- Containers package each service; Kubernetes schedules, heals and scales them.
- Synchronous calls couple services; asynchronous messaging decouples them and improves resilience.
- A service mesh moves cross-cutting concerns (mTLS, retries, traffic splitting) out of application code.
- **Projects:** containerising and registering services, deploying them to Kubernetes, and a final microservices system.
? What new failure modes appear when one monolith call becomes a network call?

##### Microservices Fundamentals {p3}
> Microservices decompose an application by business capability, each service owning its data and deployable on its own.
- Benefits: independent deploys and scaling, fault isolation, technology freedom per team.
- Costs: network latency, distributed data consistency, operational complexity and harder debugging.
- Each service owns its database; share data through APIs or events, not a shared schema.
- Split along bounded contexts; do not start with microservices for a small team.
```text
client -> API gateway -> orders-service   -> orders-db
                      -> payments-service -> payments-db
                      -> catalog-service  -> catalog-db
orders-service --event: OrderPlaced--> message broker --> notification-service
```

##### Working with Containers {p3}
> Containers package an app with its dependencies into an image that runs the same everywhere. Docker builds images from a Dockerfile.
- Image layers are cached; order instructions from least to most frequently changing.
- Use small base images and multi-stage builds to keep images lean and reduce attack surface.
- Run as a non-root user; one process per container.
- Config comes from environment variables; data that must persist goes in volumes.
- Common commands: `build`, `run -p`, `ps`, `logs`, `exec`.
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

##### Container Registries {p3}
> A registry stores and distributes container images by repository and tag. Orchestrators pull images from it at deploy time.
- Image name format: `registry/namespace/repo:tag`; a digest (`@sha256:...`) pins exact content.
- Options: Docker Hub, Google Artifact Registry, Amazon ECR, GitHub Container Registry.
- Authenticate with `docker login` (or a cloud credential helper) before pushing private images.
- Tag with version or commit SHA; avoid relying on mutable `latest`.
- Scan images and restrict who can push.
```bash
docker build -t asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0 .
gcloud auth configure-docker asia-southeast2-docker.pkg.dev
docker push asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0
docker pull asia-southeast2-docker.pkg.dev/my-proj/shop/orders:1.4.0
```

##### Container Orchestration Concepts {p3}
> Running many containers across many machines needs automation for scheduling, networking, scaling, and recovery.
- An orchestrator places containers on nodes based on resources, restarts failed ones and rolls out updates.
- Declarative model: you describe desired state; a control loop reconciles actual state toward it.
- Provides service discovery, load balancing, config and secret management, and autoscaling.
- Alternatives: Kubernetes (dominant), Docker Swarm, Nomad.
```text
desired state (YAML) --> API server --> controller loop
   "3 replicas of orders"                 observes: 2 running
                                          action: start 1 more pod
```

##### Deploying on Kubernetes {p3}
> Kubernetes models workloads as objects: Pods run containers, Deployments manage replicas and rollouts, Services give stable network endpoints.
- A Pod is the smallest unit; a Deployment keeps N replicas and does rolling updates.
- Services (ClusterIP, NodePort, LoadBalancer) route to Pods selected by labels.
- ConfigMaps and Secrets inject configuration; set resource `requests` and `limits`.
- Liveness and readiness probes control restarts and traffic.
- Inspect with `kubectl get`, `describe`, `logs`; roll back with `kubectl rollout undo`.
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

##### Service Mesh with Sidecars {p3}
> A service mesh handles service-to-service traffic in the infrastructure layer, usually through a proxy next to each service.
- A data plane (proxies such as Envoy) carries traffic; a control plane (Istio, Linkerd) configures it.
- Features: mutual TLS, retries and timeouts, circuit breaking, traffic splitting, metrics and tracing.
- Removes boilerplate from each service, at the cost of extra latency and operational complexity.
- Canary releases are done by weighting traffic between versions.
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

##### Asynchronous Communication Between Services {p3}
> Services can communicate through a message broker instead of direct calls, which decouples them in time and availability.
- Patterns: queues (point-to-point work distribution) and publish/subscribe topics (events to many consumers).
- Producers do not wait for consumers; a slow or down consumer does not break the producer.
- Delivery is usually at-least-once, so consumers must be idempotent.
- Use dead-letter queues for messages that keep failing.
- Brokers: RabbitMQ, Kafka, Google Pub/Sub, Amazon SQS.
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

### Google Cloud Professional {p1}
> Cloud fundamentals, JavaScript and a Node.js back end on Compute Engine, then the Google Cloud Engineer and Cloud Architect skill sets. 5 courses, about 180 hours of study.
| Step | Course | Level | Study time |
| --- | --- | --- | --- |
| 1 | Google Cloud Fundamentals | Foundation | 12 h |
| 2 | JavaScript Programming Fundamentals | Foundation | 46 h |
| 3 | Back-End for Beginners with Google Cloud | Beginner | 45 h |
| 4 | Becoming a Google Cloud Engineer | Intermediate | 42 h |
| 5 | Becoming a Google Cloud Architect | Advanced | 35 h |

#### Google Cloud Fundamentals {p1} {#course-google-cloud-fundamentals}
> Explains cloud concepts and the core Google Cloud services for compute, networking, storage, databases, security and billing. Afterwards you can describe how Google Cloud creates business value and set up a project safely. (Foundation level · 12 h.)
- Resources live in a hierarchy: organization, folders, projects, resources.
- Know the service families: Compute Engine, GKE, Cloud Run, Cloud Storage, Cloud SQL, BigQuery.
- Security follows shared responsibility with IAM at the center.
- Billing accounts and budgets keep spending under control.
? What is a Google Cloud project and why is it the main unit of isolation?

##### Cloud Computing Concepts {p1}
> Cloud computing provides shared, elastic resources on demand. Google Cloud delivers it through a global network.
- NIST traits: on-demand self-service, broad access, pooling, rapid elasticity, measured service.
- IaaS, PaaS, SaaS and serverless differ in what you manage.
- Regions contain zones; multi-zone deployments survive a zone failure.
- Public, private and hybrid or multi-cloud models.
```bash
gcloud config set project my-project-id
gcloud compute regions list --format="value(name)" | head
```

##### Servers and Networking on Google Cloud {p1}
> Compute Engine, GKE, App Engine and Cloud Run cover the range from VMs to serverless, all attached to a global VPC.
- Compute Engine: VMs with machine types and custom sizes.
- GKE runs Kubernetes; Cloud Run runs stateless containers that scale to zero.
- A VPC network is global; subnets are regional.
- Firewall rules control traffic by tag or service account.
- Cloud Load Balancing offers a single global anycast IP.
```bash
gcloud compute instances create web-1 --zone=asia-southeast2-a \
  --machine-type=e2-medium \
  --image-family=debian-12 --image-project=debian-cloud
gcloud compute firewall-rules create allow-http \
  --allow=tcp:80 --target-tags=http-server
```

##### Storage and Databases on Google Cloud {p1}
> Pick storage by data shape: objects, blocks, files, relational, NoSQL or analytics.
- Cloud Storage classes: Standard, Nearline, Coldline, Archive.
- Persistent Disk is block storage for VMs; Filestore is managed NFS.
- Cloud SQL (MySQL, PostgreSQL, SQL Server), Spanner (global relational), Firestore and Bigtable (NoSQL).
- BigQuery is a serverless data warehouse queried with SQL.
```bash
gcloud storage buckets create gs://my-demo-bucket-12345 \
  --location=asia-southeast2 --default-storage-class=STANDARD
gcloud storage cp report.pdf gs://my-demo-bucket-12345/
```

##### Security and Compliance on Google Cloud {p1}
> Google secures the infrastructure; you configure identity, data and network access. Compliance programs certify the platform.
- IAM binds a member to a role on a resource, inherited down the hierarchy.
- Use predefined or custom roles over primitive Owner, Editor, Viewer.
- Data is encrypted at rest and in transit by default; Cloud KMS gives customer-managed keys.
- Service accounts identify workloads, not people.
- Certifications such as ISO 27001 and SOC 2 help with compliance, but your configuration still matters.
? Why avoid granting the Owner role broadly?
```bash
gcloud projects add-iam-policy-binding my-project-id \
  --member="user:dev@example.com" \
  --role="roles/storage.objectViewer"
```

##### Cost and Billing on Google Cloud {p1}
> Billing accounts pay for projects. Budgets, alerts and discounts manage spending.
- Billing accounts link to projects; one account can pay for many projects.
- Budgets send alerts but do not stop spending by themselves.
- Sustained use, committed use and Spot VMs lower compute cost.
- Labels allow cost breakdown by team or environment.
- Billing export to BigQuery enables detailed analysis.
```bash
gcloud billing budgets create --billing-account=0123AB-4567CD-89EF01 \
  --display-name="monthly" --budget-amount=100USD \
  --threshold-rule=percent=0.8
```

##### Increasing Business Value with Google Cloud {p1}
> Cloud adoption pays off through agility, data insight and innovation. Google Cloud emphasizes data, AI and open source.
- Digital transformation: modernize infrastructure, then applications, then operations.
- Data analytics and AI (BigQuery, Vertex AI) turn data into decisions.
- Open standards like Kubernetes lower lock-in risk.
- Sustainability and TCO are part of the business case.
| Business case | Example |
| --- | --- |
| Problem | Batch reports take 8 h |
| Cloud lever | BigQuery serverless analytics |
| Success metric | Report time under 10 min; cost per query |


#### JavaScript Programming Fundamentals {p1}
> Shared course (Foundation level · 46 h). It is mapped in full under the Front-End Web Developer path; open the connected topic below for its modules, key points and code.
- Take it once: it counts toward every path that includes it
~ #course-javascript-programming-fundamentals

#### Back-End for Beginners with Google Cloud {p1} {#course-back-end-for-beginners-with-google-cloud}
> Builds a RESTful API with Node.js, from the HTTP server and routing through to deployment on Google Cloud Compute Engine and testing with Postman. Afterwards you can ship a simple back-end API to the cloud. (Beginner level · 45 h.)
- A back-end serves data over HTTP; REST maps resources to URLs and actions to methods.
- Node.js runs JavaScript outside the browser; hapi provides routing and request handling.
- Deploying means a VM, a process manager and open firewall ports.
- **Final project:** a RESTful API for a bookshelf app deployed on Google Cloud.
? What status code should a successful resource creation return?

##### Introduction to Back-End Development {p1}
> The back-end handles data, logic and security behind client apps. Clients and servers talk over HTTP.
- Client-server model: request in, response out.
- HTTP methods GET, POST, PUT, DELETE map to read, create, update, delete.
- Status codes group: 2xx success, 3xx redirect, 4xx client error, 5xx server error.
- Data is exchanged as JSON.
```http
POST /books HTTP/1.1
Host: api.example.com
Content-Type: application/json

{"title": "Dune", "year": 1965}
```

##### Node.js Fundamentals for Back-End {p1}
> Node.js uses an event loop with non-blocking I/O. Modules, npm and core APIs form the toolbox.
- Use ES modules (`import`/`export`) and `package.json` scripts.
- `process.env` carries configuration; never hard-code secrets.
- Core modules: `fs`, `http`, `events`, `path`.
- Async work via Promises and async/await.
```js
import { readFile } from "node:fs/promises";

// non-blocking read; the event loop keeps serving other work
const text = await readFile("./notes.txt", "utf8");
console.log(text.length);
console.log(process.env.PORT ?? 3000);
```

##### Building a Web Service with Node.js {p1}
> Build a RESTful web service with an HTTP server, routing, request parsing and responses.
- Core `http.createServer` handles every request in one callback; frameworks add routing.
- Route = method + path; read path params, query and JSON payload.
- Validate input and return 400 for bad requests, 404 for unknown resources.
- Return consistent JSON shapes with proper status codes.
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

##### Deploying Web Services on Google Cloud {p1}
> Run the API on a Compute Engine VM that stays reachable and restarts after a crash.
- Create a VM, open the port via a firewall rule, SSH in.
- Install Node.js, copy the code, run `npm ci --omit=dev`.
- Listen on `0.0.0.0`, not `localhost`, or the world cannot reach it.
- Use a process manager such as pm2 or systemd to restart the app.
- Reserve a static external IP so the address does not change.
```bash
gcloud compute instances create api-vm --zone=asia-southeast2-a \
  --machine-type=e2-small --tags=api
gcloud compute firewall-rules create allow-api --allow=tcp:9000 --target-tags=api
gcloud compute ssh api-vm --zone=asia-southeast2-a
# on the VM
npm ci --omit=dev && npx pm2 start src/server.js --name api
```

##### Consuming and Testing RESTful APIs with Postman {p1}
> Postman sends requests and checks responses, so you can test an API without a client app.
- Collections group requests; environments hold variables like `{{baseUrl}}`.
- Tests run JavaScript after the response using the `pm` object.
- Test status code, body shape and headers.
- Run a collection to regression-test the whole API.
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

#### Becoming a Google Cloud Engineer {p2} {#course-becoming-a-google-cloud-engineer}
> Hands-on use of Google Cloud: compute, data, networking, monitoring, IAM and deployment. Afterwards you can deploy and operate applications on Google Cloud with gcloud. (Intermediate level · 42 h.)
- The course covers Compute Engine, Cloud Storage, Cloud SQL, VPC, Cloud Logging and Monitoring, IAM.
- Learn by doing with gcloud and the console.
- **Projects:** a first project deploying on Google Cloud and a final project implementing a complete cloud solution.
- Operate with least privilege, monitoring and automation.
? When would you pick Cloud Run over Compute Engine?

##### Introduction to Google Cloud Engineering {p2}
> Set up the resource hierarchy, projects, APIs and the gcloud tooling used throughout the course.
- Enable each service API per project before using it.
- Cloud Shell gives a preconfigured terminal.
- gcloud configurations switch between projects and accounts.
- Organization policies and folders enforce guardrails.
```bash
gcloud auth login
gcloud config configurations create dev
gcloud config set project my-project-id
gcloud services enable compute.googleapis.com storage.googleapis.com
```

##### Compute Services on Google Cloud {p2}
> Run workloads on Compute Engine VMs, managed instance groups, GKE or Cloud Run.
- Instance templates plus managed instance groups give autoscaling and auto-healing.
- Startup scripts bootstrap a VM.
- Preemptible or Spot VMs are cheap but can be reclaimed.
- Cloud Run scales containers to zero and bills per request time.
- Cloud Functions runs single-purpose event code.
```bash
gcloud compute instance-templates create web-tpl \
  --machine-type=e2-small --metadata-from-file=startup-script=startup.sh
gcloud compute instance-groups managed create web-mig \
  --template=web-tpl --size=2 --zone=asia-southeast2-a
gcloud compute instance-groups managed set-autoscaling web-mig \
  --zone=asia-southeast2-a --max-num-replicas=5 --target-cpu-utilization=0.6
```

##### Data Services on Google Cloud {p2}
> Cloud Storage, Cloud SQL, Firestore and BigQuery hold application and analytical data.
- Cloud Storage: choose location type and class; use signed URLs for temporary access.
- Cloud SQL: enable high availability, backups and private IP.
- Firestore: document NoSQL with realtime listeners.
- BigQuery: pay per bytes scanned; partition and cluster tables.
```bash
gcloud sql instances create app-db --database-version=POSTGRES_16 \
  --tier=db-f1-micro --region=asia-southeast2 --availability-type=ZONAL
gcloud storage sign-url gs://my-demo-bucket-12345/report.pdf \
  --duration=1h --private-key-file=key.json
```

##### Networking Services on Google Cloud {p2}
> Custom VPCs, firewall rules, load balancers, Cloud DNS and VPN connect and expose workloads.
- Custom-mode VPC with explicit subnets beats the default network for production.
- Firewall rules are stateful and priority-ordered; implied deny ingress.
- Cloud NAT lets private VMs reach the internet.
- Cloud VPN or Interconnect link to on-premises.
- HTTP(S) load balancer is global with a single anycast IP.
```bash
gcloud compute networks create app-vpc --subnet-mode=custom
gcloud compute networks subnets create app-sub --network=app-vpc \
  --range=10.10.0.0/24 --region=asia-southeast2
gcloud compute routers nats create nat1 --router=r1 \
  --region=asia-southeast2 --auto-allocate-nat-external-ips \
  --nat-all-subnet-ip-ranges
```

##### Cloud Monitoring and Logging {p2}
> Cloud Logging collects logs, Cloud Monitoring collects metrics, and alerting policies notify on problems.
- Ops Agent ships VM logs and metrics.
- Log Router sinks export logs to Cloud Storage, BigQuery or Pub/Sub.
- Log-based metrics turn log patterns into charts and alerts.
- Uptime checks verify external availability.
- Audit logs record admin and data access.
```bash
gcloud logging read \
  'resource.type="gce_instance" AND severity>=ERROR' \
  --limit=10 --format=json
gcloud logging sinks create err-sink \
  storage.googleapis.com/my-log-bucket --log-filter='severity>=ERROR'
```

##### Identity and Access Management on Google Cloud {p2}
> IAM roles bind principals to permissions on resources; service accounts give workloads identity.
- Policies inherit from organization to folder to project to resource.
- Prefer predefined roles; create custom roles for exact needs.
- Attach service accounts to VMs rather than distributing key files.
- Impersonation and Workload Identity avoid long-lived keys.
- Audit policies with IAM Recommender.
? Why are service account keys discouraged?
```bash
gcloud iam service-accounts create app-sa --display-name="App SA"
gcloud projects add-iam-policy-binding my-project-id \
  --member="serviceAccount:app-sa@my-project-id.iam.gserviceaccount.com" \
  --role="roles/cloudsql.client"
```

##### Deploying Cloud Solutions on Google Cloud {p2}
> Put it together: build a container, deploy it, connect it to data and expose it securely.
- Cloud Build builds images; Artifact Registry stores them.
- Cloud Run deploys from an image with environment variables and secrets from Secret Manager.
- Deployment Manager or Terraform codifies infrastructure.
- Use revisions and traffic splitting for safe rollouts.
```bash
gcloud builds submit --tag asia-southeast2-docker.pkg.dev/my-project-id/app/api:1.0
gcloud run deploy api \
  --image=asia-southeast2-docker.pkg.dev/my-project-id/app/api:1.0 \
  --region=asia-southeast2 --allow-unauthenticated \
  --set-secrets=DB_PASS=db-pass:latest
```


#### Becoming a Google Cloud Architect {p3} {#course-becoming-a-google-cloud-architect}
> Designing Google Cloud architectures from VMs to highly available, scalable and automated solutions, with preparation for the Professional Cloud Architect exam. Afterwards you can choose services against requirements and justify trade-offs. (Advanced level · 35 h.)
- Start from requirements: availability, latency, compliance, cost, then pick services.
- High availability means multiple zones, load balancing and managed services.
- Automate with managed instance groups, IaC and CI/CD.
- **Projects:** a first project building on Compute Engine and a final project designing a highly available architecture.
? How do you decide between regional and multi-regional designs?

##### Google Cloud Fundamentals for Architects {p3}
> Core concepts an architect uses daily: resource hierarchy, IAM, billing and the global network.
- Use folders and projects to separate environments and teams.
- Organization policies provide guardrails across the hierarchy.
- Quotas protect you; request increases early.
- Design with the shared responsibility model in mind.
```bash
gcloud resource-manager folders create --display-name="prod" --organization=123456789
gcloud projects create shop-prod-001 --folder=987654321
gcloud org-policies set-policy policy.yaml --project=shop-prod-001
```

##### Google Cloud Infrastructure Design {p3}
> Choose compute, storage, database and network building blocks matched to workload needs.
- Compute: Compute Engine for control, GKE for orchestration, Cloud Run for stateless services.
- Databases: Cloud SQL for regional relational, Spanner for global consistency, Bigtable for wide-column scale.
- Storage class by access frequency; Shared VPC for central network control.
- Private Google Access and Private Service Connect keep traffic off the public internet.
```bash
gcloud compute networks create host-vpc --subnet-mode=custom
gcloud compute shared-vpc enable host-project-id
gcloud compute shared-vpc associated-projects add service-project-id \
  --host-project=host-project-id
```

##### Management and Monitoring for Architects {p3}
> Operate what you design: SLOs, monitoring, logging and incident readiness.
- Define SLIs and SLOs; alert on error-budget burn rather than raw metrics.
- Cloud Monitoring dashboards and alert policies, Cloud Trace and Profiler for performance.
- Centralize logs with aggregated sinks.
- Error Reporting groups application exceptions.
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
```

##### Scaling and Automation on Google Cloud {p3}
> Scale capacity with demand and automate delivery to avoid manual drift.
- Managed instance groups autoscale on CPU, load balancer utilization or custom metrics.
- Regional MIGs spread instances across zones.
- GKE offers horizontal pod and cluster autoscaling.
- Terraform and Cloud Build pipelines make environments reproducible.
```bash
gcloud compute instance-groups managed create web-rmig \
  --template=web-tpl --size=3 --region=asia-southeast2
gcloud compute instance-groups managed set-autoscaling web-rmig \
  --region=asia-southeast2 --max-num-replicas=10 --target-cpu-utilization=0.6
```

##### Designing and Deploying Cloud Solutions {p3}
> Turn requirements into a deployable design: highly available, secure, cost-efficient and operable.
- Eliminate single points of failure with zones, health checks and load balancers.
- Balance cost: committed use discounts, Spot for batch, autoscaling for spikes.
- Plan disaster recovery by RTO and RPO.
- Document trade-offs; architecture is about explicit compromises.
? What changes when you need RPO near zero across regions?
```bash
gcloud compute backend-services create web-bes --global \
  --protocol=HTTP --health-checks=web-hc
gcloud compute backend-services add-backend web-bes --global \
  --instance-group=web-rmig --instance-group-region=asia-southeast2
```

##### Professional Cloud Architect Exam Preparation {p3}
> The exam is case-study driven. Practice reading requirements and eliminating answers that violate them.
- Exam sections: design, manage, secure, analyze, optimize, ensure reliability.
- Prefer managed and serverless options when requirements allow.
- Look for keywords: global, lowest ops, compliance, minimal change, cost.
- Know IAM least privilege, networking options and storage choices cold.
| Requirement | Choose | Reject |
| --- | --- | --- |
| Global users, strongly consistent relational data | Cloud Spanner | Cloud SQL (regional), Bigtable (not relational) |
