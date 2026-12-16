# Cloud Platforms

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/) · Source: *DevOps Interview Q&A: Tool by Tool* (1. Cloud Platforms)

## AWS

1. **What is the AWS shared responsibility model?** AWS secures the cloud itself (hardware, data centers, managed service internals). You secure what you put in it (IAM, data, OS patching on EC2, network rules).
2. **EC2 vs Lambda vs ECS/EKS?** EC2 is virtual servers you manage. Lambda is serverless, event-driven, pay per execution. ECS/EKS run containers, with EKS being managed Kubernetes.
3. **What is IAM and how do you apply least privilege?** IAM controls who can do what on which resource. Give roles only the actions they need, prefer roles over long-lived keys, use MFA, and review with IAM Access Analyzer.
4. **Security Group vs NACL?** Security groups are stateful and attach to instances (allow rules only). NACLs are stateless, subnet-level, and support allow and deny.
5. **Public vs private subnet?** A public subnet routes to an Internet Gateway. A private subnet reaches the internet through a NAT Gateway or not at all.
6. **S3 storage classes?** Standard, Intelligent-Tiering, Standard-IA, One Zone-IA, Glacier tiers. Use lifecycle rules to move data to cheaper tiers.
7. **How do you make an app highly available on AWS?** Multiple AZs, an Application Load Balancer, an Auto Scaling Group, and a Multi-AZ database.
8. **ALB vs NLB?** ALB is layer 7 (HTTP routing, path and host rules). NLB is layer 4 (TCP/UDP, very high throughput, static IPs).

## Microsoft Azure

1. **What are Resource Groups and Subscriptions?** A subscription is a billing and access boundary. A resource group is a logical container for related resources that share a lifecycle.
2. **Azure AD (Entra ID) vs RBAC?** Entra ID is identity (users, apps, groups). RBAC assigns roles to identities at a scope (subscription, resource group, resource).
3. **Managed Identity?** An identity for an Azure resource managed by Azure, so apps reach Key Vault or storage without stored credentials.
4. **Azure Load Balancer vs Application Gateway vs Front Door?** Load Balancer is layer 4 regional. Application Gateway is layer 7 regional with WAF. Front Door is global layer 7 with CDN and routing.
5. **Availability Set vs Availability Zone?** Availability Sets spread VMs across fault and update domains in one data center. Zones are physically separate locations in a region, so they give stronger resilience.
6. **NSG?** A Network Security Group filters inbound and outbound traffic by priority-ordered rules, at subnet or NIC level.

## DigitalOcean

1. **What is a Droplet?** DigitalOcean's virtual machine.
2. **What do Droplets, Volumes, Spaces and Load Balancers map to in AWS?** EC2, EBS, S3, and ELB.
3. **How do you secure a Droplet?** SSH keys only, disable root login and passwords, UFW or Cloud Firewall, regular updates, and fail2ban.
4. **When would you pick DigitalOcean over AWS?** Simple pricing and fast setup for small to mid-size workloads. AWS wins when you need the breadth of managed services.

## Hostinger

1. **What kinds of hosting does Hostinger offer?** Shared, VPS, cloud, and WordPress hosting.
2. **How do you secure a Hostinger VPS?** Same as any Linux server: SSH keys, firewall, non-root user, automatic updates, backups, and monitoring.
3. **How do you migrate a site to a new host with minimal downtime?** Lower DNS TTL first, copy files and database, test on the new server using a hosts-file override, switch DNS, and keep the old server running until propagation finishes.
