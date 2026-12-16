# DevSecOps and Security Testing

[Interview prep index](README.md) · Roadmap: [Layer 7](../roadmap/07-security/) · Source: *DevOps Interview Q&A: Tool by Tool* (7. DevSecOps and Security Testing)

## SonarQube

1. **What does it do?** Static analysis for bugs, vulnerabilities, code smells, coverage and duplication.
2. **What is a Quality Gate?** A pass/fail rule set (for example, no new critical issues, coverage above a threshold) that can fail the pipeline.
3. **Why focus on new code?** The "clean as you code" approach avoids blocking on legacy debt.
4. **How do you integrate it in CI?** Run the scanner, send results to the server, and wait for the quality gate result.
5. **Security hotspot vs vulnerability?** A vulnerability is a confirmed issue. A hotspot needs a human review.

## Gitleaks

1. **What does it do?** Scans repos, commits and files for hardcoded secrets using regex rules and entropy checks.
2. **Where do you run it?** As a pre-commit hook and in CI on every pull request.
3. **What do you do if it finds a real secret?** Revoke and rotate immediately, then clean history if needed.
4. **How do you handle false positives?** A .gitleaksignore file or an allowlist in config, with justification.
5. **Does deleting the commit fix it?** No. The secret must be treated as compromised.

## Semgrep

1. **What is it?** Fast, rule-based SAST that matches code patterns across many languages.
2. **Semgrep vs SonarQube?** Semgrep is lightweight with easy custom rules and security focus. SonarQube adds broader code quality metrics.
3. **How do you write a custom rule?** A YAML rule with a pattern, a message, a severity and the language.
4. **How do you roll it out without annoying developers?** Start in report-only mode, tune noisy rules, then block only on high-confidence findings.

## Hadolint

1. **What does it do?** Lints Dockerfiles against best practices and runs ShellCheck on RUN commands.
2. **Typical findings?** Unpinned base image tags, missing --no-install-recommends, apt-get without cleanup, and running as root.
3. **Where in the pipeline?** Early, before the image build, since it is fast.
4. **How do you suppress a rule?** # hadolint ignore=DL3008 inline or a config file.

## Trivy

1. **What does it scan?** Container images, filesystems, Git repos, IaC (Terraform, Kubernetes), SBOMs, and secrets.
2. **How do you fail a build on severity?** trivy image --severity HIGH,CRITICAL -exit-code 1 myimage.
3. **What is --ignore-unfixed?** It skips vulnerabilities that have no fix available yet, which cuts noise.
4. **What is an SBOM?** A software bill of materials listing every component, which helps respond to new CVEs quickly.
5. **How do you handle a CVE in a base image?** Update or rebuild the base, switch to a slimmer image, or document an exception with an expiry.

## OWASP ZAP

1. **What is ZAP?** A DAST tool that attacks a running web app to find issues like XSS and injection.
2. **Baseline vs full scan?** The baseline scan is passive and quick. The full scan actively attacks and takes longer.
3. **Where does it run?** Against a staging environment after deployment, never production without permission.
4. **How do you scan authenticated pages?** Configure authentication, context and session handling in ZAP.
5. **SAST vs DAST?** SAST reads source code. DAST tests the running application from outside.
