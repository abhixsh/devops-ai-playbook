# More Questions (Part 3)

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 7](../roadmap/07-security/), [Layer 9](../roadmap/09-observability/) · Source: *DevOps Interview Q&A: Tool by Tool* (Part 3: More Questions)

Extra questions for the tools interviewers ask about most, followed by Linux, networking, general DevOps and scenario sections.


## More: Docker

1. **What happens when you run docker run?** The client calls the daemon, which pulls the image if missing, creates a container with its own namespaces and cgroups, attaches networking and storage, and starts the process.
2. **What are namespaces and cgroups?** Namespaces isolate what a process can see (PID, network, mounts). Cgroups limit what it can use (CPU, memory).
3. **How do you debug a container that exits immediately?** docker logs, docker inspect for the exit code, and run it with -it and a shell entrypoint to explore.
4. **What is a dangling image and how do you clean up?** An untagged image layer left behind. Use docker image prune or docker system prune carefully.
5. **depends_on in Compose: does it wait for readiness?** Only for start order unless you add a healthcheck with condition: service_healthy.
6. **How do you pass secrets to a build?** BuildKit secret mounts ( --mount=type=secret ), never ARG or ENV, since those are visible in image history.
7. **Why pin images by digest?** Tags are mutable. A digest guarantees you get the exact same image every time.
8. **What is the HEALTHCHECK instruction?** It lets Docker mark a container healthy or unhealthy by running a command periodically.

## More: Kubernetes

1. **What happens when you run kubectl apply -f deployment.yaml?** The API server validates and stores it in etcd, the Deployment controller creates a ReplicaSet, the scheduler assigns pods to nodes, and kubelets start the containers.
2. **ReplicaSet vs Deployment?** A ReplicaSet keeps a number of pod replicas running. A Deployment manages ReplicaSets to provide rolling updates and rollbacks.
3. **How does a Service find its pods?** Through label selectors, which populate the Endpoints (EndpointSlices).
4. **Pod stuck in Pending: why?** Insufficient resources, unbound PVC, unmatched node selector or taint, or no available nodes. kubectl describe pod shows the scheduling event.
5. **ImagePullBackOff: why?** Wrong image name or tag, missing registry credentials (imagePullSecrets), or network issues to the registry.
6. **OOMKilled: what do you do?** Check actual memory use, raise the limit or fix the leak, and set requests close to real usage.
7. **PV vs PVC vs StorageClass?** A PV is the storage. A PVC is a request for it. A StorageClass provisions PVs dynamically.
8. **Ingress vs Gateway API?** Ingress is the older HTTP routing resource. Gateway API is the newer, more expressive and role-oriented successor.
9. **What is RBAC and how is it structured?** Roles define permissions. RoleBindings grant them to users, groups or service accounts. ClusterRole and ClusterRoleBinding apply cluster-wide.
10. **What are init containers and sidecars?** Init containers run to completion before the app starts. Sidecars run alongside the app (logging, proxy).
11. **How do you drain a node safely?** kubectl cordon, then kubectl drain --ignore-daemonsets, respecting PodDisruptionBudgets.
12. **What is a CRD and an operator?** A CRD adds a custom resource type. An operator is a controller that manages it.

## More: Terraform

1. **What does terraform plan -out do?** Saves the plan so apply executes exactly what was reviewed.
2. **terraform taint / -replace?** Forces a resource to be recreated on the next apply.
3. **What are data sources?** Read-only lookups of existing resources or values.
4. **What is depends_on?** An explicit dependency when Terraform cannot infer ordering from references.
5. **How do you pin provider versions?** A required_providers block with version constraints, and commit the .terraform.lock.hcl file.
6. **How do you refactor without destroying resources?** moved blocks or terraform state mv.
7. **What is a workspace and when is it a bad fit?** It gives separate state for the same code. For strongly different environments, separate directories or repos are safer.
8. **How do you test Terraform?** validate, fmt, tflint, policy checks (OPA, Checkov), and terraform test or Terratest.

## More: Ansible

1. **What are facts?** System information gathered at the start of a play, usable as variables.
2. **Variable precedence basics?** Extra vars ( -e ) win, then task and play variables, then inventory, then role defaults.
3. **command vs shell vs raw?** command runs a command without a shell. shell supports pipes and redirection. raw runs over SSH without needing Python.
4. **How do you run only part of a playbook?** Tags ( --tags ) or --limit for hosts.
5. **What is become?** Privilege escalation, such as sudo.
6. **Static vs dynamic inventory?** Static is a file. Dynamic pulls hosts from a cloud API.
7. **How do you do a rolling update?** serial in the play to update hosts in batches.

## More: GitHub Actions

1. **How do you authenticate to AWS or Azure without secrets?** OIDC federation with a short-lived token.
2. **How do you require approval before deploying?** Environments with required reviewers.
3. **How do you pass data between jobs?** Job outputs for small values, artifacts for files.
4. **What is workflow_call?** Makes a workflow reusable by other workflows.
5. **How do you prevent two deployments running at once?** The concurrency key with a group name.
6. **What is a self-hosted runner risk?** Untrusted code from pull requests can run on your infrastructure, so avoid self-hosted runners on public repos.
7. **pull_request vs pull_request_target?** The second runs with base-branch permissions and secrets, so it is dangerous with untrusted code.

## More: Azure DevOps

1. **What are templates?** Reusable YAML for steps, jobs or stages.
2. **What are deployment strategies in YAML?** runOnce, rolling and canary in deployment jobs.
3. **What are branch policies?** Required reviewers, build validation and linked work items before merging.
4. **What are pipeline artifacts vs Azure Artifacts?** Pipeline artifacts pass build output between stages. Azure Artifacts is a package feed.
5. **How do you trigger a pipeline on a path change?** The paths filter under trigger.
6. **How do you run a stage only on main?** condition: eq(variables['Build.SourceBranch'], 'refs/heads/main').

## More: Jenkins and GitLab CI/CD

1. **Jenkins: how do you trigger builds?** Webhooks, SCM polling, cron, or upstream jobs.
2. **Jenkins: how do you run stages in parallel?** The parallel block in the pipeline.
3. **Jenkins: how do you back up and restore?** Back up JENKINS_HOME, or use Configuration as Code so setup is reproducible.
4. **GitLab: what are environments and review apps?** Environments track deployments. Review apps create a temporary environment per merge request.
5. **GitLab: what is needs?** It builds a DAG so jobs start as soon as their dependencies finish, not when the whole stage finishes.
6. **GitLab: how do you protect variables?** Mark them masked and protected so they only reach protected branches.

## More: Argo CD and Helm

1. **Argo CD: what is a sync wave?** An ordering mechanism for applying resources in stages.
2. **Argo CD: what is a health check?** Argo assesses each resource, such as a Deployment being fully rolled out.
3. **Argo CD: how do you manage multi-environment promotion?** Separate overlays or values per environment, and promote by changing the image tag in Git.
4. **Helm: what are _helpers.tpl and named templates?** Reusable template snippets for names and labels.
5. **Helm: how do you manage chart dependencies?** Chart.yaml dependencies and helm dependency update.
6. **Helm vs Kustomize?** Helm templates with values. Kustomize patches plain YAML with overlays and no templating.

## More: AWS and Azure

1. **AWS: what is an Auto Scaling Group?** A group of EC2 instances that scales based on policies and replaces unhealthy instances.
2. **AWS: how does a VPC connect to on-premises?** Site-to-Site VPN or Direct Connect.
3. **AWS: what is CloudWatch?** Metrics, logs, alarms and dashboards for AWS resources.
4. **AWS: what is the difference between RDS and Aurora?** RDS is managed relational databases. Aurora is AWS's cloud-native engine with faster failover and storage scaling.
5. **AWS: how do you secure S3?** Block public access, bucket policies, encryption, versioning, and access logging.
6. **Azure: what is Azure Policy?** Enforces rules, such as required tags or allowed regions, across resources.
7. **Azure: what are private endpoints?** They give a PaaS service a private IP inside your VNet.
8. **Azure: what is the difference between a Service Principal and a Managed Identity?** A service principal is an app identity you manage credentials for. A managed identity has credentials handled by Azure.
9. **Azure: what is Azure Container Apps vs AKS?** Container Apps is simpler serverless containers. AKS gives full Kubernetes control.

## More: Monitoring and Security

1. **Prometheus: what is a recording rule?** A precomputed query saved as a new metric to speed up dashboards.
2. **Prometheus: what is the for clause in an alert?** The condition must hold for that duration before firing, which reduces flapping.
3. **Prometheus: what is service discovery?** Automatic target discovery from Kubernetes, EC2 and others instead of static lists.
4. **Grafana: how do you link metrics, logs and traces?** Derived fields and exemplars let you jump from a metric or a log line to a trace.
5. **Loki: how do you query errors per minute?** sum(rate({app="api"} |= "error" [1m])).
6. **Vault: what is a lease?** A TTL on a secret or token that Vault can revoke or renew.
7. **Trivy: how do you scan a Kubernetes cluster or Terraform?** trivy k8s for clusters and trivy config for IaC.
8. **SonarQube: what is technical debt?** The estimated time needed to fix all maintainability issues.

## More: NGINX and Networking Tools

1. **NGINX: what is the difference between location match types?** Exact ( = ), prefix, preferential prefix ( ^\~ ), and regex ( \~ ).
2. **NGINX: what are worker processes and connections?** Workers handle connections in an event loop, so tune worker_processes and worker_connections.
3. **NGINX: how do you pass the real client IP?** X-Forwarded-For or X-Real-IP headers and real_ip settings.
4. **Cloudflare: what is a Page Rule or Rule vs a WAF rule?** Rules change behavior such as caching and redirects. WAF rules block malicious requests.
5. **Route 53: what is a health check?** It probes an endpoint and drives failover and DNS answers.
