# Version Control

[Interview prep index](README.md) · Roadmap: [Layer 5](../roadmap/05-iac-cloud-gitops/) · Source: *DevOps Interview Q&A: Tool by Tool* (15. Version Control)

## Git

1. **Merge vs rebase?** Merge keeps history with a merge commit. Rebase rewrites commits for a linear history. Never rebase shared branches.
2. **How do you undo a pushed commit?** git revert, which is safe on shared branches.
3. **reset vs revert vs checkout / restore?** reset moves the branch pointer. revert adds an undo commit. restore discards file changes.
4. **What is git stash?** Temporarily shelves uncommitted changes.
5. **What is cherry-pick?** Applies a specific commit onto your current branch.
6. **How do you resolve a merge conflict?** Edit the conflicted files, git add, then commit or continue the rebase.
7. **What does git bisect do?** Binary-searches history to find the commit that introduced a bug.
8. **Branching strategies?** Trunk-based, GitHub Flow, and Gitflow.

## GitHub

1. **Fork vs clone vs branch?** A fork is your server-side copy of a repo. A clone is a local copy. A branch is a line of development.
2. **How do you protect the main branch?** Branch protection rules: required reviews, passing status checks, and no force pushes.
3. **What is CODEOWNERS?** Automatically requests review from the owners of changed paths.
4. **What are Dependabot and code scanning?** Dependabot raises dependency update PRs. Code scanning (CodeQL) finds vulnerabilities.
5. **What is a deploy key?** A repo-scoped SSH key, read-only by default, for automation.

## Bitbucket

1. **What is Bitbucket?** Atlassian's Git hosting, integrated with Jira and Bitbucket Pipelines.
2. **How is a pipeline defined?** bitbucket-pipelines.yml in the repo root.
3. **What are deployments and environments?** Named targets (test, staging, production) with their own variables and history.
4. **How do you store secrets?** Secured repository or deployment variables.
5. **Bitbucket vs GitHub?** Bitbucket integrates tightly with Jira and the Atlassian suite. GitHub has a larger community and ecosystem.
