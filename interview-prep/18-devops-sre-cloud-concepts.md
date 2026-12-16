# DevOps, SRE and Cloud Concepts (Part 5)

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/), [Layer 6](../roadmap/06-containers-kubernetes-cicd/), [Layer 9](../roadmap/09-observability/) · Source: *DevOps Interview Q&A: Tool by Tool* (Part 5: DevOps, SRE and Cloud Concepts)

1. **What are the DORA metrics?** Deployment frequency, lead time for changes, change failure rate, and time to restore service.
2. **What is a blameless postmortem?** A review that focuses on systems and process gaps rather than individuals, ending with action items.
3. **What is toil?** Manual, repetitive work that can be automated and grows with the service.
4. **What is an error budget?** The allowed unreliability (100% minus the SLO). When it is spent, focus shifts from features to reliability.
5. **RTO vs RPO?** RTO is how long you can be down. RPO is how much data loss is acceptable.
6. **What is immutable infrastructure?** Replace servers with new builds instead of patching them in place.
7. **What is a feature flag?** A switch to enable or disable a feature at runtime without redeploying.
8. **What is configuration drift?** Environments diverging over time from manual changes.
9. **What is the 12-factor app?** A set of principles for cloud-native apps, such as config in the environment, stateless processes, and logs as streams.
10. **What is a service mesh?** An infrastructure layer (Istio, Linkerd) handling service-to-service traffic, mTLS and observability.
11. **What is chaos engineering?** Deliberately injecting failures to test resilience.
12. **What is a monorepo vs polyrepo?** One repository for many projects versus one per project, each with trade-offs for tooling and ownership.
13. **What is shift-left testing?** Testing earlier in the development cycle.
14. **How do you do a database migration safely?** Backward-compatible changes in steps (expand, migrate, contract), tested rollback, and backups.
15. **What is the difference between horizontal and vertical scaling?** Horizontal adds more instances. Vertical adds more resources to one.
