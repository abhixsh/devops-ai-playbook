# Monitoring and Observability

[Interview prep index](README.md) · Roadmap: [Layer 9](../roadmap/09-observability/) · Source: *DevOps Interview Q&A: Tool by Tool* (8. Monitoring and Observability)

## Prometheus

1. **How does it work?** It pulls (scrapes) metrics from HTTP endpoints, stores them in a time-series database, and is queried with PromQL.
2. **Metric types?** Counter, gauge, histogram, summary.
3. **Why use rate() on counters?** Counters only increase, so rate() gives per-second change.
4. **Error rate query?** sum(rate(http_requests_total{status=\~"5.."}[5m])) / sum(rate(http_requests_total[5m])).
5. **Exporters?** Adapters that expose metrics for systems that do not, such as node_exporter and blackbox_exporter.
6. **Alertmanager?** Handles grouping, deduplication, silencing, and routing of alerts.
7. **Pull vs push, and when do you need Pushgateway?** Pull is the default. Pushgateway is for short-lived batch jobs only.
8. **How do you handle long-term storage?** Remote write to Thanos, Mimir or Cortex.

## Grafana

1. **What is Grafana?** Visualization and alerting across data sources such as Prometheus, Loki and cloud services.
2. **What are variables in dashboards?** Dropdowns (for example environment or instance) that make one dashboard reusable.
3. **How do you manage dashboards as code?** Provisioning files, JSON in Git, or Terraform and Grafonnet.
4. **How does Grafana alerting work?** Alert rules evaluate queries, route through notification policies to contact points like email or Slack.
5. **What makes a good dashboard?** Golden signals first, a clear hierarchy, and few panels that each answer a question.

## Loki

1. **What is Loki?** A log aggregation system that indexes only labels, not full text, so it is cheap to run.
2. **LogQL basics?** A label selector, such as {app="api"} |= "error", and metric queries like rate() over logs.
3. **What is the high-cardinality problem?** Too many unique label values bloat the index and hurt performance, so keep labels low-cardinality.
4. **Loki vs ELK?** Loki is lighter and cheaper. ELK offers full-text indexing and richer search.
5. **Who ships logs to Loki?** Alloy, Promtail (legacy), or other agents.

## Alloy

1. **What is Grafana Alloy?** A telemetry collector for metrics, logs, traces and profiles, and the successor to Grafana Agent.
2. **How is it configured?** With River-style config ( .alloy files) built from components wired together.
3. **Typical pipeline?** prometheus.scrape into prometheus.remote_write, and loki.source.file into loki.write.
4. **Why use it over separate agents?** One agent for all signals with consistent configuration.
5. **How do you relabel or drop noisy data?** Relabeling rules and processing stages before data is written.

## Datadog

1. **What is Datadog?** A SaaS platform for metrics, logs, APM traces, synthetics and security.
2. **How is data collected?** The Datadog Agent on hosts or as a DaemonSet in Kubernetes, plus integrations.
3. **What are monitors?** Alert definitions on metrics, logs, or traces, with thresholds and notification channels.
4. **How do you control cost?** Exclude noisy logs, sample traces, limit custom metrics and tag cardinality.
5. **Datadog vs Prometheus/Grafana?** Datadog is managed and quick to adopt but costs scale with usage. Prometheus/Grafana is open source and flexible but you run it.

## ELK Stack

1. **What are the components?** Elasticsearch (store and search), Logstash (processing), Kibana (visualization), usually with Beats or Elastic Agent for shipping.
2. **Logstash vs Beats?** Beats are lightweight shippers. Logstash does heavier parsing and enrichment.
3. **What are indices and shards?** An index is a collection of documents split into shards, with replicas for redundancy.
4. **How do you manage log retention?** Index lifecycle management (hot, warm, cold, delete) and rollover.
5. **What are common ELK problems?** Too many shards, memory pressure and cluster red or yellow status, so size shards carefully.

## Nagios

1. **What is Nagios?** A classic host and service monitoring and alerting tool.
2. **How do checks work?** Plugins return an exit code (0 OK, 1 WARNING, 2 CRITICAL, 3 UNKNOWN).
3. **What is NRPE?** An agent that lets Nagios run checks on remote hosts.
4. **Active vs passive checks?** Active checks are initiated by Nagios. Passive results are sent in by external systems.
5. **Nagios vs Prometheus?** Nagios is check and state-based. Prometheus is time-series metrics with a richer query language and better fit for dynamic, containerized systems.

## Netdata

1. **What is Netdata?** Real-time, per-second monitoring with automatic discovery and ready-made dashboards.
2. **Strength?** Almost zero setup and very high resolution for troubleshooting a single host.
3. **How does it fit in a larger stack?** It can export metrics to Prometheus or stream to a parent node.
4. **When would you not use it alone?** For long-term retention, central alerting, and cross-service SLOs, where a Prometheus or Datadog stack fits better.
