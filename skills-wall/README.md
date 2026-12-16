# Skills wall 2027

The skills wall, turned into a plan. 186 entries across 30 categories on pages 1 to 4 of 5, each mapped to a layer of the [roadmap](../README.md), checked against the roadmap's own content, and checked against the [interview prep](../interview-prep/README.md).

> **Page 5 of 5 is not included yet.** Only pages 1 to 4 were available when this was built. When you have page 5, add the image to [pages/](pages/), add its tools to the table in the checklist and matrix, and the plan below still holds.

## Files

| File | What it is |
|---|---|
| [CHECKLIST.md](CHECKLIST.md) | Every tool as a checkbox, High priority first |
| [skills-wall.md](skills-wall.md) | The full matrix: tool, layer, depth, roadmap coverage, interview Q&A |
| [skills-wall.csv](skills-wall.csv) | The same matrix for a spreadsheet |
| [coverage-gaps.md](coverage-gaps.md) | What is missing from the roadmap and the interview prep, by priority |
| [pages/](pages/) | The four source pages |

Each [lab folder](../roadmap/) also ends with a **Skills wall: tools for this layer** table.

## Priority and depth

The wall's own legend is kept as is:

| | Meaning on the wall |
|---|---|
| **High priority** (blue) | Kubernetes Networking & Identity, Kubernetes Security & Policy, Platform Engineering |
| **Medium priority** (teal) | Infrastructure Automation, Cloud-native Scaling |
| **Core** (grey) | Everything else |

The footer of each page sets how far to go: **Deep** for AWS/Azure, Terraform, Kubernetes and GitOps; **Practical** for platform, security and observability; **Awareness** for emerging tools.

The wall does not say which tool gets which depth, so the *Suggested depth* column is a reading of that footer, not part of the wall. Deep means the four named areas plus the target certifications. Practical is the default. Awareness is limited to newer or niche projects (OpenChoreo, KubeVela, Score, Dapr, OpenTofu, Pyroscope, Profiling). Change any of it in [skills-wall.csv](skills-wall.csv).

## Order of attack

Priority says what matters most. The roadmap says what depends on what. The High-priority areas all sit on top of Kubernetes and security basics, so they come after Layers 6 and 7 start, not before.

| Order | Roadmap layer | What to cover from the wall |
|---|---|---|
| 1 | Layers 1 to 4 | Core tools only: Linux, Bash, languages, databases, web servers, network tools. Proxmox VE sits here too. |
| 2 | Layer 5 | **Deep:** AWS and Azure architecture, Terraform, CloudFormation, Bicep, Ansible. Target certifications Terraform Associate, AWS Solutions Architect and AZ-104. Then **Medium:** Infrastructure Automation (Packer, OpenTofu, Terragrunt, Atlantis, Renovate) once Terraform feels comfortable. |
| 3 | Layer 6 | **Deep:** Docker, Kubernetes, Helm, GitOps (Argo CD, Flux CD, Argo Rollouts) and CI/CD. Target certification CKA. Then **High:** Kubernetes Networking & Identity and Platform Engineering, and **Medium:** Cloud-native Scaling. |
| 4 | Layer 7 | **High:** Kubernetes Security & Policy. Then the page 3 categories: supply-chain security, SAST, SCA, DAST, secrets, compliance and hardening. SPIFFE, SPIRE and workload identity belong here too. |
| 5 | Layer 8 | AI & Automation: n8n, Azure AI Foundry, Azure OpenAI Service. |
| 6 | Layer 9 | Monitoring, advanced observability and SRE, resilience and testing. |

This ordering is a proposal. If a job posting pulls you toward a different order, follow it.

## Coverage at a glance

| Wall category | Page | Priority | Tools | In roadmap | Dedicated Q&A |
|---|---|---|---|---|---|
| Target certifications | 1 | n/a | 4 | 0 | 0 |
| AWS Architecture | 1 | Core | 15 | 5 | 0 |
| Cloud Platforms | 1 | Core | 5 | 2 | 5 |
| Package Management | 1 | Core | 2 | 1 | 2 |
| Azure Architecture | 1 | Core | 12 | 0 | 0 |
| Cloud & FinOps | 1 | Core | 5 | 0 | 0 |
| Containers & Orchestration | 1 | Core | 8 | 5 | 6 |
| Kubernetes Networking & Identity | 1 | High | 9 | 0 | 0 |
| Infrastructure as Code | 1 | Core | 4 | 2 | 4 |
| Infrastructure Automation | 1 | Medium | 5 | 0 | 0 |
| Databases, Storage & Messaging | 1 | Core | 5 | 2 | 5 |
| Networking & Web Servers | 1 | Core | 5 | 2 | 4 |
| Cloud-native Scaling | 1 | Medium | 4 | 3 | 0 |
| Platform Engineering | 2 | High | 9 | 0 | 0 |
| Kubernetes Security & Policy | 2 | High | 9 | 3 | 0 |
| Monitoring & Observability | 2 | Core | 10 | 4 | 8 |
| Advanced Observability & SRE | 2 | Core | 10 | 2 | 0 |
| Resilience & Testing | 2 | Core | 5 | 0 | 0 |
| CI/CD & GitOps | 2 | Core | 9 | 2 | 7 |
| DevSecOps & Security Testing | 3 | Core | 7 | 1 | 4 |
| Supply-chain Security | 3 | Core | 7 | 0 | 0 |
| SAST (Static Code Analysis) | 3 | Core | 4 | 0 | 1 |
| Network Security | 3 | Core | 3 | 1 | 0 |
| Secrets Management | 3 | Core | 4 | 0 | 3 |
| Dependency Scanning (SCA) | 3 | Core | 4 | 0 | 0 |
| DAST & Pen Testing | 3 | Core | 3 | 0 | 1 |
| Compliance & Hardening | 3 | Core | 4 | 0 | 0 |
| Version Control | 4 | Core | 3 | 2 | 3 |
| Languages & Frameworks | 4 | Core | 7 | 2 | 7 |
| Linux & Scripting | 4 | Core | 2 | 2 | 2 |
| AI & Automation | 4 | Core | 3 | 0 | 3 |

The three High-priority categories hold 27 tools. 3 of them appear in the roadmap, 0 have a dedicated interview section, and 20 have neither. See [coverage-gaps.md](coverage-gaps.md) for the list.

## Notes on the transcription

- Spelling was normalised in two places: *Open Telemetry* is written OpenTelemetry, and *GauntIt* is written Gauntlt (the tool's real name).
- *Target certifications* are the four badges in the page 1 header: CKA, Terraform Associate, AWS Solutions Architect, Azure AZ-104. They carry no priority on the wall.
- Layers are assigned by closest fit. Version control sits in Layer 5 because GitOps depends on it. Network security tools sit in Layer 3 next to the networking labs. Platform Engineering sits in Layer 6 because it needs a cluster to build on.
