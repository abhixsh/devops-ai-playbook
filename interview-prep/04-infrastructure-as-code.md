# Infrastructure as Code

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/) · Source: *DevOps Interview Q&A: Tool by Tool* (4. Infrastructure as Code)

## Terraform

1. **Workflow?** init, plan, apply, destroy. Review the plan in CI before apply.
2. **What is state and where do you store it?** State maps code to real resources. Use a remote backend (S3 with locking, Azure Blob) that is encrypted, never Git.
3. **What is drift?** Real infrastructure differing from code. Detect with plan, then fix the code or revert the change.
4. **count vs for_each?** count is index-based and shifts on removal. for_each is keyed and safer.
5. **Modules?** Reusable packages of resources with inputs and outputs, versioned.
6. **terraform import?** Brings an existing resource under Terraform management.
7. **How do you manage multiple environments?** Separate state per environment using directories or workspaces with per-environment variable files.
8. **How do you keep secrets out of state and code?** Use sensitive variables, pull from a secrets manager, and encrypt the backend. State can still contain secrets, so lock down access.
9. **lifecycle meta-arguments?** prevent_destroy, create_before_destroy, and ignore_changes.
10. **Two people apply at once?** State locking blocks the second run.

## Ansible

1. **What is Ansible?** Agentless configuration management using SSH and YAML playbooks.
2. **Inventory, playbook, role, task, module?** Inventory lists hosts. A playbook maps hosts to tasks. Roles package reusable structure. Tasks call modules.
3. **What is idempotency?** Running it repeatedly gives the same end state without extra changes.
4. **Handlers?** Tasks that run only when notified by a change, such as restarting a service after config changes.
5. **Ansible Vault?** Encrypts sensitive variables or files.
6. **Ansible vs Terraform?** Terraform provisions infrastructure. Ansible configures what runs on it.
7. **How do you test playbooks?** --check dry run, --diff, ansible-lint, and Molecule.

## AWS CloudFormation

1. **What is a stack?** A deployed collection of resources from one template.
2. **Change sets?** A preview of what an update will change before executing.
3. **What happens on a failed stack update?** It rolls back to the last known good state by default.
4. **Stack drift detection?** Compares actual resources to the template.
5. **Nested stacks vs StackSets?** Nested stacks reuse templates inside a stack. StackSets deploy across accounts and regions.
6. **CloudFormation vs Terraform?** CloudFormation is AWS-only with no state file to manage. Terraform is multi-cloud.

## Azure Bicep

1. **What is Bicep?** A cleaner DSL that compiles to ARM templates for Azure.
2. **Bicep vs ARM JSON?** Same engine, but far simpler syntax, modules, and type safety.
3. **What does what-if do?** Previews changes before deployment.
4. **Deployment scopes?** Resource group, subscription, management group, tenant.
5. **Does Bicep use a state file?** No. Azure Resource Manager is the source of truth.
6. **How do you reuse code?** Modules and parameter files.
