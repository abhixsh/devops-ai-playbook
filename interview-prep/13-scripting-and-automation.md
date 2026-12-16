# Scripting and Automation

[Interview prep index](README.md) · Roadmap: [Layer 2](../roadmap/02-programming-languages/), [Layer 8](../roadmap/08-ai-inference/) · Source: *DevOps Interview Q&A: Tool by Tool* (13. Scripting and Automation)

## Bash

1. **What does set -euo pipefail do?** Exit on error, error on unset variables, and fail a pipeline if any command in it fails.
2. **$?** and exit codes? $? holds the last command's exit code, and 0 means success.
3. **How do you loop over files?** for f in \*.log; do ...; done.
4. **Find the 10 largest files?** du -ah / 2\>/dev/null | sort -rh | head -10.
5. **How do you schedule a script?** cron or systemd timers.
6. **\> vs \>\> vs 2\>&1?** Overwrite, append, and redirect stderr to stdout.

## n8n

1. **What is n8n?** A workflow automation tool with a visual editor and many integrations, self-hostable.
2. **Core concepts?** Triggers, nodes, connections, and executions.
3. **How do you trigger a workflow?** Webhooks, schedules, or app events.
4. **How do you handle errors?** Error trigger workflows, retry settings and notifications.
5. **How do you secure a self-hosted n8n?** Put it behind a reverse proxy with HTTPS, enable authentication, store credentials in n8n's encrypted credential store, and restrict access.
