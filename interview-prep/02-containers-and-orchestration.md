# Containers and Orchestration

[Interview prep index](README.md) · Roadmap: [Layer 6](../roadmap/06-containers-kubernetes-cicd/) · Source: *DevOps Interview Q&A: Tool by Tool* (2. Containers and Orchestration)

## Docker

1. **Image vs container?** An image is a read-only layered template. A container is a running instance with a thin writable layer.
2. **How do you reduce image size?** Multi-stage builds, slim or distroless bases, a .dockerignore, and combined RUN steps with caches cleaned.
3. **How does layer caching work?** Each instruction is a layer. If an instruction and everything before it is unchanged, the cache is reused, so copy dependency files first and source code last.
4. **CMD vs ENTRYPOINT?** ENTRYPOINT is the fixed executable. CMD supplies default arguments that can be overridden.
5. **Volume vs bind mount?** Volumes are managed by Docker and portable. Bind mounts map a host path directly.
6. **Docker networking modes?** bridge (default), host, none, and overlay for multi-host.
7. **How do you run a container securely?** Non-root user, read-only filesystem, drop capabilities, pinned versions, scan images, and no secrets in layers.
8. **How do containers talk to each other in Compose?** By service name through the Compose default network DNS.

## Podman

1. **Docker vs Podman?** Podman is daemonless and rootless by default, with a Docker-compatible CLI.
2. **What is a Podman pod?** A group of containers sharing a network namespace, like a Kubernetes pod.
3. **Can Podman generate Kubernetes YAML?** Yes: podman generate kube, and podman play kube to run it.
4. **Why is rootless useful?** A container breakout lands as an unprivileged user, which reduces the blast radius.

## Kubernetes

1. **Control plane components?** kube-apiserver, etcd, kube-scheduler, and controller-manager. Node side: kubelet, kube-proxy, and a container runtime.
2. **Deployment vs StatefulSet vs DaemonSet?** Deployment is stateless replicas. StatefulSet gives stable identity and storage. DaemonSet runs one pod per node.
3. **Service types?** ClusterIP, NodePort, LoadBalancer, ExternalName. Ingress adds HTTP routing.
4. **Requests vs limits?** Requests are scheduling reservations. Limits are hard caps (memory over limit is OOMKilled, CPU is throttled).
5. **Liveness vs readiness vs startup probes?** Liveness restarts, readiness gates traffic, startup protects slow starters.
6. **Pod in CrashLoopBackOff, what do you do?** kubectl describe pod, kubectl logs -previous, then check image, command, env, mounts, probes and resources.
7. **ConfigMap vs Secret?** ConfigMap holds non-sensitive config. Secret holds sensitive data, base64-encoded (not encrypted by default).
8. **What is a PodDisruptionBudget?** It limits how many pods can be voluntarily evicted at once, protecting availability during node drains.
9. **Taints and tolerations vs node affinity?** Taints repel pods unless tolerated. Affinity attracts pods to nodes with certain labels.
10. **How do you scale?** HPA for pods, VPA for requests, Cluster Autoscaler or Karpenter for nodes.
11. **What is a NetworkPolicy?** Pod-level firewall rules. By default all pods can talk to each other.
12. **How do you do a zero-downtime rollout?** Rolling update with maxUnavailable: 0, readiness probes, PDB, and graceful SIGTERM handling.

## AKS

1. **What is AKS?** Azure's managed Kubernetes. Azure runs the control plane (free tier available), you manage node pools.
2. **How does AKS authenticate to ACR?** Attach ACR to the cluster so the kubelet identity gets the AcrPull role.
3. **How do pods access Key Vault securely?** Workload Identity plus the Key Vault CSI driver, with no stored credentials.
4. **kubenet vs Azure CNI?** kubenet gives pods overlay IPs. Azure CNI gives pods real VNet IPs, with better integration but more IP usage.
5. **How do you upgrade AKS?** Upgrade the control plane, then node pools (surge upgrades), after checking deprecated APIs.

## EKS

1. **What does AWS manage in EKS?** The control plane across multiple AZs. You choose managed node groups, self-managed nodes, or Fargate.
2. **What is IRSA?** IAM Roles for Service Accounts. A pod assumes an IAM role through its service account via OIDC, with no static keys.
3. **How does a Service of type LoadBalancer work on EKS?** It provisions an AWS load balancer, and the AWS Load Balancer Controller manages ALB and NLB.
4. **What is the aws-auth ConfigMap or access entries?** The mapping between IAM identities and Kubernetes RBAC.
5. **What is Karpenter?** A node provisioner that launches right-sized nodes quickly based on pending pods.

## GKE

1. **Standard vs Autopilot?** Standard: you manage nodes. Autopilot: Google manages nodes and you pay per pod resources.
2. **What is Workload Identity on GKE?** It maps a Kubernetes service account to a Google service account, so pods get cloud access without keys.
3. **What are release channels?** Rapid, Regular and Stable channels control how fast cluster versions are auto-upgraded.
4. **VPC-native clusters?** Pods and Services use alias IP ranges from the VPC, which is the recommended mode.
