# CI/CD and GitOps

[Interview prep index](README.md) · Roadmap: [Layer 6](../roadmap/06-containers-kubernetes-cicd/) · Source: *DevOps Interview Q&A: Tool by Tool* (3. CI/CD and GitOps)

## Azure DevOps

1. **What services does Azure DevOps include?** Boards, Repos, Pipelines, Test Plans, and Artifacts.
2. **YAML pipeline structure?** Stages contain jobs, and jobs contain steps (tasks or scripts), run on agents in a pool.
3. **What are service connections?** Stored, scoped credentials that pipelines use to reach Azure, registries, or clusters.
4. **How do you gate production?** Environments with approvals and checks, branch policies, and required reviewers.
5. **Variable groups vs Key Vault?** Variable groups store shared variables. They can link to Key Vault so secrets stay in the vault.
6. **Microsoft-hosted vs self-hosted agents?** Microsoft-hosted are managed and clean per run. Self-hosted give control, caching, and private network access.
7. **How would you implement blue-green in Azure DevOps?** Deploy to the idle slot or environment, run smoke tests, switch traffic (slot swap or router), and keep the old version for instant rollback.

## GitHub Actions

1. **Workflow, job, step, action, runner?** Workflow is the YAML file. Jobs run on runners and contain steps. Steps run commands or reusable actions.
2. **How do you order jobs?** needs:. Jobs are parallel by default.
3. **How do you secure secrets?** Repository or environment secrets, never echoed, and OIDC to cloud providers instead of long-lived keys.
4. **What is a matrix build?** One job definition run across combinations such as OS and language versions.
5. **How do you speed up workflows?** actions/cache, parallel jobs, concurrency groups to cancel stale runs, and path filters.
6. **Reusable workflows vs composite actions?** Reusable workflows are called at job level. Composite actions bundle steps.
7. **Why pin actions to a commit SHA?** Tags can be moved, so a SHA protects against a compromised action.
8. **What does GITHUB_TOKEN do and how do you limit it?** It is an auto-generated token per run. Restrict it with the permissions: key.

## GitLab CI/CD

1. **Where is the pipeline defined?** .gitlab-ci.yml in the repo root.
2. **Stages vs jobs?** Jobs in the same stage run in parallel, and stages run in order.
3. **What are GitLab Runners and executors?** Runners execute jobs. Executors include shell, Docker and Kubernetes.
4. **rules vs only/except?** rules is the modern, more flexible conditional syntax.
5. **What are artifacts vs cache?** Artifacts pass job outputs between stages. Cache speeds up dependency reuse.
6. **What is Auto DevOps?** A prebuilt pipeline that detects, builds, tests and deploys your app with defaults.

## Jenkins

1. **Declarative vs scripted pipeline?** Declarative has structured syntax. Scripted is full Groovy and more flexible.
2. **What is a Jenkinsfile?** Pipeline as code, stored in the repo.
3. **Controller vs agent?** The controller schedules and serves the UI. Agents run the builds. Don't build on the controller.
4. **How do you handle credentials?** Jenkins Credentials store with withCredentials, never hardcoded.
5. **What are shared libraries?** Reusable Groovy code shared across pipelines.
6. **How do you scale Jenkins?** Dynamic agents (Kubernetes or Docker), and pipelines as code to avoid snowflake jobs.
7. **Common Jenkins pain points?** Plugin sprawl, upgrade risk, and controller maintenance, so keep plugins minimal and back up configuration.

## Argo CD

1. **What is Argo CD?** A GitOps continuous delivery tool that syncs Kubernetes state to what is declared in Git.
2. **What is an Application CRD?** It defines source repo and path, the destination cluster and namespace, and the sync policy.
3. **Manual vs automated sync, prune and self-heal?** Automated sync applies Git changes on its own. Prune removes resources deleted from Git. Self-heal reverts manual drift.
4. **What does OutOfSync vs Degraded mean?** OutOfSync means live state differs from Git. Degraded means resources are unhealthy.
5. **App of Apps and ApplicationSet?** Patterns for managing many applications or clusters from one definition.
6. **How do you roll back?** git revert and let Argo sync, or roll back through the UI or CLI.
7. **How do you handle secrets in GitOps?** Sealed Secrets, External Secrets Operator, or SOPS, never plain secrets in Git.

## Flux CD

1. **What is Flux?** A set of Kubernetes controllers for GitOps (source, kustomize, helm, notification).
2. **Core objects?** GitRepository, Kustomization, HelmRelease.
3. **flux bootstrap?** It installs Flux and commits its manifests to Git, so Flux manages itself.
4. **Flux vs Argo CD?** Flux is CLI and CRD driven and lightweight. Argo has a rich UI and Application model.
5. **Image automation?** Flux can scan registries and update image tags in Git automatically.

## TeamCity

1. **What is TeamCity?** JetBrains' CI/CD server, configurable through the UI or Kotlin DSL.
2. **Build configurations and build chains?** A build configuration defines steps. Chains link configurations through snapshot dependencies.
3. **What are build agents?** Machines that run builds, assigned by agent requirements.
4. **What is the Kotlin DSL?** Versioned settings as code, the equivalent of pipeline as code.
5. **TeamCity vs Jenkins?** TeamCity has commercial support and a polished UI with fewer plugin issues. Jenkins is free with a huge plugin ecosystem.
