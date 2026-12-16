# Package Management

[Interview prep index](README.md) · Roadmap: [Layer 6](../roadmap/06-containers-kubernetes-cicd/) · Source: *DevOps Interview Q&A: Tool by Tool* (5. Package Management)

## Helm

1. **Why Helm?** Templating, per-environment values, versioned releases, and rollback.
2. **Chart structure?** Chart.yaml, values.yaml, and a templates/ folder.
3. **Install vs upgrade --install?** upgrade --install is idempotent and ideal for pipelines.
4. **How do you roll back?** helm history, then helm rollback \<release\> \<revision\>.
5. **How do you debug a template?** helm template, helm lint, and --dry-run -debug.
6. **Helm hooks?** Run jobs at lifecycle points such as pre-install or post-upgrade (database migrations, for example).
7. **How do you manage secrets with Helm?** Don't put them in values files in Git. Use External Secrets, helm-secrets with SOPS, or CSI drivers.

## Artifact Hub

1. **What is Artifact Hub?** A public search portal for Kubernetes packages such as Helm charts and operators.
2. **How do you trust a chart from it?** Check the publisher verification, maintenance activity, security report, and read the templates before installing.
3. **How do you use a chart from it?** helm repo add, then helm install, with your own values file.
4. **Should you pin chart versions?** Yes, to keep deployments reproducible.
