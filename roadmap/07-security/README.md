# Lab 7: Security

Previous: [Lab 6](../06-containers-kubernetes-cicd/) · [Roadmap](../../README.md#layer-7-security) · Next: [Lab 8](../08-ai-inference/)

**Goal.** Harden the cluster you built in Layer 6, using the practices you'll use every day.

---

## Lab 7.1: Scan an image

```bash
brew install trivy           # or see https://trivy.dev for other installs
trivy image python:3.12
trivy image python:3.12-slim
trivy image uptime-checker:v1
```

Compare the counts. Answer: why does a smaller base image usually mean fewer vulnerabilities?

## Lab 7.2: Don't run as root

```bash
docker run --rm alpine id                 # uid=0(root)
docker run --rm --user 1000 alpine id     # not root
```

In Kubernetes, enforce it:

```yaml
securityContext:
  runAsNonRoot: true
  runAsUser: 1000
  allowPrivilegeEscalation: false
  readOnlyRootFilesystem: true
```

Add this to your Layer 6 deployment. Does it still run? If not, read the error and fix it.

## Lab 7.3: Network policies

kind's default network plugin doesn't enforce network policies, so create a cluster with Calico:

```bash
cat <<EOF > kind-np.yaml
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
networking:
  disableDefaultCNI: true
EOF
kind create cluster --name np --config kind-np.yaml
kubectl apply -f https://raw.githubusercontent.com/projectcalico/calico/v3.28.0/manifests/calico.yaml
```

Then:
1. Deploy `nginx` as `web` in namespace `team-a`, and a `busybox` client in `team-b`.
2. Confirm `team-b` can reach `web`.
3. Apply a default-deny ingress policy in `team-a`.
4. Confirm `team-b` is blocked.
5. Allow only pods labelled `role=frontend`.

## Lab 7.4: Least privilege

Using the `viewer` service account from Lab 6.4:

```bash
kubectl auth can-i --list -n team-a --as=system:serviceaccount:team-a:viewer
```

Now write a Role that can only `get` and `list` pods (not secrets, not deployments), and bind it instead.

## Lab 7.5: Secrets

```bash
kubectl create secret generic db-pass --from-literal=password=supersecret -n team-a
kubectl get secret db-pass -n team-a -o yaml
echo 'c3VwZXJzZWNyZXQ=' | base64 -d
```

Base64 is an encoding, not encryption. Answer: who in your cluster can read this? What would you use instead in production?

## Lab 7.6: Admission control

Install [OPA Gatekeeper](https://open-policy-agent.github.io/gatekeeper/website/docs/install) and apply a policy that rejects any pod without `runAsNonRoot: true`. Try to deploy a root container and read the rejection.

## Lab 7.7: Exploit a misconfigured environment

Complete one of [The Big IAM Challenge](https://bigiamchallenge.com/), [EKS Cluster Games](https://eksclustergames.com/), or [Kubernetes Goat](https://madhuakula.com/kubernetes-goat/). Write down every misconfiguration you exploited and the one-line fix for each.

---

## Self-check

1. What is least privilege?
2. Why shouldn't containers run as root?
3. What does a network policy control?
4. Role vs ClusterRole? RoleBinding vs ClusterRoleBinding?
5. Why are Kubernetes Secrets not secure by default?
6. What does an admission controller do?
7. Time-slicing vs MIG: which one gives you real isolation between tenants, and why?

---

## Skills wall: tools for this layer

Tools from the [skills wall](../../skills-wall/README.md) that belong to this layer, 45 in all. *In this roadmap* means the tool is named in the README, a lab or the project docs, which is not always a dedicated step. Work through High priority first. The interview column links to the matching section of the [interview prep](../../interview-prep/README.md).

| Tool | Wall category | Priority | Depth | In this roadmap | Interview Q&A |
|---|---|---|---|---|---|
| SPIFFE | Kubernetes Networking & Identity | High | Deep | Not yet | None |
| SPIRE | Kubernetes Networking & Identity | High | Deep | Not yet | None |
| Workload identity | Kubernetes Networking & Identity | High | Deep | Not yet | [Mentioned](../../interview-prep/02-containers-and-orchestration.md) |
| Kyverno | Kubernetes Security & Policy | High | Practical | Not yet | None |
| Falco | Kubernetes Security & Policy | High | Practical | Not yet | None |
| Checkov | Kubernetes Security & Policy | High | Practical | Yes | [Mentioned](../../interview-prep/16-more-questions.md) |
| Kubescape | Kubernetes Security & Policy | High | Practical | Not yet | None |
| External Secrets | Kubernetes Security & Policy | High | Practical | Not yet | [Mentioned](../../interview-prep/03-cicd-and-gitops.md) |
| Open Policy Agent (OPA) | Kubernetes Security & Policy | High | Practical | Yes | [Mentioned](../../interview-prep/16-more-questions.md) |
| Policy as Code | Kubernetes Security & Policy | High | Practical | Not yet | None |
| Admission control | Kubernetes Security & Policy | High | Practical | Yes | None |
| cert-manager | Kubernetes Security & Policy | High | Practical | Not yet | None |
| Gitleaks | DevSecOps & Security Testing | Core | Practical | Not yet | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#gitleaks) |
| Semgrep | DevSecOps & Security Testing | Core | Practical | Not yet | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#semgrep) |
| Hadolint | DevSecOps & Security Testing | Core | Practical | Not yet | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#hadolint) |
| Trivy | DevSecOps & Security Testing | Core | Practical | Yes | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#trivy) |
| TruffleHog | DevSecOps & Security Testing | Core | Practical | Not yet | None |
| Gauntlt | DevSecOps & Security Testing | Core | Practical | Not yet | None |
| DefectDojo | DevSecOps & Security Testing | Core | Practical | Not yet | None |
| Cosign | Supply-chain Security | Core | Practical | Not yet | None |
| Syft | Supply-chain Security | Core | Practical | Not yet | None |
| Grype | Supply-chain Security | Core | Practical | Not yet | None |
| SBOM | Supply-chain Security | Core | Practical | Not yet | [Mentioned](../../interview-prep/07-devsecops-and-security-testing.md) |
| SLSA provenance | Supply-chain Security | Core | Practical | Not yet | None |
| Image signing | Supply-chain Security | Core | Practical | Not yet | [Mentioned](../../interview-prep/19-scenario-questions.md) |
| Build attestations | Supply-chain Security | Core | Practical | Not yet | None |
| SpotBugs (Java) | SAST (Static Code Analysis) | Core | Practical | Not yet | None |
| Bandit (Python) | SAST (Static Code Analysis) | Core | Practical | Not yet | None |
| Brakeman (Ruby on Rails) | SAST (Static Code Analysis) | Core | Practical | Not yet | None |
| SonarQube | SAST (Static Code Analysis) | Core | Practical | Not yet | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#sonarqube) |
| AWS Secrets Manager | Secrets Management | Core | Practical | Not yet | [Yes](../../interview-prep/06-secrets-management.md#aws-secrets-manager) |
| Azure Key Vault | Secrets Management | Core | Practical | Not yet | [Yes](../../interview-prep/06-secrets-management.md#azure-key-vault) |
| HashiCorp Vault | Secrets Management | Core | Practical | Not yet | [Yes](../../interview-prep/06-secrets-management.md#hashicorp-vault) |
| SOPS | Secrets Management | Core | Practical | Not yet | [Mentioned](../../interview-prep/03-cicd-and-gitops.md) |
| OWASP Dependency-Check | Dependency Scanning (SCA) | Core | Practical | Not yet | None |
| Safety | Dependency Scanning (SCA) | Core | Practical | Not yet | None |
| npm audit | Dependency Scanning (SCA) | Core | Practical | Not yet | None |
| Snyk | Dependency Scanning (SCA) | Core | Practical | Not yet | None |
| OWASP ZAP | DAST & Pen Testing | Core | Practical | Not yet | [Yes](../../interview-prep/07-devsecops-and-security-testing.md#owasp-zap) |
| Burp Suite | DAST & Pen Testing | Core | Practical | Not yet | None |
| sqlmap | DAST & Pen Testing | Core | Practical | Not yet | None |
| InSpec | Compliance & Hardening | Core | Practical | Not yet | None |
| OpenSCAP | Compliance & Hardening | Core | Practical | Not yet | None |
| SELinux | Compliance & Hardening | Core | Practical | Not yet | None |
| AppArmor | Compliance & Hardening | Core | Practical | Not yet | None |
