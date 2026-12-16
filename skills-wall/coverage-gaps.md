# Coverage gaps

Skills wall tools compared with this roadmap and with the interview prep. Detection is by name, so a tool covered under a different name can show up here: treat this as a to-do list to review, not a verdict.

## Summary by priority

| Priority | Tools | In roadmap | Dedicated Q&A | Mentioned in Q&A | Neither roadmap nor Q&A |
|---|---|---|---|---|---|
| High | 27 | 3 | 0 | 6 | 20 |
| Medium | 9 | 3 | 0 | 3 | 5 |
| Core | 146 | 35 | 65 | 19 | 59 |
| Certifications | 4 | 0 | 0 | 0 | 4 |

## Neither in the roadmap nor in the interview prep

These are the real gaps. They are ordered High, Medium, then Core, which is the order to fill them in.

### High priority

| Category | Tools with no coverage | Layer |
|---|---|---|
| Kubernetes Networking & Identity | Cilium, CoreDNS, MetalLB, ExternalDNS, SPIFFE, SPIRE | L6, L7 |
| Platform Engineering | Crossplane, Backstage, OpenChoreo, KubeVela, Dapr, Score, Platform APIs, Golden paths, Developer self-service | L6 |
| Kubernetes Security & Policy | Kyverno, Falco, Kubescape, Policy as Code, cert-manager | L7 |

### Medium priority

| Category | Tools with no coverage | Layer |
|---|---|---|
| Infrastructure Automation | Packer, OpenTofu, Terragrunt, Atlantis, Renovate | L5 |

### Core

| Category | Tools with no coverage | Layer |
|---|---|---|
| AWS Architecture | API Gateway, Organizations, Control Tower, Transit Gateway, PrivateLink, CloudTrail, GuardDuty, Security Hub, AWS Backup | L5 |
| Azure Architecture | Azure Firewall, Private Link, Azure Functions, Management Groups, Defender for Cloud, Azure Monitor, Log Analytics, Recovery Services Vault | L5 |
| Cloud & FinOps | Infracost, AWS Cost Explorer, Azure Cost Management, Cost allocation, Cloud governance | L5 |
| Containers & Orchestration | Rancher, Red Hat OpenShift | L6 |
| Monitoring & Observability | New Relic | L9 |
| Advanced Observability & SRE | OpenTelemetry Collector, Tempo, Pyroscope, Profiling | L9 |
| Resilience & Testing | LitmusChaos, k6, Velero, Load testing, Backup and restore testing | L9 |
| CI/CD & GitOps | Travis CI, Argo Rollouts | L6 |
| DevSecOps & Security Testing | TruffleHog, Gauntlt, DefectDojo | L7 |
| Supply-chain Security | Cosign, Syft, Grype, SLSA provenance, Build attestations | L7 |
| SAST (Static Code Analysis) | SpotBugs (Java), Bandit (Python), Brakeman (Ruby on Rails) | L7 |
| Network Security | Nmap, WireGuard | L3 |
| Dependency Scanning (SCA) | OWASP Dependency-Check, Safety, npm audit, Snyk | L7 |
| DAST & Pen Testing | Burp Suite, sqlmap | L7 |
| Compliance & Hardening | InSpec, OpenSCAP, SELinux, AppArmor | L7 |

### Certifications

| Category | Tools with no coverage | Layer |
|---|---|---|
| Target certifications | CKA, Terraform Associate, AWS Solutions Architect, Azure AZ-104 | L5, L6 |

## In the interview prep only in passing

These tools are named in a Q&A answer but have no section of their own, and the roadmap does not cover them either.

| Tool | Priority | Where it is mentioned |
|---|---|---|
| S3 | Core | [01-cloud-platforms.md](../interview-prep/01-cloud-platforms.md) |
| Entra ID | Core | [01-cloud-platforms.md](../interview-prep/01-cloud-platforms.md) |
| VNet | Core | [02-containers-and-orchestration.md](../interview-prep/02-containers-and-orchestration.md) |
| NSG | Core | [01-cloud-platforms.md](../interview-prep/01-cloud-platforms.md) |
| Azure Policy | Core | [16-more-questions.md](../interview-prep/16-more-questions.md) |
| Gateway API | High | [16-more-questions.md](../interview-prep/16-more-questions.md) |
| Istio | High | [18-devops-sre-cloud-concepts.md](../interview-prep/18-devops-sre-cloud-concepts.md) |
| Workload identity | High | [02-containers-and-orchestration.md](../interview-prep/02-containers-and-orchestration.md) |
| Karpenter | Medium | [02-containers-and-orchestration.md](../interview-prep/02-containers-and-orchestration.md) |
| External Secrets | High | [03-cicd-and-gitops.md](../interview-prep/03-cicd-and-gitops.md) |
| Mimir | Core | [08-monitoring-and-observability.md](../interview-prep/08-monitoring-and-observability.md) |
| Alertmanager | Core | [08-monitoring-and-observability.md](../interview-prep/08-monitoring-and-observability.md) |
| SLI/SLO practice | Core | [18-devops-sre-cloud-concepts.md](../interview-prep/18-devops-sre-cloud-concepts.md) |
| Error budgets | Core | [18-devops-sre-cloud-concepts.md](../interview-prep/18-devops-sre-cloud-concepts.md) |
| SBOM | Core | [07-devsecops-and-security-testing.md](../interview-prep/07-devsecops-and-security-testing.md) |
| Image signing | Core | [19-scenario-questions.md](../interview-prep/19-scenario-questions.md) |
| SOPS | Core | [03-cicd-and-gitops.md](../interview-prep/03-cicd-and-gitops.md) |

## In the roadmap but without interview Q&A

Covered by a lab or a study step, but you have no practised interview answers for them yet.

| Tool | Priority | Layer |
|---|---|---|
| KEDA | Medium | 6 |
| Admission control | High | 7 |
| OpenTelemetry | Core | 9 |
| Jaeger | Core | 9 |
| Wireshark | Core | 3 |

## Interview Q&A sections with no wall entry

None. Every tool section in the Q&A PDF appears on the wall.
