# Roadmap progress

Fork the repository and tick steps as you finish them. Your commit history becomes the record. To track progress in a GitHub issue instead, open a new issue in your fork from the **Roadmap progress** template.

Started on:

Track: starting out / already in DevOps, focusing on the AI rows

### Layer 1: Systems and hardware
- [ ] 1.1 Pick an operating system
- [ ] 1.2 Operating system playlist
- [ ] 1.3 Linux Journey
- [ ] 1.4 Inspect your own laptop
- [ ] 1.5 CPU vs GPU
- [ ] 1.6 Memory hierarchy
- [ ] 1.7 Latency numbers
- [ ] Lab 1 and self-check
- [ ] Deliverable: explain what happens between launching an application and it running on a CPU core

#### Topics: Linux
- [ ] File system and permissions
- [ ] Processes and signals
- [ ] systemd and services
- [ ] journalctl and logs
- [ ] SSH, keys and config
- [ ] Users, groups and sudo
- [ ] Cron and timers
- [ ] Disk, mounts and inodes
- [ ] Networking tools
- [ ] Package managers

### Layer 2: Programming languages
- [ ] 2.1 Python virtual environments and packages
- [ ] 2.2 Automate the Boring Stuff
- [ ] 2.3 Automate a weekly task
- [ ] 2.4 Compare your script with an AI agent's version
- [ ] 2.5 CS50, the C weeks
- [ ] 2.6 CUDA programming model
- [ ] 2.7 Go (optional)
- [ ] 2.8 Rust (optional)
- [ ] 2.9 Languages by role (optional)
- [ ] Lab 2 and self-check
- [ ] Deliverable: a scheduled script and a written comparison with the agent's version

#### Topics: Scripting
- [ ] Bash quoting and pipes
- [ ] grep, sed and awk
- [ ] Exit codes and set -e
- [ ] Traps and cleanup
- [ ] Python for automation
- [ ] Boto3 and cloud SDKs
- [ ] Working with JSON and jq
- [ ] API calls and retries
- [ ] Writing a CLI
- [ ] Make it idempotent

### Layer 3: Networking and the GPU networking stack
- [ ] 3.1 Networking crash course
- [ ] 3.2 MTU
- [ ] 3.3 APIs crash course
- [ ] 3.4 TLS handshake and BGP
- [ ] 3.5 ping, traceroute, dig, curl and Wireshark
- [ ] 3.6 RDMA, NVIDIA AI Networking path
- [ ] 3.7 NVLink
- [ ] 3.8 RoCE and InfiniBand
- [ ] Lab 3 and self-check
- [ ] Deliverable: a traced request with every hop and protocol named

### Layer 4: Databases and storage
- [ ] 4.1 CS50 SQL
- [ ] 4.2 SQLBolt
- [ ] 4.3 RAG and vector search
- [ ] 4.4 Text-to-SQL access design
- [ ] 4.5 Block, file and object storage
- [ ] 4.6 Cold vs warm model load
- [ ] Lab 4 and self-check
- [ ] Deliverable: a JOIN query, an index before-and-after, and a timed model load

### Layer 5: Infrastructure as code, cloud and GitOps
- [ ] 5.1 Terraform
- [ ] 5.2 One cloud provider's core services
- [ ] 5.3 60DaysToCloud
- [ ] 5.4 Practitioner-level course
- [ ] 5.5 GPU instances and managed Kubernetes
- [ ] 5.6 GitOps (build after Layer 6)
- [ ] Lab 5 and self-check
- [ ] Deliverable: drift created by hand and caught by `terraform plan`

#### Topics: Terraform
- [ ] Providers and resources
- [ ] State and remote backend
- [ ] State locking
- [ ] Modules and reuse
- [ ] Variables and outputs
- [ ] Plan before apply
- [ ] Workspaces per environment
- [ ] Drift detection
- [ ] Importing real resources
- [ ] Tagging and cost

#### Topics: Ansible
- [ ] Inventory and groups
- [ ] Playbooks and tasks
- [ ] Roles and structure
- [ ] Variables and facts
- [ ] Templates with Jinja2
- [ ] Handlers and notify
- [ ] Idempotency
- [ ] Ansible Vault
- [ ] Dynamic inventory
- [ ] Tags and limits

#### Topics: AWS
- [ ] IAM roles and policies
- [ ] VPC, subnets, routing
- [ ] EC2 and autoscaling
- [ ] S3 and lifecycle rules
- [ ] RDS and backups
- [ ] EKS and ECS
- [ ] Lambda and API Gateway
- [ ] CloudWatch and alarms
- [ ] Route 53 and ACM
- [ ] Cost Explorer and budgets

#### Topics: Azure
- [ ] Entra ID and RBAC
- [ ] Resource groups
- [ ] VNets and NSGs
- [ ] Virtual Machines and VMSS
- [ ] Blob Storage
- [ ] Azure SQL and Cosmos DB
- [ ] AKS
- [ ] Functions and App Service
- [ ] Monitor and Log Analytics
- [ ] Cost management

#### Topics: Google Cloud
- [ ] IAM and service accounts
- [ ] Projects and folders
- [ ] VPC and firewall rules
- [ ] Compute Engine
- [ ] Cloud Storage
- [ ] Cloud SQL and Spanner
- [ ] GKE and Autopilot
- [ ] Cloud Run and Functions
- [ ] Cloud Logging and Monitoring
- [ ] BigQuery

### Layer 6: Containers, Kubernetes, Slurm and CI/CD
- [ ] 6.1 Docker crash course
- [ ] 6.2 Docker project
- [ ] 6.3 Kubernetes Part 1 on a kind cluster
- [ ] 6.4 CI/CD crash course
- [ ] 6.5 DevOps and AIOps project
- [ ] 6.6 GPUs in Kubernetes
- [ ] 6.7 Operators and custom resources
- [ ] 6.8 Slurm (optional)
- [ ] Lab 6 and self-check
- [ ] Deliverable: an image built, scanned and pushed by CI, running on kind

#### Topics: Docker
- [ ] Images vs containers
- [ ] Writing a Dockerfile
- [ ] Layer caching
- [ ] Multi-stage builds
- [ ] Volumes and bind mounts
- [ ] Networks and ports
- [ ] Docker Compose
- [ ] Image size and slimming
- [ ] Non-root containers
- [ ] Registries and tags

#### Topics: Kubernetes
- [ ] Pods and Deployments
- [ ] Services and Endpoints
- [ ] ConfigMaps and Secrets
- [ ] Ingress and TLS
- [ ] Requests and limits
- [ ] Liveness and readiness
- [ ] Rolling update and rollback
- [ ] HPA and autoscaling
- [ ] StatefulSets and PVCs
- [ ] kubectl debug and events

#### Topics: OpenShift
- [ ] Projects vs namespaces
- [ ] Routes vs Ingress
- [ ] BuildConfig and S2I
- [ ] ImageStreams
- [ ] DeploymentConfig
- [ ] Operators and OLM
- [ ] SCC and security context
- [ ] oc CLI essentials
- [ ] Templates and Helm
- [ ] Integrated registry

#### Topics: CI/CD
- [ ] Pipeline as code
- [ ] Build once, promote many
- [ ] Caching the build
- [ ] Test gates that block
- [ ] Artifacts and versioning
- [ ] Environments and approvals
- [ ] Secrets in the pipeline
- [ ] GitOps with Argo CD
- [ ] Blue-green and canary
- [ ] Automatic rollback

### Layer 7: Security
- [ ] 7.1 CS50 Cybersecurity
- [ ] 7.2 The Big IAM Challenge
- [ ] 7.3 Container and Kubernetes security
- [ ] 7.4 CKS curriculum
- [ ] 7.5 GPU time-slicing and MIG
- [ ] Lab 7 and self-check
- [ ] Deliverable: a non-root pod behind a network policy, from a scanned image

#### Topics: Security (DevSecOps)
- [ ] Secrets management
- [ ] Vault and sealed secrets
- [ ] SAST and dependency scan
- [ ] Container image scanning
- [ ] IAM and least privilege
- [ ] Network policies
- [ ] TLS everywhere
- [ ] Signed images and SBOM
- [ ] Audit logging
- [ ] Compliance as code

### Layer 8: AI infrastructure and inference
- [ ] 8.1 Training vs inference
- [ ] 8.2 AI inference crash course
- [ ] 8.3 Transformer Explainer and LLM Visualization
- [ ] 8.4 Serve a model with Ollama
- [ ] 8.5 vLLM project on Docker and Kubernetes
- [ ] 8.6 Follow one inference codebase
- [ ] Lab 8 and self-check
- [ ] Deliverable: prefill and decode timings measured and explained

### Layer 9: Observability
- [ ] 9.1 Metrics, logs and traces
- [ ] 9.2 Prometheus and Grafana
- [ ] 9.3 CPU and memory dashboard
- [ ] 9.4 DCGM exporter
- [ ] 9.5 Inference benchmarking metrics
- [ ] 9.6 Monitoring stage of the DevOps and AIOps project
- [ ] Lab 9 and self-check
- [ ] Deliverable: your own dashboard, and TTFT vs inter-token latency explained

#### Topics: Monitoring & Logging
- [ ] Metrics, logs and traces
- [ ] Prometheus and PromQL
- [ ] Exporters and scraping
- [ ] Grafana dashboards
- [ ] Alertmanager rules
- [ ] Structured logging
- [ ] ELK and Loki
- [ ] Log retention and cost
- [ ] Distributed tracing
- [ ] Golden signals

#### Topics: SRE
- [ ] SLI, SLO and SLA
- [ ] Error budgets
- [ ] Alerts that matter
- [ ] On-call and escalation
- [ ] Incident command
- [ ] Blameless postmortems
- [ ] Runbooks
- [ ] Chaos engineering
- [ ] Capacity planning
- [ ] Toil reduction

### Habits to keep
- [ ] Reviewing an inference project's merged pull requests weekly
- [ ] Reading code an AI agent generates before running it
- [ ] Intentional issues in the DevOps and AIOps project found and fixed

### Skills wall: target certifications
- [ ] CKA (Layer 6)
- [ ] Terraform Associate (Layer 5)
- [ ] AWS Solutions Architect (Layer 5)
- [ ] Azure AZ-104 (Layer 5)

### Skills wall: high priority categories
- [ ] Kubernetes Networking & Identity (9 tools, page 1)
- [ ] Platform Engineering (9 tools, page 2)
- [ ] Kubernetes Security & Policy (9 tools, page 2)

### Skills wall: medium priority categories
- [ ] Infrastructure Automation (5 tools, page 1)
- [ ] Cloud-native Scaling (4 tools, page 1)

### Skills wall: core categories
- [ ] AWS Architecture (15 tools, page 1)
- [ ] Cloud Platforms (5 tools, page 1)
- [ ] Package Management (2 tools, page 1)
- [ ] Azure Architecture (12 tools, page 1)
- [ ] Cloud & FinOps (5 tools, page 1)
- [ ] Containers & Orchestration (8 tools, page 1)
- [ ] Infrastructure as Code (4 tools, page 1)
- [ ] Databases, Storage & Messaging (5 tools, page 1)
- [ ] Networking & Web Servers (5 tools, page 1)
- [ ] Monitoring & Observability (10 tools, page 2)
- [ ] Advanced Observability & SRE (10 tools, page 2)
- [ ] Resilience & Testing (5 tools, page 2)
- [ ] CI/CD & GitOps (9 tools, page 2)
- [ ] DevSecOps & Security Testing (7 tools, page 3)
- [ ] Supply-chain Security (7 tools, page 3)
- [ ] SAST (Static Code Analysis) (4 tools, page 3)
- [ ] Network Security (3 tools, page 3)
- [ ] Secrets Management (4 tools, page 3)
- [ ] Dependency Scanning (SCA) (4 tools, page 3)
- [ ] DAST & Pen Testing (3 tools, page 3)
- [ ] Compliance & Hardening (4 tools, page 3)
- [ ] Version Control (3 tools, page 4)
- [ ] Languages & Frameworks (7 tools, page 4)
- [ ] Linux & Scripting (2 tools, page 4)
- [ ] AI & Automation (3 tools, page 4)

### Interview prep
- [ ] 01 Cloud Platforms (21 questions)
- [ ] 02 Containers and Orchestration (38 questions)
- [ ] 03 CI/CD and GitOps (45 questions)
- [ ] 04 Infrastructure as Code (29 questions)
- [ ] 05 Package Management (11 questions)
- [ ] 06 Secrets Management (16 questions)
- [ ] 07 DevSecOps and Security Testing (28 questions)
- [ ] 08 Monitoring and Observability (42 questions)
- [ ] 09 Networking and Web Servers (22 questions)
- [ ] 10 Virtualization (6 questions)
- [ ] 11 Databases, Object Storage and Messaging (26 questions)
- [ ] 12 Programming and Development (35 questions)
- [ ] 13 Scripting and Automation (11 questions)
- [ ] 14 Cloud AI Services (10 questions)
- [ ] 15 Version Control (18 questions)
- [ ] 16 More Questions (Part 3) (82 questions)
- [ ] 17 Linux and Networking Fundamentals (Part 4) (21 questions)
- [ ] 18 DevOps, SRE and Cloud Concepts (Part 5) (15 questions)
- [ ] 19 Scenario Questions (Part 6) (15 questions)

Per-tool boxes are in [skills-wall/CHECKLIST.md](skills-wall/CHECKLIST.md).
