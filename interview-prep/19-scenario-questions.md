# Scenario Questions (Part 6)

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 7](../roadmap/07-security/), [Layer 9](../roadmap/09-observability/) · Source: *DevOps Interview Q&A: Tool by Tool* (Part 6: Scenario Questions)

1. **Your deployment pipeline is suddenly failing on a step that worked yesterday. What do you check?** Recent changes (code, pipeline, dependencies), runner or agent changes, expired credentials or tokens, third-party outages, and unpinned versions of tools or images.
2. A pod keeps restarting in production. Walk me through it. Check events and exit codes, logs from the previous container, probes, resource limits and recent changes, then roll back if impact is high.
3. **The website is slow. Where do you start?** Define the symptom, then check metrics (latency, CPU, memory, saturation), the database, upstream dependencies, recent deployments and network path, working from the user-facing layer inward.
4. **A secret was committed to a public repo. What do you do?** Revoke and rotate immediately, check access logs for abuse, remove it from history, and add Gitleaks as a pre-commit hook and CI gate.
5. **Terraform apply failed halfway. What now?** Read the error, check what was created, run plan to see the current diff, fix the cause and re-apply. Do not delete state manually.
6. **Someone changed a resource manually in the console. How do you handle it?** Detect with plan, decide whether to keep it, and either codify it in Terraform or revert it. Restrict console write access afterward.
7. **How would you reduce your cloud bill by 30%?** Find top spend, right-size, remove idle resources, use autoscaling and reserved or spot capacity, set storage lifecycle rules, and add tagging and budget alerts.
8. **You need to deploy with zero downtime. What are your options?** Rolling update, blue-green, or canary, each with readiness checks and a fast rollback path.
9. **How do you design alerts for a new service?** Start with the golden signals and an SLO, alert on user-facing symptoms, add runbooks, route by severity, and tune to avoid noise.
10. **How would you secure a CI/CD pipeline end to end?** Least-privilege and short-lived credentials, secret scanning, SAST, dependency and image scanning, signed artifacts, protected branches, and audit logs.
11. **A new developer cannot run the app locally. How do you improve this?** Provide Docker Compose or dev containers, clear README setup, seeded test data and a one-command bootstrap.
12. **Your Prometheus is running out of memory. What do you do?** Check series cardinality, drop or relabel noisy metrics, shorten retention, shard or use remote storage, and increase resources if justified.
13. **A disk fills up on a production server at 3 a.m. What is your approach?** Find the biggest consumers with du and df, clear safe items such as old logs, rotate or compress logs, then fix the root cause with log rotation and alerts.
14. **How do you roll out a risky change to 100 microservices?** Start with a pilot, use canary or phased rollout, automate the change, monitor error budgets, and keep a rollback plan.
15. Tell me about a time you automated something. Describe the manual problem, what you built (for example your self-healing pipeline or your Alloy monitoring setup), and the measurable result.
