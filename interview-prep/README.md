# Interview prep

Short interview answers you can say out loud, organised tool by tool. This is the *DevOps Interview Q&A: Tool by Tool* study guide split into one file per section, so each tool lines up with a roadmap layer and with the [skills wall](../skills-wall/README.md).

**491 questions** across 19 files. The original PDF is included as [DevOps_Interview_Q_A_Tool_by_Tool.pdf](DevOps_Interview_Q_A_Tool_by_Tool.pdf) and remains the source of truth.

## Files

| File | PDF section | Tools covered | Questions | Roadmap |
|---|---|---|---|---|
| [01-cloud-platforms.md](01-cloud-platforms.md) | 1. Cloud Platforms | AWS, Microsoft Azure, DigitalOcean, Hostinger | 21 | [Layer 5](../roadmap/05-iac-cloud-gitops/) |
| [02-containers-and-orchestration.md](02-containers-and-orchestration.md) | 2. Containers and Orchestration | Docker, Podman, Kubernetes, AKS, EKS, GKE | 38 | [Layer 6](../roadmap/06-containers-kubernetes-cicd/) |
| [03-cicd-and-gitops.md](03-cicd-and-gitops.md) | 3. CI/CD and GitOps | Azure DevOps, GitHub Actions, GitLab CI/CD, Jenkins, Argo CD, Flux CD, TeamCity | 45 | [Layer 6](../roadmap/06-containers-kubernetes-cicd/) |
| [04-infrastructure-as-code.md](04-infrastructure-as-code.md) | 4. Infrastructure as Code | Terraform, Ansible, AWS CloudFormation, Azure Bicep | 29 | [Layer 5](../roadmap/05-iac-cloud-gitops/) |
| [05-package-management.md](05-package-management.md) | 5. Package Management | Helm, Artifact Hub | 11 | [Layer 6](../roadmap/06-containers-kubernetes-cicd/) |
| [06-secrets-management.md](06-secrets-management.md) | 6. Secrets Management | AWS Secrets Manager, Azure Key Vault, HashiCorp Vault | 16 | [Layer 7](../roadmap/07-security/) |
| [07-devsecops-and-security-testing.md](07-devsecops-and-security-testing.md) | 7. DevSecOps and Security Testing | SonarQube, Gitleaks, Semgrep, Hadolint, Trivy, OWASP ZAP | 28 | [Layer 7](../roadmap/07-security/) |
| [08-monitoring-and-observability.md](08-monitoring-and-observability.md) | 8. Monitoring and Observability | Prometheus, Grafana, Loki, Alloy, Datadog, ELK Stack, Nagios, Netdata | 42 | [Layer 9](../roadmap/09-observability/) |
| [09-networking-and-web-servers.md](09-networking-and-web-servers.md) | 9. Networking and Web Servers | NGINX, Apache HTTP Server, Cloudflare, Amazon Route 53 | 22 | [Layer 3](../roadmap/03-networking/) |
| [10-virtualization.md](10-virtualization.md) | 10. Virtualization | Proxmox VE | 6 | [Layer 1](../roadmap/01-systems-and-hardware/) |
| [11-databases-storage-messaging.md](11-databases-storage-messaging.md) | 11. Databases, Object Storage and Messaging | SQL, MongoDB, Redis, MinIO, RabbitMQ | 26 | [Layer 4](../roadmap/04-databases-and-storage/) |
| [12-programming-and-development.md](12-programming-and-development.md) | 12. Programming and Development | Java, JavaScript, React, Node.js, Angular, Spring Boot, Laravel | 35 | [Layer 2](../roadmap/02-programming-languages/) |
| [13-scripting-and-automation.md](13-scripting-and-automation.md) | 13. Scripting and Automation | Bash, n8n | 11 | [Layer 2](../roadmap/02-programming-languages/), [Layer 8](../roadmap/08-ai-inference/) |
| [14-cloud-ai-services.md](14-cloud-ai-services.md) | 14. Cloud AI Services | Azure AI Foundry, Azure OpenAI Service | 10 | [Layer 8](../roadmap/08-ai-inference/) |
| [15-version-control.md](15-version-control.md) | 15. Version Control | Git, GitHub, Bitbucket | 18 | [Layer 5](../roadmap/05-iac-cloud-gitops/) |
| [16-more-questions.md](16-more-questions.md) | Part 3: More Questions | More: Docker, More: Kubernetes, More: Terraform, More: Ansible, More: GitHub Actions, More: Azure DevOps, More: Jenkins and GitLab CI/CD, More: Argo CD and Helm, More: AWS and Azure, More: Monitoring and Security, More: NGINX and Networking Tools | 82 | [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 7](../roadmap/07-security/), [Layer 9](../roadmap/09-observability/) |
| [17-linux-and-networking-fundamentals.md](17-linux-and-networking-fundamentals.md) | Part 4: Linux and Networking Fundamentals | Linux, Networking | 21 | [Layer 1](../roadmap/01-systems-and-hardware/), [Layer 3](../roadmap/03-networking/) |
| [18-devops-sre-cloud-concepts.md](18-devops-sre-cloud-concepts.md) | Part 5: DevOps, SRE and Cloud Concepts | General | 15 | [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 9](../roadmap/09-observability/) |
| [19-scenario-questions.md](19-scenario-questions.md) | Part 6: Scenario Questions | General | 15 | [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 7](../roadmap/07-security/), [Layer 9](../roadmap/09-observability/) |

## How to use this guide

- **Depth matters more than breadth.** Interviewers will probe the tools on your resume. For each one, be ready to say what you used it for, what went wrong once, and what you would do differently.
- **Pair answers with a story.** For your strongest tools, prepare a short STAR example with a real result.
- **Be honest about hands-on versus conceptual.** "I've used it in a project" and "I understand it conceptually" are both acceptable answers, and bluffing is not.
- **Think in trade-offs.** Strong answers say "I'd choose X because..., but Y fits better when...".

## Coverage against the skills wall

65 of the 186 tools on the skills wall have a dedicated section here. Tools that appear only in passing, and tools with no Q&A at all, are listed in [coverage-gaps.md](../skills-wall/coverage-gaps.md).

## Notes on this copy

- The text was extracted from the PDF. A few words that the PDF's text layer had run together at line breaks were repaired, and code formatting was not carried over. Check the PDF if an answer looks off.
- Questions are numbered as in the PDF, restarting at 1 under each tool.
