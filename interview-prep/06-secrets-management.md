# Secrets Management

[Interview prep index](README.md) · Roadmap: [Layer 7](../roadmap/07-security/) · Source: *DevOps Interview Q&A: Tool by Tool* (6. Secrets Management)

## AWS Secrets Manager

1. **What is it?** A managed service to store, rotate and retrieve secrets such as DB credentials and API keys.
2. **How does rotation work?** A Lambda function rotates the secret on a schedule, with built-in templates for RDS.
3. **How do apps read secrets safely?** Through IAM roles at runtime (SDK or ECS/EKS integration), never hardcoded.
4. **Secrets Manager vs Parameter Store?** Secrets Manager has native rotation and costs more. Parameter Store is cheaper and fine for plain config.
5. **How are secrets encrypted?** With KMS keys, and you can use a customer-managed key for tighter control.

## Azure Key Vault

1. **What does it store?** Secrets, keys and certificates.
2. **How do apps access it without passwords?** Managed Identity with RBAC or access policies.
3. **Soft delete and purge protection?** Soft delete keeps deleted items recoverable. Purge protection blocks permanent deletion during the retention period.
4. **How do you use it in Azure DevOps or AKS?** Link a variable group to Key Vault, or use the CSI driver with Workload Identity on AKS.
5. **Vault vs HSM-backed keys?** Premium tier keys are protected by hardware security modules for stricter compliance.

## HashiCorp Vault

1. **Why Vault?** Cloud-agnostic secrets, dynamic credentials, leasing, encryption as a service, and PKI.
2. **What are dynamic secrets?** Credentials generated on demand with a TTL, such as a temporary DB user, which expire automatically.
3. **What is the seal/unseal process?** Vault starts sealed, and unseal keys (Shamir shares) or auto-unseal through a cloud KMS decrypt the master key.
4. **Auth methods?** Kubernetes, AppRole, OIDC, AWS/Azure IAM, and tokens.
5. **Policies?** Path-based ACL rules defining which capabilities an identity has.
6. **How do pods get secrets?** Vault Agent injector, the CSI provider, or External Secrets Operator.
